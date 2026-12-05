// One place for everything personal on the site. Edit these values; every page picks them up.
export const site = {
  name: 'Steve',
  domain: 'redteamsteve.com',
  title: 'redteamsteve: AI red teaming labs, research and toolkit',
  description:
    'Hands-on AI red teaming: prompt injection, jailbreaks, data leakage and agent abuse in LLM applications. Each attack is shown on video, reproducible on GitHub, and written up with its remediation.',
  email: 'steve@redteamsteve.com',
  // The role you're looking for, shown in the contact section.
  seeking: 'Open to AI red team, AI security and LLM security engineering roles.',
  // Short bio for the About page. Replace with your own words.
  bio: [
    'I find and fix security flaws in AI systems. My focus is adversarial testing of LLM applications: prompt injection, jailbreaks, sensitive data leakage, and agents with more power than they should have.',
    'Every lab on this site starts as a YouTube video, ships as a reproducible environment on GitHub, and ends with a write-up of the root cause and a remediation that is retested, not assumed.',
  ],
  // Certifications or credentials. Leave the list empty to hide the line.
  certifications: [] as string[],
  // Frameworks you map your work to (shown as badges).
  frameworks: ['OWASP Top 10 for LLM Applications', 'MITRE ATLAS', 'NIST AI RMF'],
  // Drop resume.pdf and headshot.jpg into /public, then set these to '/resume.pdf' and '/headshot.jpg'.
  resume: '',
  headshot: '',
  links: {
    github: 'https://github.com/RedTeamSteve',
    youtube: '', // e.g. https://www.youtube.com/@yourchannel
    linkedin: 'https://www.linkedin.com/in/stephen-mull-424184130/',
    labsRepo: 'https://github.com/RedTeamSteve/ai-redteam-labs',
  },
};
