import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Property Manager",
  description: "Homestay & City Management Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg p-6 space-y-4">
          <h1 className="text-2xl font-bold mb-6">🏡 PropertyManager</h1>
          <nav className="flex flex-col space-y-2">
            <Link href="/" className="hover:text-blue-600">
              📊 Dashboard
            </Link>
            <Link href="/cities" className="hover:text-blue-600">
              🏙️ Cities
            </Link>
            <Link href="/homestays" className="hover:text-blue-600">
              🏠 Homestays
            </Link>
            <Link href="/reports" className="hover:text-blue-600">
              📑 Reports
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}
