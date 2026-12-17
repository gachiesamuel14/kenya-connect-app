export default function Login() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full border p-3 rounded-lg" required />
        <input type="password" placeholder="Password" className="w-full border p-3 rounded-lg" required />
        <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold">Login</button>
      </form>
      <p className="text-center mt-4">No account? <a href="/signup" className="text-orange-600">Sign up</a></p>
    </div>
  );
}
