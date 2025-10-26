import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./config";
import { GuestData, DailyFinancial, MonthlyData } from "../types";

const HOTEL_ID = "default-hotel-id"; // TODO: Get from auth context

// Helper to check if Firestore is configured
const ensureDb = () => {
  if (!db) {
    throw new Error(
      "Firestore not configured. Please add Firebase credentials."
    );
  }
  return db;
};

// Guest operations
export const saveGuest = async (guestData: GuestData) => {
  const database = ensureDb();
  const guestRef = doc(database, `hotels/${HOTEL_ID}/guests`, guestData.id!);
  await setDoc(guestRef, {
    ...guestData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
  return guestData.id;
};

export const getGuests = async () => {
  const database = ensureDb();
  const guestsRef = collection(database, `hotels/${HOTEL_ID}/guests`);
  const q = query(guestsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as GuestData)
  );
};

export const updateGuestPoliceStatus = async (
  guestId: string,
  status: "pending" | "submitted" | "failed",
  error?: string
) => {
  const database = ensureDb();
  const guestRef = doc(database, `hotels/${HOTEL_ID}/guests`, guestId);
  await updateDoc(guestRef, {
    policeSubmissionStatus: status,
    policeSubmissionDate: status === "submitted" ? Timestamp.now() : null,
    policeSubmissionError: error || null,
    updatedAt: Timestamp.now(),
  });
};

// Room sales operations
export const saveRoomSales = async (
  year: number,
  month: number,
  salesData: Record<string, Record<number, number>>
) => {
  const database = ensureDb();
  const batch = [];
  for (const [roomNumber, days] of Object.entries(salesData)) {
    for (const [day, amount] of Object.entries(days)) {
      const ref = doc(
        database,
        `hotels/${HOTEL_ID}/dailyRoomSales/${year}/${month}/${day}`,
        roomNumber
      );
      batch.push(
        setDoc(ref, {
          roomNumber,
          amount,
          date: `${year}-${month.toString().padStart(2, "0")}-${day
            .toString()
            .padStart(2, "0")}`,
          updatedAt: Timestamp.now(),
        })
      );
    }
  }
  await Promise.all(batch);
};

export const getRoomSales = async (year: number, month: number) => {
  const database = ensureDb();
  const salesData: Record<string, Record<number, number>> = {};
  const daysInMonth = new Date(year, month, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const dayRef = collection(
      database,
      `hotels/${HOTEL_ID}/dailyRoomSales/${year}/${month}/${day}`
    );
    const snapshot = await getDocs(dayRef);

    snapshot.docs.forEach((doc) => {
      const data = doc.data();
      if (!salesData[data.roomNumber]) {
        salesData[data.roomNumber] = {};
      }
      salesData[data.roomNumber][day] = data.amount || 0;
    });
  }

  return salesData;
};

// Financial operations
export const saveDailyFinancial = async (financial: DailyFinancial) => {
  const database = ensureDb();
  const [year, month, day] = financial.date.split("-");
  const ref = doc(
    database,
    `hotels/${HOTEL_ID}/dailyFinancials/${year}/${month}`,
    day
  );
  await setDoc(ref, {
    ...financial,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
};

export const getDailyFinancials = async (year: number, month: number) => {
  const database = ensureDb();
  const financialsRef = collection(
    database,
    `hotels/${HOTEL_ID}/dailyFinancials/${year}/${month}`
  );
  const snapshot = await getDocs(financialsRef);
  return snapshot.docs.map((doc) => ({ ...doc.data() } as DailyFinancial));
};

// Monthly data operations
export const calculateAndSaveMonthlyData = async (
  year: number,
  month: number
) => {
  const financials = await getDailyFinancials(year, month);

  const monthlyData: MonthlyData = {
    year,
    month,
    hotelId: HOTEL_ID,
    totalSales: 0,
    totalExpenses: 0,
    netIncome: 0,
    dailyBreakdown: {},
  };

  financials.forEach((financial) => {
    const day = parseInt(financial.date.split("-")[2]);
    monthlyData.totalSales += financial.sale;
    monthlyData.totalExpenses += financial.expense;
    monthlyData.dailyBreakdown[day] = {
      sale: financial.sale,
      expense: financial.expense,
      balance: financial.balance,
    };
  });

  monthlyData.netIncome = monthlyData.totalSales - monthlyData.totalExpenses;

  const database = ensureDb();
  const monthlyRef = doc(
    database,
    `hotels/${HOTEL_ID}/monthlyData/${year}`,
    month.toString()
  );
  await setDoc(monthlyRef, monthlyData);

  return monthlyData;
};

export const getMonthlyData = async (year: number, month: number) => {
  const database = ensureDb();
  const monthlyRef = doc(
    database,
    `hotels/${HOTEL_ID}/monthlyData/${year}`,
    month.toString()
  );
  const snapshot = await getDoc(monthlyRef);
  return snapshot.exists() ? (snapshot.data() as MonthlyData) : null;
};

export const getYearlyData = async (year: number) => {
  const database = ensureDb();
  const yearlyRef = collection(
    database,
    `hotels/${HOTEL_ID}/monthlyData/${year}`
  );
  const snapshot = await getDocs(yearlyRef);
  return snapshot.docs.map((doc) => ({ ...doc.data() } as MonthlyData));
};

// Police portal credentials
export const savePoliceCredentials = async (
  username: string,
  password: string
) => {
  const database = ensureDb();
  // TODO: Implement proper encryption
  const encryptedPassword = btoa(password); // Basic encoding (replace with proper encryption)

  const credentialsRef = doc(
    database,
    `hotels/${HOTEL_ID}/policeCredentials`,
    "main"
  );
  await setDoc(credentialsRef, {
    username,
    encryptedPassword,
    updatedAt: Timestamp.now(),
  });
};

export const getPoliceCredentials = async () => {
  const database = ensureDb();
  const credentialsRef = doc(
    database,
    `hotels/${HOTEL_ID}/policeCredentials`,
    "main"
  );
  const snapshot = await getDoc(credentialsRef);

  if (snapshot.exists()) {
    const data = snapshot.data();
    return {
      username: data.username,
      password: atob(data.encryptedPassword), // Basic decoding (replace with proper decryption)
    };
  }

  return null;
};
