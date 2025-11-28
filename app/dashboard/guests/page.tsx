"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import GuestForm from "@/components/GuestForm";
import { GuestData } from "@/lib/types";

export default function GuestsPage() {
  const [guests, setGuests] = useState<GuestData[]>([]);
  const [showForm, setShowForm] = useState(false);

  const handleGuestSubmit = async (guest: GuestData) => {
    try {
      // TODO: Save to Firebase
      console.log("Saving guest:", guest);
      setGuests((prev) => [...prev, guest]);
      setShowForm(false);
      alert("Guest entry saved successfully!");
    } catch (error) {
      console.error("Error saving guest:", error);
      alert("Failed to save guest entry");
    }
  };

  return (
    <DashboardLayout title="Guest Entries">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <p className="text-gray-600">
            Enter guest information for police portal submission
          </p>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            {showForm ? "Cancel" : "Add New Guest"}
          </button>
        </div>

        {/* Guest Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">New Guest Entry</h2>
            <GuestForm
              onSubmit={handleGuestSubmit}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Guest List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Recent Guest Entries</h2>
          </div>
          <div className="p-6">
            {guests.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No guest entries yet. Click "Add New Guest" to get started.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CNIC
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Room
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Check-in
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {guests.map((guest, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {guest.cnic}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {guest.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {guest.roomNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {guest.checkInDate} {guest.checkInTime}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              guest.policeSubmissionStatus === "submitted"
                                ? "bg-green-100 text-green-800"
                                : guest.policeSubmissionStatus === "failed"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {guest.policeSubmissionStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-primary-600 hover:text-primary-900 mr-3">
                            View
                          </button>
                          <button className="text-green-600 hover:text-green-900">
                            Submit to Police
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

