export const site = {
  brand: "7ARC Labs",
  legalName: "7arc Global Private Limited",
  email: "7arcglobal@gmail.com",
  phoneDisplay: "+91 92521 44476",
  phoneHref: "+919252144476",
  address: "Near Bohara Masjid, Bhilwara, Rajasthan 311001",
  city: "Bhilwara",
  region: "Rajasthan",
} as const;

export const method = [
  {
    index: "01",
    name: "Discover",
    title: "Find the signal",
    line: "We pin down the constraint, the user, and what done looks like, and write it down before anything is drawn.",
    output: "Scope, timeline & fixed quote",
  },
  {
    index: "02",
    name: "Design",
    title: "Shape the system",
    line: "Architecture and interface in one picture that a founder and an engineer can both read and sign off.",
    output: "Clickable prototype & architecture",
  },
  {
    index: "03",
    name: "Build",
    title: "Ship in the open",
    line: "Short sprints with a working build you can try every week, so feedback lands while it is still cheap.",
    output: "Weekly demos & staging builds",
  },
  {
    index: "04",
    name: "Launch",
    title: "Release and support",
    line: "Documented, deployed, and fully yours. We stay through the first weeks it is live and beyond, if you want.",
    output: "Production release & handover",
  },
] as const;

export const reasons = [
  { title: "One team, end to end", line: "Strategy, design, engineering, and DevOps under one roof. No hand-offs between agencies." },
  { title: "You own everything", line: "Source code, designs, and infrastructure accounts are yours from day one, not just at launch." },
  { title: "Price before you commit", line: "A written scope and a fixed quote before work starts, so the budget never surprises you." },
  { title: "Working software, weekly", line: "Every week you get a build you can click through, not a status report." },
] as const;

export const engagements = [
  {
    title: "Launch a new product",
    detail: "Define the first release, test the core journey with a prototype, and ship a production-ready MVP.",
    service: "Full-stack development",
    tag: "Startups & new ventures",
  },
  {
    title: "Modernise an existing system",
    detail: "Audit the code and integrations, map the dependencies, and replace the parts that slow your team down.",
    service: "Business integrations",
    tag: "Growing businesses",
  },
  {
    title: "Extend your engineering team",
    detail: "Add designers and engineers who work inside your backlog, repositories, and release process.",
    service: "Dedicated team",
    tag: "Product teams",
  },
] as const;

export const stacks = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS"],
  Backend: ["Node.js", "REST APIs", "Python", "Authentication", "Integrations"],
  Mobile: ["Flutter", "Dart", "iOS", "Android", "Cross-platform"],
  "AI / ML": ["Machine learning", "LLMs", "AI assistants", "Automation", "Intelligent search"],
  "Cloud & data": ["Cloud deployment", "Databases", "CI/CD", "Monitoring", "Data pipelines"],
} as const;

export const marquee = ["React", "Next.js", "TypeScript", "Node.js", "Flutter", "Dart", "Python", "LLMs", "Databases", "CI/CD", "Cloud", "Monitoring"] as const;

export const faqs = [
  ["Can you build the whole product?", "Yes. We plan it, design it, build it, and prepare the launch. You see exactly what is included before we start."],
  ["Can you work on something we already have?", "Yes. We can audit the code you have, join your existing team, or take over one part of the work."],
  ["What technologies do you use?", "React and Next.js for web, Flutter for mobile, Node.js and Python on the backend, and modern cloud tooling. We pick the stack after we understand the job."],
  ["How much does it cost, and how long does it take?", "It depends on scope. Share your goal and we send a written scope, timeline, and fixed price before you decide."],
  ["Will you support the product after launch?", "Yes, if you want us to. We offer maintenance, monitoring, and feature development, or a clean handover to your team."],
] as const;
