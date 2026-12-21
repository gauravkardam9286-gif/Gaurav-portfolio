export type ProjectStatus = "In Progress" | "Concept" | "Details to Confirm";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status: ProjectStatus;
  shortDescription: string;
  technologies: string[];
  overview: string;
  problemStatement: string;
  workingPrinciple: string;
  learningOutcomes: string[];
  statusNote: string;
}

export interface ProgrammingSkill {
  id: string;
  language: string;
  fileTag: string;
  status: string;
  statusType: "foundation" | "learning";
  summary: string;
}

export interface RoadmapStage {
  stage: string;
  title: string;
  status: "Active" | "Planned";
  topics: string[];
}

export interface HardwareSkillGroup {
  id: string;
  title: string;
  note: string;
  isExploring?: boolean;
  items: string[];
}

export interface SocialProfile {
  id: "linkedin" | "github" | "leetcode";
  name: string;
  handle: string;
  description: string;
  cta: string;
  href: string;
}

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const PROFILE = {
  heading: "Hi, I'm Gaurav Kardam.",
  name: "Gaurav Kardam",
  initials: "GK",
  subtitle:
    "Electronics & Communication Engineering Student | Python Learner | Embedded Systems Enthusiast",
  heroIntro: [
    "I am an Electronics and Communication Engineering student at Raj Kumar Goel Institute of Technology (RKGIT), affiliated with AKTU. I am interested in programming, Python, electronics, embedded systems, VLSI and semiconductor technology.",
    "I enjoy learning new technologies and building practical projects that connect hardware and software.",
  ],
  aboutHeading: "About Me",
  aboutParagraphs: [
    "I am a B.Tech student in Electronics and Communication Engineering at Raj Kumar Goel Institute of Technology (RKGIT), affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU). As a student, I focus on building a clear, practical foundation across both hardware and software.",
    "On the software side, I work on programming fundamentals in C and am currently learning Python step by step—starting from core syntax and data structures before moving deeper into object-oriented programming and core language features.",
    "On the hardware side, I enjoy experimenting with electronics, Arduino and microcontrollers, sensors, and simple circuit interfacing. I am also drawn to VLSI and semiconductor technology, as well as robotics and automation, as areas I want to study and understand more closely over time.",
    "Everything I share here reflects where I actually am as a learner: honest about what is still in progress, what is a concept, and what I am actively practicing.",
  ],
  aboutInterests: [
    "Programming",
    "Python development",
    "Electronics",
    "Embedded systems",
    "Arduino and microcontrollers",
    "VLSI and semiconductor technology",
    "Robotics and automation",
  ],
  quickFacts: [
    { label: "Degree", value: "B.Tech — ECE" },
    { label: "Institute", value: "RKGIT, Ghaziabad" },
    { label: "University", value: "AKTU" },
    { label: "Active Focus", value: "C, Python & Embedded Systems" },
    { label: "Exploring", value: "VLSI, Semiconductors & Robotics" },
  ],
  education: {
    degree: "B.Tech — Electronics and Communication Engineering (ECE)",
    institution: "Raj Kumar Goel Institute of Technology (RKGIT)",
    affiliation:
      "Affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    summary:
      "Studying core electronics, digital systems, programming fundamentals, and microcontroller-based coursework.",
  },
  photoPath: "/images/gaurav-profile.jpg",
  resumePath: "/resume/Gaurav-Kardam-Resume.pdf",
  contactHeading: "Let's Connect",
  contactText:
    "Have a project idea, study topic, or opportunity to share? Feel free to reach out—I'm always glad to connect with fellow students and engineers.",
} as const;

export const PROGRAMMING_SKILLS: ProgrammingSkill[] = [
  {
    id: "c",
    language: "C",
    fileTag: "main.c",
    status: "Fundamentals & Practice",
    statusType: "foundation",
    summary: "Programming fundamentals and practical learning.",
  },
  {
    id: "python",
    language: "Python",
    fileTag: "roadmap.py",
    status: "Currently Learning",
    statusType: "learning",
    summary: "Currently Learning — following a structured topic-by-topic roadmap.",
  },
];

export const PYTHON_ROADMAP: RoadmapStage[] = [
  {
    stage: "Stage 1",
    title: "Python Fundamentals",
    status: "Active",
    topics: [
      "Variables and Data Types",
      "Operators",
      "Conditional Statements",
      "Loops",
      "Functions",
      "Strings and Lists",
      "Tuples, Sets and Dictionaries",
    ],
  },
  {
    stage: "Stage 2",
    title: "Object-Oriented Programming",
    status: "Planned",
    topics: [
      "Classes and Objects",
      "Constructors",
      "Inheritance",
      "Encapsulation",
      "Polymorphism",
      "Abstraction",
      "Class Methods and Static Methods",
    ],
  },
  {
    stage: "Stage 3",
    title: "Core Python",
    status: "Planned",
    topics: ["File Handling", "Exception Handling"],
  },
];

export const HARDWARE_SKILL_GROUPS: HardwareSkillGroup[] = [
  {
    id: "electronics",
    title: "Electronics",
    note: "Foundations practiced in labs and simple benchtop circuits",
    items: [
      "Digital Electronics",
      "Basic Circuit Design",
      "Electronic Components",
    ],
  },
  {
    id: "embedded",
    title: "Embedded Systems",
    note: "Hardware-software interfacing with microcontrollers",
    items: [
      "Arduino Uno",
      "Microcontrollers",
      "Sensor Interfacing",
      "Embedded C/C++",
    ],
  },
  {
    id: "exploring",
    title: "Currently Exploring",
    note: "Long-term engineering interests I am gradually studying",
    isExploring: true,
    items: [
      "VLSI",
      "Semiconductor Technology",
      "Verilog HDL",
      "Robotics",
      "Automation",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smart-cooling-helmet",
    index: "01",
    title: "Smart Cooling Helmet",
    status: "In Progress",
    shortDescription:
      "Temperature-aware wearable cooling setup using an Arduino Uno, DHT22 sensor, and MOSFET-switched cooling fan.",
    technologies: [
      "Arduino Uno",
      "DHT22 Temperature Sensor",
      "IRFZ44N MOSFET",
      "Cooling Fan",
      "Embedded C/C++",
    ],
    overview:
      "A hardware-software embedded project designed to monitor temperature conditions inside a helmet and automatically regulate a small cooling fan for better thermal comfort.",
    problemStatement:
      "Extended helmet use in warm conditions leads to heat buildup and discomfort. Manual fan switches are inconvenient, so a threshold-based automatic approach is being explored.",
    workingPrinciple:
      "The DHT22 sensor measures ambient temperature and humidity and sends digital readings to the Arduino Uno. Embedded C/C++ logic compares readings against a threshold and drives an IRFZ44N MOSFET as a low-side switch to control power to the cooling fan.",
    learningOutcomes: [
      "Interfacing digital environmental sensors (DHT22) with Arduino Uno",
      "Switching higher-current loads safely using an N-channel MOSFET (IRFZ44N)",
      "Writing threshold-based Embedded C/C++ control logic",
      "Considering power management and compact wiring inside a wearable form factor",
    ],
    statusNote:
      "Currently in progress. Source code and verified test results will be added once the build is complete.",
  },
  {
    id: "arduino-automatic-gate",
    index: "02",
    title: "Arduino Automatic Gate System",
    status: "Details to Confirm",
    shortDescription:
      "Proximity-triggered gate mechanism pairing an Arduino controller with ultrasonic distance sensing and a servo motor.",
    technologies: ["Arduino", "Ultrasonic Sensor", "Servo Motor"],
    overview:
      "An automation-focused microcontroller project exploring contactless object detection to open and close a scaled gate arm using a servo motor.",
    problemStatement:
      "Manual gate operation requires direct intervention. Automating basic entry detection demonstrates a clear sensing-to-actuation embedded workflow.",
    workingPrinciple:
      "An ultrasonic sensor measures echo return time to estimate distance. When an object enters the configured proximity range, the Arduino rotates the servo motor to open the gate and returns it closed once the path clears.",
    learningOutcomes: [
      "Distance measurement using ultrasonic pulse timing",
      "PWM-based angular control with servo motors",
      "Structuring state-based open/close logic",
      "Handling sensor noise and mechanical clearance",
    ],
    statusNote:
      "Scope and implementation details are marked to confirm before publishing final documentation.",
  },
  {
    id: "sensor-electronics-experiments",
    index: "03",
    title: "Sensor-Based Electronics Experiments",
    status: "In Progress",
    shortDescription:
      "Ongoing breadboard and microcontroller labs covering sensors, LCD readouts, LEDs, and practical circuit interfacing.",
    technologies: [
      "Sensors",
      "Microcontrollers",
      "LCD",
      "LEDs",
      "Circuit Interfacing",
    ],
    overview:
      "A collection of small, focused electronics experiments built to strengthen fundamentals—from basic LED indicators and sensor inputs to live character LCD status displays.",
    problemStatement:
      "Textbook electronics concepts become far easier to grasp through real wiring, measurement, and troubleshooting on physical circuits.",
    workingPrinciple:
      "Each experiment isolates a single building block: reading analog or digital sensor signals into a microcontroller, processing values in code, and displaying clear feedback via LEDs or LCD modules.",
    learningOutcomes: [
      "Breadboard layout, polarity awareness, and systematic debugging",
      "Displaying live sensor readings on LCD modules",
      "Using pull-up/pull-down resistors and current-limiting resistors for LEDs",
      "Translating simple schematics into working benchtop circuits",
    ],
    statusNote:
      "Ongoing lab practice. Individual notes and code repositories are not yet publicly linked.",
  },
  {
    id: "solar-atmospheric-water-generator",
    index: "04",
    title: "Solar-Powered Atmospheric Water Generator",
    status: "Concept",
    shortDescription:
      "System design concept combining solar power, sensor monitoring, and atmospheric moisture harvesting principles.",
    technologies: [
      "Renewable Energy",
      "Electronics",
      "Sensors",
      "System Design",
    ],
    overview:
      "An early-stage engineering concept exploring how solar power and embedded monitoring could support a compact atmospheric water generation setup in off-grid settings.",
    problemStatement:
      "Reliable drinking water is difficult to access without grid power or plumbing infrastructure. Combining solar energy with ambient moisture condensation is an interesting direction to study.",
    workingPrinciple:
      "Conceptually, solar panels provide regulated electrical power for a moisture condensation stage, while environmental sensors track temperature, humidity, and operating status to guide efficient power usage.",
    learningOutcomes: [
      "Systems-level thinking across power, sensing, and thermal stages",
      "Evaluating energy budgets and renewable power constraints",
      "Mapping sensor inputs to practical automated control ideas",
      "Distinguishing early feasibility concepts from physical prototypes",
    ],
    statusNote:
      "Strictly a design concept—not a completed or tested physical prototype.",
  },
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/gauravkardam9286",
    description:
      "Connect for engineering discussions, student collaborations, and opportunities.",
    cta: "Visit LinkedIn",
    href: "https://www.linkedin.com/in/gauravkardam9286/",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@gauravkardam9286-gif",
    description:
      "Code repositories, embedded experiments, and Python practice work.",
    cta: "Explore GitHub",
    href: "https://github.com/gauravkardam9286-gif",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "u/gauravleetcoder",
    description:
      "Algorithmic problem-solving practice and programming progression.",
    cta: "View LeetCode",
    href: "https://leetcode.com/u/gauravleetcoder/",
  },
];
