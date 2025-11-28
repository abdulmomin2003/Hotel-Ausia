"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Hotel Ausia</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">{user.email}</span>
              <button
                onClick={handleSignOut}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Management Dashboard
          </h2>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Link
              href="/dashboard/room-sales"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-blue-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Daily Room Sales
              </h3>
              <p className="text-gray-600 text-sm">
                Enter and manage daily room revenue data
              </p>
            </Link>

            <Link
              href="/dashboard/financials"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-green-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sales & Expenses
              </h3>
              <p className="text-gray-600 text-sm">
                Track daily sales, expenses, and balance
              </p>
            </Link>

            <Link
              href="/dashboard/guests"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-purple-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Guest Entries
              </h3>
              <p className="text-gray-600 text-sm">
                Add guest information for police portal
              </p>
            </Link>

            <Link
              href="/dashboard/analytics"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-yellow-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Analytics
              </h3>
              <p className="text-gray-600 text-sm">
                View monthly comparisons and reports
              </p>
            </Link>

            <Link
              href="/dashboard/police-portal"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-red-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Police Portal
              </h3>
              <p className="text-gray-600 text-sm">
                Manage automated submissions to HotelEye
              </p>
            </Link>

            <Link
              href="/dashboard/settings"
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-gray-500"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Settings
              </h3>
              <p className="text-gray-600 text-sm">
                Configure portal credentials and preferences
              </p>
            </Link>
          </div>

          {/* Recent Activity Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activity
            </h3>
            <p className="text-gray-600">
              Activity tracking will be implemented soon...
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

