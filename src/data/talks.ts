/* Appearances on the Absolute Tech net. A talk is listed once it has a
   recording to link to. */
export type Talk = { title: string; date: string; summary: string; recordingUrl?: string };

export const talks: Talk[] = [
  { title: 'Emergency Prep', date: '2026-09-29', summary: 'The September net', recordingUrl: 'https://www.buzzsprout.com/1815186/episodes/20031266-emergency-prep-09-29-2026' },
  { title: 'AI Part 2', date: '2026-08-11', summary: 'AI for amateur radio operators, continued', recordingUrl: 'https://www.buzzsprout.com/1815186/episodes/19702285-artificial-inteligence-pt-2-08-11-2026' },
  { title: 'AI Basics / AI Agents', date: '2026-06-30', summary: 'AI for amateur radio operators' },
  { title: 'AI Basics 101', date: '2026-05-05', summary: 'What AI is and why it matters, for radio operators', recordingUrl: 'https://www.buzzsprout.com/1815186/episodes/19245543-ai-101-05-05-2026' },
];
