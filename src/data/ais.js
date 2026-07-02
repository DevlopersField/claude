// The four AIs shown in the switcher.
// Each one has its own accent colour, a short emblem, and a friendly one-line
// intro. The per-chapter tips live inside chapters.js (keyed by AI id) so that
// each chapter can speak in the "voice" of the selected AI.

export const AIS = [
  {
    id: 'claude',
    name: 'Claude',
    maker: 'Anthropic',
    emblem: '✳',
    accent: '#D97757',
    accentSoft: '#F6E4DC',
    blurb: 'Great at Skills, CLAUDE.md rules and quiet subagents.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    maker: 'OpenAI',
    emblem: '◍',
    accent: '#10A37F',
    accentSoft: '#DBF1EA',
    blurb: 'Loves Custom GPTs, Projects and long-term memory.',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    maker: 'Google',
    emblem: '◆',
    accent: '#4285F4',
    accentSoft: '#DEE9FD',
    blurb: 'An agentic IDE — good for hands-off agent workflows.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    maker: 'Google',
    emblem: '✦',
    accent: '#8E75F8',
    accentSoft: '#E8E2FD',
    blurb: 'Huge context window, Gems, and GEMINI.md rules.',
  },
]

export const DEFAULT_AI_ID = 'claude'

export function getAi(id) {
  return AIS.find((a) => a.id === id) || AIS[0]
}
