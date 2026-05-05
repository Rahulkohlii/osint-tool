"""
OSINTool — Backend API Server
Ethical Hacking OSINT Recon Dashboard
"""

import os
import re
import ssl
import json
import socket
import hashlib
import datetime
import concurrent.futures
from pathlib import Path

import whois
import dns.resolver
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

WORDLIST_PATH = Path(__file__).parent / "wordlist.txt"

def _load_wordlist():
    """Load subdomain wordlist from file."""
    if WORDLIST_PATH.exists():
        return [line.strip() for line in WORDLIST_PATH.read_text().splitlines() if line.strip()]
    return ["www", "mail", "ftp", "dev", "api", "staging", "admin", "blog", "cdn", "test"]


def _serialize(obj):
    """Recursively make an object JSON-serialisable."""
    if obj is None:
        return None
    if isinstance(obj, (str, int, float, bool)):
        return obj
    if isinstance(obj, (datetime.datetime, datetime.date)):
        return obj.isoformat()
    if isinstance(obj, dict):
        return {k: _serialize(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple, set)):
        return [_serialize(i) for i in obj]
    return str(obj)


# ---------------------------------------------------------------------------
# 1. WHOIS Lookup
# ---------------------------------------------------------------------------

@app.route("/api/whois", methods=["POST"])
def whois_lookup():
    """WHOIS lookup for a domain."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    try:
        w = whois.whois(domain)
        result = {
            "domain_name": w.domain_name,
            "registrar": w.registrar,
            "whois_server": w.whois_server,
            "creation_date": _serialize(w.creation_date),
            "expiration_date": _serialize(w.expiration_date),
            "updated_date": _serialize(w.updated_date),
            "name_servers": _serialize(w.name_servers),
            "status": _serialize(w.status),
            "emails": _serialize(w.emails),
            "name": w.get("name"),
            "org": w.get("org"),
            "address": w.get("address"),
            "city": w.get("city"),
            "state": w.get("state"),
            "country": w.get("country"),
            "registrant_postal_code": w.get("registrant_postal_code"),
        }
        return jsonify({"data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------------
# 2. DNS Records
# ---------------------------------------------------------------------------

@app.route("/api/dns", methods=["POST"])
def dns_lookup():
    """DNS records lookup for a domain."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    record_types = ["A", "AAAA", "MX", "TXT", "NS", "CNAME", "SOA"]
    results = {}

    for rtype in record_types:
        try:
            answers = dns.resolver.resolve(domain, rtype)
            records = []
            for rdata in answers:
                if rtype == "MX":
                    records.append({"priority": rdata.preference, "value": str(rdata.exchange)})
                elif rtype == "SOA":
                    records.append({
                        "mname": str(rdata.mname),
                        "rname": str(rdata.rname),
                        "serial": rdata.serial,
                        "refresh": rdata.refresh,
                        "retry": rdata.retry,
                        "expire": rdata.expire,
                        "minimum": rdata.minimum,
                    })
                else:
                    records.append({"value": str(rdata)})
            results[rtype] = records
        except (dns.resolver.NoAnswer, dns.resolver.NXDOMAIN, dns.resolver.NoNameservers):
            results[rtype] = []
        except Exception:
            results[rtype] = []

    return jsonify({"data": results})


# ---------------------------------------------------------------------------
# 3. IP Geolocation
# ---------------------------------------------------------------------------

@app.route("/api/geoip", methods=["POST"])
def geoip_lookup():
    """IP geolocation via ip-api.com."""
    data = request.get_json(silent=True) or {}
    target = data.get("target", "").strip()
    if not target:
        return jsonify({"error": "IP or domain is required"}), 400

    # Resolve domain to IP if needed
    ip = target
    try:
        ip = socket.gethostbyname(target)
    except socket.gaierror:
        pass  # Already an IP or unresolvable

    try:
        resp = requests.get(
            f"http://ip-api.com/json/{ip}",
            params={"fields": "status,message,country,countryCode,region,regionName,city,zip,lat,lon,timezone,isp,org,as,query"},
            timeout=10,
        )
        result = resp.json()
        if result.get("status") == "fail":
            return jsonify({"error": result.get("message", "Geolocation failed")}), 400
        result["resolved_ip"] = ip
        return jsonify({"data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------------
# 4. SSL Certificate Details
# ---------------------------------------------------------------------------

@app.route("/api/ssl", methods=["POST"])
def ssl_lookup():
    """Fetch SSL certificate details for a domain."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    try:
        ctx = ssl.create_default_context()
        with ctx.wrap_socket(socket.socket(), server_hostname=domain) as s:
            s.settimeout(10)
            s.connect((domain, 443))
            cert = s.getpeercert()

        result = {
            "subject": dict(x[0] for x in cert.get("subject", ())),
            "issuer": dict(x[0] for x in cert.get("issuer", ())),
            "version": cert.get("version"),
            "serial_number": cert.get("serialNumber"),
            "not_before": cert.get("notBefore"),
            "not_after": cert.get("notAfter"),
            "subject_alt_names": [x[1] for x in cert.get("subjectAltName", ())],
            "ocsp": cert.get("OCSP"),
            "ca_issuers": cert.get("caIssuers"),
        }
        return jsonify({"data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------------
# 5. Subdomain Finder
# ---------------------------------------------------------------------------

def _check_subdomain(subdomain, domain):
    """Check if a subdomain exists by DNS resolution."""
    fqdn = f"{subdomain}.{domain}"
    try:
        answers = dns.resolver.resolve(fqdn, "A")
        ips = [str(r) for r in answers]
        return {"subdomain": fqdn, "found": True, "ips": ips}
    except Exception:
        return {"subdomain": fqdn, "found": False, "ips": []}


@app.route("/api/subdomains", methods=["POST"])
def subdomain_scan():
    """Enumerate subdomains using wordlist brute-force."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    wordlist = _load_wordlist()
    found = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as executor:
        futures = {executor.submit(_check_subdomain, word, domain): word for word in wordlist}
        for future in concurrent.futures.as_completed(futures):
            result = future.result()
            if result["found"]:
                found.append(result)

    found.sort(key=lambda x: x["subdomain"])
    return jsonify({"data": {"domain": domain, "total_checked": len(wordlist), "found": found}})


# ---------------------------------------------------------------------------
# 6. Security Headers Check
# ---------------------------------------------------------------------------

SECURITY_HEADERS = [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "X-XSS-Protection",
    "Referrer-Policy",
    "Permissions-Policy",
    "Cross-Origin-Opener-Policy",
    "Cross-Origin-Resource-Policy",
    "Cross-Origin-Embedder-Policy",
]


@app.route("/api/headers", methods=["POST"])
def headers_check():
    """Check security headers for a domain."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    url = f"https://{domain}" if not domain.startswith("http") else domain

    try:
        resp = requests.get(url, timeout=10, allow_redirects=True, verify=True)
        results = []
        for header in SECURITY_HEADERS:
            value = resp.headers.get(header)
            results.append({
                "header": header,
                "present": value is not None,
                "value": value or "Not Set",
            })

        # Also include the server header
        server = resp.headers.get("Server", "Not disclosed")
        powered_by = resp.headers.get("X-Powered-By", "Not disclosed")

        return jsonify({
            "data": {
                "url": str(resp.url),
                "status_code": resp.status_code,
                "server": server,
                "powered_by": powered_by,
                "headers": results,
                "score": sum(1 for h in results if h["present"]),
                "total": len(SECURITY_HEADERS),
            }
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------------
# 7. Email Breach Check (HaveIBeenPwned - k-anonymity)
# ---------------------------------------------------------------------------

@app.route("/api/breach", methods=["POST"])
def breach_check():
    """Check if an email/password has been seen in known breaches using HIBP k-anonymity API."""
    data = request.get_json(silent=True) or {}
    email = data.get("email", "").strip()
    if not email:
        return jsonify({"error": "Email is required"}), 400

    # Use the Pwned Passwords API (k-anonymity model) with the email as a search
    # For actual breach names, we'd need a paid API key.
    # We'll check the password hash API with the email hash as a demonstration,
    # plus attempt the free breach check.
    
    sha1_hash = hashlib.sha1(email.lower().encode("utf-8")).hexdigest().upper()
    prefix = sha1_hash[:5]
    suffix = sha1_hash[5:]

    breaches = []
    pwned_count = 0

    # Check Pwned Passwords API (k-anonymity)
    try:
        resp = requests.get(
            f"https://api.pwnedpasswords.com/range/{prefix}",
            headers={"User-Agent": "OSINTool-Recon-Dashboard"},
            timeout=10,
        )
        if resp.status_code == 200:
            for line in resp.text.splitlines():
                h, count = line.split(":")
                if h.strip() == suffix:
                    pwned_count = int(count.strip())
                    break
    except Exception:
        pass

    # Attempt HIBP breach check (free endpoint — may be rate limited)
    try:
        resp = requests.get(
            f"https://haveibeenpwned.com/api/v3/breachedaccount/{email}",
            headers={
                "User-Agent": "OSINTool-Recon-Dashboard",
                "hibp-api-key": os.environ.get("HIBP_API_KEY", ""),
            },
            params={"truncateResponse": "false"},
            timeout=10,
        )
        if resp.status_code == 200:
            breaches = resp.json()
        elif resp.status_code == 404:
            breaches = []
    except Exception:
        pass

    return jsonify({
        "data": {
            "email": email,
            "hash_exposed_count": pwned_count,
            "breaches": breaches,
            "breach_count": len(breaches),
        }
    })


# ---------------------------------------------------------------------------
# 8. GitHub Profile Lookup
# ---------------------------------------------------------------------------

@app.route("/api/github", methods=["POST"])
def github_lookup():
    """Fetch GitHub profile and top repos for a username."""
    data = request.get_json(silent=True) or {}
    username = data.get("username", "").strip()
    if not username:
        return jsonify({"error": "Username is required"}), 400

    headers = {"Accept": "application/vnd.github.v3+json"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"token {token}"

    try:
        # Fetch user profile
        user_resp = requests.get(
            f"https://api.github.com/users/{username}",
            headers=headers,
            timeout=10,
        )
        if user_resp.status_code == 404:
            return jsonify({"error": "GitHub user not found"}), 404
        if user_resp.status_code != 200:
            return jsonify({"error": f"GitHub API error: {user_resp.status_code}"}), 500

        user = user_resp.json()

        # Fetch top repos (sorted by stars)
        repos_resp = requests.get(
            f"https://api.github.com/users/{username}/repos",
            headers=headers,
            params={"sort": "updated", "per_page": 10},
            timeout=10,
        )
        repos = repos_resp.json() if repos_resp.status_code == 200 else []

        result = {
            "login": user.get("login"),
            "name": user.get("name"),
            "avatar_url": user.get("avatar_url"),
            "bio": user.get("bio"),
            "location": user.get("location"),
            "company": user.get("company"),
            "blog": user.get("blog"),
            "public_repos": user.get("public_repos"),
            "public_gists": user.get("public_gists"),
            "followers": user.get("followers"),
            "following": user.get("following"),
            "created_at": user.get("created_at"),
            "updated_at": user.get("updated_at"),
            "html_url": user.get("html_url"),
            "repos": [
                {
                    "name": r.get("name"),
                    "full_name": r.get("full_name"),
                    "description": r.get("description"),
                    "html_url": r.get("html_url"),
                    "language": r.get("language"),
                    "stargazers_count": r.get("stargazers_count"),
                    "forks_count": r.get("forks_count"),
                    "updated_at": r.get("updated_at"),
                }
                for r in repos
            ],
        }
        return jsonify({"data": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500



# ---------------------------------------------------------------------------
# 9. Technology Stack Detection
# ---------------------------------------------------------------------------

TECH_SIGNATURES = {
    "headers": {
        "X-Powered-By": {
            "Express": "Express.js (Node.js)",
            "PHP": "PHP",
            "ASP.NET": "ASP.NET",
            "Next.js": "Next.js",
            "Phusion Passenger": "Phusion Passenger (Ruby/Python)",
        },
        "Server": {
            "nginx": "Nginx",
            "Apache": "Apache HTTP Server",
            "cloudflare": "Cloudflare",
            "Microsoft-IIS": "Microsoft IIS",
            "LiteSpeed": "LiteSpeed",
            "Caddy": "Caddy",
            "gunicorn": "Gunicorn (Python)",
            "Cowboy": "Cowboy (Erlang)",
            "Kestrel": "ASP.NET Kestrel",
        },
        "X-AspNet-Version": {"": "ASP.NET"},
        "X-Drupal-Cache": {"": "Drupal"},
    },
    "html_patterns": [
        (r'<meta[^>]*generator[^>]*content=["\']([^"\']+)', "CMS/Generator"),
        (r'wp-content|wp-includes', "WordPress"),
        (r'Joomla', "Joomla"),
        (r'Drupal', "Drupal"),
        (r'shopify', "Shopify"),
        (r'cdn\.shopify\.com', "Shopify CDN"),
        (r'react', "React.js"),
        (r'vue\.js|vuejs', "Vue.js"),
        (r'angular', "Angular"),
        (r'jquery', "jQuery"),
        (r'bootstrap', "Bootstrap"),
        (r'tailwindcss|tailwind', "Tailwind CSS"),
        (r'cloudflare', "Cloudflare"),
        (r'google-analytics|gtag|GA_TRACKING', "Google Analytics"),
        (r'googletagmanager', "Google Tag Manager"),
        (r'recaptcha', "Google reCAPTCHA"),
    ],
}


@app.route("/api/techstack", methods=["POST"])
def techstack_detect():
    """Detect technologies used by a website."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    url = f"https://{domain}" if not domain.startswith("http") else domain
    detected = []
    seen = set()

    try:
        resp = requests.get(url, timeout=10, allow_redirects=True, verify=False)

        # Check headers
        for header, signatures in TECH_SIGNATURES["headers"].items():
            hval = resp.headers.get(header, "")
            if hval:
                for sig, tech_name in signatures.items():
                    if sig == "" or sig.lower() in hval.lower():
                        if tech_name not in seen:
                            detected.append({
                                "name": tech_name,
                                "category": "Server/Framework",
                                "source": f"Header: {header}",
                                "detail": hval,
                            })
                            seen.add(tech_name)

        # Check HTML content
        body = resp.text[:50000]  # First 50KB only
        for pattern, tech_name in TECH_SIGNATURES["html_patterns"]:
            match = re.search(pattern, body, re.IGNORECASE)
            if match and tech_name not in seen:
                detail = match.group(1) if match.lastindex else ""
                detected.append({
                    "name": tech_name,
                    "category": "Frontend/CMS",
                    "source": "HTML Content",
                    "detail": detail,
                })
                seen.add(tech_name)

        # Check cookies
        cookies = resp.headers.get("Set-Cookie", "")
        cookie_sigs = [
            ("PHPSESSID", "PHP"),
            ("JSESSIONID", "Java"),
            ("ASP.NET", "ASP.NET"),
            ("csrftoken", "Django (Python)"),
            ("laravel_session", "Laravel (PHP)"),
            ("_rails", "Ruby on Rails"),
        ]
        for sig, tech in cookie_sigs:
            if sig.lower() in cookies.lower() and tech not in seen:
                detected.append({
                    "name": tech,
                    "category": "Backend",
                    "source": "Cookie",
                    "detail": sig,
                })
                seen.add(tech)

        return jsonify({"data": {"url": str(resp.url), "technologies": detected}})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------------
# 10. Robots.txt & Sitemap Parser
# ---------------------------------------------------------------------------

@app.route("/api/robots", methods=["POST"])
def robots_check():
    """Fetch and parse robots.txt and sitemap.xml."""
    data = request.get_json(silent=True) or {}
    domain = data.get("domain", "").strip()
    if not domain:
        return jsonify({"error": "Domain is required"}), 400

    base_url = f"https://{domain}" if not domain.startswith("http") else domain
    result = {
        "robots_txt": None,
        "disallowed": [],
        "allowed": [],
        "sitemaps": [],
        "crawl_delay": None,
        "interesting_paths": [],
    }

    # Fetch robots.txt
    try:
        resp = requests.get(f"{base_url}/robots.txt", timeout=10, allow_redirects=True)
        if resp.status_code == 200 and "html" not in resp.headers.get("content-type", "").lower():
            result["robots_txt"] = resp.text[:5000]

            for line in resp.text.splitlines():
                line = line.strip()
                if line.lower().startswith("disallow:"):
                    path = line.split(":", 1)[1].strip()
                    if path:
                        result["disallowed"].append(path)
                elif line.lower().startswith("allow:"):
                    path = line.split(":", 1)[1].strip()
                    if path:
                        result["allowed"].append(path)
                elif line.lower().startswith("sitemap:"):
                    url = line.split(":", 1)[1].strip()
                    # Fix: sitemap lines have full URLs, split only on first colon after "sitemap"
                    url = line[len("sitemap:"):].strip()
                    if url:
                        result["sitemaps"].append(url)
                elif line.lower().startswith("crawl-delay:"):
                    result["crawl_delay"] = line.split(":", 1)[1].strip()

            # Identify interesting paths
            interesting = [
                "/admin", "/login", "/wp-admin", "/api", "/debug",
                "/backup", "/config", "/dashboard", "/panel", "/test",
                "/staging", "/dev", "/internal", "/.env", "/.git",
                "/phpinfo", "/server-status", "/console",
            ]
            for path in result["disallowed"]:
                for kw in interesting:
                    if kw.lower() in path.lower():
                        result["interesting_paths"].append(path)
                        break
    except Exception:
        pass

    return jsonify({"data": result})


# ---------------------------------------------------------------------------
# 11. Basic Port Scanner
# ---------------------------------------------------------------------------

COMMON_PORTS = {
    21: "FTP",
    22: "SSH",
    23: "Telnet",
    25: "SMTP",
    53: "DNS",
    80: "HTTP",
    110: "POP3",
    135: "MSRPC",
    139: "NetBIOS",
    143: "IMAP",
    443: "HTTPS",
    445: "SMB",
    993: "IMAPS",
    995: "POP3S",
    1433: "MSSQL",
    3306: "MySQL",
    3389: "RDP",
    5432: "PostgreSQL",
    5900: "VNC",
    8080: "HTTP Alt",
    8443: "HTTPS Alt",
    8888: "HTTP Alt 2",
    27017: "MongoDB",
}


def _scan_port(ip, port, timeout=1.5):
    """Check if a single port is open."""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(timeout)
        result = sock.connect_ex((ip, port))
        sock.close()
        return {"port": port, "service": COMMON_PORTS.get(port, "Unknown"), "open": result == 0}
    except Exception:
        return {"port": port, "service": COMMON_PORTS.get(port, "Unknown"), "open": False}


@app.route("/api/portscan", methods=["POST"])
def port_scan():
    """Scan common ports on a target."""
    data = request.get_json(silent=True) or {}
    target = data.get("target", "").strip()
    if not target:
        return jsonify({"error": "Target is required"}), 400

    # Resolve to IP
    try:
        ip = socket.gethostbyname(target)
    except socket.gaierror:
        return jsonify({"error": f"Cannot resolve {target}"}), 400

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=15) as executor:
        futures = {executor.submit(_scan_port, ip, port): port for port in COMMON_PORTS}
        for future in concurrent.futures.as_completed(futures):
            results.append(future.result())

    results.sort(key=lambda x: x["port"])
    open_ports = [r for r in results if r["open"]]

    return jsonify({
        "data": {
            "target": target,
            "ip": ip,
            "ports": results,
            "open_count": len(open_ports),
            "total_scanned": len(COMMON_PORTS),
        }
    })


# ---------------------------------------------------------------------------
# Health Check
# ---------------------------------------------------------------------------

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "OSINTool API"})


# ---------------------------------------------------------------------------
# Run
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
