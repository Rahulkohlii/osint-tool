<div align="center">

```
 ██████╗ ███████╗██╗███╗   ██╗████████╗ ██████╗  ██████╗ ██╗     
██╔═══██╗██╔════╝██║████╗  ██║╚══██╔══╝██╔═══██╗██╔═══██╗██║     
██║   ██║███████╗██║██╔██╗ ██║   ██║   ██║   ██║██║   ██║██║     
██║   ██║╚════██║██║██║╚██╗██║   ██║   ██║   ██║██║   ██║██║     
╚██████╔╝███████║██║██║ ╚████║   ██║   ╚██████╔╝╚██████╔╝███████╗
 ╚═════╝ ╚══════╝╚═╝╚═╝  ╚═══╝   ╚═╝    ╚═════╝  ╚═════╝ ╚══════╝
```

### ⚡ Ethical Hacking OSINT Recon Dashboard ⚡

<p>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<p>
  <img src="https://img.shields.io/badge/version-2.0-00ff41?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-0abdc6?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/modules-11-ff8c42?style=flat-square" alt="Modules" />
  <img src="https://img.shields.io/badge/APIs-Free_Tier-ffd700?style=flat-square" alt="APIs" />
</p>

<p><i>🔍 A powerful, all-in-one OSINT reconnaissance tool with a cinematic hacker terminal UI.<br/>Built for bug bounty hunters, security researchers, and penetration testers.</i></p>

[🚀 Quick Start](#-quick-start) · [✨ Features](#-features) · [📸 Screenshots](#-screenshots) · [🏗️ Architecture](#️-architecture) · [🤝 Contributing](#-contributing)

</div>
https://osintthunt.vercel.app/
---

## 🎬 What is OSINTool?

**OSINTool** is a full-stack **Open Source Intelligence (OSINT)** web application that combines **9 domain investigation modules** and **2 user/email investigation modules** into a single, beautiful dashboard. It features a **Cyber Command Center** aesthetic with matrix rain animations, glassmorphism UI, and real-time scan progress.

> 💡 **No paid APIs needed** — all modules work with free-tier APIs and Python libraries.

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   Enter target ───► Scan 11 modules ───► View results        │
│                                                              │
│   📡 WHOIS  │  🌐 DNS  │  📍 GeoIP  │  🔒 SSL              │
│   🛡️ Headers │  🧩 Subdomains │  🖥️ Tech Stack             │
│   📄 Robots.txt │  📡 Port Scan │  🚨 Breach Check          │
│   🐙 GitHub Profile                                         │
│                                                              │
│   ───► Generate PDF Report ───► Copy any value with 1 click  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

### 🔎 Domain/IP Investigation (9 Modules)

| Module | Description | Source |
|:---:|---|---|
| 🌐 **WHOIS Lookup** | Registrar, creation/expiry dates, owner, name servers | `python-whois` |
| 📡 **DNS Records** | A, AAAA, MX, TXT, NS, CNAME, SOA records | `dnspython` |
| 📍 **IP Geolocation** | Country, city, ISP, coordinates + interactive map | `ip-api.com` |
| 🔒 **SSL Certificate** | Issuer, validity, SANs, serial number | Python `ssl` stdlib |
| 🛡️ **Security Headers** | CSP, HSTS, X-Frame-Options + score chart | `requests` |
| 🧩 **Subdomain Enum** | Wordlist-based subdomain brute-force (100+ entries) | `dnspython` |
| 🖥️ **Tech Stack** | Server, CMS, frameworks, analytics detection | Header/HTML fingerprinting |
| 📄 **Robots.txt** | Disallowed paths, sitemaps, interesting paths highlighted | `requests` |
| 📡 **Port Scanner** | Top 23 common ports (FTP, SSH, HTTP, MySQL, RDP, etc.) | Python `socket` |

### 👤 Username/Email Investigation (2 Modules)

| Module | Description | Source |
|:---:|---|---|
| 🚨 **Breach Check** | Email breach lookup via k-anonymity API | HaveIBeenPwned |
| 🐙 **GitHub Profile** | Avatar, bio, stats, repos, language chart | GitHub REST API |
| 🖼️ **Gravatar** | Profile image from email MD5 hash | Gravatar API |

### 🎨 Premium UI/UX

| Feature | Details |
|:---:|---|
| 🌧️ **Matrix Rain** | Animated canvas background with Japanese characters |
| 💎 **Glassmorphism** | Frosted glass cards with backdrop-blur |
| 📑 **Tab Navigation** | Switch between modules instantly — no scrolling needed |
| 📋 **Click-to-Copy** | Copy any IP, domain, hash, email with one click + toast |
| ⌨️ **Ctrl+K** | Keyboard shortcut to focus search from anywhere |
| 📜 **Scan History** | Last 15 scans saved in localStorage — click to re-run |
| 📊 **PDF Reports** | Generate comprehensive PDF with all findings |
| 🗺️ **Dark Map** | Leaflet map with inverted dark tiles |

---

## 📸 Screenshots

<div align="center">

### 🏠 Landing Page
> Matrix rain background · Hero search bar · Mode toggle

```
╔══════════════════════════════════════════════════════╗
║                                                      ║
║              ⚡ OSINT RECON ⚡                        ║
║                                                      ║
║     ┌──────────────────────────────┐  ┌────────┐     ║
║     │ 🔍 Enter domain or IP...    │  │ ⚡SCAN │     ║
║     └──────────────────────────────┘  └────────┘     ║
║                                                      ║
║          [ DOMAIN/IP ]  [ USER/EMAIL ]               ║
║                                                      ║
║     ⏱ Recent: google.com · example.com              ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
```

### 📊 Scan Results with Tab Navigation
> 9 modules · Tab filtering · Status badges · PDF export

```
╔══════════════════════════════════════════════════════╗
║  ALL │ WHOIS✓ │ DNS✓ │ GeoIP✓ │ SSL✓ │ Headers✓    ║
║  Subdomains✓ │ Tech✓ │ Robots✓ │ Ports✓ │ PDF📥     ║
╠══════════════════════════════════════════════════════╣
║                                                      ║
║  ● WHOIS LOOKUP                              ▾      ║
║  ─────────────────────────────────────────           ║
║  Domain        GOOGLE.COM                    📋      ║
║  Registrar     MarkMonitor, Inc.                     ║
║  Created       Sep 15, 1997                          ║
║  Expires       Sep 14, 2028                          ║
║  Organization  Google LLC                    📋      ║
║                                                      ║
║  ● DNS RECORDS  [21 records]                 ▾      ║
║  ─────────────────────────────────────────           ║
║  A (1)     142.251.222.78                    📋      ║
║  AAAA (1)  2404:6800:4009:803::200e          📋      ║
║  MX (1)    [10] smtp.google.com.             📋      ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
```

</div>

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Frontend["🖥️ Frontend — React + Vite + Tailwind"]
        A[App.jsx] --> B[MatrixBackground]
        A --> C[HeroInput + Tabs]
        A --> D[11 Result Components]
        A --> E[PDF Report Generator]
        A --> F[Toast + Copy System]
    end

    subgraph Backend["⚙️ Backend — Python Flask"]
        G["/api/whois"] --> H[python-whois]
        I["/api/dns"] --> J[dnspython]
        K["/api/geoip"] --> L[ip-api.com]
        M["/api/ssl"] --> N[ssl stdlib]
        O["/api/headers"] --> P[requests]
        Q["/api/subdomains"] --> R[wordlist brute]
        S["/api/techstack"] --> T[header fingerprint]
        U["/api/robots"] --> V[robots.txt parse]
        W["/api/portscan"] --> X[socket scan]
        Y["/api/breach"] --> Z[HIBP API]
        AA["/api/github"] --> AB[GitHub API]
    end

    Frontend -->|HTTP Proxy| Backend

    style Frontend fill:#0a1018,stroke:#00ff41,color:#00ff41
    style Backend fill:#0a1018,stroke:#0abdc6,color:#0abdc6
```

### 📁 Project Structure

```
osint/
├── backend/
│   ├── app.py              # Flask API — 11 endpoints
│   ├── requirements.txt    # Python dependencies
│   ├── wordlist.txt        # Subdomain wordlist (100+ entries)
│   └── venv/               # Python virtual environment
│
├── frontend/
│   ├── index.html          # Entry HTML with SEO meta
│   ├── vite.config.js      # Vite + Tailwind + API proxy
│   ├── public/
│   │   └── favicon.svg     # Terminal-style SVG icon
│   └── src/
│       ├── main.jsx        # App entry + ToastProvider
│       ├── App.jsx         # Main layout + scan logic
│       ├── api.js          # API client (11 functions)
│       ├── index.css       # Cyber Command Center theme
│       └── components/
│           ├── MatrixBackground.jsx   # Animated canvas rain
│           ├── ToastNotification.jsx  # Toast context system
│           ├── CopyButton.jsx         # Click-to-copy + CopyWrap
│           ├── ScanHistory.jsx        # localStorage history
│           ├── ResultCard.jsx         # Glassmorphism collapsible
│           ├── LoadingTerminal.jsx    # Typewriter loading
│           ├── ReportButton.jsx       # jsPDF report generator
│           ├── Footer.jsx             # Social links
│           ├── WhoisResult.jsx        # WHOIS data table
│           ├── DNSResult.jsx          # DNS records display
│           ├── GeoMap.jsx             # Leaflet dark map
│           ├── SSLResult.jsx          # SSL certificate details
│           ├── SubdomainResult.jsx    # Subdomain enumeration
│           ├── HeadersResult.jsx      # Security headers + chart
│           ├── TechStackResult.jsx    # Tech detection display
│           ├── RobotsResult.jsx       # Robots.txt parser
│           ├── PortScanResult.jsx     # Port scan results
│           ├── BreachResult.jsx       # Email breach check
│           ├── GitHubProfile.jsx      # GitHub user card
│           └── GravatarCard.jsx       # Gravatar image
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10
- **npm** ≥ 9

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Rahulkohlii/OSINTool.git
cd OSINTool
```

### 2️⃣ Setup Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Linux/Mac
# venv\Scripts\activate         # Windows

pip install -r requirements.txt
python app.py
```

> 🟢 Backend running at `http://localhost:5000`

### 3️⃣ Setup Frontend

```bash
# Open a new terminal
cd frontend
npm install
npm run dev
```

> 🟢 Frontend running at `http://localhost:5173`

### 4️⃣ Start Scanning! 🎯

Open `http://localhost:5173` in your browser and enter a target domain.

---

## 🔧 API Endpoints

| Endpoint | Method | Body | Description |
|---|:---:|---|---|
| `/api/whois` | POST | `{ "domain": "example.com" }` | WHOIS lookup |
| `/api/dns` | POST | `{ "domain": "example.com" }` | DNS records (A, MX, TXT, NS...) |
| `/api/geoip` | POST | `{ "target": "example.com" }` | IP geolocation + coordinates |
| `/api/ssl` | POST | `{ "domain": "example.com" }` | SSL certificate details |
| `/api/headers` | POST | `{ "domain": "example.com" }` | Security headers analysis |
| `/api/subdomains` | POST | `{ "domain": "example.com" }` | Subdomain enumeration |
| `/api/techstack` | POST | `{ "domain": "example.com" }` | Technology fingerprinting |
| `/api/robots` | POST | `{ "domain": "example.com" }` | Robots.txt & sitemap parser |
| `/api/portscan` | POST | `{ "target": "example.com" }` | Common ports TCP scan |
| `/api/breach` | POST | `{ "email": "user@email.com" }` | Email breach check (HIBP) |
| `/api/github` | POST | `{ "username": "octocat" }` | GitHub profile + repos |
| `/api/health` | GET | — | Health check |

---

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="50%">

### Frontend
| Technology | Purpose |
|:---:|---|
| ⚛️ React 19 | UI framework |
| 🎨 Tailwind CSS 4 | Styling |
| ⚡ Vite 8 | Build tool |
| 🗺️ Leaflet | Interactive maps |
| 📊 Recharts | Data visualization |
| 📄 jsPDF | PDF report generation |
| 🔣 MD5 | Gravatar hashing |
| 🎭 React Icons | Icon library |

</td>
<td align="center" width="50%">

### Backend
| Technology | Purpose |
|:---:|---|
| 🐍 Python 3.13 | Runtime |
| 🌶️ Flask 3.1 | Web framework |
| 🔍 python-whois | WHOIS lookups |
| 📡 dnspython | DNS resolution |
| 🌐 requests | HTTP client |
| 🔒 ssl (stdlib) | SSL inspection |
| 🔌 socket (stdlib) | Port scanning |
| 🚀 gunicorn | Production server |

</td>
</tr>
</table>

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|:---:|---|
| `Ctrl + K` | Focus the search input |
| `Enter` | Start scan |
| Click any `📋` | Copy value to clipboard |

---

## 🌐 Environment Variables (Optional)

```bash
# For full HaveIBeenPwned breach details (paid API key)
export HIBP_API_KEY=your_api_key_here

# For higher GitHub API rate limits
export GITHUB_TOKEN=your_github_token_here
```

> ⚠️ These are **optional**. The tool works without them using free-tier access.

---

## 🔒 Disclaimer

> **⚠️ This tool is for educational and authorized security testing purposes only.**
>
> - Only scan domains and systems you own or have explicit permission to test.
> - Unauthorized scanning may violate laws in your jurisdiction.
> - The developer is not responsible for any misuse of this tool.
> - Always follow responsible disclosure practices.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit changes (`git commit -m 'Add amazing feature'`)
4. 📤 Push to branch (`git push origin feature/amazing-feature`)
5. 📝 Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

### 🌟 Star this repo if you find it useful! 🌟

<p>
  <a href="https://github.com/Rahulkohlii">
    <img src="https://img.shields.io/badge/GitHub-Rahulkohlii-00ff41?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/rahul-kohli-5886b3381/">
    <img src="https://img.shields.io/badge/LinkedIn-Rahul_Kohli-0abdc6?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

<br />

```
 ╔══════════════════════════════════════════════════════╗
 ║                                                      ║
 ║   Built with 💚 by Rahul Kohli                       ║
 ║                                                      ║
 ║   "The quieter you become,                           ║
 ║    the more you are able to hear." — Kali Linux      ║
 ║                                                      ║
 ╚══════════════════════════════════════════════════════╝
```

</div>
