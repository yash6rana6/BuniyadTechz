export const serviceDetails: Record<
  string,
  {
    intro: string;
    deliverables: string[];
    idealFor: string;
    approach: string[];
  }
> = {
  "web-development": {
    intro:
      "From a clear first impression to the last detail on a phone screen, we build websites that are easy to use and easy to maintain.",
    deliverables: [
      "Responsive page design",
      "Frontend development",
      "Content structure and navigation",
      "Performance and accessibility checks",
      "Launch support",
    ],
    idealFor:
      "Businesses ready to replace an outdated site or launch a stronger digital presence.",
    approach: [
      "Map the pages and the decisions visitors need to make.",
      "Design the key screens before development begins.",
      "Build, test across devices and prepare the site for launch.",
    ],
  },
  "ai-integration": {
    intro:
      "AI works best when it solves a specific problem. We look for the repetitive task or slow handoff first, then choose the right integration.",
    deliverables: [
      "Use case discovery",
      "Workflow design",
      "AI feature integration",
      "Human review points",
      "Testing and iteration",
    ],
    idealFor:
      "Teams with a clear workflow they want to speed up or a product experience they want to improve.",
    approach: [
      "Define a measurable use case and the limits of automation.",
      "Prototype the interaction with real inputs.",
      "Integrate it into the product and check the results with users.",
    ],
  },
  "software-development": {
    intro:
      "When off the shelf tools do not fit the way you work, a focused custom system can make the day simpler.",
    deliverables: [
      "Requirements and scope",
      "Application architecture",
      "Interface and backend development",
      "Data workflows",
      "Testing and handover",
    ],
    idealFor:
      "Businesses with a process that needs a purpose built tool rather than another spreadsheet.",
    approach: [
      "Understand the current process and where it breaks down.",
      "Prioritise the smallest useful release.",
      "Build in stages so the product can grow with real feedback.",
    ],
  },
  "landing-page-design": {
    intro:
      "One page. One clear job. We make the message, design and call to action work together.",
    deliverables: [
      "Message hierarchy",
      "Page design",
      "Responsive development",
      "Lead capture flow",
      "Performance review",
    ],
    idealFor:
      "Campaigns, new offers and early stage products that need a focused destination.",
    approach: [
      "Agree on the audience and the action the page should prompt.",
      "Shape the story from headline to proof to enquiry.",
      "Build a fast page and refine it around real responses.",
    ],
  },
  "admin-panel-development": {
    intro:
      "Good internal software should make the next task obvious, especially when the data behind it is complex.",
    deliverables: [
      "Workflow mapping",
      "Dashboard and table design",
      "Roles and permissions",
      "Forms and reporting views",
      "Responsive admin interface",
    ],
    idealFor:
      "Teams managing customers, operations, content or reporting across several tools.",
    approach: [
      "Learn the jobs each role needs to complete.",
      "Sketch the most important views and actions.",
      "Build the panel around clear states, permissions and feedback.",
    ],
  },
  "full-stack-web-development": {
    intro:
      "We connect a considered interface with the systems, data and logic that make it useful.",
    deliverables: [
      "Product planning",
      "Frontend and backend development",
      "Database design",
      "API integrations",
      "Deployment and support",
    ],
    idealFor:
      "Founders and teams building a web product that needs more than a marketing site.",
    approach: [
      "Turn the idea into a practical first release.",
      "Design the user journey and technical foundation together.",
      "Build, test and ship in reviewable stages.",
    ],
  },
};

export const projectDetails: Record<
  string,
  { stage: string; audience: string; modules: string[]; goals: string[] }
> = {
  "pariksha-pillar": {
    stage: "Planned product",
    audience: "Competitive exam aspirants",
    modules: [
      "Previous year question practice",
      "Timed mock examinations",
      "Attempt history",
      "Performance breakdowns",
      "Admin tools for content",
    ],
    goals: [
      "Keep the exam interface focused and distraction free.",
      "Help learners understand speed and accuracy over time.",
      "Design for large numbers of simultaneous learners.",
    ],
  },
  "school-management-system": {
    stage: "Planned SaaS platform",
    audience: "Schools and their administration teams",
    modules: [
      "Student records",
      "Teacher dashboard",
      "Attendance",
      "Examinations",
      "Fee management",
      "Timetables",
      "Reports and analytics",
    ],
    goals: [
      "Bring everyday school operations into one place.",
      "Give each role the information it needs.",
      "Reduce manual entry and make records easier to find.",
    ],
  },
};

export const articleDetails: Record<
  string,
  {
    sections: { heading: string; body: string; points: string[] }[];
    takeaway: string;
  }
> = {
  "school-website": {
    sections: [
      {
        heading: "The front door is now digital",
        body: "A parent may visit a school's website before they ever speak to its staff. The site should answer the obvious questions quickly and show what daily school life is really like.",
        points: [
          "Admissions and enquiry information",
          "Fees, notices and calendar",
          "Facilities, staff and achievements",
        ],
      },
      {
        heading: "Make the routine tasks easy",
        body: "The most visited pages are often the most practical ones. A clear navigation system can save time for both families and the office team.",
        points: [
          "Work well on a phone",
          "Keep key information current",
          "Give every enquiry a clear next step",
        ],
      },
    ],
    takeaway:
      "A school site works hardest when it is maintained as a useful service, not treated as a one time brochure.",
  },
  "erp-system": {
    sections: [
      {
        heading: "One connected view",
        body: "When information sits in different spreadsheets and messages, everyday work takes longer. An ERP can give each person a reliable place to find and update the records they need.",
        points: [
          "Student and staff records",
          "Attendance and timetables",
          "Fees, examinations and reports",
        ],
      },
      {
        heading: "Design for the people using it",
        body: "An administrator, teacher and parent do not need the same screen. Useful roles and permissions keep each workflow focused while protecting sensitive information.",
        points: [
          "Clear role based dashboards",
          "Simple forms and status feedback",
          "Practical reporting views",
        ],
      },
    ],
    takeaway:
      "The best school software reduces repeated work and gives people more time for the work that needs their attention.",
  },
  "portfolio-website": {
    sections: [
      {
        heading: "Show the work, then the thinking",
        body: "A project screenshot is a start. A short explanation of the problem, choices and outcome helps visitors understand what you can actually do.",
        points: [
          "A small set of strong projects",
          "Your role and contribution",
          "Links to live work when available",
        ],
      },
      {
        heading: "Make contact effortless",
        body: "A portfolio should make it easy to find the person behind the work and start a conversation. Keep the site fast, readable and comfortable on mobile.",
        points: [
          "A clear introduction",
          "Accessible contact details",
          "A simple, responsive layout",
        ],
      },
    ],
    takeaway:
      "A useful portfolio is an invitation to talk about the work, not just a gallery of finished screens.",
  },
};

export const pageExtras: Record<
  string,
  {
    label: string;
    heading: string;
    lead: string;
    items: { title: string; body: string }[];
  }
> = {
  careers: {
    label: "HOW WE WORK",
    heading: "Care in the work. Room to grow.",
    lead: "Good collaboration needs clear thinking, honest feedback and the freedom to keep learning.",
    items: [
      { title: "Think together", body: "Design, development and product decisions belong in the same conversation." },
      { title: "Own the details", body: "Small decisions shape the experience. We make room to ask why they matter." },
      { title: "Keep learning", body: "We share what we know, stay curious and improve the work as we go." },
    ],
  },
  about: {
    label: "HOW WE THINK",
    heading: "Curiosity before code.",
    lead: "The first conversation is about the business problem, not a list of features.",
    items: [
      {
        title: "Ask better questions",
        body: "We look at the audience, the current process and the decisions the product must help people make.",
      },
      {
        title: "Show the thinking",
        body: "Early sketches and clear tradeoffs make it easier to choose a direction together.",
      },
      {
        title: "Build for change",
        body: "A useful foundation leaves room for a new page, a new feature or a new audience later.",
      },
    ],
  },
  services: {
    label: "WORKING TOGETHER",
    heading: "Not sure which service fits?",
    lead: "Start with the outcome you need. We can help shape the right scope from there.",
    items: [
      {
        title: "A stronger presence",
        body: "A focused landing page or a complete website can make the first conversation with customers clearer.",
      },
      {
        title: "A better workflow",
        body: "Custom software and admin panels can bring scattered tasks into one usable system.",
      },
      {
        title: "A new product",
        body: "Full stack development and carefully chosen AI features can help turn an idea into a useful first release.",
      },
    ],
  },
  work: {
    label: "PRODUCT ROADMAP",
    heading: "Building in the open.",
    lead: "These are upcoming products, shared as plans rather than finished case studies.",
    items: [
      {
        title: "Start with the real task",
        body: "Each product is planned around a practical daily need: exam preparation or school operations.",
      },
      {
        title: "Make complexity manageable",
        body: "The interfaces will need to make large amounts of information feel clear and actionable.",
      },
      {
        title: "Grow in stages",
        body: "A useful first release creates a foundation for later modules and improvements.",
      },
    ],
  },
  clients: {
    label: "PARTNERSHIP",
    heading: "Clear work, clear conversations.",
    lead: "The best projects make space for questions, decisions and honest feedback.",
    items: [
      {
        title: "Shared priorities",
        body: "We agree on the most important outcomes before work begins.",
      },
      {
        title: "Visible progress",
        body: "Designs and builds are reviewed in stages, so there are no surprises at the end.",
      },
      {
        title: "A proper handover",
        body: "The finished product should be understandable to the people who will own it.",
      },
    ],
  },
  contact: {
    label: "BEFORE WE BEGIN",
    heading: "A useful first message.",
    lead: "You do not need a formal brief. These details help us understand where to start.",
    items: [
      { title: "The idea", body: "What are you trying to build or improve?" },
      {
        title: "The audience",
        body: "Who will use it, and what do they need to do?",
      },
      {
        title: "The timing",
        body: "Is there a launch date or a decision coming up?",
      },
    ],
  },
  blog: {
    label: "EXPLORE THE JOURNAL",
    heading: "Read by topic.",
    lead: "A small collection of practical guides from the Buniyad Techz team.",
    items: [
      {
        title: "Web development",
        body: "Sites that communicate clearly and work well across devices.",
      },
      {
        title: "Software",
        body: "The systems behind useful products and smoother operations.",
      },
      {
        title: "Education",
        body: "Digital tools for schools, learners and their communities.",
      },
    ],
  },
  stats: {
    label: "AT A GLANCE",
    heading: "The numbers we can stand behind.",
    lead: "A few facts from the current Buniyad Techz offering and product roadmap.",
    items: [
      {
        title: "6 service areas",
        body: "From landing pages and websites to AI integrations and full stack software.",
      },
      {
        title: "2 products in planning",
        body: "Pariksha Pillar and a school management platform are on the roadmap.",
      },
      {
        title: "15 days of launch support",
        body: "The current service offer includes free support for the first 15 days after launch.",
      },
    ],
  },
  colophon: {
    label: "DESIGN NOTES",
    heading: "A site with its own point of view.",
    lead: "The design combines architectural illustration with clear product storytelling.",
    items: [
      {
        title: "Typography",
        body: "Georgia gives the large editorial headings character, while Inter keeps navigation and longer text comfortable to read.",
      },
      {
        title: "Colour",
        body: "Paper, limestone, graphite and muted olive follow the artwork in both light and dark themes.",
      },
      {
        title: "Interaction",
        body: "Motion stays small: hover feedback, image transitions and a moving service ticker.",
      },
    ],
  },
  privacy: {
    label: "YOUR INFORMATION",
    heading: "What happens to the details you send.",
    lead: "Contact enquiries and career introductions are stored so the Buniyad Techz team can review and respond to them.",
    items: [
      {
        title: "Information you send",
        body: "We use the details and message you submit to reply to your enquiry or career introduction.",
      },
      {
        title: "Preferences",
        body: "A theme preference may be saved in your browser. This site does not add advertising or analytics cookies.",
      },
      {
        title: "Questions",
        body: "Contact Buniyad Techz using the published email address for privacy questions.",
      },
    ],
  },
  terms: {
    label: "USING THIS SITE",
    heading: "A few practical points.",
    lead: "The website describes Buniyad Techz's services and upcoming ideas.",
    items: [
      {
        title: "Information",
        body: "Service descriptions and project plans may change as the work develops.",
      },
      {
        title: "Project agreements",
        body: "A project scope, timing and price are agreed separately before work begins.",
      },
      {
        title: "Get in touch",
        body: "Use the contact page if you need clarification about a service or a proposed project.",
      },
    ],
  },
};
