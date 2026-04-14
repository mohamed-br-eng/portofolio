export const profile = {
  name: "Mohamed Boutarare",
  title: "Network, Cybersecurity & AI Automation Engineer",
  location: "Paris, France",
  emailPlaceholder: "email@example.com",
  linkedinUrl: "https://www.linkedin.com/in/your-profile",
  githubUrl: "https://github.com/mohamed-br-eng",
  tagline: [
    "Engineer in networks and cybersecurity, focused on infrastructure automation and applied AI.",
    "Apprentice at Orange Business Services, I design and deploy high-value technical tools in production environments.",
    "Full chain coverage: security audit → development → CI/CD → documentation.",
  ],
};

export const experience = [
  "AWX Recovery Platform — MVC recovery and analysis platform for lost AWX jobs on VNFs over POPs (Evolve Project). Dash chatbot UI, RAG/ChromaDB integration, full documentation (PDF, Word, PPTX). Positioned as future MCP Server for the VNE team.",
  "Jean-Claude Van RAG — Streamlit AI assistant connected to Orange internal LLM (GPT-4.1-mini via LLM Proxy). Semantic search with ChromaDB. Orange Business corporate styling.",
  "CheckTool v2.0 — Network automation platform (Bash + Python) for SSH collection on Cisco/Viptela via jump servers. Smart HTML diff reports. Team GitLab workflow.",
  "VTL3 Platform — Security audit & CI/CD — Identified 50 vulnerabilities across 16 PHP files. Full OWASP remediation. UI redesign with Orange Design System (Bootstrap 5/Boosted). Jenkins CI/CD + PHPUnit pipeline.",
  "Bug Bounty Orange — Remediation of critical issues (SQL Injection, XSS, CSRF, Auth Bypass) on Speedtest app, coordinated with Orange Bug Bounty program.",
  "Knowledge transfer — Cisco AI masterclasses (AgenticOps, MCP Servers, Cisco Workflows). Internal decks and presentations for the team.",
];

export const skillGroups = [
  {
    title: "Networks & Infrastructure",
    items: [
      "Cisco IOS",
      "ACL",
      "ASA Firewall",
      "IPS",
      "PAP/CHAP",
      "SSH",
      "Syslog/NTP",
      "SD-WAN Viptela",
      "VLAN",
      "STP",
      "Trunking",
      "Layer 2 Security",
    ],
  },
  {
    title: "Cybersecurity",
    items: ["Pentest", "OWASP Top 10", "SQLMAP", "Metasploit", "iptables", "PKI", "TLS/SSL", "OpenSSL", "Code audit", "Bug Bounty"],
  },
  {
    title: "Automation, DevOps & AI",
    items: ["AWX", "Ansible", "Jenkins CI/CD", "GitLab", "Docker", "Bash", "REST API", "RAG", "ChromaDB", "LLM API", "MCP Protocol", "Whisper", "FFmpeg"],
  },
  {
    title: "Cloud & Development",
    items: ["GCP", "Azure", "Python", "PHP MVC", "Java", "Dash", "Streamlit", "HTML/CSS", "Bootstrap 5", "MySQL"],
  },
];

export const education = {
  school: "ISEP Paris — Engineering Degree",
  detail: "Networks & Cybersecurity specialization | 2022 – 2026 | Apprenticeship",
};

export const languages = [
  "French — Fluent (working language)",
  "English — Professional",
  "Arabic — Native",
];

export const personalProject = {
  title: "Video-Bot",
  description: "Automated YouTube content pipeline (kids & podcast).",
  stack: "SadTalker · Edge-TTS · Whisper · FFmpeg",
};

export const orangeRole = {
  company: "Orange Business Services",
  title: "Apprentice Engineer",
  team: "Incubation Enablement & Expertise",
  period: "2023 – 2026",
  location: "Paris",
};
