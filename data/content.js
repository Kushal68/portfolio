// Edit this file to update the text, links and projects on your site.

export const site = {
  name: "Kushal Pariyar",
  url: "https://pariyarkushal.com.np",
  role: "Software Engineer",
  intro: "crafting reliable, thoughtful products that people enjoy using.",
  description:
    "Kushal Pariyar is a software engineer who builds reliable, thoughtful products. See selected projects, experience and how to get in touch.",
  available: true,
  footer: "© 2026 Kushal Pariyar",
};

export const about =
  "I’m Kushal Pariyar, a software engineering graduate with practical experience in backend and full-stack development and a strong understanding of REST APIs and database management. I’m eager to contribute to real-world projects and keep growing as an engineer in a collaborative team.";

export const contact = {
  email: "pariyar.kushal825@gmail.com",
  github: { label: "github.com/Kushal68", href: "https://github.com/Kushal68" },
  linkedin: {
    label: "linkedin.com/in/kushal-pariyar-06726b296",
    href: "https://www.linkedin.com/in/kushal-pariyar-06726b296/",
  },
  twitter: { label: "@_pariyar_kushal", href: "https://twitter.com/_pariyar_kushal" },
};

// Put screenshots in /public/images and set `image` to the file name.
export const projects = [
  {
    title: "Detrenebrod",
    kind: "Food and bakery",
    description:
      "A website for Det Rene Brød, an organic Danish bakery. It has a product catalog, online ordering, delivery management and an admin dashboard for inventory and orders.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://jellyfish-app-tofx7.ondigitalocean.app/",
    image: { src: "/images/bakery.jpg", width: 1000, height: 454 },
  },
  {
    title: "Yatra",
    kind: "Travel and hospitality",
    description:
      "A multi-tenant travel platform for designing itineraries, planning budgets and collaborating, built for travel agencies.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://yatra-frontend-three.vercel.app/home",
    image: { src: "/images/yatra.jpg", width: 1000, height: 528 },
  },
  {
    title: "GharBetiBa",
    kind: "Real estate",
    description:
      "A platform covering the full property journey, from discovery and valuation to closing, for the Nepali real estate market.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://ghar-beti-ba.vercel.app/home",
    image: { src: "/images/gharbetiba.jpg", width: 1000, height: 464 },
  },
  {
    title: "Mulya",
    kind: "Marketplace and auctions",
    description:
      "A real-time bidding platform that connects collectors with independent sellers, built around trust and transparency.",
    tags: ["React", "Java / Spring Boot", "MySQL"],
    link: null, // add the live link here when you have it
    image: { src: "/images/mulya.jpg", width: 686, height: 358 },
  },
];

export const jobs = [
  {
    title: "Freelance Full-Stack Web Developer",
    company: "Det Rene Brød",
    when: "Jan 2026 to Mar 2026",
    where: "Remote · Denmark and Nepal",
    points: [
      "Collaborated with a teammate on a client project to build a full-stack digital platform for a Danish bakery.",
      "Developed features for product catalogues, online ordering and delivery management.",
      "Built responsive frontend interfaces with React.js, and backend functionality with Node.js and MongoDB.",
      "Developed an administrative dashboard for inventory management, order processing and tracking.",
      "Worked remotely with an international team to turn business requirements into working software.",
    ],
  },
  {
    title: "Java Backend Intern",
    company: "XDEZO Technologies",
    when: "Feb 2025 to May 2025",
    where: "Pokhara, Nepal",
    points: [
      "Developed and maintained backend services using Java Spring Boot.",
      "Designed and implemented RESTful APIs.",
      "Worked with JPA and Hibernate for ORM-based database interaction.",
      "Secured endpoints using Spring Security.",
      "Implemented reactive communication using RSocket.",
      "Managed MySQL databases and project builds using Maven.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Software Engineering",
  school: "Gandaki College of Engineering and Science",
  when: "Pokhara, Nepal · 2021 to 2025",
  coursework: [
    "Data Structures and Algorithms", "Operating Systems", "Computer Networks",
    "Database Management Systems", "Software Engineering", "Artificial Intelligence",
    "Distributed Systems", "Computer Architecture", "Numerical Methods",
  ],
};

export const award = {
  title: "1st Runner Up",
  event: "GCES IT Expo 2023",
  text: "Awarded for “KeySecure”, a Linux-based keylogger detection software built to protect system security and user privacy.",
};

export const skills = [
  { group: "Languages", items: ["Java", "JavaScript", "Python", "C++", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Spring Boot"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "Postman", "Maven", "Docker (learning)"] },
];
