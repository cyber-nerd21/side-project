// All public profile details live here. Use paths from /public for local files.
const name = "Shreya Singh";

export const portfolio = {
  name,
  specialty: "Computer Engineering & Enterprise Sales",
  city: "Mumbai, India",
  location: "Mumbai, Maharashtra, India",
  timeZone: "Asia/Kolkata",
  statement:
    "I help businesses find ERP software that fits how their teams sell, manage stock and get paid.",

  // An illustrative order workflow for the interactive graphic, not a client case study.
  orderSteps: [
    {
      id: "sales",
      title: "Sales",
      action: "Take the order",
      detail: "A customer places an order. I ask how the sales team checks stock before promising a delivery date.",
    },
    {
      id: "inventory",
      title: "Inventory",
      action: "Reserve stock",
      detail: "The warehouse sets the items aside. Can sales see the updated stock level as soon as that happens?",
    },
    {
      id: "finance",
      title: "Finance",
      action: "Issue an invoice",
      detail: "Once the order ships, can finance create an invoice from the original order without retyping prices and quantities?",
    },
    {
      id: "crm",
      title: "CRM",
      action: "Follow up",
      detail: "The customer calls about delivery. Can the account manager see the order, shipment and invoice together?",
    },
  ] as const,

  intro: [
    "I start with the people",
    "behind the process.",
  ],
  bio: [
    `I’m ${name}, a computer engineer based in Mumbai. I work in enterprise sales, helping teams turn everyday business problems into clear software requirements.`,
    "One of my favourite ways to understand a business is to follow a single order. Who checks stock? Who sends the invoice? Where does someone have to enter the same details twice?",
  ],

  expertise: [
    {
      title: "Enterprise sales",
      description:
        "I bring business and technical teams into the same conversation. Together, we define what the software needs to do and how to compare the options.",
    },
    {
      title: "ERP & IT solutions",
      description:
        "I trace how information moves from a sales order to inventory and invoicing. That helps me identify where enterprise resource planning (ERP) software could connect teams and reduce duplicate work.",
    },
    {
      title: "Business development",
      description:
        "I use strategic planning to focus on companies whose operational needs match the technology on offer. A first conversation helps establish whether there’s a good fit.",
    },
    {
      title: "Client relationships",
      description:
        "I stay close to the people using and buying the software. Clear expectations, regular conversations and follow-through help me keep up with changing needs.",
    },
    {
      title: "Strategic partnerships",
      description:
        "I look for partners with complementary expertise and a shared understanding of the client’s goals. I like to clarify early on what each person can contribute.",
    },
  ],

  // Interactive examples with sample data, independent of client work.
  projects: [
    {
      id: "sales",
      title: "Sales Dashboard",
      description: "Switch between years to compare total revenue and spot monthly sales trends.",
      stack: ["React", "TypeScript", "SVG"],
    },
    {
      id: "inventory",
      title: "Inventory Tracker",
      description: "Adjust stock as orders come in and see when it’s time to reorder.",
      stack: ["React", "TypeScript"],
    },
    {
      id: "tasks",
      title: "Task Manager",
      description: "Check off client follow-ups and track progress through the day.",
      stack: ["React", "HTML", "CSS"],
    },
  ] as const,
  technologyIntro:
    "I learned Java in college. The demos here use React and TypeScript to explore the everyday decisions sales teams make.",
  technologies: [
    { id: "code", category: "Programming", tools: ["Java", "TypeScript"] },
    { id: "web", category: "Web development", tools: ["React", "HTML", "CSS", "SVG"] },
    { id: "business", category: "Business systems", tools: ["ERP", "CRM"] },
  ] as const,

  experience: [
    {
      role: "Enterprise Sales Specialist",
      company: "Nuvensys Solutions LLP",
      dates: "Joined June 2025",
      location: "Navi Mumbai, Maharashtra, India",
      type: "Full-time · On-site",
      description:
        "I worked with business teams to understand their sales and inventory processes, evaluate ERP and IT solutions, and build relationships with technology partners.",
    },
  ],
  education: {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    college: "Datta Meghe College of Engineering",
    university: "University of Mumbai",
    dates: "July 2012 – May 2016",
    description:
      "My computer science coursework taught me to break a problem into smaller steps. I use the same approach when I talk through a business process with a client.",
    activities: [
      "Finance Club",
      "Volunteer Activities",
      "Entrepreneurship Cell",
      "Computer Society of India",
      "Cultural Committee",
    ],
  },

  closing: "I’m open to conversations about enterprise sales, technology partnerships and new opportunities.",
  portrait: "",
  // Empty contacts stay disabled. Include the country code for WhatsApp and a full LinkedIn URL.
  email: "",
  whatsapp: "",
  linkedin: "",
  resume: "",
};
