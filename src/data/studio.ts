export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const principles = [
  ["Strategy before development", "We agree on the problem, the people and the outcome before writing a line of code."],
  ["Clean, scalable architecture", "We choose foundations that can grow with the product and remain clear to maintain."],
  ["Performance-focused development", "We consider speed and responsiveness from the first prototype through release."],
  ["Modern user experiences", "We design around real tasks, with attention to accessibility and the details people notice."],
  ["Transparent communication", "You can see what’s in progress, what we’ve learned and where we need your input."],
  ["Long-term technical thinking", "We account for the team, tools and decisions that will shape the product after launch."],
] as const;

export const process = [
  ["Discover", "Listen to your idea and learn what success needs to look like."],
  ["Strategize", "Turn what we learn into a clear scope and a practical plan."],
  ["Design", "Prototype the essential journeys and test the details."],
  ["Develop", "Build in stages, with room for feedback and iteration."],
  ["Launch", "Test the release, prepare the handoff and go live."],
  ["Grow", "Use real feedback to decide what should improve next."],
] as const;
