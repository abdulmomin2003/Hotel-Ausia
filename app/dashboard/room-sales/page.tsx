"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { ROOM_NUMBERS } from "@/lib/constants/rooms";

interface RoomSalesData {
  [roomNumber: string]: {
    [day: number]: number;
  };
}

export default function RoomSalesPage() {
  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [salesData, setSalesData] = useState<RoomSalesData>({});
  const [loading, setLoading] = useState(false);

  const daysInMonth = new Date(year, month, 0).getDate();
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

  // Initialize empty sales data
  useEffect(() => {
    const initialData: RoomSalesData = {};
    ROOM_NUMBERS.forEach((room) => {
      initialData[room] = {};
      for (let day = 1; day <= daysInMonth; day++) {
        initialData[room][day] = 0;
      }
    });
    setSalesData(initialData);
  }, [month, year, daysInMonth]);

  const handleSaleChange = (room: string, day: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    setSalesData((prev) => ({
      ...prev,
      [room]: {
        ...prev[room],
        [day]: numValue,
      },
    }));
  };

  const calculateRoomTotal = (room: string): number => {
    if (!salesData[room]) return 0;
    return Object.values(salesData[room]).reduce((sum, val) => sum + val, 0);
  };

  const calculateRoomAverage = (room: string): number => {
    const total = calculateRoomTotal(room);
    return total / daysInMonth;
  };

  const calculateDayTotal = (day: number): number => {
    return ROOM_NUMBERS.reduce((sum, room) => {
      return sum + (salesData[room]?.[day] || 0);
    }, 0);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // TODO: Save to Firebase
      console.log("Saving sales data:", { year, month, salesData });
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

  return (
    <DashboardLayout title="Daily Room Sales">
      <div className="bg-white rounded-lg shadow p-6">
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

        {/* Sales Grid */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-2 py-2 text-sm font-semibold sticky left-0 bg-gray-100">
                  Room
                </th>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                  (day) => (
                    <th
                      key={day}
                      className="border border-gray-300 px-2 py-2 text-sm font-semibold"
                    >
                      {day}
                    </th>
                  )
                )}
                <th className="border border-gray-300 px-2 py-2 text-sm font-semibold bg-blue-50">
                  Total
                </th>
                <th className="border border-gray-300 px-2 py-2 text-sm font-semibold bg-green-50">
                  Avg
                </th>
              </tr>
            </thead>
            <tbody>
              {ROOM_NUMBERS.map((room) => (
                <tr key={room}>
                  <td className="border border-gray-300 px-2 py-2 font-medium text-sm sticky left-0 bg-white">
                    {room}
                  </td>
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                    (day) => (
                      <td key={day} className="border border-gray-300 p-0">
                        <input
                          type="number"
                          value={salesData[room]?.[day] || ""}
                          onChange={(e) =>
                            handleSaleChange(room, day, e.target.value)
                          }
                          className="w-full px-2 py-2 text-sm text-center border-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="0"
                        />
                      </td>
                    )
                  )}
                  <td className="border border-gray-300 px-2 py-2 text-sm font-semibold text-center bg-blue-50">
                    {calculateRoomTotal(room).toFixed(0)}
                  </td>
                  <td className="border border-gray-300 px-2 py-2 text-sm font-semibold text-center bg-green-50">
                    {calculateRoomAverage(room).toFixed(2)}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td className="border border-gray-300 px-2 py-2 text-sm sticky left-0 bg-gray-50">
                  Daily Total
                </td>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                  (day) => (
                    <td
                      key={day}
                      className="border border-gray-300 px-2 py-2 text-sm text-center"
                    >
                      {calculateDayTotal(day).toFixed(0)}
                    </td>
                  )
                )}
                <td
                  colSpan={2}
                  className="border border-gray-300 px-2 py-2 text-sm text-center bg-gray-100"
                >
                  Month Total:{" "}
                  {ROOM_NUMBERS.reduce(
                    (sum, room) => sum + calculateRoomTotal(room),
                    0
                  ).toFixed(0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

