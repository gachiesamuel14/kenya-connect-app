import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold text-orange-700 mb-4">Find Your Match in Kenya ❤️</h1>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
        Location-based matchmaking for Kenyans. Connect with people near you in Nairobi, Mombasa, Kisumu, Kiambu, and across the country.
      </p>
      <div className="flex justify-center gap-4 mb-12">
        <Link href="/discover" className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition">
          Start Discovering
        </Link>
        <Link href="/signup" className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-50">
          Create Profile
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-2">📍 Location Based</h3>
          <p>See people near you using GPS. Filter by county, distance, or town.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-2">👥 Local Vibes</h3>
          <p>Match by tribe, religion, interests, lifestyle. Student, professional, or church mode.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-2">💬 Chat & Connect</h3>
          <p>Swipe, like, match, and chat securely. Report system for safety.</p>
        </div>
      </div>
    </div>
  );
}
