import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

const defaultIcon = icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

type StudioMapProps = {
  location: {
    lat: number;
    lng: number;
    address: string;
  };
};

export function StudioMap({ location }: StudioMapProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h2 className="text-xl font-semibold mb-4">Location</h2>
      <div className="h-[400px] rounded-lg overflow-hidden">
        <MapContainer
          center={[location.lat, location.lng]}
          zoom={15}
          className="h-full w-full"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[location.lat, location.lng]} icon={defaultIcon}>
            <Popup>{location.address}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}