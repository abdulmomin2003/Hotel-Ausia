"use client";

import { useState, FormEvent } from "react";
import { GuestData } from "@/lib/types";
import { PROVINCES, DISTRICTS_BY_PROVINCE } from "@/lib/constants/provinces";
import { ROOM_NUMBERS } from "@/lib/constants/rooms";

interface GuestFormProps {
  onSubmit: (guest: GuestData) => void;
  onCancel: () => void;
  initialData?: Partial<GuestData>;
}

export default function GuestForm({
  onSubmit,
  onCancel,
  initialData,
}: GuestFormProps) {
  const [formData, setFormData] = useState<Partial<GuestData>>({
    cnic: initialData?.cnic || "",
    name: initialData?.name || "",
    fatherName: initialData?.fatherName || "",
    gender: initialData?.gender || "Male",
    cellPhone: initialData?.cellPhone || "",
    permanentAddress: initialData?.permanentAddress || "",
    permanentProvince: initialData?.permanentProvince || "",
    permanentDistrict: initialData?.permanentDistrict || "",
    temporaryAddress: initialData?.temporaryAddress || "",
    temporaryProvince: initialData?.temporaryProvince || "",
    temporaryDistrict: initialData?.temporaryDistrict || "",
    accompanyingGuests: initialData?.accompanyingGuests || {
      male: 0,
      female: 0,
      children: 0,
    },
    purposeOfVisit: initialData?.purposeOfVisit || "",
    checkInDate:
      initialData?.checkInDate || new Date().toISOString().split("T")[0],
    checkInTime:
      initialData?.checkInTime ||
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    checkOutDate: initialData?.checkOutDate || "",
    checkOutTime: initialData?.checkOutTime || "",
    roomNumber: initialData?.roomNumber || "",
    localReference: initialData?.localReference || {},
    policeSubmissionStatus: "pending",
  });

  const [permanentDistricts, setPermanentDistricts] = useState<string[]>([]);
  const [temporaryDistricts, setTemporaryDistricts] = useState<string[]>([]);

  const handleProvinceChange = (
    type: "permanent" | "temporary",
    province: string
  ) => {
    const districts =
      DISTRICTS_BY_PROVINCE[province as keyof typeof DISTRICTS_BY_PROVINCE] ||
      [];

    if (type === "permanent") {
      setPermanentDistricts(districts);
      setFormData((prev) => ({
        ...prev,
        permanentProvince: province,
        permanentDistrict: districts[0] || "",
      }));
    } else {
      setTemporaryDistricts(districts);
      setFormData((prev) => ({
        ...prev,
        temporaryProvince: province,
        temporaryDistrict: districts[0] || "",
      }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const guestData: GuestData = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      hotelId: "default-hotel-id", // TODO: Get from auth context
    } as GuestData;

    onSubmit(guestData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Guest Information */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Guest Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CNIC# <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="XXXXX-XXXXXXX-X"
              maxLength={15}
              value={formData.cnic}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, cnic: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Father Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.fatherName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, fatherName: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Personal Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={formData.gender}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                gender: e.target.value as "Male" | "Female",
              }))
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Please Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cell Phone#
          </label>
          <input
            type="tel"
            maxLength={11}
            placeholder="03XXXXXXXXX"
            value={formData.cellPhone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, cellPhone: e.target.value }))
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Permanent Address */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Permanent Address
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.permanentAddress}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  permanentAddress: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Province <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.permanentProvince}
              onChange={(e) =>
                handleProvinceChange("permanent", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Please Select</option>
              {PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              District <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.permanentDistrict}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  permanentDistrict: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Please Select</option>
              {permanentDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Temporary Address */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Temporary Address
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              value={formData.temporaryAddress}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  temporaryAddress: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Province
            </label>
            <select
              value={formData.temporaryProvince}
              onChange={(e) =>
                handleProvinceChange("temporary", e.target.value)
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Please Select</option>
              {PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              District
            </label>
            <select
              value={formData.temporaryDistrict}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  temporaryDistrict: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Please Select</option>
              {temporaryDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Accommodation Details */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Accommodation Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-in Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              required
              value={formData.checkInDate}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  checkInDate: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-in Time <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              required
              value={formData.checkInTime}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  checkInTime: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Room# <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.roomNumber}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, roomNumber: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select Room</option>
              {ROOM_NUMBERS.map((room) => (
                <option key={room} value={room}>
                  {room}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-out Date
            </label>
            <input
              type="date"
              value={formData.checkOutDate}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  checkOutDate: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-out Time
            </label>
            <input
              type="time"
              value={formData.checkOutTime}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  checkOutTime: e.target.value,
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Accompanying Guests */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Accompanying Guests
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Male <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              required
              value={formData.accompanyingGuests?.male}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  accompanyingGuests: {
                    ...prev.accompanyingGuests!,
                    male: parseInt(e.target.value) || 0,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Female
            </label>
            <input
              type="number"
              min="0"
              value={formData.accompanyingGuests?.female}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  accompanyingGuests: {
                    ...prev.accompanyingGuests!,
                    female: parseInt(e.target.value) || 0,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Children
            </label>
            <input
              type="number"
              min="0"
              value={formData.accompanyingGuests?.children}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  accompanyingGuests: {
                    ...prev.accompanyingGuests!,
                    children: parseInt(e.target.value) || 0,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Purpose of Visit */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Purpose of Visit
        </label>
        <textarea
          rows={3}
          value={formData.purposeOfVisit}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, purposeOfVisit: e.target.value }))
          }
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* Local Reference */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Local Reference/Dealer Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={formData.localReference?.name || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    name: e.target.value,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Father Name
            </label>
            <input
              type="text"
              value={formData.localReference?.fatherName || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    fatherName: e.target.value,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Business
            </label>
            <input
              type="text"
              value={formData.localReference?.business || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    business: e.target.value,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              value={formData.localReference?.address || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    address: e.target.value,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cell#
            </label>
            <input
              type="tel"
              maxLength={11}
              value={formData.localReference?.cellNo || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    cellNo: e.target.value,
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Verified
            </label>
            <select
              value={formData.localReference?.verified || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  localReference: {
                    ...prev.localReference,
                    verified: e.target.value as "Yes" | "No",
                  },
                }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Please Select</option>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md font-medium"
        >
          Save Guest Entry
        </button>
      </div>
    </form>
  );
}

