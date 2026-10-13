/**
 * Copy for the Our Commitment pages (HSE, Quality Policy, Code of Ethics),
 * taken from the old althailoman.com pages with spelling fixed.
 */

export type CommitmentSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: { title: string; text: string }[];
  callout?: string;
  /** Draws the ISO 9001 seven-principles cycle below the section. */
  isoDiagram?: boolean;
};

export type CommitmentContent = {
  h1: string;
  lead: string;
  sections: CommitmentSection[];
};

export const HSE: CommitmentContent = {
  h1: "Health, Safety & Environment",
  lead: "The health and safety of our employees, and of everyone associated with our day-to-day activities across the group companies, is given utmost importance. The company has evolved a robust HSE Policy.",
  sections: [
    {
      title: "Our commitment",
      paragraphs: [
        "Management is committed to providing and maintaining a safe and healthy workplace for all workers (including contractors and volunteers), clients, visitors and the public. This is achieved by adopting an independent health and safety management system with active employee participation, and by working towards a zero-accident target through a proactive approach: conducting risk assessments and mitigating all high-risk activities.",
        "Guidelines for first aid for burns, chemical spills, adult resuscitation and care of mental health are displayed prominently, and employees are educated on all these aspects periodically.",
        "The company complies with the health and safety rules and regulations of the Sultanate of Oman, and with OSHA requirements, to safeguard the health and safety of employees during day-to-day operations.",
        "A system for reporting and maintaining records of loss incidents and loss-time injuries is in place, and these are reviewed in every management meeting.",
      ],
    },
    {
      title: "Health and safety objectives",
      bullets: [
        "Eliminate or minimize workplace hazards and risks as far as reasonably practicable",
        "Ensure 100% compliance with legal requirements",
        "Zero fatality in the project",
        "Zero loss-time injury",
      ],
    },
    {
      title: "Every employee has the obligation",
      bullets: [
        "To stop any unsafe situation or activity that is potentially dangerous to life and property",
        "To ensure that environmental impacts are minimized",
        "To ensure that resource conservation is maximized",
        "To enable the Hazardous Waste Management Facility to handle wastes in a lawful manner",
        "To prevent accumulation of wastes at points of generation",
        "To establish an administrative framework and recommend the necessary infrastructure for proper collection, transport, recycling, recovery, treatment, storage and disposal of solid wastes",
        "To minimize the health effects associated with solid waste handling",
        "To prevent any unsafe activity that is potentially dangerous to life and property",
      ],
    },
    {
      title: "Management has the obligation",
      bullets: [
        "To ensure the technical reliability of the adopted technology in terms of safety, flexibility and sustainability under local conditions",
        "To prevent or minimize waste generation",
        "To ensure a clean and hygienic working environment",
        "To provide appropriate infrastructure for a healthy and safe work environment",
        "To prevent wasteful use of natural resources and minimize any hazardous impact of its activities on the ecological environment",
        "To ensure compliance with regulatory requirements at every stage of waste handling, as per MECA standards",
      ],
    },
  ],
};

export const QUALITY: CommitmentContent = {
  h1: "Quality Policy",
  lead: "As an ISO 9001:2015 certified company, we are driven by the seven key quality management principles: customer focus, leadership, engagement of people, process approach, improvement, evidence-based decision-making and relationship management.",
  sections: [
    {
      title: "The seven principles",
      cards: [
        {
          title: "Customer Focus",
          text: "Our focus is to meet and exceed customer expectations, treating every customer interaction as an opportunity to deliver more value, increasing repeat business, revenue and our reputation in the process.",
        },
        {
          title: "Leadership",
          text: "Unify the purpose and direction of our workforce and create productive environments for all employees to pursue quality objectives.",
        },
        {
          title: "Engagement of People",
          text: "Effectively and efficiently managing quality at all levels of our organization. We have deep trust and respect for all employees and stakeholders, ensure they understand the importance and value of their contributions, and empower people to take initiative and promote the quality culture without fear.",
        },
        {
          title: "Process Approach",
          text: "Our quality management system includes a wide array of inter-related processes that produce consistent and predictable results. We define objectives clearly and create formal processes to achieve them.",
        },
        {
          title: "Improvement",
          text: "We focus on continuous improvement, streamline root-cause investigations, enhance the drive for innovation and boost our ability to anticipate and react to internal and external opportunities.",
        },
        {
          title: "Evidence-Based Decision Making",
          text: "We base our decisions on analysis and evaluation of data to minimize risk and maximize operational efficiency, assess process performance and understand potential unintended consequences, striking a balance between evidence, experience and intuition.",
        },
        {
          title: "Relationship Management",
          text: "We manage relationships with external partners such as our suppliers and buyers, so that every relationship supports the quality of what we deliver.",
        },
      ],
    },
    {
      title: "Process approach in practice",
      bullets: [
        "Understand process interdependencies and analyze the impact of any changes",
        "Address risk proactively to optimize the overall outcomes of quality management",
        "Involve everyone in defining and understanding the processes, including internal teams and external parties such as suppliers and buyers",
      ],
    },
    {
      title: "Improvement in practice",
      bullets: [
        "Educate and train all levels of employees to run basic quality management tools and methodologies",
        "Connect improvement considerations to the development of new products",
        "Deploy specific processes to execute improvement projects across the organization",
        "Measure the results: employee training, process improvements and quality levels",
      ],
    },
    {
      title: "Relationship management in practice",
      bullets: [
        "Map out all relevant relationships with suppliers, partners, customers and investors",
        "Define KPIs and goals for each relationship",
        "Prioritize relationship management based on quality impact",
        "Measure the performance of each relationship and provide feedback to partners",
      ],
      callout: "We constantly review the effectiveness of our Quality Management Systems to achieve continual improvement.",
      isoDiagram: true,
    },
  ],
};

export const ETHICS: CommitmentContent = {
  h1: "Code of Ethics & Conduct",
  lead: "Al Thail Metal Recycling LLC has evolved its Code of Ethics & Conduct for the management, employees and all those associated with the company.",
  sections: [
    {
      title: "How we conduct ourselves",
      bullets: [
        "Treat each employee with trust and respect, and value every individual’s human dignity and family responsibilities",
        "Team members and those representing us, including agents and intermediaries, shall not directly or indirectly receive any illegal payments or benefits intended or perceived to fetch favorable gains to the individual",
        "Value the opinions of our customers and strive to address their needs; be truthful to our customers and bound to keep our commitments",
        "Enhance productivity and efficiency through open communication and co-operation with our team and business partners",
        "Contribute to national welfare by supporting the government and its lawful agencies",
        "Contribute to national and social development through job creation, tax payments and promotion of cultural and educational programs",
        "Conduct business while respecting the social values at home and abroad",
      ],
      callout:
        "Being a leading corporate entity in the Sultanate of Oman, we believe in our Corporate Social Responsibility and strive to contribute our best to the welfare of society.",
    },
  ],
};
