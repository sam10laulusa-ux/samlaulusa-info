export const football = {
  title: "First and Data",
  slug: "first-and-data",
};

export const footballPath = `/ai-technology/${football.slug}`;

export const aiProjects = [
  {
    ...football,
    category: "Football stats",
    summary:
      "Explore a passing chart from First and Data, Sam Laulusa’s project for comparing NFL and college football statistics.",
    intro:
      "I started First and Data because I wanted an easier way to make my own charts from NFL and college football stats. Now I can choose what to plot on each axis and open the plays behind a quarterback’s numbers.",
    tools: ["Codex", "Next.js", "Python", "SQLite"],
    sections: [
      {
        title: "Where did the yards come from?",
        text: "When a quarterback ranks high in both completion percentage and yards per attempt, I get curious. Is he hitting deep passes, or are his receivers turning short throws into big gains? A passing chart lets me check.",
      },
      {
        title: "Reading a play",
        text: "On the 40-yard completion in the demo, the receiver caught the ball 24 yards downfield and ran for the other 16. On the first play, a catch three yards behind the line still became a two-yard gain.",
      },
      {
        title: "Comparing quarterbacks",
        text: "In my app, I can narrow a comparison to third downs or set a minimum number of pass attempts. I can open the plays behind a point on a chart and save the comparison to revisit later in the season.",
      },
    ],
  },
  {
    slug: "makaia-crm",
    title: "Makaia CRM",
    category: "Customer relationships",
    summary:
      "I built a private app that keeps everyone at a club on one contact list and reminds me when I’ve promised to follow up.",
    intro:
      "A coach might reach out about a jersey, then hand the order over to a club administrator. I built a private customer tracker for Makaia so I can follow the conversation even when the person I’m talking to changes.",
    tools: [
      "Codex",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare D1",
    ],
    sections: [
      {
        title: "Why I organize contacts by team",
        text: "I usually know which club I’m looking for, even if I can’t remember everyone’s name. Searching for the club brings up its contacts alongside a timeline of my notes and follow-ups.",
      },
      {
        title: "Picking up a conversation",
        text: "If a coach is waiting for a final roster, I can leave a note and set a reminder for the week it’s due. When that reminder comes up, I know what to ask about. I write and send the message myself.",
      },
      {
        title: "How I tested the app",
        text: "I used Codex to help write the app and checked it against situations I run into at Makaia, like adding a second contact to a club or moving a follow-up to a new date. The app runs privately on Cloudflare.",
      },
    ],
  },
  {
    slug: "makaia-commerce",
    title: "Makaia team stores",
    category: "Online ordering",
    summary:
      "A coach can share one link with the whole team. Families see the gear their coach picked and can choose a size.",
    intro:
      "Once a coach has chosen a uniform, every family needs to know exactly what to order. I built team stores into Makaia’s website so the coach can send the whole roster a single link.",
    tools: ["React", "TypeScript", "Vite", "Cloudflare Pages", "Square"],
    sections: [
      {
        title: "What families see",
        text: "The link opens a page with just that team’s gear. Families can check the design and pick a size. I connected one store to Square so they can also pay online.",
      },
      {
        title: "Where coaches start",
        text: "A coach who’s still deciding on a uniform can browse designs on the public site and request a quote. That gives us a starting point for talking about what the team needs.",
      },
      {
        title: "Keeping the store up to date",
        text: "I used AI to help write the code for the stores. Since families rely on photos to identify the right gear, I added a check that flags missing image files before I publish an update.",
      },
    ],
    url: "https://makaiasportswear.com",
  },
];
