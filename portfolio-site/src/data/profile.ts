// Edit this file to grow the portfolio. Keep company-confidential material out
// of this public repository. Only add photos approved by Raff with no other people.
export const profile = {
  name: 'Rafflesia Khan',
  location: 'Dublin, Ireland',
  title: 'Staff Software Developer at IBM',
  summary: 'I build reliable cloud systems, explore the next generation of intelligent software, and make complex technology easier to understand.',
  headline: 'Engineering. Research. Curiosity.',
  portrait: null as string | null, // e.g. 'images/raff-portrait.webp' after photo approval
  links: {
    github: 'https://github.com/RafflesiaKhan',
    linkedin: 'https://www.linkedin.com/in/rafflesia-khan-164b0781/',
    scholar: 'https://scholar.google.com/citations?user=VfzgeOIAAAAJ',
    medium: 'https://medium.com/@khan.rafflesia',
    researchgate: 'https://www.researchgate.net/profile/Rafflesia-Khan',
  }
};

export const experience = [
  { dates: 'Mar 2022 – Present', organisation: 'IBM · Dublin', role: 'Staff Software Developer',
    progression: ['Software Developer', 'Staff Software Developer'],
    summary: 'Software engineering across enterprise messaging, cloud infrastructure and process intelligence. Current focus: IBM MQ SaaS and production cloud engineering.' },
  { dates: 'May 2020 – Feb 2022', organisation: 'University of Limerick', role: 'Researcher & Teaching Assistant',
    progression: [], summary: 'Research in model-driven development, software systems and digital twins, alongside teaching and development.' },
  { dates: 'Until Dec 2019', organisation: 'Khulna University', role: 'Part-time Lecturer',
    progression: [], summary: 'Teaching programming, data structures and algorithms, and supporting student software projects.' },
];

export const projects = [
  { title: 'Cloud messaging at scale', label: 'Cloud engineering', kind: 'cloud', status: 'Professional work',
    summary: 'IBM MQ SaaS on AWS: developing and operating reliable enterprise messaging infrastructure.',
    contribution: 'Cloud provisioning, infrastructure automation, software services, observability and customer-facing troubleshooting.',
    stack: ['AWS', 'Go', 'Kubernetes', 'Terraform'], link: 'https://www.ibm.com/products/mq', linkLabel: 'Explore IBM MQ' },
  { title: 'AI for cloud operations', label: 'Applied AI', kind: 'agents', status: 'Engineering exploration',
    summary: 'Exploring how AI agents can help engineers investigate operational incidents while maintaining human oversight.',
    contribution: 'Systems design, incident investigation workflows and human approval.',
    stack: ['AI agents', 'Kubernetes', 'Python'], link: null, linkLabel: null },
  { title: 'Process intelligence', label: 'Product engineering', kind: 'process', status: 'Professional work',
    summary: 'Building enterprise software that helps teams understand and improve business processes.',
    contribution: 'Product UI development, team collaboration and event-log analysis services.',
    stack: ['React', 'TypeScript', 'Python'], link: 'https://www.ibm.com/products/process-mining', linkLabel: 'Explore IBM Process Mining' },
];

export const research = [
  { year: '2026', name: 'Hafiz', type: 'Independent research · Preprint', title: 'Toward software with a self service-owned identity for governing software change in the age of coding agents',
    link: 'https://doi.org/10.20944/preprints202612.1763.v1' },
  { year: '2025', name: 'AGENTSAFE', type: 'Preprint', title: 'A unified framework for ethical assurance and governance in agentic AI', link: 'https://arxiv.org/abs/2512.03180' },
  { year: '2023', name: 'CLAIMED', type: 'Preprint', title: 'An open-source framework for building coarse-grained operators for accelerated discovery in science', link: 'https://arxiv.org/abs/2307.06824' },
];

export const skills = [
  { title: 'Cloud & infrastructure', items: ['AWS', 'Kubernetes', 'OpenShift', 'Terraform', 'Docker', 'GitOps'] },
  { title: 'Software engineering', items: ['Go', 'Python', 'TypeScript', 'Java', 'React', 'SQL'] },
  { title: 'Reliable systems', items: ['IBM MQ', 'Kafka', 'Prometheus', 'Grafana', 'Incident response'] },
  { title: 'AI & research', items: ['AI agents', 'RAG', 'LangGraph', 'Claude API', 'PyTorch'] },
];

export const speaking = [
  { title: 'IBM Bobathon', context: 'Trinity College Dublin', description: 'Hands-on AI-assisted development workshop.', photo: null as string | null },
  { title: 'Dublin Tech Summit', context: 'Technical speaking', description: 'Practical use of AI developer tooling.', photo: null as string | null },
  { title: 'Teaching & mentoring', context: 'Technical community', description: 'Helping students and engineers learn, build and explore technology.', photo: null as string | null },
];

export const education = [
  { title: 'MSc, Computer Science & Engineering', institution: 'Khulna University', dates: '2018 – 2020' },
  { title: 'BSc, Computer Science & Engineering', institution: 'Khulna University', dates: '2013 – 2017' },
];
