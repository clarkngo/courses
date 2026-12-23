// Scenario questions shared by the starting check (Module 1) and the ending
// check (Module 7). Keep the order and wording stable: saved answers are
// stored by index, so changing them invalidates learners' starting answers.
// Options are kept similar in length, and correct positions vary, so the
// check can't be passed by picking the longest or the same letter.
export interface DiagnosticQuestion {
  prompt: string;
  options: string[];
  correct: number;
  why: string;
}

export const QUESTIONS: DiagnosticQuestion[] = [
  {
    prompt: 'A colleague’s AI-drafted board summary says “customer churn fell to 3.1% this quarter.” It reads well. What should happen before it goes to the board?',
    options: [
      'Ask the AI tool to confirm 3.1% and to explain how it arrived at that figure.',
      'Keep it if the rest of the summary checks out, since one figure is low risk.',
      'Trace 3.1% to the churn report it came from, and cut it if there’s no source.',
      'Round it to “about 3%” so a small error in the decimal won’t matter.',
    ],
    correct: 2,
    why: 'A specific figure is a slot: any nearby number would read just as well. Only a source can confirm it; asking the model is more prediction. (Module 1)',
  },
  {
    prompt: 'Which of these failures is the quietest, the one most likely to reach a customer unnoticed?',
    options: [
      'Generated code calls a function that doesn’t exist, so the script stops on its first run.',
      'An AI-filled web form is rejected because a required field was left blank.',
      'An extraction tool returns text that the parsing program can’t read at all.',
      'An AI-drafted proposal promises a delivery date operations never agreed to.',
    ],
    correct: 3,
    why: 'The others announce themselves. A wrong commitment in fluent prose passes every automatic step and surfaces only when the customer relies on it. (Module 1)',
  },
  {
    prompt: 'An internal HR assistant answers a parental-leave question and links to a real company document. What’s the most important thing to check?',
    options: [
      'That the answer is written in a friendly tone that matches the HR team’s voice.',
      'That the document is the current version and says what the answer says.',
      'That the link opens for everyone, including employees working remotely.',
      'Nothing more: a linked company document shows the answer is grounded.',
    ],
    correct: 1,
    why: 'Retrieval can find a superseded version, or the answer can drift from the source. A citation proves a document was found, not that it’s the right one. (Module 2)',
  },
  {
    prompt: 'You need to know whether a 120-page vendor contract lets the vendor raise prices mid-term. What’s the best way to use an AI tool?',
    options: [
      'Ask that exact question, require section numbers, and ask about overriding schedules.',
      'Ask for a summary of the whole contract, then look for pricing terms in the summary.',
      'Paste only the first 20 pages, since that is where pricing terms are usually found.',
      'Ask the tool to read every page very carefully before answering any questions.',
    ],
    correct: 0,
    why: 'Long inputs aren’t used evenly, and overrides often sit far from the main text. Specific questions with locations make gaps visible and checkable. (Module 3)',
  },
  {
    prompt: 'An AI assistant drafts customer replies. The rule “never include a customer’s full account number” must hold every time. What should enforce it?',
    options: [
      'A clear instruction at the top of the prompt, written in capital letters.',
      'A weekly spot check of five replies by the team lead, with retraining as needed.',
      'A scan of every reply before sending, and not giving the assistant full numbers.',
      'Asking the assistant to re-read each reply and remove anything sensitive.',
    ],
    correct: 2,
    why: 'Instructions steer; they don’t guarantee. A must-hold rule needs a check on every output, and the safest data is data the model never sees. (Modules 4 and 6)',
  },
  {
    prompt: 'A research assistant that summarizes web pages suddenly recommends one particular product, unprompted. What’s the most likely explanation?',
    options: [
      'The model was trained to prefer that product and is now showing its bias.',
      'A page contained text written to steer AI tools, and the model followed it.',
      'The model’s training cutoff is out of date, so it missed newer products.',
      'The summaries were too long, so the model lost track of the original task.',
    ],
    correct: 1,
    why: 'Instructions and data share one channel. Text inside a page can act like an instruction: indirect prompt injection. (Module 4)',
  },
  {
    prompt: 'A vendor demo shows an AI agent processing a refund perfectly, start to finish. What do you most need to know before using it on real customers?',
    options: [
      'Which AI model it runs on, and whether that model is the newest version.',
      'How quickly it finished the demo compared with a trained support agent.',
      'Whether the demo customer was satisfied with how the refund was handled.',
      'How often it gets real cases fully right, run repeatedly, and how it fails.',
    ],
    correct: 3,
    why: 'Capable once is not reliable every time. Success rates fall as tasks get longer and as you require success on every repeat. (Module 5)',
  },
  {
    prompt: 'An AI tool drafts about 300 journal entries a month, and a finance manager approves each one before posting. What’s the biggest weakness in this setup?',
    options: [
      'At that volume approval becomes a rubber stamp unless checks and evidence come first.',
      'The AI tool takes longer to draft entries than an experienced accountant would.',
      'The manager approves entries in date order instead of grouping them by account.',
      'There’s no real weakness, because a qualified person approves every entry.',
    ],
    correct: 0,
    why: 'Human sign-off is a control only if the human can and does check. High volume and fluent output push people to defer to the machine. (Module 6)',
  },
];
