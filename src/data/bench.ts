/* On the bench. The home page shows the first three that apply. An item with no
   `href` has no page yet. One marked `journal` appears only when the journal
   has something to show. */
export const benchDate = 'December 2026';

export const bench: { state: string; title: string; text: string; href?: string; journal?: boolean }[] = [
  { state: 'In progress', title: 'AI in Skyrim', text: 'A mod that links an AI to the game.' },
  { state: 'Every day', title: 'AI and NetSuite', href: '/projects/netsuite-oneworld/', text: 'It started as an experiment. Now it’s how I work.' },
  { state: 'Starting', title: 'The Skyrim journal', href: '/journal/', text: 'Where I went, what I found, and what tried to kill me.', journal: true },
  { state: 'Set aside', title: 'AI on the radio', href: '#radio', text: 'It worked. Doing it myself was faster.' },
];
