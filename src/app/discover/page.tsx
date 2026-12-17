"use client";

import { useState, useEffect } from "react";
import { mockUsers } from "@/lib/mockUsers";

export default function Discover() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [liked, setLiked] = useState<number[]>([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => console.log("Location denied, using mock")
      );
    }
  }, []);

  const user = mockUsers[currentIndex];

  const handleLike = () => {
    setLiked([...liked, user.id]);
    setCurrentIndex((prev) => (prev + 1) % mockUsers.length);
    alert(`You liked ${user.name}! (Demo match)`);
  };

  const handlePass = () => {
    setCurrentIndex((prev) => (prev + 1) % mockUsers.length);
  };

  if (!user) return <div>No more users nearby.</div>;

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">Discover Nearby</h1>
      {location && <p className="text-center text-sm text-gray-500 mb-4">Your location: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</p>}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <img src={user.photo} alt={user.name} className="w-full h-96 object-cover" />
        <div className="p-6">
          <h2 className="text-2xl font-bold">{user.name}, {user.age}</h2>
          <p className="text-orange-600 font-semibold">{user.county} County</p>
          <p className="mt-2 text-gray-700">{user.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {user.interests.map((i) => (
              <span key={i} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">{i}</span>
            ))}
          </div>
          <p className="mt-2 text-sm text-gray-500">Tribe: {user.tribe} | Religion: {user.religion}</p>
        </div>
      </div>
      <div className="flex justify-center gap-8 mt-6">
        <button onClick={handlePass} className="bg-gray-200 w-16 h-16 rounded-full text-2xl hover:bg-gray-300">✕</button>
        <button onClick={handleLike} className="bg-orange-600 text-white w-16 h-16 rounded-full text-2xl hover:bg-orange-700">♥</button>
      </div>
      <p className="text-center mt-4 text-sm">Liked: {liked.length} profiles</p>
    </div>
  );
}
