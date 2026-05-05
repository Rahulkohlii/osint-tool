import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiMapPin } from 'react-icons/fi';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const greenIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
});

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => { if (center) map.flyTo(center, 10, { duration: 1.5 }); }, [center, map]);
  return null;
}

export default function GeoMap({ data }) {
  if (!data) return null;
  const position = [data.lat || 0, data.lon || 0];

  const fields = [
    { label: 'IP', value: data.query || data.resolved_ip, copy: true },
    { label: 'Country', value: `${data.country} (${data.countryCode})` },
    { label: 'Region', value: data.regionName },
    { label: 'City', value: data.city },
    { label: 'ZIP', value: data.zip },
    { label: 'Timezone', value: data.timezone },
    { label: 'ISP', value: data.isp, copy: true },
    { label: 'Organization', value: data.org, copy: true },
    { label: 'AS', value: data.as, copy: true },
    { label: 'Coordinates', value: `${data.lat}, ${data.lon}`, copy: true },
  ].filter(f => f.value);

  return (
    <ResultCard title="IP Geolocation" icon={<FiMapPin />} status="success">
      <div className="space-y-4">
        <div className="h-56 rounded-lg overflow-hidden border border-[var(--border-glow)]">
          <MapContainer center={position} zoom={4} style={{ height: '100%', width: '100%' }} zoomControl={true}>
            <TileLayer attribution='&copy; OSM' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={position} icon={greenIcon}>
              <Popup>
                <div style={{ color: '#000', fontFamily: 'monospace', fontSize: '11px' }}>
                  <strong>{data.query || data.resolved_ip}</strong><br />{data.city}, {data.country}<br />{data.isp}
                </div>
              </Popup>
            </Marker>
            <MapUpdater center={position} />
          </MapContainer>
        </div>
        <table className="data-table">
          <tbody>
            {fields.map(({ label, value, copy }) => (
              <tr key={label}>
                <td className="!text-[var(--text-cyan)] !w-28 whitespace-nowrap text-[11px]">{label}</td>
                <td>{copy ? <CopyWrap text={String(value)} label={label}>{value}</CopyWrap> : value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ResultCard>
  );
}
