// Guest Entry Types
export interface GuestData {
  id?: string;
  cnic: string;
  name: string;
  fatherName: string;
  gender: "Male" | "Female";
  cellPhone?: string;
  permanentAddress: string;
  permanentProvince: string;
  permanentDistrict: string;
  temporaryAddress?: string;
  temporaryProvince?: string;
  temporaryDistrict?: string;
  accompanyingGuests: {
    male: number;
    female: number;
    children: number;
  };
  purposeOfVisit?: string;
  checkInDate: string;
  checkInTime: string;
  checkOutDate?: string;
  checkOutTime?: string;
  roomNumber: string;
  localReference?: {
    name?: string;
    fatherName?: string;
    business?: string;
    address?: string;
    cellNo?: string;
    verified?: "Yes" | "No";
  };
  policeSubmissionStatus: "pending" | "submitted" | "failed";
  policeSubmissionDate?: string;
  policeSubmissionError?: string;
  createdAt: string;
  updatedAt: string;
  hotelId: string;
}

// Room Sales Types
export interface RoomSale {
  roomNumber: string;
  date: string;
  amount: number;
  hotelId: string;
}

export interface MonthlyRoomSales {
  year: number;
  month: number;
  hotelId: string;
  sales: {
    [roomNumber: string]: {
      [day: number]: number;
    };
  };
  totals: {
    [roomNumber: string]: number;
  };
  averages: {
    [roomNumber: string]: number;
  };
}

// Daily Financial Types
export interface DailyFinancial {
  date: string;
  sale: number;
  expense: number;
  balance: number;
  hotelId: string;
  createdAt: string;
  updatedAt: string;
}

// Monthly Data Types
export interface MonthlyData {
  year: number;
  month: number;
  hotelId: string;
  totalSales: number;
  totalExpenses: number;
  netIncome: number;
  dailyBreakdown: {
    [day: number]: {
      sale: number;
      expense: number;
      balance: number;
    };
  };
}

// Hotel Types
export interface Hotel {
  id: string;
  name: string;
  address: string;
  rooms: string[];
  policePortalCredentials?: {
    username: string;
    encryptedPassword: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Province and District Types
export type Province =
  | "Azad Kashmir"
  | "Balochistan"
  | "F.A.T.A"
  | "Gilgit Baltistan"
  | "Islamabad"
  | "Khyber Pakhtunkhwa"
  | "Name Unknown"
  | "Other"
  | "Punjab"
  | "Sindh";

export interface District {
  name: string;
  province: Province;
}

// User Types
export interface UserProfile {
  uid: string;
  email: string;
  role: "manager" | "employee";
  hotelId: string;
  createdAt: string;
  updatedAt: string;
}

