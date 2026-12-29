export const football = {
  title: "First and Data",
  slug: "first-and-data",
};

export const footballPath = `/ai-technology/${football.slug}`;

export const aiProjects = [
  {
    ...football,
    category: "Football stats",
    summary: `I built ${football.title} to compare NFL and college football players. Try the passing chart to see how many yards came after each catch.`,
    tools: ["Next.js", "Python", "SQLite"],
    sections: [
      {
        title: "Where did the yards come from?",
        text: "A 40-yard gain goes on the quarterback’s stat line whether the ball traveled five yards or forty. I wanted to see how much ground the receiver covered after the catch.",
      },
      {
        title: "Comparing quarterbacks",
        text: "I can filter by season or down, then compare passers with at least 100 attempts. Selecting a point on the chart opens the plays that went into that number. I can save the comparison and run it again after the next game.",
      },
    ],
  },
  {
    slug: "makaia-crm",
    title: "Makaia CRM",
    category: "Customer follow-ups",
    summary:
      "My private app keeps each team’s contact details alongside notes and reminders.",
    tools: [
      "Codex",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare D1",
    ],
    sections: [
      {
        title: "One record per team",
        text: "A coach might ask about jerseys while a club administrator handles pricing. I can keep both contacts under the same team and see our conversations in order.",
      },
      {
        title: "Following up",
        text: "After a conversation, I add a note and set a date to check back. When I open the task, I can see where we left off. I write and send the message myself.",
      },
      {
        title: "How I built it",
        text: "I used Codex to help write the code. I tested everyday tasks like adding a second contact to a club and moving a reminder to a new date. The app runs privately on Cloudflare.",
      },
    ],
  },
  {
    slug: "makaia-commerce",
    title: "Makaia team stores",
    category: "Online ordering",
    summary:
      "I built the Makaia website so coaches can request a quote and families can order gear from a team store.",
    tools: ["React", "TypeScript", "Vite", "Cloudflare Pages", "Square"],
    sections: [
      {
        title: "Shopping by team",
        text: "A coach can send families a link to a page that shows only their team’s gear. They can check the design and choose a size right there.",
      },
      {
        title: "Taking orders",
        text: "I connected one store to Square so families can pay online. New teams can browse uniform designs and request a quote on the public site.",
      },
      {
        title: "Keeping product photos in place",
        text: "I used AI to help write the site and added a check that catches missing image files before an update goes live.",
      },
    ],
    url: "https://makaiasportswear.com",
  },
];
