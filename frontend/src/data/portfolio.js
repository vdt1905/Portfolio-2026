/**
 * PORTFOLIO CONTENT: the single source of truth.
 * Edit this file to change what the site says; components only handle layout.
 */

const GH = 'https://github.com/vdt1905'

export const profile = {
  first: 'Vansh',
  last: 'Tandel',
  email: 'tandelvansh0511@gmail.com',
  city: 'Ahmedabad, India',
  role: 'full-stack and AI engineer',
  lookingFor: 'internships and full-time roles in software development, AI and DevOps',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Nirma University',
    years: 'August 2023 to May 2027',
    cgpa: '8.35',
  },
  portrait: '/images/vansh-portrait.webp',
}

export const socials = {
  github: GH,
  linkedin: 'https://www.linkedin.com/in/vansh-tandel-78710928a/',
  leetcode: 'https://leetcode.com/u/vansh2119',
  resume: '/resume.pdf',
}

/* Used by Chiku, the site assistant */
export const skills = {
  Languages: ['C++', 'JavaScript', 'Python', 'Java', 'SQL', 'Shell', 'HTML', 'CSS'],
  Frameworks: ['React', 'Node.js', 'Express', 'FastAPI', 'Socket.IO', 'MongoDB'],
  'AI and agents': ['Gemini', 'Agno', 'NLP', 'Machine Learning'],
  Tools: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'VS Code'],
  Foundations: ['Data Structures', 'Algorithms', 'Operating Systems', 'OOP'],
}

export const proof = [
  { value: '4', mark: '×', text: 'hackathon finishes, from Top 25 to Runner-Up' },
  { value: '6', mark: '', text: 'agents working in sequence inside DocLing AI' },
  { value: '8.35', mark: '', text: 'CGPA in Computer Science at Nirma University' },
]

/* `shape` picks the dot pattern: wave | orbit | ripple */
export const disciplines = [
  {
    name: 'Build', shape: 'wave', label: 'FOUNDATION',
    title: 'Get the groundwork right.',
    text: 'React on the front, Node and MongoDB behind it, and a clean API contract holding the two together.',
    link: { href: '/work/innomate', text: 'See it in InnoMate' },
  },
  {
    name: 'Reason', shape: 'orbit', label: 'AGENTS',
    title: 'Give every agent one job.',
    text: 'LLM systems split into small, checkable roles, with plain code wherever plain code is enough.',
    link: { href: '/work/docling-ai', text: 'See it in DocLing AI' },
  },
  {
    name: 'Ship', shape: 'ripple', label: 'SIGNAL',
    title: 'Put it in front of someone.',
    text: 'A deadline, a demo, a judge, a user. Software gets honest once it leaves my laptop.',
    link: { href: '/work/powermitra', text: 'See it in PowerMitra' },
  },
]

export const projects = [
  {
    slug: 'shushrutai',
    name: 'ShushrutAI',
    kind: 'AI for healthcare',
    line: 'A dermatology workspace where agents analyse skin lesions and draft the clinical report, and the practitioner stays in charge.',
    award: 'Third place · HackNUthon 6.0, March 2025',
    image: '/images/shushrutai.webp',
    host: 'shushrutai.vercel.app',
    live: 'https://shushrutai.vercel.app/',
    repo: `${GH}/ShushrutAI`,
    tech: ['React', 'Express', 'FastAPI', 'Gemini 2.0', 'PyTorch', 'Firebase'],
    flow: ['Lesion image', 'Vision analysis', 'Agent review', 'Draft report', 'Practitioner'],
    problem: 'Dermatologists repeat the same documentation for every case, while useful context sits buried in past patient records.',
    approach: 'A multi-agent pipeline on Gemini 2.0 handles analysis and reporting. Each role is narrow and its output structured, so a practitioner can review it quickly.',
    features: [
      'Multi-agent skin-lesion analysis',
      'Automated clinical report drafts',
      'A secure dashboard for patients and diagnosis previews',
      'A medical chatbot that draws on historical cases',
    ],
  },
  {
    slug: 'powermitra',
    name: 'PowerMitra',
    kind: 'Predictive maintenance',
    line: 'Smart meters fail quietly. PowerMitra reads their telemetry, flags the ones heading for trouble, and tells a crew where to go first.',
    award: 'Top 5 · INSTINCT Hackathon, March 2026',
    image: '/images/powermitra.webp',
    host: 'powermitra.vercel.app',
    live: 'https://powermitra.vercel.app',
    repo: `${GH}/Instinct`,
    tech: ['Python', 'React', 'MongoDB', 'Gemini', 'Agno MCP'],
    flow: ['Meter telemetry', 'Anomaly detection', 'Health score', 'Root-cause agent', 'Crew dispatch'],
    problem: 'Loose terminals, harmonic distortion and arcing relays damage smart meters long before anyone notices. The data that would reveal it is already being collected, mostly for billing.',
    approach: 'Predictive logic looks for the signatures of common faults in voltage, current and temperature data, with no extra hardware sensors. A digital-twin simulator produces failure modes on demand so the logic can be tested.',
    features: [
      'Thermal, harmonic and relay-life monitoring for each meter',
      'A health index calculated from internal telemetry',
      'A simulator for loose screws, surges and welding-machine loads',
      'An AI agent that explains the likely cause and suggests maintenance',
    ],
  },
  {
    slug: 'docling-ai',
    name: 'DocLing AI',
    kind: 'Document intelligence',
    line: 'A raw DOCX manuscript goes in. A paper formatted for APA, IEEE, Vancouver, MLA or Chicago comes out, with LaTeX source.',
    award: 'Runner-Up · Hackamined 2026, Paperpal Track',
    repo: `${GH}/Hack-NU-26`,
    tech: ['Python', 'FastAPI', 'React', 'Groq', 'Agno', 'LaTeX'],
    flow: ['Ingest', 'Interpret rules', 'Detect structure', 'Check citations', 'Transform', 'Validate'],
    problem: 'Researchers lose hours reformatting finished work for each journal. Real manuscripts are inconsistent, so a simple template swap breaks on the first odd heading.',
    approach: 'Six agents run in sequence and most of them are deterministic. The LLM is reserved for ambiguity: paragraphs the heuristics cannot label, and custom guidelines written in prose.',
    features: [
      'Ten-pass structure detection mixing heuristics with an LLM fallback',
      'Citation parsing and consistency checks across five styles',
      'A compliance score from 0 to 100 over eight weighted categories',
      'Section-by-section LaTeX generation and a conversational DOCX editor',
    ],
  },
  {
    slug: 'finagent',
    name: 'FinAgent',
    kind: 'Agentic finance',
    badge: 'TOP 25',
    line: 'Say what you want done with your money. An agent works out the steps, then waits for your approval before anything sensitive.',
    award: 'Top 25 nationwide · IIT Bombay TechFest, December 2025',
    repo: `${GH}/IIT-B-FinAgent`,
    tech: ['FastAPI', 'React', 'Node.js', 'MongoDB', 'LLMs', 'WebSockets'],
    flow: ['User intent', 'LLM detection', 'Orchestration', 'Human approval', 'Live update'],
    problem: 'Payments, transfers and investments mean the same clicks across different screens. Automating them is only useful if the automation can be trusted.',
    approach: 'An LLM detects intent and plans the work. Human-in-the-loop controls guard the risky steps, and WebSockets keep the interface in step with what the agent is doing.',
    features: [
      'Agentic payments, transfers and investment operations',
      'Intent detection and decision orchestration',
      'Human-in-the-loop security controls',
      'Real-time transaction updates over WebSockets',
    ],
  },
  {
    slug: 'innomate',
    name: 'InnoMate',
    kind: 'Team collaboration',
    line: 'Post a project idea, let people ask to join, and run the team from a private dashboard with real-time chat.',
    repo: `${GH}/InnoMate`,
    tech: ['React', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Zustand'],
    flow: ['Post an idea', 'Join requests', 'Form a team', 'Private dashboard', 'Live chat'],
    problem: 'Good student projects stall because the person with the idea and the people who could build it never meet.',
    approach: 'Ideas are the front door. Behind them are join requests, roles and a private team space, built on modular REST APIs and small Zustand stores.',
    features: [
      'Idea sharing, join requests and team formation',
      'Secure sign-in with role-based access',
      'Personalised feeds',
      'Real-time team chat over Socket.IO',
    ],
  },
]

export const approach = [
  {
    area: 'AI & AGENTS', title: 'Use the model where it matters.',
    text: 'I break an AI problem into roles, let ordinary code do the predictable parts, and keep a person in the loop when the result has consequences.',
    skills: 'Python · FastAPI · Gemini · Agno · NLP · Machine learning',
    steps: ['Find the real ambiguity', 'Split it into roles', 'Verify every output'],
    link: { href: '/work/docling-ai', text: 'Follow a pipeline' },
  },
  {
    area: 'FULL-STACK ENGINEERING', title: 'Own it end to end.',
    text: 'From the schema to the last hover state. I like knowing how a request travels and where it could fail along the way.',
    skills: 'React · Node.js · Express · MongoDB · Socket.IO · SQL',
    steps: ['Model the data', 'Agree on the API', 'Refine the interface'],
    link: { href: '/work/innomate', text: 'Follow a product' },
  },
  {
    area: 'FOUNDATIONS & TOOLING', title: 'Keep the basics sharp.',
    text: 'Data structures, operating systems, object-oriented design. Frameworks change, and these keep paying off.',
    skills: 'C++ · Java · DSA · OS · Linux · Shell · Git · Docker',
    steps: ['Understand the constraint', 'Pick the simple structure', 'Automate the repeat work'],
    link: { href: socials.leetcode, text: 'See my problem solving' },
  },
]

export const results = [
  { value: 'Top 5', title: 'INSTINCT Hackathon', text: 'AI-based predictive maintenance for smart meters. March 2026.' },
  { value: 'Top 25', title: 'IIT Bombay TechFest', text: 'Nationwide, in the Financial Agent Hackathon. December 2025.' },
]

export const milestones = [
  { when: 'Mar 2025', bold: 'Third place, HackNUthon 6.0.', text: 'Led a multidisciplinary team in the Reve Soils Track at Nirma University with ShushrutAI.' },
  { when: 'Dec 2025', bold: 'Top 25, IIT Bombay TechFest.', text: 'Selected nationwide for FinAgent.' },
  { when: '2026', bold: 'Runner-Up and Top 5.', text: 'DocLing AI at Hackamined, then PowerMitra at INSTINCT.' },
]

/* The workbench: smaller public repositories */
export const bench = [
  { name: 'NASA Space Apps 2025', group: 'Web', kind: 'Data storytelling', meta: 'Data storytelling', text: 'Scroll-driven stories about wildfires, pollution and a changing planet.', image: '/images/nasa-space-apps.webp', href: 'https://nasa-space-app-2025-mu.vercel.app', cta: 'Open the live site' },
  { name: 'ManuscriptOS', group: 'AI', kind: 'Academic writing', meta: 'Agno · Groq · LaTeX', text: 'A writing workspace with formatting agents and a research assistant.', art: 'orbit', href: `${GH}/ManuscriptOS`, cta: 'View the source' },
  { name: 'PDF Secure', group: 'Web', kind: 'Secure file sharing', meta: 'React · Express · Firebase', text: 'Group PDF sharing with a watermarked, protected viewer.', image: '/images/pdf-secure.webp', href: 'https://pharmanesthub.vercel.app', cta: 'Open the live site' },
  { name: 'Airbnb listing study', group: 'Web', kind: 'Interface study', meta: 'React · Express · Playwright', text: 'A practice rebuild of a listing page, photo tour and lightbox included.', image: '/images/airbnb-clone.webp', href: 'https://air-bnb-clone-client-three.vercel.app', cta: 'Open the live site' },
  { name: 'Crypto, visualised', group: 'Systems', kind: 'Cryptography', meta: 'Python · React', text: 'Interactive walkthroughs of hashing, RSA and elliptic curves.', art: 'ripple', href: `${GH}/Hashing-Digital-signature`, cta: 'View the source' },
  { name: 'Realtime chat', group: 'Systems', kind: 'Messaging', meta: 'Socket.IO · MongoDB', text: 'Authenticated one-to-one messaging over WebSockets.', art: 'wave', href: `${GH}/chatapp`, cta: 'View the source' },
]

export const certifications = [
  { name: 'Full-Stack Web Development', by: 'Dr. Angela Yu, Udemy' },
  { name: 'The Python Bootcamp', by: 'Dr. Angela Yu, Udemy' },
  { name: 'Cybersecurity & Ethical Hacking', by: 'Rinex with Skill India' },
  { name: 'Deep Learning & NLP', by: 'Krish Naik, Udemy', status: 'IN PROGRESS' },
  { name: 'AWS Cloud Practitioner', by: 'Amazon Web Services', status: 'IN PROGRESS' },
]

export const timeline = [
  { when: '2023', title: 'First lines, first late nights.', text: 'Started a B.Tech in Computer Science and Engineering at Nirma University, Ahmedabad.' },
  { when: '2025', title: 'Hackathons became the classroom.', text: 'Third place at HackNUthon with ShushrutAI, then a national Top 25 at IIT Bombay with FinAgent.' },
  { when: '2026', title: 'From one agent to many.', text: 'Built DocLing AI and PowerMitra, and learned where an LLM belongs in a system.' },
  { when: 'MAY 2027', title: 'Graduation, and what follows.', text: 'Looking for a team where I can build software people depend on.' },
]

/* Virat Kohli, word for word from published interviews. Keep the source with each line. */
export const quotes = {
  work: { text: 'There is no substitute to hard work and discipline.', source: 'PTI interview, 2016', href: 'https://crictracker.com/there-is-no-substitute-to-hard-work-and-discipline-virat-kohli' },
  belief: { text: 'In any situation, I believe I can do it.', source: 'Sky Sports, 2021', href: 'https://www.skysports.com/cricket/news/12344/12371430/kohli-i-have-to-believe-im-the-best' },
  growth: { text: 'I always feel that there is a scope for improvement…', source: 'PTI interview, 2016', href: 'https://crictracker.com/there-is-no-substitute-to-hard-work-and-discipline-virat-kohli' },
}
