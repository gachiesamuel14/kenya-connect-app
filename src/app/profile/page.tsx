"use client";

import { useState } from "react";

export default function Profile() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    bio: "",
    county: "Nairobi",
    interests: "",
    tribe: "",
    religion: "",
  });

  const counties = ["Nairobi", "Mombasa", "Kisumu", "Kiambu", "Nakuru", "Eldoret", "Thika", "Machakos"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile saved! (Demo - would upload to backend)");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6">Your Profile</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold">Name</label>
          <input className="w-full border p-3 rounded-lg" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
        </div>
        <div>
          <label className="block font-semibold">Age</label>
          <input type="number" className="w-full border p-3 rounded-lg" value={form.age} onChange={(e) => setForm({...form, age: e.target.value})} required />
        </div>
        <div>
          <label className="block font-semibold">County</label>
          <select className="w-full border p-3 rounded-lg" value={form.county} onChange={(e) => setForm({...form, county: e.target.value})}>
            {counties.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-semibold">Bio</label>
          <textarea className="w-full border p-3 rounded-lg" rows={3} value={form.bio} onChange={(e) => setForm({...form, bio: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Interests (comma separated)</label>
          <input className="w-full border p-3 rounded-lg" value={form.interests} onChange={(e) => setForm({...form, interests: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold">Tribe (optional)</label>
            <input className="w-full border p-3 rounded-lg" value={form.tribe} onChange={(e) => setForm({...form, tribe: e.target.value})} />
          </div>
          <div>
            <label className="block font-semibold">Religion</label>
            <input className="w-full border p-3 rounded-lg" value={form.religion} onChange={(e) => setForm({...form, religion: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block font-semibold">Photo Upload (demo)</label>
          <input type="file" className="w-full border p-3 rounded-lg" accept="image/*" />
        </div>
        <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700">Save Profile</button>
      </form>
    </div>
  );
}
