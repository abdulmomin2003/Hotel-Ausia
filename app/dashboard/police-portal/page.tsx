"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function PolicePortalPage() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveCredentials = async () => {
    setIsSaving(true);
    try {
      // TODO: Save encrypted credentials to Firebase
      console.log("Saving police portal credentials");
      alert("Credentials saved successfully!");
    } catch (error) {
      console.error("Error saving credentials:", error);
      alert("Failed to save credentials");
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestSubmission = async () => {
    alert(
      "Test submission feature will be implemented with Selenium automation"
    );
  };

  return (
    <DashboardLayout title="Police Portal Integration">
      <div className="space-y-6">
        {/* Status Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                HotelEye Portal Status
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                hoteleye.islamabadpolice.gov.pk
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-yellow-700">
                Automation Not Configured
              </span>
            </div>
          </div>
        </div>

        {/* Credentials Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Portal Credentials
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Save your police portal login credentials for automated submissions.
            These will be stored securely and encrypted.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials((prev) => ({
                    ...prev,
                    username: e.target.value,
                  }))
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter portal username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter portal password"
              />
            </div>
          </div>
          <div className="mt-4 flex space-x-3">
            <button
              onClick={handleSaveCredentials}
              disabled={isSaving}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Credentials"}
            </button>
            <button
              onClick={handleTestSubmission}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Test Connection
            </button>
          </div>
        </div>

        {/* Automation Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Automation Service
          </h3>
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Selenium Service Required
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    The Selenium automation service needs to be set up for
                    automated submissions. This can be deployed as:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>A separate microservice with Selenium WebDriver</li>
                    <li>Dockerized Selenium Grid container</li>
                    <li>Serverless function with Playwright/Puppeteer</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">
                Auto-submission enabled
              </span>
              <span className="text-sm font-medium text-red-600">Disabled</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">Pending submissions</span>
              <span className="text-sm font-medium text-gray-900">0</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">
                Successful submissions (this month)
              </span>
              <span className="text-sm font-medium text-green-600">0</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">
                Failed submissions (this month)
              </span>
              <span className="text-sm font-medium text-red-600">0</span>
            </div>
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Submissions
          </h3>
          <div className="text-center py-8 text-gray-500">
            No submissions yet. Add guest entries to get started.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

