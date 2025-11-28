import { Province } from "../types";

export const PROVINCES: Province[] = [
  "Azad Kashmir",
  "Balochistan",
  "F.A.T.A",
  "Gilgit Baltistan",
  "Islamabad",
  "Khyber Pakhtunkhwa",
  "Name Unknown",
  "Other",
  "Punjab",
  "Sindh",
];

// District data would typically come from an API
// This is a simplified version for now
export const DISTRICTS_BY_PROVINCE: Record<Province, string[]> = {
  "Azad Kashmir": ["Muzaffarabad", "Mirpur", "Rawalakot", "Kotli"],
  Balochistan: ["Quetta", "Gwadar", "Turbat", "Khuzdar", "Sibi"],
  "F.A.T.A": ["Bajaur", "Khyber", "Kurram", "Mohmand"],
  "Gilgit Baltistan": ["Gilgit", "Skardu", "Hunza", "Ghanche"],
  Islamabad: ["Islamabad"],
  "Khyber Pakhtunkhwa": [
    "Peshawar",
    "Mardan",
    "Abbottabad",
    "Swat",
    "Kohat",
    "Dera Ismail Khan",
  ],
  "Name Unknown": ["Unknown"],
  Other: ["Other"],
  Punjab: [
    "Lahore",
    "Faisalabad",
    "Rawalpindi",
    "Multan",
    "Gujranwala",
    "Sialkot",
    "Bahawalpur",
    "Sargodha",
    "Sheikhupura",
    "Jhang",
  ],
  Sindh: ["Karachi", "Hyderabad", "Sukkur", "Larkana", "Mirpur Khas"],
};

