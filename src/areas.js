/*
  Karachi areas used by the calculator and the quote form drop-downs.
  - Add or remove names freely: the list is sorted automatically (DHA Phase 2 comes before DHA Phase 10).
  - Anything that is not listed can be chosen with OTHER_AREA (the quote form then asks the visitor to type it).
*/
export const OTHER_AREA = "Other area in Karachi";

const AREAS = [
  "Abbasi Shaheed", "Abidabad", "Aisha Manzil", "Akhtar Colony", "Al-Falah Society", "Ancholi", "Azam Basti", "Azizabad",
  "Bahadurabad", "Bahria Town Karachi", "Baldia Town", "Bath Island", "Bihar Colony", "Bin Qasim Town", "Boat Basin",
  "Buffer Zone", "Burns Road",
  "Cattle Colony", "Chakra Goth", "Civil Lines", "Clifton", "Karachi Cantonment",
  "Dalmia", "Defence View Society", "DHA City Karachi", "DHA Phase 1", "DHA Phase 2", "DHA Phase 2 Extension", "DHA Phase 4",
  "DHA Phase 5", "DHA Phase 6", "DHA Phase 7", "DHA Phase 7 Extension", "DHA Phase 8", "Dhoraji Colony", "Drigh Road",
  "Essa Nagri",
  "Faisal Cantonment", "Fatima Jinnah Colony", "Federal B Area", "Frere Town",
  "Gadap Town", "Garden East", "Garden West", "Gharibabad", "Gizri", "Gulberg", "Gulistan-e-Jauhar", "Gulshan-e-Hadeed",
  "Gulshan-e-Iqbal", "Gulshan-e-Maymar", "Gulshan-e-Millat", "Gulshan-e-Saeed", "Gulzar-e-Hijri",
  "Hawks Bay", "Hussainabad", "Hyderi",
  "Ibrahim Hyderi",
  "Jacob Lines", "Jamshed Quarters", "Jamshed Road", "Johar Mor",
  "Kala Board", "Kala Pul", "Karimabad", "KDA Officers Society", "KDA Scheme 1", "Keamari", "Khadda Market", "Kharadar",
  "Khokhrapar", "Khudadad Colony", "Khuda Ki Basti", "Korangi", "Korangi Crossing", "Korangi Industrial Area",
  "Landhi", "Landhi Industrial Area", "Liaquatabad", "Lines Area", "Lyari",
  "Machar Colony", "Malir", "Malir Cantonment", "Malir City", "Manghopir", "Manzoor Colony", "Mauripur", "Mehmoodabad",
  "Metroville", "Model Colony", "Mohammad Ali Society", "Mominabad", "Moosa Lane",
  "Nazimabad", "New Karachi", "North Karachi", "North Nazimabad",
  "Orangi Town",
  "Pak Colony", "Paposh Nagar", "PECHS", "Port Qasim",
  "Qayyumabad", "Quaidabad",
  "Rashid Minhas Road", "Rizvia Society",
  "Saddar", "Saeedabad", "Safoora Goth", "Sakhi Hasan", "Samanabad", "Saudabad", "Scheme 33", "Sea View", "Shadman Town",
  "Shah Faisal Colony", "Sharifabad", "Sher Shah", "Shireen Jinnah Colony", "Sindhi Muslim Society", "SITE (Sindh Industrial Trading Estate)",
  "Sir Syed Colony", "Sohrab Goth", "Soldier Bazar", "Super Highway", "Surjani Town",
  "Taiser Town", "Tariq Road", "Tipu Sultan Road",
  "Zaman Town",
];

export const KARACHI_AREAS = [...new Set(AREAS)].sort((a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" }));
