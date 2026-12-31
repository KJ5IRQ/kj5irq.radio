export const site = {
  name: 'Joshua W. Ford',
  callsign: 'KJ5IRQ',
  location: 'Texas',
  email: 'kj5irq@gmail.com',
  url: 'https://kj5irq.radio',
  defaultTitle: 'KJ5IRQ, Joshua W. Ford',
  defaultDescription:
    'Joshua W. Ford, KJ5IRQ, in Texas. NetSuite and business systems by day, amateur radio and AI agents after hours.',
  github: 'https://github.com/KJ5IRQ',
  linkedin: 'https://www.linkedin.com/in/kj5irq',
  qrz: 'https://www.qrz.com/db/KJ5IRQ',
  /* Live weather, served by our own Worker on its own subdomain. Not the apex:
     a Worker route only runs on a Cloudflare-proxied hostname and the apex is a
     DNS-only CNAME to GitHub Pages. Same registrable domain, so this is still a
     first-party request. See cloudflare/wx/. */
  weatherEndpoint: 'https://wx.kj5irq.radio/weather.json',
};

export const clusterLabels: Record<string, string> = {
  radio: 'Radio',
  'ai-tooling': 'AI tooling',
  homelab: 'Homelab',
  utilities: 'Utilities',
  'business-systems': 'Business systems',
};
