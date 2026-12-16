export const site = {
  name: "খিলান",
  nameEn: "Khilan Studio",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  phoneDisplay: "01324557691",
  phoneIntl: "8801324557691",
  email: "khilan.studio@gmail.com",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61594395065368",
    instagram: "https://www.instagram.com/khilan.studio/",
    linkedin: "https://www.linkedin.com/company/khilan-studio",
    youtube: "https://www.youtube.com/@Khilan-b3i",
  },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.phoneIntl}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
