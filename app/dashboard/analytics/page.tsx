"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

export default function AnalyticsPage() {
  const [year, setYear] = useState(new Date().getFullYear());

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // TODO: Fetch real data from Firebase
  const monthlyData = months.map((month, index) => ({
    month,
    sales: 0,
    expenses: 0,
    netIncome: 0,
  }));

  return (
    <DashboardLayout title="Analytics Dashboard">
      <div className="space-y-6">
        {/* Year Selector */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Monthly Comparison - {year}
            </h2>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {[2024, 2025, 2026, 2027, 2028].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Monthly Comparison Table */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Earnings vs Expenses</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-sm font-semibold text-left">
                    Month
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-sm font-semibold text-right">
                    Sales (PKR)
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-sm font-semibold text-right">
                    Expenses (PKR)
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-sm font-semibold text-right">
                    Net Income (PKR)
                  </th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((data, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 text-sm font-medium">
                      {data.month}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                      {data.sales.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                      {data.expenses.toLocaleString()}
                    </td>
                    <td
                      className={`border border-gray-300 px-4 py-2 text-sm text-right font-semibold ${
                        data.netIncome >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {data.netIncome.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-100 font-bold">
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    TOTAL
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                    {monthlyData
                      .reduce((sum, d) => sum + d.sales, 0)
                      .toLocaleString()}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                    {monthlyData
                      .reduce((sum, d) => sum + d.expenses, 0)
                      .toLocaleString()}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                    {monthlyData
                      .reduce((sum, d) => sum + d.netIncome, 0)
                      .toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">
              Total Revenue (YTD)
            </h4>
            <p className="text-3xl font-bold text-green-600">
              PKR{" "}
              {monthlyData
                .reduce((sum, d) => sum + d.sales, 0)
                .toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">
              Total Expenses (YTD)
            </h4>
            <p className="text-3xl font-bold text-red-600">
              PKR{" "}
              {monthlyData
                .reduce((sum, d) => sum + d.expenses, 0)
                .toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">
              Net Income (YTD)
            </h4>
            <p className="text-3xl font-bold text-blue-600">
              PKR{" "}
              {monthlyData
                .reduce((sum, d) => sum + d.netIncome, 0)
                .toLocaleString()}
            </p>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Visual Charts</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded border-2 border-dashed border-gray-300">
            <p className="text-gray-500">
              Charts and visualizations will be implemented here (Chart.js or
              Recharts)
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

