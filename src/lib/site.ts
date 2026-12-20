// Контакты и ссылки ровно как на womenwhoai.space: все заявки там идут на одну почту.
export const EMAIL = "womenwhoai@outlook.com";
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const SOCIALS = {
  instagram: "https://www.instagram.com/womenwhoaiglobally/",
  linkedin: "https://www.linkedin.com/company/womenwhoaiglobal/",
  telegram: "https://t.me/womenwhoaiglobally",
} as const;

// Ссылка открывает страницу Get involved на нужной вкладке (см. Involved в Rest.tsx)
export const join = (tab: "chapter" | "club" | "mentor" | "mentee" | "partner" | "contact") => `/get-involved#join-${tab}`;
