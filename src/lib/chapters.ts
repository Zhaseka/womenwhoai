// Отделения Women Who AI: страна, лидер, ISO-код для заливки на глобусе и координаты столицы для точки.
// Новая страна добавляется одной строкой: она сразу появится в списке и на глобусе.
import type { GlobeTheme } from "@/components/ui/wire-globe";

// Первые десять отделений
const CHAPTERS: Chapter[] = [
  { code: "kz", leader: "Leila", iso: "398", name: "Kazakhstan", lat: 51.17, lng: 71.45 },
  { code: "kg", leader: "Sofiia Matmusaeva", iso: "417", name: "Kyrgyzstan", lat: 42.87, lng: 74.59, vice: { name: "Sezim Muratbekova" } },
  { code: "uz", leader: "Makhsuma Umarbekova", iso: "860", name: "Uzbekistan", lat: 41.3, lng: 69.24, linkedin: "https://www.linkedin.com/in/makhsumakhon-umarbekova/" },
  { code: "tj", leader: "Dilnoza", iso: "762", name: "Tajikistan", lat: 38.56, lng: 68.79 },
  { code: "af", leader: "Sora", iso: "004", name: "Afghanistan", lat: 34.53, lng: 69.17 },
  { code: "az", leader: "Leila", iso: "031", name: "Azerbaijan", lat: 40.41, lng: 49.87 },
  { code: "ua", leader: "Anastasia", iso: "804", name: "Ukraine", lat: 50.45, lng: 30.52 },
  { code: "nl", leader: "Vazhma", iso: "528", name: "Netherlands", lat: 52.37, lng: 4.9 },
  { code: "fr", leader: "Ishani Bhattacharya", iso: "250", name: "France", lat: 48.86, lng: 2.35, linkedin: "https://www.linkedin.com/in/ishani-bhattacharya-3186a8375/" },
  { code: "tw", leader: "Adisa Ishigenova", iso: "158", name: "Taiwan", lat: 25.03, lng: 121.57, linkedin: "https://www.linkedin.com/in/adisa-ishigenova/" },
];

// Остальные отделения: посты @womenwhoaiglobally, список лидеров от основательницы и таблица «Chapters base WWAI»
// (24 декабря 2026). Где лидер не назван, только страна. LinkedIn есть только у тех, чью ссылку дала организация.
const MORE: Chapter[] = [
  { code: "us", leader: "Shea Richburg", iso: "840", name: "United States", lat: 38.9, lng: -77.04 },
  { code: "pk", leader: "Dr. Shumyle Basharat Baig", iso: "586", name: "Pakistan", lat: 33.69, lng: 73.06 },
  { code: "ae", leader: "Jillian Nelson David", iso: "784", name: "UAE", lat: 24.45, lng: 54.38, linkedin: "https://www.linkedin.com/in/jilliandavid/" },
  { code: "ni", leader: "Adilia Asunción Moreno Arosteguí", iso: "558", name: "Nicaragua", lat: 12.11, lng: -86.24 },
  { code: "ch", leader: "Lubov Kostomarova", iso: "756", name: "Switzerland", lat: 46.95, lng: 7.45 },
  { code: "gh", leader: "Joycelyn Otchere", iso: "288", name: "Ghana", lat: 5.6, lng: -0.19, linkedin: "https://www.linkedin.com/in/joycelynotchere" },
  { code: "am", leader: "Sose", iso: "051", name: "Armenia", lat: 40.18, lng: 44.51 },
  { code: "lk", leader: "Nusra Thameem", iso: "144", name: "Sri Lanka", lat: 6.93, lng: 79.86, linkedin: "https://www.linkedin.com/in/nusra-thameem-4ba191222/", vice: { name: "Vanodya Perera", linkedin: "https://www.linkedin.com/in/vanodya-perera/" } },
  { code: "sg", leader: "Song Chee", iso: "702", name: "Singapore", lat: 1.35, lng: 103.82 },
  { code: "cl", leader: "Carolina Bucarey", iso: "152", name: "Chile", lat: -33.45, lng: -70.67 },
  { code: "co", leader: "Brendda Arevalo", iso: "170", name: "Colombia", lat: 4.71, lng: -74.07 },
  { code: "ec", leader: "Nathaly Vinueza", iso: "218", name: "Ecuador", lat: -0.18, lng: -78.47 },
  { code: "it", leader: "Sara Mariani", iso: "380", name: "Italy", lat: 41.9, lng: 12.5, linkedin: "https://www.linkedin.com/in/sara-mariani", vice: { name: "Serena Savini", linkedin: "https://www.linkedin.com/in/serena-savini/" } },
  { code: "zw", leader: "Valerie Tendai Chatindo", iso: "716", name: "Zimbabwe", lat: -17.83, lng: 31.05, linkedin: "https://www.linkedin.com/in/valerie-chatindo-7a9696248", vice: { name: "Yemurai Mhaka", linkedin: "https://www.linkedin.com/in/yemurai-mhaka" } },
  { code: "cr", leader: "Jazmin Cordero Alfaro", iso: "188", name: "Costa Rica", lat: 9.93, lng: -84.08 },
  { code: "tn", leader: "Abir Chérif", iso: "788", name: "Tunisia", lat: 36.81, lng: 10.18, linkedin: "https://www.linkedin.com/in/abirch%C3%A9rif/" },
  { code: "ma", leader: "Chaymae Draoui", iso: "504", name: "Morocco", lat: 34.02, lng: -6.84, linkedin: "https://www.linkedin.com/in/chaymae-draoui-8583753a2/" },
  { code: "lb", leader: "Rita Nassif", iso: "422", name: "Lebanon", lat: 33.89, lng: 35.5, linkedin: "https://www.linkedin.com/in/ritanassifprofile" },
  { code: "hn", leader: "Gizeth Aleli Castro Orellana", iso: "340", name: "Honduras", lat: 14.07, lng: -87.19, linkedin: "https://www.linkedin.com/in/alelicastro" },
  { code: "br", leader: "Camila Ramos da Silva", iso: "076", name: "Brazil", lat: -15.79, lng: -47.88, linkedin: "https://www.linkedin.com/in/camilaramosdasilva/" },
  { code: "il", leader: "Lea Hajlblum", iso: "376", name: "Israel", lat: 31.77, lng: 35.21 },
  { code: "ba", leader: "Sabina Saljic", iso: "070", name: "Bosnia and Herzegovina", lat: 43.86, lng: 18.41 },
  { code: "mu", leader: "Anzel Schütz", iso: "480", name: "Mauritius", lat: -20.16, lng: 57.5, linkedin: "https://www.linkedin.com/in/anzel-schutz/" },
  { code: "iq", leader: "Dina QH", iso: "368", name: "Iraq", lat: 33.31, lng: 44.36, linkedin: "https://www.linkedin.com/in/dina-qais-hussein-27197b36a" },
  { code: "ee", iso: "233", name: "Estonia", lat: 59.44, lng: 24.75 },
  { code: "bd", leader: "Najmos", iso: "050", name: "Bangladesh", lat: 23.81, lng: 90.41 },
  { code: "mz", leader: "Liana", iso: "508", name: "Mozambique", lat: -25.97, lng: 32.57 },
  { code: "pl", iso: "616", name: "Poland", lat: 52.23, lng: 21.01 },
  { code: "cy", leader: "Madinakhon", iso: "196", name: "Cyprus", lat: 35.17, lng: 33.36 },
  { code: "zm", leader: "Lindiwe Twaambo Moyo", iso: "894", name: "Zambia", lat: -15.39, lng: 28.32, linkedin: "https://www.linkedin.com/in/lindiwe-twaambo-moyo-a7811525a/" },
  { code: "ls", leader: "Thabang Panyane", iso: "426", name: "Lesotho", lat: -29.31, lng: 27.48, linkedin: "https://www.linkedin.com/in/thabang-pinyane" },
  { code: "ke", leader: "Chepkemoi Chekwony", iso: "404", name: "Kenya", lat: -1.29, lng: 36.82, linkedin: "https://www.linkedin.com/in/chepkwonywilfy/", vice: { name: "Lilian Wanjiku", linkedin: "https://www.linkedin.com/in/lilian-karani-584977184" } },
  { code: "ca", leader: "Alexia Monize", iso: "124", name: "Canada", lat: 45.42, lng: -75.7 },
  { code: "ph", leader: "Stefany Mae Caparida", iso: "608", name: "Philippines", lat: 14.6, lng: 120.98, linkedin: "https://www.linkedin.com/in/stefcaparida-777/" },
];

type Person = { name: string; linkedin?: string };
export type Chapter = { code: string; iso: string; name: string; lat: number; lng: number; leader?: string; linkedin?: string; vice?: Person };
// Все отделения по алфавиту: для глобуса и списка стран
export const ALL_CHAPTERS: Chapter[] = [...CHAPTERS, ...MORE].sort((a, b) => a.name.localeCompare(b.name));
// Число стран на всём сайте считается по списку
export const COUNTRIES = ALL_CHAPTERS.length;

// Лидеры в порядке открытия отделений: сначала первые десять, потом остальные
export const LEADERS = [...CHAPTERS, ...MORE].filter((c): c is Chapter & { leader: string } => Boolean(c.leader));
// Короткое имя для тесных мест (список стран, подпись на глобусе): без титула и фамилии
export const firstName = (leader: string) => leader.replace(/^Dr\. /, "").split(" ")[0];

// На глобусе у выбранной страны подпись «Страна · Лидер», если лидер известен
export const MARKERS = ALL_CHAPTERS.map((c) => ({ id: c.iso, lat: c.lat, lng: c.lng, label: c.leader ? `${c.name} · ${firstName(c.leader)}` : c.name }));
export const HIGHLIGHT = ALL_CHAPTERS.map((c) => c.iso);

// Розовые линии на почти чёрной сфере, страны отделений ярко-розовым
export const PLUM: GlobeTheme = {
  sphere: "rgb(20 8 16 / .88)",
  line: "#F2A9D0",
  grid: "rgb(242 169 208 / .16)",
  dot: "rgb(242 169 208 / .36)",
  brand: "#F0489C",
  label: "#F0489C",
  labelText: "#FFFFFF",
};

