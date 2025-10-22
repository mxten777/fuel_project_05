import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, { Icon } from 'leaflet';
// leaflet CSS import for Vite/CRA
import 'leaflet/dist/leaflet.css';

const defaultPosition = { lat: 37.5665, lng: 126.9780 }; // 서울 시청

const gasStations = [
  { id: '1', name: 'SK주유소', position: { lat: 37.567, lng: 126.9785 } },
  { id: '2', name: 'GS칼텍스', position: { lat: 37.565, lng: 126.977 } },
];

const userIcon: Icon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/64/64113.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const stationIcon: Icon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/252/252025.png',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
});

const MapPage = () => {
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => setUserPosition(null)
      );
    }
  }, []);

  return (
    <div className="h-[calc(100vh-56px)] sm:h-screen px-2 sm:px-0 pt-3 sm:pt-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">지도</h1>
      <div className="h-72 sm:h-96 rounded-lg overflow-hidden">
        <MapContainer
          center={userPosition || defaultPosition}
          zoom={14}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {userPosition && (
            <Marker position={userPosition} icon={userIcon as Icon}>
              <Popup>내 위치</Popup>
            </Marker>
          )}
          {gasStations.map((station) => (
            <Marker key={station.id} position={station.position} icon={stationIcon as Icon}>
              <Popup>{station.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapPage;