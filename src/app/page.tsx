"use client";

import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  age: number;
  bio: string;
  county: string;
  tribe: string;
  interests: string[];
  photo: string;
  lat: number;
  lng: number;
  religion?: string;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: "Amina Wanjiku",
    age: 26,
    bio: "Love hiking in Karura and good coffee in Westlands. Looking for genuine connection.",
    county: "Nairobi",
    tribe: "Kikuyu",
    interests: ["Hiking", "Coffee", "Travel"],
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    lat: -1.2921,
    lng: 36.8219,
    religion: "Christian",
  },
  {
    id: 2,
    name: "Brian Otieno",
    age: 29,
    bio: "Software engineer by day, football fan by night. Mombasa born and raised.",
    county: "Mombasa",
    tribe: "Luo",
    interests: ["Football", "Tech", "Beach"],
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    lat: -4.0435,
    lng: 39.6682,
  },
  {
    id: 3,
    name: "Faith Cherono",
    age: 24,
    bio: "University student in Kisumu. Passionate about music and community work.",
    county: "Kisumu",
    tribe: "Kalenjin",
    interests: ["Music", "Volunteering", "Reading"],
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    lat: -0.0917,
    lng: 34.7680,
  },
  {
    id: 4,
    name: "Kevin Mwangi",
    age: 31,
    bio: "Entrepreneur in Kiambu. Building something meaningful. Let's connect!",
    county: "Kiambu",
    tribe: "Kikuyu",
    interests: ["Business", "Fitness", "Cooking"],
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    lat: -1.1714,
    lng: 36.8356,
  },
];

function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          // Fallback to Nairobi
          setLocation({ lat: -1.2921, lng: 36.8219 });
          setError("Location permission denied. Using Nairobi as default.");
        }
      );
    } else {
      setLocation({ lat: -1.2921, lng: 36.8219 });
      setError("Geolocation not supported. Using Nairobi.");
    }
  }, []);

  const currentUser = mockUsers[currentIndex];
  const distance = location && currentUser
    ? haversine(location.lat, location.lng, currentUser.lat, currentUser.lng).toFixed(1)
    : null;

  const handleLike = () => {
    if (currentUser) {
      setMatches([...matches, currentUser]);
    }
    nextCard();
  };

  const handlePass = () => {
    nextCard();
  };

  const nextCard = () => {
    if (currentIndex < mockUsers.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop for demo
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-purple-800 mb-2">Pendo Mtaani</h1>
      <p className="text-lg text-gray-700 mb-6">Connect with people near you in Kenya</p>
      {error && <p className="text-orange-600 mb-4">{error}</p>}
      {location && <p className="text-sm text-gray-500 mb-4">Your location: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</p>}

      {currentUser ? (
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
          <img
            src={currentUser.photo}
            alt={currentUser.name}
            className="w-full h-80 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold">{currentUser.name}, {currentUser.age}</h2>
            <p className="text-gray-600">{currentUser.county} • {currentUser.tribe}</p>
            {distance && <p className="text-purple-600 font-medium">{distance} km away</p>}
            <p className="mt-2 text-gray-800">{currentUser.bio}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {currentUser.interests.map((int) => (
                <span key={int} className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm">
                  {int}
                </span>
              ))}
            </div>
            <div className="flex justify-around mt-6">
              <button
                onClick={handlePass}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-8 rounded-full"
              >
                Pass
              </button>
              <button
                onClick={handleLike}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full"
              >
                Like
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p>No more profiles for now. Check back later!</p>
      )}

      {matches.length > 0 && (
        <div className="mt-8 bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">Your Matches ({matches.length})</h3>
          <ul className="mt-2">
            {matches.map((m) => (
              <li key={m.id}>{m.name} from {m.county}</li>
            ))}
          </ul>
        </div>
      )}

      <footer className="mt-8 text-sm text-gray-500">
        Demo MVP • Filters by county, tribe, interests coming soon • Safety first
      </footer>
    </div>
  );
}
