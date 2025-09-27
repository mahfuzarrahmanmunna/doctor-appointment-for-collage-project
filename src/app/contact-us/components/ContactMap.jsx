// "use client";

// import React from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// // Fix Leaflet marker icon issue
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//     iconRetinaUrl:
//         "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
//     iconUrl:
//         "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
//     shadowUrl:
//         "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
// });

// export default function ContactMap() {
//     return (
//         <MapContainer
//             center={[25.751003, 89.239961]}
//             zoom={17}
//             scrollWheelZoom={false}
//             className="w-full h-[450px] rounded-2xl z-10"
//         >
//             <TileLayer
//                 url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
//                 attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//             />
//             <Marker position={[25.751003, 89.239961]}>
//                 <Popup className="text-center">
//                     <span className="font-semibold">Rangpur Medical College</span> <br />
//                     Rangpur, Bangladesh
//                 </Popup>
//             </Marker>
//         </MapContainer>
//     );
// }
