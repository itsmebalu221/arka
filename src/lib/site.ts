const configuredOrigin = process.env.SITE_URL?.trim();

export const site = {
  name: "ARKA Technospace",
  origin: new URL(configuredOrigin || "https://arka.example").origin,
  indexable: Boolean(configuredOrigin),
  contact: {
    email: "balajinarayanadas@gmail.com",
    whatsapp: "+91 96400 40089",
    whatsappUrl: "https://wa.me/919640040089",
  },
  socials: [
    { name: "LinkedIn", href: process.env.ARKA_LINKEDIN_URL },
    { name: "Instagram", href: process.env.ARKA_INSTAGRAM_URL },
    { name: "GitHub", href: process.env.ARKA_GITHUB_URL },
  ],
};
