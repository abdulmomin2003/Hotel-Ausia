import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8">
          Hotel Ausia Management System
        </h1>
        <p className="text-center text-lg mb-12 text-gray-600">
          Streamline your hotel operations with automated data entry, analytics,
          and police portal integration
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/login"
            className="p-6 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">Login →</h2>
            <p className="text-gray-600">Access the management portal</p>
          </Link>

          <div className="p-6 border border-gray-300 rounded-lg opacity-50 cursor-not-allowed">
            <h2 className="text-2xl font-semibold mb-2">Dashboard</h2>
            <p className="text-gray-600">
              View analytics and reports (Coming soon)
            </p>
          </div>

          <div className="p-6 border border-gray-300 rounded-lg opacity-50 cursor-not-allowed">
            <h2 className="text-2xl font-semibold mb-2">Data Entry</h2>
            <p className="text-gray-600">
              Daily room sales and guest entries (Coming soon)
            </p>
          </div>

          <div className="p-6 border border-gray-300 rounded-lg opacity-50 cursor-not-allowed">
            <h2 className="text-2xl font-semibold mb-2">Police Portal</h2>
            <p className="text-gray-600">
              Automated submission to HotelEye (Coming soon)
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

