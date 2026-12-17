export default function Signup() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Create Account</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full border p-3 rounded-lg" required />
        <input type="email" placeholder="Email" className="w-full border p-3 rounded-lg" required />
        <input type="password" placeholder="Password" className="w-full border p-3 rounded-lg" required />
        <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold">Sign Up</button>
      </form>
      <p className="text-center mt-4 text-sm text-gray-500">By signing up, you agree to our safety guidelines.</p>
    </div>
  );
}
