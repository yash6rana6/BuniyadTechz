import { site } from "./site";

export const pages = {
  about: {
    label: "THE STUDIO",
    title: "A strong foundation for your next big idea.",
    intro: site.about.body,
    blocks: [
      {
        title: "Our mission",
        body: "To empower brands with world-class design and impactful technology that drives measurable growth.",
      },
      {
        title: "Our vision",
        body: "To lead the future of digital innovation, where ideas become experiences that inspire.",
      },
    ],
  },
  services: {
    label: "OUR EXPERTISE",
    title: "Find the right way to build it.",
    intro: site.servicesIntro.body,
    blocks: [],
  },
  work: {
    label: "UPCOMING PROJECTS",
    title: "Ideas in progress.",
    intro: "A look at the products Buniyad Techz is building next.",
    blocks: [],
  },
  clients: {
    label: "PARTNERSHIPS",
    title: "Built together, built to last.",
    intro:
      "We work closely with ambitious teams to turn ideas into useful, memorable digital experiences.",
    blocks: [
      {
        title: "A collaborative process",
        body: "Open communication, clear decisions and shared momentum from discovery through launch.",
      },
    ],
  },
  contact: {
    label: "GET IN TOUCH",
    title: "Start with a conversation.",
    intro: site.contact.body,
    blocks: [],
  },
  blog: {
    label: "JOURNAL",
    title: "Ideas from the studio.",
    intro:
      "Thoughts on design, technology and building better digital products.",
    blocks: [],
  },
  careers: {
    label: "JOIN THE STUDIO",
    title: "Make work that matters to someone.",
    intro: "The next good idea might come from you. Explore how interns and experienced makers can find a place at Buniyad Techz.",
    blocks: [],
  },
  stats: {
    label: "OUR IMPACT",
    title: "Progress measured by purpose.",
    intro:
      "We believe useful outcomes matter more than impressive sounding numbers.",
    blocks: [
      {
        title: "Clarity",
        body: "A shared direction before the first line of code.",
      },
      {
        title: "Quality",
        body: "Care in every interaction, screen and detail.",
      },
      {
        title: "Growth",
        body: "Foundations designed to evolve with your business.",
      },
    ],
  },
  colophon: {
    label: "THE DETAILS",
    title: "Made with intention.",
    intro:
      "This website reflects our approach: clear structure, expressive typography and considered interactions.",
    blocks: [
      {
        title: "Design direction",
        body: "Illustrated day and night scenes pair with warm paper, stone and graphite surfaces. Product imagery is chosen for the subject of each page.",
      },
      {
        title: "Technology",
        body: "Built with Next.js, React and TypeScript, with content and enquiry APIs in the same application.",
      },
    ],
  },
  privacy: {
    label: "LEGAL",
    title: "Privacy policy.",
    intro: "Your privacy matters to us.",
    blocks: [
      {
        title: "Contact enquiries",
        body: "When you submit the contact form, your message and contact details are sent to our server and stored so we can respond. Please do not include sensitive information in an initial enquiry.",
      },
      {
        title: "Career introductions",
        body: "If you introduce yourself through the careers page, we store your name, email, chosen path, portfolio link and message so our team can review your note and respond. Please avoid sharing sensitive documents in the form.",
      },
      {
        title: "Website preferences",
        body: "The theme choice is saved locally in your browser. We do not use advertising cookies on this site.",
      },
    ],
  },
  terms: {
    label: "LEGAL",
    title: "Terms of use.",
    intro: "Please use this website responsibly.",
    blocks: [
      {
        title: "Website content",
        body: "The content on this site is for general information and may change as our services evolve.",
      },
      {
        title: "Project work",
        body: "Any project scope, timing and fees are agreed separately in writing.",
      },
    ],
  },
} as const;
