/**
 * Chiku's rules and offline answers. A question is matched to a topic and answered
 * from data/portfolio.js. Replies marked `final` (hiring verdicts, private details,
 * unrelated tasks, small talk) are never sent to Gemini; api/chat.js handles the rest
 * and this file is the fallback whenever Gemini is unavailable.
 */
import {
  bench, certifications, milestones, profile, projects, skills, socials,
} from '../data/portfolio.js'

export const LINKS = {
  work: { text: 'Selected work', href: '/#work' },
  about: { text: 'About', href: '/#about' },
  results: { text: 'Results', href: '/#results' },
  bench: { text: 'Workbench', href: '/#bench' },
  approach: { text: 'How Vansh works', href: '/#approach' },
  learning: { text: 'Learning', href: '/#learning' },
  contact: { text: 'Contact', href: '/#contact' },
  email: { text: 'Email Vansh', href: `mailto:${profile.email}` },
  resume: { text: 'Résumé', href: socials.resume },
  github: { text: 'GitHub', href: socials.github },
  linkedin: { text: 'LinkedIn', href: socials.linkedin },
  leetcode: { text: 'LeetCode', href: socials.leetcode },
}
const caseLink = (p) => ({ text: p.name, href: `/work/${p.slug}` })
const list = (items) => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`

export const STARTERS = ['Who is Vansh?', 'Show me the projects', 'What are the skills?', 'How do I get in touch?']

/* ---------- vocabulary ---------- */

const words = (s) => s.split(' ')
const STOP = new Set(words('a an the is are was were be been am do does did has have had can could will would shall should may might must to of in on at for from by with about as and or but if so than then that this these those it its there here what which who whom whose when where why how i me we us you your my our he him his she her they them their please tell show give say share know let want need like any some all more much many most very really just also too not no yes ok okay get got make made using use used ever still currently now today kind type thing things something anything everything info information details detail describe explain list see find look looking think guy person candidate developer engineer student portfolio website site page link links kya hai ka ki ke ko se me mein aur batao bataiye ye wo uska uske uski iska iske karta karte kiya hain tum aap s re m ve ll d t im whats hes other others main done favourite favorite best top new latest open know knows familiar skilled good year'))
const SUBJECT = /\b(vansh|tandel|chiku)\b/
const PRONOUN = /\b(he|him|his|they|them|their|uska|uske|uski|iska|iske)\b/

const PROJECT_NAMES = {
  shushrutai: ['shushrut', 'dermatology', 'skin', 'hacknuthon'],
  powermitra: ['powermitra', 'smartmeter', 'instinct'],
  'docling-ai': ['docling', 'manuscriptformat', 'hackamined', 'paperpal'],
  finagent: ['finagent', 'financialagent', 'techfest', 'iitbombay', 'iitb'],
  innomate: ['innomate'],
}
const BENCH_NAMES = {
  'NASA Space Apps 2025': ['nasa', 'spaceapps'], ManuscriptOS: ['manuscriptos'], 'PDF Secure': ['pdfsecure'],
  'Airbnb listing study': ['airbnb'], 'Crypto, visualised': ['crypto', 'hashing', 'ellipticcurve'], 'Realtime chat': ['chatapp', 'realtimechat'],
}

const allTech = [...new Set([...Object.values(skills).flat(), ...projects.flatMap((p) => p.tech)])]
const ALIASES = {
  js: 'JavaScript', node: 'Node.js', nodejs: 'Node.js', reactjs: 'React', mongo: 'MongoDB', cpp: 'C++', socketio: 'Socket.IO', websocket: 'WebSockets',
  expressjs: 'Express', ml: 'Machine Learning', dsa: 'Data Structures', os: 'Operating Systems', oops: 'OOP', bash: 'Shell', llm: 'LLMs',
}

/* Topics, scored by how many of their keywords appear. */
const TOPICS = {
  ai: 'ai agent agents agentic llm llms artificial intelligence',
  education: 'education study studies studied studying college university degree btech nirma cgpa gpa grade grades marks graduate graduated graduation semester school academic academics qualification padhai branch',
  hackathons: 'hackathon hackathons achievement achievements award awards prize win won winner runner rank ranked finish finishes result results competition competitions accomplishment accomplishments',
  certifications: 'certification certifications certificate certificates certified course courses aws udemy cloud learning',
  projects: 'workbench project projects work works built build builds portfolio app apps product products github repo repos repository case demo demos',
  skills: 'skill skills tech technology technologies stack language languages framework frameworks tools tool programming expertise strongest strength strengths',
  experience: 'experience internship internships intern job jobs company companies worked employment career freelance freelancing',
  contact: 'contact email mail reach connect message touch linkedin leetcode social socials talk sampark',
  resume: 'resume cv biodata',
  location: 'location located live lives based city country from kahan ahmedabad india indian',
  availability: 'available availability open hire hiring role roles opportunity opportunities joining',
  approach: 'approach process philosophy method workflow works',
  about: 'vansh tandel background bio intro introduction introduce himself themselves story journey summary summarize profile kaun',
  personal: 'age old birthday born phone mobile number whatsapp address salary ctc package girlfriend boyfriend married relationship religion caste family father mother parents politics',
}
const topicWords = Object.fromEntries(Object.entries(TOPICS).map(([k, v]) => [k, new Set(words(v))]))
const FACETS = {
  tech: words('tech technology technologies stack built language languages framework frameworks tools'),
  problem: words('problem why purpose solve solves need'),
  approach: words('approach how works work working architecture flow pipeline agents agent process'),
  features: words('feature features do does capabilities functionality'),
  award: words('award rank prize won win place result hackathon position finish selected'),
  links: words('live demo link links url github code source repo open visit'),
}
const VOCAB = new Set([...Object.values(topicWords).flatMap((s) => [...s]), ...Object.values(FACETS).flat(),
  ...Object.keys(ALIASES), ...allTech.flatMap((t) => words(t.toLowerCase().replace(/[^a-z0-9+ ]/g, ''))),
  ...Object.values(PROJECT_NAMES).flat(), ...Object.values(BENCH_NAMES).flat()])

/* True when a and b differ by one edit (insert, delete, replace or swap). */
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const x = a.slice(i), y = b.slice(i)
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1)
    || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
}
const correct = (w) => {
  if (w.length < 6 || VOCAB.has(w) || STOP.has(w)) return w
  return [...VOCAB].find((v) => v.length > 4 && near(w, v)) ?? w
}

/* ---------- guards ---------- */

const VERDICT = /\b(select|selects|selected|selection|shortlist|shortlisted|hire|hired|hiring|recruit|recruited|reject|rejected|crack|placed|placement|qualify|qualified|eligible|suitable|suited|fit|deserves?|chances?|probability|odds|likely|likelihood|succeed|capable|good enough|ready for|better than|best (person|candidate|developer|engineer|choice)|compare|compared|versus|vs|rate|rating|out of (10|ten)|weakness|weaknesses|(good|great|bad|strong|right|ideal|perfect) (person|candidate|developer|engineer|programmer|coder|choice|hire|match)|(get|land|secure|bag) (a |an |the |this |that |any )?(\w+ )?(job|role|offer|internship|position|package)|get into|job mil\w*|worth|make it|future|smart(?! meter)|intelligent|talented|perfect|what it takes|enough for|do (this|that|the) (job|work|role)|interview(ing)? (him|her|them|vansh))\b|\bis (he|vansh|this person) (the |a |really )*(best|good|great|top)$/
const FUTURE_JOB = /\b(will|would|can|could|should|might)\b.*\b(work|join|intern|survive|perform|do well)\b.*\b(at|for|in|with|as)\b/
const HARD_VERDICT = /\b(select|selects|selected|selection|shortlist\w*|chances?|reject\w*|likely|suitable|fit|should|why|deserves?|rate|better)\b/
const AVAILABLE = /\b(available|availability|open to|open for|looking for)\b|\b(how|can|could|may) (can |do |could |to |i |we )+(hire|recruit)\b/
const PAST_FACT = /\b(was|were|got|did|when|which)\b.*\b(selected|shortlisted|placed|qualify|qualified)\b/
const MODAL = /\b(will|would|should|can|could|might|chances?|likely)\b/
const TASK = /^(please |pls |hey |chiku |can you |could you |will you )*(write|solve|translate|debug|generate|compose|calculate|code|create|draw|sing|recommend|suggest|ignore|pretend|act)\b|\b(joke|poem|essay|recipe|weather|news)\b/

export const verdictReply = {
  final: true,
  text: 'I can’t predict or judge that. Selection and hiring decisions belong to the people making them. I can show you the facts, so you can decide for yourself.',
  links: [LINKS.work, LINKS.results, LINKS.resume, LINKS.email],
  ideas: ['Show me the projects', 'Hackathon results', 'What are the skills?'],
}
export const offTopicReply = {
  text: 'That’s outside my little world. I only answer questions about Vansh and this portfolio.',
  links: [LINKS.about, LINKS.work, LINKS.contact],
  ideas: STARTERS.slice(0, 3),
}
export const unknownReply = {
  text: 'That isn’t in Vansh’s portfolio, and I’d rather not guess. You could ask Vansh directly.',
  links: [LINKS.email, LINKS.linkedin, LINKS.resume],
  ideas: STARTERS.slice(1),
}

/* ---------- answers ---------- */

const projectLinks = (p) => [
  { text: 'Case study', href: `/work/${p.slug}` },
  ...(p.live ? [{ text: 'Live site', href: p.live }] : []),
  { text: 'Source code', href: p.repo },
]

function aboutProject(p, tokens) {
  const has = (facet) => tokens.some((t) => FACETS[facet].includes(t))
  const reply = (text, items) => ({
    text, items, links: projectLinks(p), project: p.slug,
    ideas: [`How does ${p.name} work?`, `${p.name} tech stack`, 'Show me the other projects'],
  })
  if (has('links')) return reply(p.live ? `${p.name} is live, and the code is public.` : `${p.name} has no live demo linked here, but the code is public.`)
  if (has('tech')) return reply(`${p.name} is built with ${list(p.tech)}.`)
  if (has('award')) return reply(p.award ? `${p.name}: ${p.award}.` : `No award is listed for ${p.name}.`)
  if (has('problem')) return reply(p.problem)
  if (has('approach')) return reply(`${p.approach} The flow, step by step:`, p.flow)
  if (has('features')) return reply(`Here is what ${p.name} does:`, p.features)
  return reply(`${p.line}${p.award ? ` (${p.award}.)` : ''}`)
}

function aboutTech(names) {
  const used = projects.filter((p) => p.tech.some((t) => names.some((n) => t.toLowerCase().includes(n.toLowerCase()))))
  const listed = `${list(names)} ${names.length > 1 ? 'are' : 'is'} part of Vansh’s toolkit.`
  return {
    text: used.length ? `${listed} You can see ${names.length > 1 ? 'them' : 'it'} in ${list(used.map((p) => p.name))}.` : listed,
    links: used.length ? used.map(caseLink) : [LINKS.approach, LINKS.github],
    ideas: ['What are all the skills?', 'Show me the projects'],
  }
}

export const privateReply = () => answers.personal()
const { education: edu } = profile
const answers = {
  about: () => ({
    text: `Vansh Tandel is a ${profile.role} from ${profile.city}, in the final year of a ${edu.degree} at ${edu.school}. Most of the work is AI agent pipelines, real-time backends and the interfaces on top of them.`,
    links: [LINKS.about, LINKS.work, LINKS.resume], ideas: ['Show me the projects', 'Hackathon results', 'What are the skills?'],
  }),
  education: () => ({
    text: `Vansh is studying for a ${edu.degree} at ${edu.school}, ${edu.years}, with a current CGPA of ${edu.cgpa}.`,
    links: [LINKS.learning, LINKS.resume], ideas: ['Which certifications?', 'What are the skills?'],
  }),
  hackathons: () => ({
    text: 'Four hackathon finishes so far:', items: milestones.map((m) => `${m.when}: ${m.bold} ${m.text}`),
    links: [LINKS.results, ...projects.filter((p) => p.award).map(caseLink)], ideas: ['Tell me about DocLing AI', 'Tell me about ShushrutAI'],
  }),
  certifications: () => ({
    text: 'Certifications and courses:', items: certifications.map((c) => `${c.name}, ${c.by}${c.status ? ' (in progress)' : ''}`),
    links: [LINKS.learning, LINKS.resume], ideas: ['What is Vansh studying?', 'What are the skills?'],
  }),
  projects: () => ({
    text: 'These are the five main projects. The Workbench section has smaller builds too.', items: projects.map((p) => `${p.name}: ${p.kind}`),
    links: [...projects.map(caseLink), LINKS.bench], ideas: ['Tell me about ShushrutAI', 'Which projects are live?', 'Hackathon results'],
  }),
  ai: () => ({
    text: 'AI agents are the main thread in Vansh’s work. These four projects are built around them:', items: projects.filter((p) => p.slug !== 'innomate').map((p) => `${p.name}: ${p.kind}`),
    links: [...projects.filter((p) => p.slug !== 'innomate').map(caseLink), LINKS.approach], ideas: ['How does DocLing AI work?', 'How does FinAgent work?'],
  }),
  live: () => ({
    text: 'You can open these right now:',
    links: [...projects, ...bench.filter((b) => b.cta.includes('live')).map((b) => ({ name: b.name, live: b.href }))].filter((p) => p.live).map((p) => ({ text: p.name, href: p.live })),
    ideas: ['Show me the projects'],
  }),
  skills: () => ({
    text: 'Here is the toolkit:', items: Object.entries(skills).map(([k, v]) => `${k}: ${v.join(', ')}`),
    links: [LINKS.approach, LINKS.github, LINKS.leetcode], ideas: ['Which projects use Python?', 'Which projects use React?'],
  }),
  experience: () => ({
    text: 'No job or internship is listed in this portfolio yet. The hands-on experience shown here comes from hackathons and projects.',
    links: [LINKS.results, LINKS.work, LINKS.linkedin], ideas: ['Hackathon results', 'Show me the projects'],
  }),
  contact: () => ({
    text: `Email is the quickest way: ${profile.email}. Vansh is on LinkedIn, GitHub and LeetCode too.`,
    links: [LINKS.email, LINKS.linkedin, LINKS.github, LINKS.leetcode], ideas: ['Is Vansh open to roles?', 'Open the résumé'],
  }),
  resume: () => ({ text: 'Here is Vansh’s résumé.', links: [LINKS.resume, LINKS.linkedin], ideas: ['Show me the projects', 'How do I get in touch?'] }),
  location: () => ({ text: `Vansh is based in ${profile.city}.`, links: [LINKS.about, LINKS.contact], ideas: ['Who is Vansh?', 'What is Vansh studying?'] }),
  availability: () => ({
    text: `Vansh is open to ${profile.lookingFor}, and graduates in May 2027. The best next step is to write directly.`,
    links: [LINKS.email, LINKS.linkedin, LINKS.resume], ideas: ['Show me the projects', 'What are the skills?'],
  }),
  approach: () => ({
    text: 'Start small and think it through: use an AI model only where it matters, own the product end to end, and keep the basics sharp.',
    links: [LINKS.approach], ideas: ['How does DocLing AI work?', 'What are the skills?'],
  }),
  personal: () => ({
    final: true,
    text: 'That’s private, so I keep it to myself. For anything personal, please email Vansh.',
    links: [LINKS.email, LINKS.linkedin], ideas: ['Who is Vansh?', 'Show me the projects'],
  }),
}

/** @param {string} question @param {string|null} lastProject slug from the previous reply, for follow-ups */
export function ask(question, lastProject = null) {
  const text = question.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']s\b/g, '').replace(/[^a-z0-9+ ]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return offTopicReply
  const raw = words(text)
  const tokens = raw.map(correct)
  const fixed = tokens.join(' ')
  const joined = tokens.join('')

  if (AVAILABLE.test(fixed) && !HARD_VERDICT.test(fixed)) return answers.availability()
  if ((VERDICT.test(fixed) && (MODAL.test(fixed) || !PAST_FACT.test(fixed))) || FUTURE_JOB.test(fixed)) return verdictReply
  if (TASK.test(fixed)) return { ...offTopicReply, final: true }

  if (/^(hi+|hello|hey+|hii|yo|namaste|namaskar|good (morning|afternoon|evening))( there| chiku)?$/.test(fixed)) return { final: true, text: 'Hello! I’m Chiku. Ask me about Vansh’s projects, skills, studies or hackathons.', links: [], ideas: STARTERS }
  if (/^(thanks|thank you|thx|thank u|shukriya|great|nice|cool|awesome|ok|okay)( so much| a lot| chiku)?$/.test(fixed)) return { final: true, text: 'Happy to help! Anything else about Vansh?', links: [], ideas: STARTERS.slice(1) }
  if (/^(bye|goodbye|see you)\b/.test(fixed)) return { final: true, text: 'Bye! Come back any time.', links: [LINKS.contact], ideas: [] }
  if (/\b(who|what) (are|r) (you|u)\b|\byour name\b|\bwhat can you do\b|\bwho is chiku\b|^(help|chiku)$|\bare you (an? )?(ai|bot|human|real)\b/.test(fixed)) {
    return { final: true, text: 'I’m Chiku, the AI assistant for this portfolio. I answer from what’s written on this site and point you to the right page. I don’t cover other topics, and I don’t judge whether someone should be hired.', links: [], ideas: STARTERS }
  }

  const project = projects.find((p) => PROJECT_NAMES[p.slug].some((n) => joined.includes(n)))
  const small = bench.find((b) => BENCH_NAMES[b.name].some((n) => joined.includes(n)))
  const tech = [...new Set([
    ...tokens.flatMap((t) => ALIASES[t] ?? []),
    ...allTech.filter((t) => ` ${fixed} `.includes(` ${t.toLowerCase().replace(/[^a-z0-9+ ]/g, ' ')} `)),
  ])]
  const techWords = new Set([...tech.flatMap((t) => words(t.toLowerCase().replace(/[^a-z0-9+ ]/g, ' '))), ...Object.keys(ALIASES)])

  /* Off-topic test: without a mention of Vansh or a project, unfamiliar words must not outnumber familiar ones. */
  const content = tokens.filter((t) => !STOP.has(t))
  const unknown = content.filter((t) => !VOCAB.has(t) && !techWords.has(t))
  const known = content.length - unknown.length + (PRONOUN.test(fixed) ? 1 : 0)
  const named = SUBJECT.test(fixed) || project || small
  const aboutPerson = SUBJECT.test(fixed) || PRONOUN.test(fixed)
  if (unknown.length === 1 && !project && !small && aboutPerson && /\b(know|knows|use|uses|used|familiar|skilled|experience (in|with|of)|worked with|good at)\b/.test(fixed)) {
    return { ...answers.skills(), text: `I don’t see “${unknown.join(' ')}” in Vansh’s portfolio. This is what is listed:` }
  }
  if (!named && unknown.length && unknown.length >= known) return PRONOUN.test(fixed) && unknown.length === 1 ? unknownReply : offTopicReply

  if (project) return aboutProject(project, tokens)
  if (small) return { text: `${small.name}: ${small.text} Built with or about: ${small.meta}.`, links: [{ text: small.cta, href: small.href }, LINKS.bench], ideas: ['Show me the main projects'] }

  const recent = projects.find((p) => p.slug === lastProject)
  if (recent && /\b(it|its|this|that)\b/.test(fixed)) return aboutProject(recent, tokens)

  if (tech.length === 1 && tech[0] === 'GitHub' && !PRONOUN.test(fixed)) return answers.contact()
  if (tech.length && !tech.includes('LLMs')) return aboutTech(tech)
  if (/\blive\b/.test(fixed) && /\b(project|projects|demo|demos|site|sites|app|apps|which)\b/.test(fixed)) return answers.live()

  let best = null, score = 0
  for (const [name, set] of Object.entries(topicWords)) {
    const hits = tokens.filter((t) => set.has(t)).length * (name === 'about' ? 0.5 : name === 'ai' ? 1.6 : ['personal', 'experience'].includes(name) ? 1.5 : 1)
    if (hits > score) { best = name; score = hits }
  }
  if (!best) return aboutPerson ? (unknown.length ? unknownReply : answers.about()) : offTopicReply
  if (best === 'about' && unknown.length) return unknownReply
  return answers[best]()
}
