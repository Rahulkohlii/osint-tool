const API_BASE = '/api';

async function apiRequest(endpoint, body) {
  const resp = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await resp.json();
  if (!resp.ok || data.error) {
    throw new Error(data.error || `Request failed: ${resp.status}`);
  }
  return data.data;
}

export const fetchWhois = (domain) => apiRequest('/whois', { domain });
export const fetchDNS = (domain) => apiRequest('/dns', { domain });
export const fetchGeoIP = (target) => apiRequest('/geoip', { target });
export const fetchSSL = (domain) => apiRequest('/ssl', { domain });
export const fetchSubdomains = (domain) => apiRequest('/subdomains', { domain });
export const fetchHeaders = (domain) => apiRequest('/headers', { domain });
export const fetchBreach = (email) => apiRequest('/breach', { email });
export const fetchGitHub = (username) => apiRequest('/github', { username });
export const fetchTechStack = (domain) => apiRequest('/techstack', { domain });
export const fetchRobots = (domain) => apiRequest('/robots', { domain });
export const fetchPortScan = (target) => apiRequest('/portscan', { target });
