// All the teaching content lives here as simple "blocks".
// Every chapter is a list of blocks. Chapter.jsx reads the block "type" and
// picks the right component to show it.
//
// Block types:
//   text     -> a simple paragraph
//   analogy  -> a friendly real-life example box
//   list     -> bullet points (ordered: true for 1,2,3)
//   code     -> a copy-able code / config box
//   table    -> head + rows
//   tip      -> a callout that changes text based on the selected AI
//   remember -> the one-line "Yaad rakho" summary at the end
//
// Each chapter also has a "section" so the sidebar can group them into folders.
// CHAPTERS stays one ordered list (basics first, then practical) so the pager
// and up/down keys keep working.
//
// The whole idea: explain like a calm teacher. Short sentences. Simple words.

// The order the folders appear in the sidebar, with a friendly label.
export const SECTIONS = [
  { id: 'basics', label: 'basics' },
  { id: 'practical', label: 'practical' },
  { id: 'best-practices', label: 'best-practices' },
]

export const CHAPTERS = [
  // ==========================================================
  // SECTION: basics
  // ==========================================================
  {
    id: 'what-is-ai',
    section: 'basics',
    num: '01',
    file: 'what-is-ai.md',
    title: 'What is AI?',
    subtitle: 'The four words you need before anything else',
    blocks: [
      {
        type: 'text',
        value:
          "Before we learn any tricks, let's understand four simple words: model, prompt, token, and context window. Once these are clear, everything else becomes easy. No hurry — read slowly.",
      },
      {
        type: 'text',
        value:
          'An AI model is like a very smart auto-complete. It has read a huge amount of text, so it is very good at guessing the next helpful words. It is not magic and it is not a human — it is a very well-trained guesser.',
      },
      {
        type: 'analogy',
        title: 'Think of it like a brilliant new assistant 🧑‍💼',
        value:
          'Imagine you hired a very clever assistant on day one. Sharp mind, but a small desk. If you pile too many papers on the desk, some fall off and get forgotten. Your job is to keep the right papers on the desk. That desk is the "context window".',
      },
      {
        type: 'text',
        value: 'Here are the four words in one small table:',
      },
      {
        type: 'table',
        head: ['Word', 'Simple meaning'],
        rows: [
          ['Model', 'The AI brain — a smart auto-complete that read lots of text.'],
          ['Prompt', 'Your message to it. The instruction or question you type.'],
          ['Token', 'A small piece of a word. AIs read and bill in tokens.'],
          ['Context window', "The AI's short-term memory — the desk space for this chat."],
        ],
      },
      {
        type: 'text',
        value:
          'One more thing about tokens: roughly, one token is about ¾ of a word. "Chai" might be one token, a long word might be two or three. You pay per token, so fewer, clearer words = cheaper and often better.',
      },
      {
        type: 'tip',
        tips: {
          claude:
            'Claude has a very large desk (a big context window), but the same rule holds — a tidy desk gives sharper answers than a messy one.',
          chatgpt:
            'ChatGPT keeps the recent chat on its desk. Start a fresh chat for a new topic so old papers do not clutter the answer.',
          antigravity:
            'In Antigravity, the agent keeps its task and files on the desk. Keep that set small and relevant for clearer steps.',
          gemini:
            'Gemini has one of the biggest desks around (very long context), but still — put the most important papers on top.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: model = the brain, prompt = your message, token = a word-piece you pay for, context window = the desk. Keep the desk tidy.',
      },
    ],
  },

  {
    id: 'good-prompts',
    section: 'basics',
    num: '02',
    file: 'good-prompts.md',
    title: 'Writing Good Prompts',
    subtitle: 'The simple recipe for proper output',
    blocks: [
      {
        type: 'text',
        value:
          'A prompt is just your message to the AI. A weak prompt gives a weak answer. A clear prompt gives a proper answer. The good news: there is a simple 5-part recipe. Use it and your results jump at once.',
      },
      {
        type: 'analogy',
        title: 'Think of it like ordering food 🍛',
        value:
          'If you tell a waiter "give me food", you might get anything. If you say "one veg thali, less spicy, extra roti, no onion", you get exactly what you wanted. Prompting is the same — the clearer your order, the better your plate.',
      },
      {
        type: 'text',
        value: 'The 5-part recipe for a good prompt:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Role — tell the AI who to be. "You are a helpful maths teacher."',
          'Context — give the background it needs. "I am a class 8 student."',
          'Task — say clearly what you want. "Explain fractions in 3 short steps."',
          'Example — show one sample of what "good" looks like, if you can.',
          'Output format — say how the answer should look. "Use a bullet list. No long paragraphs."',
        ],
      },
      {
        type: 'text',
        value: 'See the difference between a weak and a strong prompt:',
      },
      {
        type: 'table',
        head: ['Weak prompt', 'Strong prompt'],
        rows: [
          [
            '"explain fractions"',
            '"You are a friendly maths teacher. I am a class 8 student. Explain fractions in 3 short steps with one simple example each. Use a bullet list."',
          ],
        ],
      },
      {
        type: 'text',
        value:
          'Here is a ready template you can copy and fill in. Keep it simple — you do not need all five parts every time, but more clarity almost always helps:',
      },
      {
        type: 'code',
        lang: 'text',
        value: `Role:    You are a [what kind of expert].
Context: Here is the background — [your situation].
Task:    Please [the exact thing you want].
Example: Something good looks like — [a small sample].
Output:  Give the answer as [format: list / table / code / short lines].`,
      },
      {
        type: 'text',
        value:
          'Two small habits that help a lot: (1) put your data and your instruction in separate parts, so the AI does not mix them up; (2) if the first answer is not right, do not start over — just say what to change. "Good, but make it shorter and add an example."',
      },
      {
        type: 'tip',
        tips: {
          claude:
            'Claude follows structure well — wrapping your data in simple XML tags like <text>...</text> helps it tell your content apart from your instruction.',
          chatgpt:
            'In ChatGPT, save your favourite role + output rules into Custom Instructions so every chat starts strong.',
          antigravity:
            'In Antigravity, a clear task and output format keep the agent from wandering off during its steps.',
          gemini:
            'Gemini likes clear structure too — state the role and the output format up front for cleaner replies.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: Role, Context, Task, Example, Output. A clear order gets you a clear plate.',
      },
    ],
  },

  {
    id: 'what-is-a-skill',
    section: 'basics',
    num: '03',
    file: 'what-is-a-skill.md',
    title: 'What is a Skill?',
    subtitle: 'A saved helper the AI opens only when needed',
    blocks: [
      {
        type: 'text',
        value:
          'You now know that the AI has a small desk (the context window). So we do not want to pile every instruction onto it all the time. A Skill is a neat way around this: a small, saved set of instructions for one job. The AI keeps it in a drawer and only takes it out when that job comes up.',
      },
      {
        type: 'analogy',
        title: 'Think of it like a tiffin box 🍱',
        value:
          'A tiffin has separate compartments — rice, dal, sabzi. At lunch you open only the compartment you need, not the whole dabba at once. A Skill is one compartment: opened only when it is needed, so the desk stays clean.',
      },
      {
        type: 'text',
        value: 'Why skills are so useful:',
      },
      {
        type: 'list',
        items: [
          'They save memory — closed skills take up no desk space.',
          'They are reusable — write once, use again and again.',
          'They keep answers consistent — the same job is done the same way every time.',
        ],
      },
      {
        type: 'text',
        value:
          'Each skill has a small name and a one-line description. The AI reads only that tiny label to decide "do I need this now?". If yes, it opens the full skill. If no, it stays closed. Simple and cheap.',
      },
      {
        type: 'tip',
        tips: {
          claude: 'In Claude, skills live in a folder and load on demand. You will build one yourself in the "Making Skills" chapter.',
          chatgpt: 'ChatGPT’s closest idea is a Custom GPT — one saved helper set up for a single job.',
          antigravity: 'In Antigravity, think of a skill as a small saved routine the agent reaches for when it fits.',
          gemini: 'Gemini calls these Gems — small saved helpers you open only when the task needs them.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: a Skill is one compartment of the tiffin — saved, reusable, and opened only when needed. Next we will make one.',
      },
    ],
  },

  // ==========================================================
  // SECTION: practical
  // ==========================================================
  {
    id: 'caching',
    section: 'practical',
    num: '04',
    file: 'prompt-caching.md',
    title: 'Prompt Caching',
    subtitle: 'How the AI saves your money by remembering',
    blocks: [
      {
        type: 'text',
        value:
          "Now the practical tricks. When you talk to an AI, it reads everything from the top every time — your rules, your tools, the whole chat. Reading costs money (tokens). Caching means the AI keeps the part that did not change, so it does not re-read it. You pay much less. Simple, na?",
      },
      {
        type: 'analogy',
        title: 'Think of it like a thali 🍽️',
        value:
          'The first time you order, the cook prepares everything fresh — full price. If you order the same thali again quickly, it is already ready, so you pay much less. But if you wait too long, the kitchen closes and cooks it fresh again — full price once more. The AI cache works exactly like this.',
      },
      { type: 'text', value: 'Here is the money part in plain numbers:' },
      {
        type: 'list',
        items: [
          'Cache hit (already remembered): you pay only about 10% — a 90% discount.',
          'Cache miss (has to read fresh): you pay 125% to 200% — a little extra to save it.',
        ],
      },
      {
        type: 'text',
        value:
          'So the goal is easy: help the AI get more hits and fewer misses. Three small rules do most of the work.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Order matters. Put things that do NOT change (system rules, tools, project rules) at the TOP. Put things that change (your new questions) at the BOTTOM. If you change something early, everything after it must be read fresh again.',
          'Mind the 5-minute window. The memory usually lasts 5 minutes. Take a long break and it is gone — next message pays full price.',
          'Keep tools the same. Adding or removing tools in the middle breaks the memory at once.',
        ],
      },
      {
        type: 'text',
        value:
          'A few session commands help you keep the cache healthy without any effort:',
      },
      {
        type: 'table',
        head: ['Command', 'What it does'],
        rows: [
          ['/context', 'Shows what is filling your context window right now.'],
          ['/compact', 'Shrinks a long chat into a short summary. Run it before a break.'],
          ['/clear', 'Wipes the chat when you start a totally new task.'],
        ],
      },
      {
        type: 'tip',
        tips: {
          claude:
            'In Claude Code, run /compact before you step away for chai. It saves your progress as a small summary, so coming back is cheap.',
          chatgpt:
            'In ChatGPT, start a fresh chat for a new topic instead of stretching one endless thread — old messages keep getting re-read and cost you.',
          antigravity:
            'In Antigravity, keep your agent’s task list short and stable at the top. A steady plan means more cache hits across agent steps.',
          gemini:
            'Gemini has a very long memory, but the same rule holds — put stable instructions first and your changing question last.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: stable stuff on top, changing stuff at the bottom, and do not leave the kitchen for too long.',
      },
    ],
  },

  {
    id: 'claude-md',
    section: 'practical',
    num: '05',
    file: 'project-rules.md',
    title: 'Project Rules (CLAUDE.md)',
    subtitle: 'One rules chart everyone reads once',
    blocks: [
      {
        type: 'text',
        value:
          'Imagine explaining your project style in every single message: "use this stack, be short, no fancy code". Tiring and costly. Instead, write it once in a small rules file. The AI reads it once and remembers.',
      },
      {
        type: 'analogy',
        title: 'Think of it like the classroom rules chart 📋',
        value:
          'A good teacher pins the rules on the wall. Everyone reads them once. Nobody has to ask "sir, which notebook, which pen?" again and again. Your project rules file is that wall chart.',
      },
      {
        type: 'text',
        value:
          'Keep it small and modular. A giant rules file is read on every message and quietly drains your budget. Here is a clean structure:',
      },
      {
        type: 'table',
        head: ['Part', 'Size', 'Best for'],
        rows: [
          ['Rules file (CLAUDE.md)', 'Under 200 lines', 'Tech stack, formatting, build commands.'],
          ['Skills', 'Small separate files', 'One-job routines, loaded only when needed.'],
          ['XML tags', 'Inside the prompt', 'Separating your data from your instructions.'],
        ],
      },
      {
        type: 'text',
        value:
          'Here is a ready-to-use rules file. Drop it in your project root and edit the words:',
      },
      {
        type: 'code',
        lang: 'markdown',
        value: `# Project Essentials
- Stack: Next.js, React, Tailwind CSS, Supabase (PostgreSQL)
- Style: Clean, modern, pixel-precise layouts (use px for sizing)

# Code Style & Quality
- Keep HTML, CSS and JS logic clearly separated.
- Avoid inline styles. Use tidy section comments.

# Response Rules
- Skip greetings ("Sure, I can help!") and sign-offs ("Hope this helps!").
- Jump straight to the answer or the code.
- Be short. Do not add extra abstractions unless asked.`,
      },
      {
        type: 'tip',
        tips: {
          claude: 'Claude reads CLAUDE.md automatically from your project root. Keep it under 200 lines.',
          chatgpt: 'For ChatGPT, put these same rules in a Custom GPT’s instructions or a Project’s files.',
          antigravity: 'In Antigravity, place project rules where the agent reads them first — they guide every step.',
          gemini: 'Gemini reads a GEMINI.md file the same way. Same idea, different filename.',
        },
      },
      {
        type: 'remember',
        value: 'Yaad rakho: write the rules once, keep them short, and let the AI read them for you.',
      },
    ],
  },

  {
    id: 'skills',
    section: 'practical',
    num: '06',
    file: 'making-skills.md',
    title: 'Making Skills',
    subtitle: 'Build your own one-job helper in 3 steps',
    blocks: [
      {
        type: 'text',
        value:
          'You already know what a Skill is (a saved helper for one job). Now let us make one. It is easier than it sounds — just a small folder with a text file inside.',
      },
      {
        type: 'text',
        value: 'Making a skill is three easy steps:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Make a folder: .claude/skills/<skill-name>/SKILL.md',
          'Add a clear name and description at the top. The AI reads this small note to decide when to use the skill.',
          'Write calm, clear instructions. No shouting words like "CRITICAL" or "NEVER" — the AI follows calm, tidy directions better.',
        ],
      },
      {
        type: 'text',
        value: 'Here is a simple skill you can copy:',
      },
      {
        type: 'code',
        lang: 'markdown',
        value: `---
name: component-generator
description: Generates clean, responsive web components for the UI.
---

<instructions>
You are a UI helper. Build the requested component using <context>.

Output rules:
1. Output only the code block. No explanation text.
2. Use mobile-first responsive styles.
3. Use px values for padding, margins and layout.

Put your final answer inside these tags:
<component_code>
[Your code goes here]
</component_code>
</instructions>`,
      },
      {
        type: 'tip',
        tips: {
          claude: 'Claude loads Skills on demand from .claude/skills/. The description line is how it decides to use them — write it clearly.',
          chatgpt: 'ChatGPT’s version of a Skill is a Custom GPT or an Action — one focused job, described clearly.',
          antigravity: 'In Antigravity, think of skills as small reusable agent tasks the agent picks up when the moment fits.',
          gemini: 'Gemini calls these Gems — small, saved helpers you open only when the task needs them.',
        },
      },
      {
        type: 'remember',
        value: 'Yaad rakho: one skill = one job, opened only when needed, written in a calm voice.',
      },
    ],
  },

  {
    id: 'agents',
    section: 'practical',
    num: '07',
    file: 'agents.md',
    title: 'Agents, Subagents & Co-working',
    subtitle: 'When the AI can act, not just chat',
    blocks: [
      {
        type: 'text',
        value:
          'So far we have mostly chatted with the AI. But a modern AI can also act — read files, run steps, check its own work — not just reply. When it works like this, we call it an agent. Let us understand three simple ideas: agent, subagent, and co-working.',
      },
      {
        type: 'text',
        value:
          'An agent is an AI that can use tools and take steps on its own to finish a task. Instead of "here is an answer", it does "let me read this, try that, fix this, and then tell you the result".',
      },
      {
        type: 'analogy',
        title: 'Think of it like a chef, not a recipe 👨‍🍳',
        value:
          'A recipe just tells you words. A chef reads the order, picks the ingredients, cooks, tastes, and adjusts. A plain chatbot is the recipe. An agent is the chef — it actually does the steps to get the dish ready.',
      },
      {
        type: 'text',
        value:
          'A subagent is a helper agent. When one task is heavy — reading huge logs, many rough tries — the main agent does not do it in the main chat (that clutters the desk). It sends the job to a subagent working in its own fresh window.',
      },
      {
        type: 'analogy',
        title: 'Think of it like a side-task student 👩‍🏫',
        value:
          'The teacher gives one student a messy task in another room. That student does all the rough work, then comes back with just the clean answer. The main class stays calm and focused. That is exactly how a subagent helps.',
      },
      {
        type: 'text',
        value:
          'Co-working is the two of them working together nicely. Three simple rules make it smooth:',
      },
      {
        type: 'list',
        items: [
          'Own window: the helper gets its own separate memory, away from the main chat.',
          'Only what it needs: give it just the files and tools for that one job (nothing more).',
          'Clean handover: when done, it returns a short, tidy result and throws away its rough notes.',
        ],
      },
      {
        type: 'text',
        value:
          'When you hand a task to a helper (or come back to an old thread yourself), pack the state in a small, neat envelope so nothing important is lost:',
      },
      {
        type: 'code',
        lang: 'xml',
        value: `<handoff_state>
  <current_goal>Refactor auth routing in Supabase middleware</current_goal>
  <files_changed>
    - /middleware.ts
    - /app/login/actions.ts
  </files_changed>
  <decisions_made>
    - Switched from session polling to cookie checks.
  </decisions_made>
  <errors_encountered>
    - JWT verify failed on token refresh.
  </errors_encountered>
  <next_actions>
    1. Fix the token refresh callback.
    2. Test the protected-route redirect.
  </next_actions>
</handoff_state>`,
      },
      {
        type: 'tip',
        tips: {
          claude: 'Claude Code can spawn subagents with their own context. Give each one a narrow job and let it report back a short result.',
          chatgpt: 'In ChatGPT, open a separate chat for the heavy sub-task, then paste back only the clean summary into your main one.',
          antigravity: 'Antigravity is built for this — it runs agents that do the heavy work and return tidy artifacts to you.',
          gemini: 'With Gemini, use a fresh chat for the messy part; its long context still likes a clean handoff summary.',
        },
      },
      {
        type: 'remember',
        value: 'Yaad rakho: an agent acts (not just chats), a subagent is its helper in another room, and co-working is a clean handoff between them.',
      },
    ],
  },

  {
    id: 'cheat-sheet',
    section: 'practical',
    num: '08',
    file: 'cheat-sheet.md',
    title: 'Cheat Sheet',
    subtitle: 'Short triggers to steer the answer',
    blocks: [
      {
        type: 'text',
        value:
          'Last chapter — the easy one. Put a small tag at the start of your message to quickly tell the AI how to behave. No long paragraphs needed.',
      },
      {
        type: 'table',
        head: ['Tag', 'Meaning'],
        rows: [
          ['[TERSE]', 'Answer straight away. Code or short sentences only. No pleasantries.'],
          ['[STANDALONE]', 'Give the full file. No placeholder comments like "// rest goes here".'],
          ['[COMPACT]', 'Sum up our progress into a short handoff, then clear the chat.'],
          ['[VERIFY]', 'Re-check your code for edge cases and hidden side-effects before giving it.'],
        ],
      },
      {
        type: 'analogy',
        title: 'Think of it like hand signals 🤚',
        value:
          'A cricket captain does not give a speech for every ball — one hand signal moves the fielder. These tags are your hand signals to the AI: one word, and it knows what you want.',
      },
      {
        type: 'tip',
        tips: {
          claude: 'These tags work great with Claude — pair [TERSE] with a tight CLAUDE.md for very clean replies.',
          chatgpt: 'In ChatGPT, save these tags into your Custom Instructions so they apply to every chat.',
          antigravity: 'In Antigravity, use these tags to keep agent output lean and free of filler.',
          gemini: 'In Gemini, drop these tags at the top of your prompt or bake them into a Gem.',
        },
      },
      {
        type: 'remember',
        value: 'Yaad rakho: one small tag can replace a whole paragraph of instructions. You now know the full path — from what an AI is, all the way to agents. Well done!',
      },
    ],
  },

  // ==========================================================
  // SECTION: best-practices
  // ==========================================================
  {
    id: 'using-ai-well',
    section: 'best-practices',
    num: '09',
    file: 'using-ai-well.md',
    title: 'Using AI Well',
    subtitle: 'The daily habits that get great results',
    blocks: [
      {
        type: 'text',
        value:
          'You know the parts now. This chapter is about how to actually work with an AI every day so it helps you the most. These are small habits — easy to start, big in effect.',
      },
      {
        type: 'analogy',
        title: 'Think of it like a good student in class 🙋',
        value:
          'A good student does not shout ten doubts at once. They ask one clear question, listen, then ask the next. The AI works best the same way — one clear task at a time, building step by step.',
      },
      {
        type: 'text',
        value: 'The seven habits worth building:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Be specific, not vague. "Make a login form with email + password and a blue button" beats "make a form".',
          'Give one example. Showing one sample of "good" is worth a paragraph of description.',
          'Ask for a set format. "Answer as a short bullet list" or "only the code" keeps replies clean.',
          'One task at a time. Do not pile ten jobs into one message — the desk gets messy and quality drops.',
          'Iterate, do not restart. If the answer is close, say what to change: "good, but shorter and add an example."',
          'Always check the output. Read it, or ask the AI to re-check for edge cases before you trust it.',
          'Keep context tidy. Use /compact before a break and /clear when you switch to a new task.',
        ],
      },
      {
        type: 'text',
        value: 'A quick do / don’t chart you can keep in mind:',
      },
      {
        type: 'table',
        head: ['Do ✅', 'Don’t ❌'],
        rows: [
          ['Give role, context and a clear task', 'Type one vague line and hope'],
          ['Ask for a specific output format', 'Let the AI guess the shape'],
          ['Fix answers with small nudges', 'Start the whole chat again'],
          ['Split big work into steps', 'Dump everything in one message'],
          ['Verify before you ship', 'Trust the first draft blindly'],
        ],
      },
      {
        type: 'tip',
        tips: {
          claude:
            'With Claude, pair these habits with a tight CLAUDE.md and the [VERIFY] tag — you get clean, checked answers with little effort.',
          chatgpt:
            'In ChatGPT, save your format and tone preferences in Custom Instructions so every chat already follows your good habits.',
          antigravity:
            'In Antigravity, a clear one-task-at-a-time plan keeps the agent focused and easy to follow across its steps.',
          gemini:
            'In Gemini, its long memory is handy, but still give one clear task and a set output format for the best results.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: be specific, do one thing at a time, iterate gently, and always check the answer.',
      },
    ],
  },

  {
    id: 'good-skills',
    section: 'best-practices',
    num: '10',
    file: 'good-skills.md',
    title: 'Good Skills, Done Right',
    subtitle: 'A simple checklist for skills that actually work',
    blocks: [
      {
        type: 'text',
        value:
          'You have learned what a skill is and how to make one. Now let us make them good. A weak skill is ignored or misused; a good skill gets picked at the right moment and does its job cleanly. The difference is small and easy to get right.',
      },
      {
        type: 'analogy',
        title: 'Think of it like a well-labelled tiffin 🍱',
        value:
          'If each compartment has a clear label, you know exactly what is inside without opening it. A good skill has a clear label (its description) so the AI knows exactly when to reach for it.',
      },
      {
        type: 'text',
        value: 'The checklist for a good skill:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'One job only. If a skill does two things, split it into two skills.',
          'A crisp description. This one line is how the AI decides to use the skill — make it clear and specific.',
          'Calm language. Write plain, tidy steps. Skip shouting words like "CRITICAL" or "NEVER".',
          'Show the output shape. Give an example or a template of what a good result looks like.',
          'Test it before trusting it. Try the skill on a real case and check it behaves.',
        ],
      },
      {
        type: 'text',
        value:
          'The description line matters most. See the difference — the weak one is vague, the strong one tells the AI exactly when to use it:',
      },
      {
        type: 'table',
        head: ['Weak description', 'Strong description'],
        rows: [
          [
            '"helps with code"',
            '"Generates a clean, responsive React component from a short UI description."',
          ],
        ],
      },
      {
        type: 'text',
        value: 'A tidy skill file looks like this — small header, calm steps, a clear output block:',
      },
      {
        type: 'code',
        lang: 'markdown',
        value: `---
name: api-route
description: Creates a REST API route with input checks and error handling.
---

<instructions>
You build one API route using <context>.

Steps:
1. Read the route name and fields from <context>.
2. Validate the input. Return a clear error if it is wrong.
3. Keep the handler small and readable.

Return only the code, inside:
<route_code>
[code here]
</route_code>
</instructions>`,
      },
      {
        type: 'tip',
        tips: {
          claude: 'Claude picks skills from .claude/skills/ using the description line. A sharp description = the skill fires at the right time.',
          chatgpt: 'For a Custom GPT, the same rule applies — a clear "when to use me" description makes it trigger correctly.',
          antigravity: 'In Antigravity, a well-scoped skill keeps the agent from grabbing the wrong tool mid-task.',
          gemini: 'For a Gemini Gem, write one clear job and a clean description so it is easy to reuse.',
        },
      },
      {
        type: 'remember',
        value: 'Yaad rakho: one job, a crisp description, calm steps, an example, and test it. That is a good skill.',
      },
    ],
  },

  {
    id: 'project-setup',
    section: 'best-practices',
    num: '11',
    file: 'project-setup.md',
    title: 'Setting Up a Project',
    subtitle: 'Lay out an AI-friendly project from day one',
    blocks: [
      {
        type: 'text',
        value:
          'The final piece: how to set up a whole project so the AI helps you smoothly from the start. A little setup once saves a lot of repeating yourself later.',
      },
      {
        type: 'analogy',
        title: 'Think of it like setting your study table 📚',
        value:
          'Before an exam, a smart student arranges the table first — notes here, pens there, water bottle ready. Then studying flows. Setting up your project is the same: put everything in its place once, then work flows.',
      },
      {
        type: 'text',
        value: 'Here is a clean starter layout. The two special things are the rules file and the skills folder:',
      },
      {
        type: 'code',
        lang: 'text',
        value: `my-project/
├── CLAUDE.md              # your project rules (read once, every time)
├── .claude/
│   └── skills/
│       ├── api-route/
│       │   └── SKILL.md   # one-job helper
│       └── component-gen/
│           └── SKILL.md   # another one-job helper
├── src/                   # your actual code
└── README.md`,
      },
      {
        type: 'text',
        value: 'The simple workflow to follow, in order:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Rules first. Write a short CLAUDE.md — stack, style, and response rules. This sets the tone for everything.',
          'Skills for repeat jobs. Any task you do again and again (API routes, components) becomes a small skill.',
          'Subagents for heavy work. Big or messy jobs go to a helper in its own window, so the main chat stays clean.',
        ],
      },
      {
        type: 'text',
        value: 'A quick setup checklist before you start building:',
      },
      {
        type: 'list',
        items: [
          'CLAUDE.md exists and is under 200 lines.',
          'Rules are ordered stable-first (see the caching chapter).',
          'Each repeated job has its own skill with a clear description.',
          'You know which big tasks you will hand to subagents.',
          'A README explains how to run the project.',
        ],
      },
      {
        type: 'tip',
        tips: {
          claude: 'Claude reads CLAUDE.md and .claude/skills/ automatically — this exact layout works out of the box.',
          chatgpt: 'For ChatGPT, keep your rules and reusable prompts in a Project so every chat in it shares the setup.',
          antigravity: 'In Antigravity, put rules and skills where the agent reads them first so every run starts aligned.',
          gemini: 'For Gemini, a GEMINI.md rules file plus a set of Gems gives you the same tidy setup.',
        },
      },
      {
        type: 'remember',
        value:
          'Yaad rakho: rules first, then skills for repeat jobs, then subagents for heavy work. Set the table once, then flow.',
      },
    ],
  },
]

export const DEFAULT_CHAPTER_ID = CHAPTERS[0].id

export function getChapter(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0]
}
