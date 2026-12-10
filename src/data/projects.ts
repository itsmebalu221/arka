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
  decisions?: readonly { title: string; detail: string }[];
  guide?: { label: string; href: string };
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
    decisions: [
      { title: "Separate the information buyers look for", detail: "The public site separates products, manufacturing facilities and company information. A visitor can go directly to the relevant section instead of having to work through the company overview." },
      { title: "Match search work to the website’s content", detail: "The SEO engagement covered company and product content. The scope also included social media posts, which were a separate deliverable from the website and search work." },
    ],
    guide: { label: "How to plan a business website", href: "/blog/website-design-for-small-business" },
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
    guide: { label: "How to scope a web application", href: "/blog/web-application-development-guide" },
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
    decisions: [
      { title: "Tie bookings to the participant", detail: "The registration portal handled different entry paths for students, alumni and external participants. ARKA’s backend tied each booking to the participant’s account so event selections and payment status could be presented in the registration journey." },
      { title: "Account for several events in one registration flow", detail: "ARKA integrated a payment gateway into the multi-event booking system. An attendee could manage event selections and see their payment status through the portal." },
    ],
    guide: { label: "Plan a multi-event ticketing workflow", href: "/blog/event-ticketing-requirements" },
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
    decisions: [
      { title: "Join the event site and the seat selection flow", detail: "The event site gave attendees a place to learn about the programme and choose a seat. ARKA’s scope included the frontend journey and the backend that handled the booking." },
      { title: "Give attendees a seat-specific booking", detail: "The booking flow was built around choosing a seat rather than only registering interest in the event. The related checklist covers inventory, availability and booking states to agree before scoping a similar system." },
    ],
    guide: { label: "Plan seat selection and event registration", href: "/blog/event-ticketing-requirements" },
  },
];
