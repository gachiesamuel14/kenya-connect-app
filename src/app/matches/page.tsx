import Link from "next/link";

export default function Matches() {
  const matches = [
    { name: "Amina Wanjiku", county: "Nairobi", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
    { name: "Brian Otieno", county: "Mombasa", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Matches</h1>
      <div className="grid gap-4">
        {matches.map((m) => (
          <div key={m.name} className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
            <img src={m.photo} alt={m.name} className="w-16 h-16 rounded-full object-cover" />
            <div className="flex-1">
              <h3 className="font-bold">{m.name}</h3>
              <p className="text-sm text-gray-500">{m.county}</p>
            </div>
            <Link href="/chat" className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm">Chat</Link>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-yellow-50 p-4 rounded-lg">
        <h3 className="font-bold">Safety First</h3>
        <p>Report any suspicious profiles. Never share personal info too soon. Meet in public places.</p>
        <button className="mt-2 text-red-600 underline">Report a User</button>
      </div>
    </div>
  );
}
