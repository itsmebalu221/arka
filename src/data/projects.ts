export const categories = ["All work", "Website Development", "Web Application", "Event Platforms"] as const;

export type Project = {
  slug: string;
  name: string;
  category: Exclude<(typeof categories)[number], "All work">;
  service: string;
  summary: string;
  brief: string;
  features: readonly string[];
  domain: string;
  image: string;
  alt: string;
  references: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "rraynex", name: "Rraynex Pharmaceuticals",
    category: "Website Development", service: "website-development", domain: "rraynex.com",
    image: "/images/rraynex-website.webp", alt: "Rraynex Pharmaceuticals website with its wordmark and homepage navigation",
    summary: "Website development, SEO and social media content for a pharmaceutical manufacturer.",
    brief: "Rraynex Pharmaceuticals manufactures pharmaceutical pellets, granules and active pharmaceutical ingredients. Its public website brings the product catalogue, manufacturing facilities and company information together for customers and business partners.",
    features: [
      "Website development for the company’s online presence",
      "Search engine optimisation for company and product content",
      "Social media post creation for the Rraynex brand",
    ],
    references: [{ label: "Rraynex company website", href: "https://rraynex.com/" }],
  },
  {
    slug: "strangerloop", name: "StrangerLoop",
    category: "Web Application", service: "web-application-development", domain: "strangerloop.online",
    image: "/images/strangerloop-website.webp", alt: "StrangerLoop website with sign-up options and its interest-matching interface",
    summary: "Full-stack development for a real-time text chat platform built around shared interests.",
    brief: "StrangerLoop is a browser-based app for meeting new people through real-time text chat. Users can create an account or continue anonymously, choose interests, and enter a queue that considers shared interests and conversation preferences when matching people.",
    features: [
      "Frontend development for account and anonymous entry, interest selection and the chat interface",
      "Backend development for the matching queue and real-time text conversations",
      "Integration of the browser experience with matching and chat services",
    ],
    references: [{ label: "StrangerLoop website", href: "https://strangerloop.online/" }],
  },
  {
    slug: "elysian-hitam", name: "Elysian HITAM",
    category: "Event Platforms", service: "web-application-development", domain: "elysianhitam.com",
    image: "/images/elysian-website.webp", alt: "Elysian website-style preview showing festival event selections and a ticket summary",
    summary: "Multi-event ticketing and payment gateway integration for HITAM’s tech and cultural festival.",
    brief: "Elysian 2026 ran at the Hyderabad Institute of Technology and Management in January. The programme included Sangram sports, Sahitya literary events, Esparto technical competitions, Prasasthi performances and the Bliss finale. Students, alumni and external participants had separate entry paths in the registration portal, where they could manage event selections and view payment status.",
    features: [
      "Backend development for registration and ticket booking across multiple festival events",
      "Participant-specific bookings tied to each user’s account",
      "Payment gateway integration for paid registrations",
    ],
    references: [
      { label: "Elysian 2026 programme", href: "https://elysianhitam.com/" },
      { label: "Elysian registration portal", href: "https://elysianhitam.com/login.html" },
    ],
  },
  {
    slug: "tedx-hitam", name: "TEDxHITAM",
    category: "Event Platforms", service: "web-application-development", domain: "tedxhitam.com",
    image: "/images/tedx-website.webp", alt: "TEDxHITAM website-style preview showing an auditorium seat map and a selected seat",
    summary: "Full-stack event website with an attendee seat booking system.",
    brief: "TEDxHITAM is a campus event at the Hyderabad Institute of Technology and Management. HITAM described the 2025 edition around the theme “Invisible”. ARKA’s work on the event website covered the attendee-facing experience and the backend for seat bookings.",
    features: [
      "Frontend development for the event website and seat booking journey",
      "Backend development for the event application",
      "Seat booking system for attendees",
    ],
    references: [{
      label: "HITAM’s TEDxHITAM 2025 recap",
      href: "https://www.linkedin.com/posts/hitamhyderabad_ted-tedx-hitam-activity-7377346866000211968-BDgQ",
    }],
  },
];
