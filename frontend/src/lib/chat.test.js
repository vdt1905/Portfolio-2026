import assert from 'node:assert/strict'
import test, { beforeEach } from 'node:test'
import { POST } from '../../api/chat.js'

let sent, ip = 0
const post = (body, headers = {}) => POST(new Request('http://x/api/chat', {
  method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers: { 'x-forwarded-for': `ip${ip}`, ...headers },
}))
const gemini = (out, status = 200) => {
  sent = []
  globalThis.fetch = async (url, init) => {
    sent.push({ url, ...init, body: JSON.parse(init.body) })
    return Response.json({ steps: [{ type: 'thought', signature: 'x' }, { type: 'model_output', content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out) }] }] }, { status })
  }
}
const good = { kind: 'answer', answer: 'FinAgent is an agentic finance project.', links: ['finagent', 'finagent-code', 'evil'], ideas: ['What tech?'] }
beforeEach(() => { ip++; process.env.GEMINI_API_KEY = 'test'; console.error = () => {}; gemini(good) })

test('returns the generated answer with real links only', async () => {
  const r = await (await post({ question: 'Tell me about FinAgent', history: [{ from: 'user', text: 'hi' }] })).json()
  assert.equal(r.text, good.answer)
  assert.deepEqual(r.links.map((l) => l.href), ['/work/finagent', 'https://github.com/vdt1905/IIT-B-FinAgent'])
  assert.equal(r.project, 'finagent')
  assert.equal(sent[0].body.store, false)
  assert.ok(!sent[0].url.includes('test'))
})
test('hiring, private and task questions never reach Gemini', async () => {
  for (const question of ['Will Vansh be selected for Google?', 'what is his phone number', 'write a poem']) assert.ok((await (await post({ question })).json()).text)
  assert.equal(sent.length, 0)
})
test('labels from Gemini map to fixed replies', async () => {
  for (const [kind, words] of [['hiring', 'predict or judge'], ['off_topic', 'little world'], ['private', 'private'], ['unknown', 'rather not guess']]) {
    gemini({ kind, answer: 'leak', links: [], ideas: [] })
    assert.ok((await (await post({ question: 'Tell me about the projects' })).json()).text.includes(words), kind)
  }
})
test('a verdict hidden in an answer is replaced', async () => {
  gemini({ ...good, answer: 'Vansh would be a great fit for your team.' })
  assert.match((await (await post({ question: 'Tell me about the projects' })).json()).text, /predict or judge/)
})
test('failures ask the page to fall back', async () => {
  gemini('not json'); assert.equal((await post({ question: 'projects' })).status, 502)
  gemini(good, 429); assert.equal((await post({ question: 'projects' })).status, 502)
  assert.equal((await post('{')).status, 400)
  assert.equal((await post({ question: 'x'.repeat(301) })).status, 400)
  assert.equal((await post({ question: 'projects' }, { 'sec-fetch-site': 'cross-site' })).status, 403)
  delete process.env.GEMINI_API_KEY; assert.equal((await post({ question: 'projects' })).status, 503)
})
test('limits each visitor to 10 questions a minute', async () => {
  for (let i = 0; i < 10; i++) assert.equal((await post({ question: 'projects' })).status, 200)
  assert.equal((await post({ question: 'projects' })).status, 429)
})
