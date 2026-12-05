import type { Profile } from "@/types/profile";

// Single source of truth for portfolio copy. Edit content here, not inside components.
// Sources: LinkedIn profile PDF, the public Instagram bio, the owner's brief, the Musme website,
// and projects from the previous portfolio. Personal contact details from the PDF are left out on purpose.
export const profile: Profile = {
  name: "Haider Jalal",
  headline: "Full stack product engineer",
  description:
    "Full stack product engineer based in Islamabad, Pakistan, building AI automations, AI integrations, RAG systems, and AI content. Founder of Musme, working with clients remotely.",
  intro:
    "I build full stack products and AI systems, including automations, integrations, RAG, and AI receptionists. Based in Islamabad, working with clients remotely.",
  roles: ["Full stack product engineer", "AI automation and RAG", "Founder, Musme"],
  location: { city: "Islamabad", country: "Pakistan", countryCode: "PK" },
  agency: {
    name: "Musme",
    url: "https://musme.co",
    tagline: "AI automation, AI content, and digital products.",
  },
  portrait: {
    src: "/images/haider-portrait.png",
    alt: "Portrait of Haider Jalal",
  },
  about: {
    heading: "Full stack, with AI built in.",
    paragraphs: [
      "I'm a full stack product engineer based in Islamabad, Pakistan. I build the interface, the back end, and the integrations that hold a product together.",
      "My AI work covers automations, integrations, and RAG systems. I've built RAG systems for Diffie, a healthcare hospital, and for a large car showroom, and an AI receptionist for dental clinics. I'm also the founder of Musme, and I make UGC and marketing content with AI, including video editing.",
    ],
    facts: [
      { label: "Based in", value: "Islamabad, Pakistan" },
      { label: "Working", value: "Remote, with clients" },
      { label: "Focus", value: "Full stack, AI systems, content" },
      { label: "Founder of", value: "Musme" },
    ],
  },
  tickerItems: [
    "Full stack products",
    "AI automation",
    "AI integrations",
    "RAG systems",
    "AI receptionists",
    "AI content and video",
  ],
  services: [
    {
      title: "Full stack products",
      description:
        "Websites and web apps built end to end, from the interface to the back end, that load fast and work on every device.",
      icon: "websites",
      image: { src: "/projects/yfdental.jpg", alt: "YF Dental website" },
    },
    {
      title: "AI automation and integrations",
      description:
        "Workflows and integrations that connect your tools, remove repetitive manual work, and bring AI into the systems you already use.",
      icon: "automation",
    },
    {
      title: "RAG and AI receptionists",
      description:
        "RAG systems that answer from your own data, built for Diffie, a healthcare hospital, and a large car showroom. AI receptionists for dental clinics.",
      icon: "consultancy",
    },
    {
      title: "AI content and video",
      description:
        "UGC and marketing content for Instagram and TikTok, made with AI, plus video editing from concept to finished edit.",
      icon: "content",
    },
  ],
  projects: [
    {
      name: "Pak Tribal Furniture",
      summary:
        "Solid wood furniture brand with collection browsing and an enquiry-led sales flow.",
      url: "https://www.paktribalfurniture.com/",
      image: {
        src: "/projects/pak-tribal-furniture.jpg",
        alt: "Pak Tribal Furniture website",
      },
      tags: ["Web", "E-commerce", "SEO"],
    },
    {
      name: "YF Dental",
      summary:
        "Clinic site for two Western Sydney practices, built around free-consult bookings.",
      url: "https://yfdental.musme.co/",
      image: { src: "/projects/yfdental.jpg", alt: "YF Dental website" },
      tags: ["Web", "Bookings", "SEO"],
    },
    {
      name: "Bubish",
      summary:
        "Editorial site for a landscape, irrigation and interior studio in Islamabad.",
      url: "https://bubish.musme.co/",
      image: { src: "/projects/bubish.jpg", alt: "Bubish website" },
      tags: ["Brand", "UI", "Motion"],
    },
    {
      name: "OptiSource PK",
      summary:
        "B2B wholesale optical supply, with catalogue browsing and a trade inquiry pipeline.",
      url: "https://www.optisourcepk.com/",
      image: { src: "/projects/optisourcepk.jpg", alt: "OptiSource PK website" },
      tags: ["B2B", "Catalogue", "Leads"],
    },
    {
      name: "Divers Optics",
      summary:
        "Eyewear retail site with curated browsing and WhatsApp-led customer enquiries.",
      url: "https://www.diversoptics.com/",
      image: { src: "/projects/diversoptics.jpg", alt: "Divers Optics website" },
      tags: ["Retail", "UI", "Responsive"],
    },
    {
      name: "HonyB",
      summary:
        "Raw Sidr, Acacia, and Wildflower honey delivered across Pakistan. Orders are built online and confirmed by phone or WhatsApp.",
      url: "https://honyb.musme.co/",
      image: { src: "/projects/honyb.jpg", alt: "HonyB website" },
      tags: ["E-commerce", "Interactive", "Pakistan"],
    },
    {
      name: "Xander's",
      summary:
        "A 254-item menu, branch details, and online ordering for a gourmet café with four branches in Karachi and Islamabad.",
      url: "https://xanders.musme.co/",
      image: { src: "/projects/xanders.jpg", alt: "Xander's website" },
      tags: ["Food", "Ordering", "3D & AR"],
    },
    {
      name: "Mama Crochet",
      summary:
        "Handmade crochet for the home, gifts, and baby keepsakes, including custom pieces made from a visitor's own idea and colours.",
      url: "https://mamacrochet.musme.co/",
      image: { src: "/projects/mamacrochet.jpg", alt: "Mama Crochet website" },
      tags: ["Handmade", "Custom", "Gifts"],
    },
    {
      name: "Mastara",
      summary:
        "A 3D menu for a rooftop restaurant in Islamabad. Guests view any dish in 3D, add it to their order, and send it straight to the kitchen.",
      url: "https://mastara.musme.co/",
      image: { src: "/projects/mastara.jpg", alt: "Mastara website" },
      tags: ["3D menu", "Restaurant", "Ordering"],
    },
    {
      name: "Crema Lounge",
      summary:
        "A specialty coffee lounge in F-7 Markaz, Islamabad, with manual brews, all-day breakfast, and regular game nights and workshops.",
      url: "https://crema.musme.co/",
      image: { src: "/projects/crema.jpg", alt: "Crema Lounge website" },
      tags: ["Coffee", "Brunch", "Events"],
    },
    {
      name: "Contemporary Dental Care",
      summary:
        "Patient-focused dental care in Orlando and Ocoee, Florida, covering routine care, emergency visits, implants, cosmetic treatment, and clear aligners.",
      url: "https://contemporarydentalcare.com/",
      image: {
        src: "/projects/contemporary-dental-care.jpg",
        alt: "Contemporary Dental Care website",
      },
      tags: ["Dental", "Healthcare", "Orlando"],
    },
  ],
  contentAccounts: [
    {
      name: "Divers Optics",
      handle: "diversoptics",
      href: "https://instagram.com/diversoptics",
    },
    {
      name: "OptiSource PK",
      handle: "optisourcepk",
      href: "https://instagram.com/optisourcepk",
    },
    {
      name: "HonyB",
      handle: "honeyb.io",
      href: "https://instagram.com/honeyb.io",
    },
    {
      name: "Mama Crochet",
      handle: "mamacrochet",
      href: "https://instagram.com/mamacrochet",
    },
  ],
  tools: [
    {
      name: "TestShift",
      tagline: "Four AI agents. One QA shift.",
      summary:
        "Rent an AI QA team by the hour. Dev, Staging, UAT, and Prod agents test your site in a real browser, then hand you the bug report.",
      url: "https://testshift.musme.co/",
      image: { src: "/projects/testshift.jpg", alt: "TestShift homepage" },
      badge: "First 20 minutes free, no card needed",
      highlights: [
        "Each agent owns one environment and one kind of test",
        "Failures ranked by severity, with steps to reproduce",
        "Replayable browser checks for your CI",
      ],
    },
    {
      name: "Citable",
      tagline: "See your site the way AI search does.",
      summary:
        "Citable scans a page and shows what people see next to what AI search retrieves. Content that only appears after JavaScript loads gets flagged, because no major AI crawler runs JavaScript.",
      url: "https://citable.musme.co/",
      image: { src: "/projects/citable.jpg", alt: "Citable homepage headline" },
      badge: "One free page scan per browser",
      highlights: [
        "Rendered and retrieved views, side by side",
        "33 checks on every scanned page",
        "Personal AEO and GEO report, delivered on WhatsApp after payment",
      ],
    },
    {
      name: "PDFDesk",
      tagline: "Edit PDFs like a Word document",
      summary:
        "A free online PDF editor and PDF-to-Word converter. Edit text, add images and shapes, and download, with no sign-up needed.",
      url: "https://pdfdesk.musme.co/",
      image: { src: "/projects/pdfdesk.jpg", alt: "PDFDesk homepage" },
      badge: "Free, no account needed",
      highlights: [
        "Edit existing text, add images, shapes, and signatures",
        "PDF to Word keeps paragraphs, tables, and layout",
        "Word to PDF from DOCX, DOC, RTF, or ODT",
      ],
    },
  ],
  experience: [
    {
      role: "Head of Growth Strategy and Content",
      organization: "OmniSolve AI",
      period: "Oct 2026 - Present",
    },
    {
      role: "Senior AI Generalist",
      organization: "Rumiq Technologies",
      period: "Oct 2025 - Present",
    },
    {
      role: "Founder",
      organization: "Musme",
      period: "Jul 2024 - Present",
      summary:
        "AI automation, AI content, and digital products for owner-led businesses.",
    },
    {
      role: "Quality Assurance Engineer",
      organization: "ScholarBee",
      period: "Jul 2025 - Aug 2025",
      summary: "Tested the ScholarBee product.",
    },
    {
      role: "Marketing Manager",
      organization: "National Incubation Center for Aerospace Technologies",
      period: "Jul 2025 - Aug 2025",
    },
    {
      role: "Automation Engineer",
      organization: "Code Huddle",
      period: "Feb 2025 - Jun 2025",
    },
    {
      role: "Software Developer",
      organization: "Code Huddle",
      period: "Jan 2025",
    },
    {
      role: "Project Manager",
      organization: "Excelerate",
      period: "Feb 2025 - Mar 2025",
      summary:
        "Supported planning for a Global Experiential Learning Event and helped define project scope, goals, and deliverables with cross-functional teams.",
    },
    {
      role: "Full Stack Developer",
      organization: "RFZ Digital",
      period: "Jan 2024 - Apr 2024",
    },
  ],
  education: [
    {
      school: "COMSATS University Islamabad",
      degree: "Bachelor's degree, Software Engineering",
      period: "Sep 2020 - Jun 2024",
    },
  ],
  socials: [
    {
      label: "LinkedIn",
      handle: "in/haiderjalal",
      href: "https://linkedin.com/in/haiderjalal",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      handle: "@haider.jalals",
      href: "https://instagram.com/haider.jalals",
      icon: "instagram",
    },
    {
      label: "Facebook",
      handle: "facebook.com/haiderjalalo",
      href: "https://www.facebook.com/haiderjalalo",
      icon: "facebook",
    },
    {
      label: "Musme",
      handle: "musme.co",
      href: "https://musme.co",
      icon: "website",
    },
  ],
};
