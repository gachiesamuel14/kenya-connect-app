import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kenya Connect - Find Love Near You",
  description: "Location-based dating app for Kenyans. Connect with people in your county, town, and nearby.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-orange-50 to-red-50 min-h-screen`}>
        <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <a href="/" className="text-2xl font-bold text-orange-600">🇰🇪 Kenya Connect</a>
              <div className="space-x-4">
                <a href="/discover" className="text-gray-700 hover:text-orange-600">Discover</a>
                <a href="/matches" className="text-gray-700 hover:text-orange-600">Matches</a>
                <a href="/profile" className="text-gray-700 hover:text-orange-600">Profile</a>
                <a href="/login" className="bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700">Login</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-white/50 mt-12 py-6 text-center text-gray-600">
          <p>© 2026 Kenya Connect. Made with ❤️ for Kenyans. Future M-Pesa support.</p>
        </footer>
      </body>
    </html>
  );
}
