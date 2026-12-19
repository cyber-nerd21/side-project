// All public profile details live here. Use paths from /public for local files.
const name = "Shreya Singh";

export const portfolio = {
  name,
  specialty: "Enterprise Sales & ERP Solutions",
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
    `I’m ${name}, a B2B technology sales professional based in Mumbai. My background in computer engineering helps me translate everyday business problems into software requirements.`,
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

  experience: [
    {
      role: "Director",
      company: "Nuvensys Solutions LLP",
      dates: "June 2025 – Present",
      location: "Navi Mumbai, Maharashtra, India",
      type: "Full-time · On-site",
      description:
        "My role brings together entrepreneurship and enterprise technology sales. I work with companies to identify suitable ERP and IT solutions, develop new business and build strategic partnerships.",
    },
  ],
  education: {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    college: "Datta Meghe College of Engineering",
    university: "University of Mumbai",
    dates: "July 2012 – May 2016",
    description:
      "Studying computer engineering and working with Java gave me a technical foundation for discussing software with clients.",
    activities: [
      "Finance Club",
      "Volunteer Activities",
      "Entrepreneurship Cell",
      "Computer Society of India",
      "Cultural Committee",
    ],
  },

  closing: "I’m open to conversations about enterprise sales, technology partnerships and new opportunities.",
  // Empty fields stay hidden. Use a full URL for LinkedIn.
  portrait: "",
  email: "",
  phone: "",
  linkedin: "",
  resume: "",
};