import type { UIMessage } from 'ai'
import { DEMO_TIMING } from './demo.constants'
import type { DemoFrame, DemoTurn } from './demo.types'

type Part = UIMessage['parts'][number]

// Words land a couple at a time, as a streamed reply does.
const WORDS_PER_BEAT = 2
// The visitor's messages are typed a few characters at a time.
const CHARS_PER_KEY = 3

// Every moment of the scripted conversation: each message is typed and sent, then each tool runs
// and settles, then the reply streams in, as the session page would see it.
export function demoFrames(turns: DemoTurn[]): DemoFrame[] {
  const frames: DemoFrame[] = []
  const settled: UIMessage[] = []

  const show = (delay: number, working: boolean, reply?: UIMessage) => {
    frames.push({ delay, working, messages: reply ? [...settled, reply] : [...settled] })
  }
  // A turn that opens a document leaves time to read it before the next one starts.
  let gap: number = DEMO_TIMING.pause

  // An empty session to start from.
  show(0, false)

  turns.forEach((turn, turnIndex) => {
    for (let count = CHARS_PER_KEY; count < turn.ask.length + CHARS_PER_KEY; count += CHARS_PER_KEY) {
      const delay = count === CHARS_PER_KEY ? (turnIndex === 0 ? DEMO_TIMING.start : gap) : DEMO_TIMING.key
      frames.push({ delay, working: false, messages: [...settled], draft: turn.ask.slice(0, count) })
    }

    settled.push({ id: `user-${turnIndex}`, role: 'user', parts: [{ type: 'text', text: turn.ask }] })
    show(DEMO_TIMING.send, true)

    const id = `agent-${turnIndex}`
    let parts: Part[] = []
    const reply = (): UIMessage => ({ id, role: 'assistant', parts })

    turn.reply.forEach((item, itemIndex) => {
      if ('tool' in item) {
        const call = { type: `tool-${item.tool}`, toolCallId: `${turnIndex}-${itemIndex}`, input: {}, toolMetadata: item.display }
        const running = { ...call, state: 'input-available' } as unknown as Part
        const done = { ...call, state: 'output-available', output: item.output } as unknown as Part

        parts = [...parts, running]
        show(DEMO_TIMING.think, true, reply())
        parts = [...parts.slice(0, -1), done]
        show(DEMO_TIMING.tool, true, reply())
        return
      }

      const words = item.text.split(' ')
      const before = parts

      for (let count = WORDS_PER_BEAT; count < words.length; count += WORDS_PER_BEAT) {
        parts = [...before, { type: 'text', text: words.slice(0, count).join(' '), state: 'streaming' }]
        show(count === WORDS_PER_BEAT ? DEMO_TIMING.think : DEMO_TIMING.word, true, reply())
      }

      parts = [...before, { type: 'text', text: item.text, state: 'done' }]
    })

    settled.push(reply())
    show(DEMO_TIMING.word, false)

    gap = DEMO_TIMING.pause
    if (turn.open) {
      frames.push({ delay: DEMO_TIMING.pause, working: false, messages: [...settled], open: turn.open })
      gap = DEMO_TIMING.read
    }
  })

  return frames
}
