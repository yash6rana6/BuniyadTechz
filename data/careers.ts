export const careers = {
  heroAction: "Introduce yourself",
  opening: {
    label: "PEOPLE MAKE THE WORK",
    heading: "The best work is made together.",
    body: "We are a small studio building websites and software that solve real problems. We value curiosity, care in the details and people who can explain why a decision matters.",
  },
  paths: {
    label: "FIND YOUR WAY IN",
    heading: "Two ways to start a conversation.",
    note: "We are not advertising a fixed vacancy today. If your work fits what we build, we would still like to hear from you.",
    items: [
      { id: "internship", number: "01", title: "Internships", eyebrow: "LEARN BY MAKING", body: "For people at the start of their career who want to practise on useful work, ask good questions and learn how a product moves from idea to release.", points: ["Show us something you made", "Tell us what you learned", "Share the area you want to explore"] },
      { id: "experienced", number: "02", title: "Experienced roles", eyebrow: "BRING YOUR POINT OF VIEW", body: "For designers, developers and product minded people who can take ownership, work across disciplines and make complex work feel clear.", points: ["Show the problem behind your work", "Explain the decisions you made", "Tell us where you want to contribute"] },
    ],
  },
  process: {
    label: "WHAT HAPPENS NEXT",
    heading: "A simple, human process.",
    steps: [
      { number: "01", title: "Send a note", body: "A few honest lines and a link to your work are enough to begin." },
      { number: "02", title: "We review the fit", body: "We look at your thinking, your work and where you want to grow." },
      { number: "03", title: "Talk it through", body: "If there is a useful next step, we will get in touch for a conversation." },
    ],
  },
  form: {
    label: "OPEN INTRODUCTIONS",
    heading: "Tell us what you care about making.",
    body: "No long application form. Give us a way to reach you, a link to your work and a little context about what you want to do next.",
    fields: { name: "Your name", email: "Email address", track: "I am interested in", portfolio: "Work or portfolio link", message: "A note about you", website: "Website" },
    trackPlaceholder: "Choose a path",
    submit: "Send introduction",
    sending: "Sending…",
    success: "Your introduction is in. Thank you for taking the time to write to us.",
    error: "We couldn't send your note right now. Please try again or email us directly.",
    privacy: "We only use these details to review your introduction and contact you about it.",
    fallback: "Prefer email?",
  },
} as const;
