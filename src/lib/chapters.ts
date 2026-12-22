// Отделения Women Who AI: страна, лидер, ISO-код для заливки на глобусе и координаты столицы для точки.
// Новая страна добавляется одной строкой: она сразу появится в списке и на глобусе.
import type { GlobeTheme } from "@/components/ui/wire-globe";

export const CHAPTERS = [
  { code: "kz", leader: "Leila", iso: "398", name: "Kazakhstan", lat: 51.17, lng: 71.45 },
  { code: "kg", leader: "Sofiia", iso: "417", name: "Kyrgyzstan", lat: 42.87, lng: 74.59 },
  { code: "uz", leader: "Makhsuma", iso: "860", name: "Uzbekistan", lat: 41.3, lng: 69.24 },
  { code: "tj", leader: "Dilnoza", iso: "762", name: "Tajikistan", lat: 38.56, lng: 68.79 },
  { code: "af", leader: "Sora", iso: "004", name: "Afghanistan", lat: 34.53, lng: 69.17 },
  { code: "az", leader: "Leila", iso: "031", name: "Azerbaijan", lat: 40.41, lng: 49.87 },
  { code: "ua", leader: "Anastasia", iso: "804", name: "Ukraine", lat: 50.45, lng: 30.52 },
  { code: "nl", leader: "Vazhma", iso: "528", name: "Netherlands", lat: 52.37, lng: 4.9 },
  { code: "fr", leader: "Ishani", iso: "250", name: "France", lat: 48.86, lng: 2.35 },
  { code: "tw", leader: "Adisa", iso: "158", name: "Taiwan", lat: 25.03, lng: 121.57 },
] as const;

// Остальные страны из постов @womenwhoaiglobally «Women Who AI is officially coming to …» и списка лидеров
// от основательницы (22 декабря 2026). Где лидер не назван, только страна.
const MORE: Chapter[] = [
  { code: "us", leader: "Shea Richburg", iso: "840", name: "United States", lat: 38.9, lng: -77.04 },
  { code: "pk", leader: "Dr. Shumyle Basharat Baig", iso: "586", name: "Pakistan", lat: 33.69, lng: 73.06 },
  { code: "ae", iso: "784", name: "UAE", lat: 24.45, lng: 54.38 },
  { code: "ni", leader: "Adilia Asunción Moreno Arosteguí", iso: "558", name: "Nicaragua", lat: 12.11, lng: -86.24 },
  { code: "ch", leader: "Lubov Kostomarova", iso: "756", name: "Switzerland", lat: 46.95, lng: 7.45 },
  { code: "gh", iso: "288", name: "Ghana", lat: 5.6, lng: -0.19 },
  { code: "am", leader: "Sose", iso: "051", name: "Armenia", lat: 40.18, lng: 44.51 },
  { code: "lk", iso: "144", name: "Sri Lanka", lat: 6.93, lng: 79.86 },
  { code: "sg", iso: "702", name: "Singapore", lat: 1.35, lng: 103.82 },
  { code: "cl", leader: "Carolina Bucarey", iso: "152", name: "Chile", lat: -33.45, lng: -70.67 },
  { code: "co", leader: "Brendda Arevalo", iso: "170", name: "Colombia", lat: 4.71, lng: -74.07 },
  { code: "ec", leader: "Nathaly Vinueza", iso: "218", name: "Ecuador", lat: -0.18, lng: -78.47 },
  { code: "it", iso: "380", name: "Italy", lat: 41.9, lng: 12.5 },
  { code: "zw", iso: "716", name: "Zimbabwe", lat: -17.83, lng: 31.05 },
  { code: "cr", leader: "Jazmin Cordero Alfaro", iso: "188", name: "Costa Rica", lat: 9.93, lng: -84.08 },
  { code: "tn", iso: "788", name: "Tunisia", lat: 36.81, lng: 10.18 },
  { code: "ma", iso: "504", name: "Morocco", lat: 34.02, lng: -6.84 },
  { code: "lb", iso: "422", name: "Lebanon", lat: 33.89, lng: 35.5 },
  { code: "hn", leader: "Gizeth Aleli Castro Orellana", iso: "340", name: "Honduras", lat: 14.07, lng: -87.19 },
  { code: "br", leader: "Camila Ramos da Silva", iso: "076", name: "Brazil", lat: -15.79, lng: -47.88 },
  { code: "il", leader: "Lea Hajlblum", iso: "376", name: "Israel", lat: 31.77, lng: 35.21 },
  { code: "ba", leader: "Sabina Saljic", iso: "070", name: "Bosnia and Herzegovina", lat: 43.86, lng: 18.41 },
  { code: "mu", leader: "Anzel Schütz", iso: "480", name: "Mauritius", lat: -20.16, lng: 57.5 },
  { code: "iq", leader: "Dina QH", iso: "368", name: "Iraq", lat: 33.31, lng: 44.36 },
  { code: "ee", iso: "233", name: "Estonia", lat: 59.44, lng: 24.75 },
  { code: "bd", iso: "050", name: "Bangladesh", lat: 23.81, lng: 90.41 },
  { code: "mz", iso: "508", name: "Mozambique", lat: -25.97, lng: 32.57 },
  { code: "pl", iso: "616", name: "Poland", lat: 52.23, lng: 21.01 },
];

// Сколько стран указано в профиле @womenwhoaiglobally («Represented in 40 countries»)
export const COUNTRIES = 40;

export type Chapter = { code: string; iso: string; name: string; lat: number; lng: number; leader?: string };
// Все отделения по алфавиту: для глобуса и списка стран
export const ALL_CHAPTERS: Chapter[] = [...CHAPTERS, ...MORE].sort((a, b) => a.name.localeCompare(b.name));

// Лидеры в порядке открытия отделений: сначала первые десять, потом остальные
export const LEADERS = [...CHAPTERS, ...MORE].filter((c): c is Chapter & { leader: string } => Boolean((c as Chapter).leader));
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

