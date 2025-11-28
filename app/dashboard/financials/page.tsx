"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";

interface FinancialEntry {
  date: string;
  day: string;
  sale: number;
  expense: number;
  balance: number;
}

export default function FinancialsPage() {
  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [entries, setEntries] = useState<FinancialEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const monthNames = [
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

  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // Initialize entries for the month
  useEffect(() => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const initialEntries: FinancialEntry[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month - 1, day);
      const dateStr = `${month}/${day}/${year}`;
      const dayName = dayNames[date.getDay()];

      initialEntries.push({
        date: dateStr,
        day: dayName,
        sale: 0,
        expense: 0,
        balance: 0,
      });
    }

    setEntries(initialEntries);
  }, [month, year]);

  const handleValueChange = (
    index: number,
    field: "sale" | "expense",
    value: string
  ) => {
    const numValue = parseFloat(value) || 0;
    setEntries((prev) => {
      const newEntries = [...prev];
      newEntries[index] = {
        ...newEntries[index],
        [field]: numValue,
        balance:
          field === "sale"
            ? numValue - newEntries[index].expense
            : newEntries[index].sale - numValue,
      };
      return newEntries;
    });
  };

  const calculateTotals = () => {
    return entries.reduce(
      (acc, entry) => ({
        sale: acc.sale + entry.sale,
        expense: acc.expense + entry.expense,
        balance: acc.balance + entry.balance,
      }),
      { sale: 0, expense: 0, balance: 0 }
    );
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // TODO: Save to Firebase
      console.log("Saving financial data:", { year, month, entries });
      alert("Data saved successfully!");
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Failed to save data");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    // TODO: Implement Excel export
    alert("Excel export coming soon!");
  };

  const totals = calculateTotals();

  return (
    <DashboardLayout title="Daily Sales & Expenses">
      <div className="bg-white rounded-lg shadow p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            HOTEL AUSIA I/8-4 FAIZABAD ISLAMABAD PAKISTAN
          </h2>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Month
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(parseInt(e.target.value))}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {monthNames.map((name, index) => (
                  <option key={index} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year
              </label>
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
          <div className="flex space-x-3">
            <button
              onClick={handleExport}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Export to Excel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Data"}
            </button>
          </div>
        </div>

        {/* Financial Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-sm font-semibold">
                  DATE
                </th>
                <th className="border border-gray-300 px-4 py-2 text-sm font-semibold">
                  DAY
                </th>
                <th className="border border-gray-300 px-4 py-2 text-sm font-semibold">
                  SALE
                </th>
                <th className="border border-gray-300 px-4 py-2 text-sm font-semibold">
                  EXPENSE
                </th>
                <th className="border border-gray-300 px-4 py-2 text-sm font-semibold">
                  BALANCE
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    {entry.date}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    {entry.day}
                  </td>
                  <td className="border border-gray-300 p-0">
                    <input
                      type="number"
                      value={entry.sale || ""}
                      onChange={(e) =>
                        handleValueChange(index, "sale", e.target.value)
                      }
                      className="w-full px-4 py-2 text-sm text-right border-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="0"
                    />
                  </td>
                  <td className="border border-gray-300 p-0">
                    <input
                      type="number"
                      value={entry.expense || ""}
                      onChange={(e) =>
                        handleValueChange(index, "expense", e.target.value)
                      }
                      className="w-full px-4 py-2 text-sm text-right border-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="0"
                    />
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-right font-medium">
                    {entry.balance.toFixed(2)}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-bold">
                <td
                  colSpan={2}
                  className="border border-gray-300 px-4 py-2 text-sm text-center"
                >
                  TOTAL
                </td>
                <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                  {totals.sale.toFixed(2)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                  {totals.expense.toFixed(2)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-sm text-right">
                  {totals.balance.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

