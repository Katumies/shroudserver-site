// Every number on "In numbers". Counted again once a month: change the dates too.
// Lines are lines with code. Empty lines and comments are left out, unless a row says otherwise.
export type Fact = {n: string; unit?: string; text: string; link?: [label: string, to: string]};
export type Row = [name: string, n: number];
export type Group = {title: string; rows: Row[]};

export const counted = '30 December 2026';
export const codeFrom = '26 December 2026';

// The four at the top.
export const tiles: Fact[] = [
  {n: '36,900', text: 'lines of code in the server'},
  {n: '2.8', unit: 'times', text: 'as much test code as server code'},
  {n: '126', unit: 'days', text: 'with a commit, of the 1,232 since the first one'},
  {n: '1.3', unit: 's', text: 'from the first line in the log to ready'},
];

// ---- How it grew ----

// Lines of code in the server at the end of a month, and from July 2026 at the end of a week.
export const growth: [date: string, lines: number][] = [
  ['2023-08-31', 1272], ['2023-09-01', 1416], ['2024-03-20', 1549], ['2024-06-25', 2295], ['2024-09-30', 2666],
  ['2024-10-16', 3395], ['2024-11-08', 3671], ['2025-03-18', 3661], ['2025-04-08', 3762], ['2025-05-23', 3762],
  ['2025-06-28', 2484], ['2025-07-15', 2985], ['2025-10-23', 3519], ['2026-06-19', 3602], ['2026-07-11', 3797],
  ['2026-07-26', 3302], ['2026-08-02', 9600], ['2026-08-08', 17345], ['2026-08-16', 19266], ['2026-08-23', 19266],
  ['2026-08-28', 22927], ['2026-09-04', 23276], ['2026-09-12', 23705], ['2026-09-26', 25192], ['2026-10-03', 25687],
  ['2026-11-09', 25687], ['2026-12-12', 25687], ['2026-12-20', 27492], ['2026-12-26', 36898],
];
// The numbered dots on the chart, and the list under it.
export const growthMarks: {at: string; when: string; text: string}[] = [
  {at: '2023-08-12', when: 'August 2023', text: 'The first commit. The first experiments were a year earlier.'},
  {at: '2025-07-06', when: 'Summer 2025', text: 'The last restart. Event sourcing is in, and the game accepts my login.'},
  {at: '2026-07-07', when: 'July 2026', text: 'AI joins in, on top of all that.'},
];
export const growthNotes = {
  flat: 'Three years by hand',
  end: '36,900 lines',
  caption: 'Lines of code in the server.',
  summary: 'From August 2023 to the middle of July 2026 the server stayed under 4,000 lines of code, apart from two days in June 2026. On 26 July 2026 it had 3,300, at the end of August 22,900, and on 26 December 36,900.',
};

// Commits by month, merges not counted. One row per year, January first.
export const months: [year: number, counts: number[]][] = [
  [2023, [0, 0, 0, 0, 0, 0, 0, 9, 1, 0, 0, 0]],
  [2024, [0, 0, 1, 0, 0, 6, 0, 0, 5, 4, 3, 0]],
  [2025, [0, 0, 6, 1, 3, 6, 8, 0, 0, 6, 0, 0]],
  [2026, [0, 0, 0, 0, 0, 4, 208, 633, 252, 17, 31, 578]],
];

export const grew: Fact[] = [
  {n: '63', unit: 'commits', text: 'in the first 35 months. The six months after them got 1,719.', link: ['The year it took off', '/history/the-year-it-took-off']},
  {n: '18', unit: 'days', text: 'hold half of all the commits.'},
  {n: '108', unit: 'commits', text: 'on the busiest day, 22 December 2026. The three days from 22 to 24 December got 259.'},
  {n: '237', unit: 'days', text: 'without one, from October 2025 to June 2026. That is the longest pause.', link: ['Then nothing', '/history/my-own-enet#then-nothing']},
  {n: '829', unit: 'lines', text: "of today's server have stayed in place since before June 2026. From 2023 there are two lines left, and a few brackets."},
];

// ---- Where the lines are ----

// One square is a thousand lines.
export const blocks: {title: string; lines: number; note?: string; own?: boolean}[] = [
  {title: 'The server', lines: 36900, own: true, note: "About 1,400 of these started as somebody else's open source code."},
  {title: 'Tests', lines: 104500, note: 'Small tests 78,900. Tests with the whole server and a real database 17,600. The fake player 7,900.'},
  {title: 'Tools, with their own tests', lines: 55400, note: 'The admin page 18,000. Other helper programs 37,400.'},
  {title: 'Content', lines: 3300, note: 'Loot, shops, rewards and recipes.'},
  {title: 'From libraries', lines: 21700, note: 'Code that a library writes by itself 9,700. ENet, open source, with my changes 12,100.'},
];

export const server: Group[] = [
  {
    title: 'The game',
    rows: [
      ['Bags, loot, gold and shops', 5600],
      ['Rooms, scenes and moving about', 4200],
      ['Login, characters and coming in', 3700],
      ['Quests and people', 1600],
      ['Skills, health and fighting', 1200],
      ['Friends and chat', 1200],
      ['Crafting', 500],
    ],
  },
  {
    title: 'Under the hood',
    rows: [
      ['Translating messages for the rules', 6700],
      ['The network', 3600],
      ['Starting up, settings, logs and the rest', 2700],
      ['Loading and checking content', 2200],
      ['Events, and the summaries made of them', 1300],
    ],
  },
  {title: 'Retired', rows: [['The old network', 2400]]},
];

export const inside: Fact[] = [
  {n: '10,300', unit: 'lines', text: 'carry and translate messages. That is more than bags, loot, gold, shops, rooms and moving about together.', link: ['The rules do not know the network', '/ideas/rules-and-network']},
  {n: '856', unit: 'lines', text: 'in the longest file of the server. It is the one for buying and selling.'},
  {n: '2,889', unit: 'notes', text: "in the server's code warn the next reader about a trap. That is one for every 13 lines of code."},
];

// ---- What things cost ----

export const prices: Fact[] = [
  {n: '260', text: 'An iron ingot', link: ['The first ingot', '/worklog/the-first-ingot']},
  {n: '19', text: 'The recipe for it, as content'},
  {n: '18', text: 'A tool that wears out'},
  {n: '37', text: 'Forgetting a skill'},
  {n: '11', text: 'A new merchant'},
  {n: '27 to 134', text: "A merchant's shelves"},
  {n: '11', text: 'A loot list (median)'},
  {n: '1,400', text: 'Buying and selling'},
  {n: '1,300', text: 'The events, and the summaries made of them', link: ['Everything leaves a trace', '/ideas/everything-leaves-a-trace']},
];

// ---- Tests ----

export const tests: Fact[] = [
  {n: '4,300', unit: 'small tests', text: 'try one thing at a time, most of them in memory.'},
  {n: '390', unit: 'tests', text: 'start the whole server with a real database.'},
  {n: '2,500', unit: 'tests', text: 'are for the tools.'},
  {n: '30', unit: 'tests', text: 'or so were all there was in June 2026.'},
  {n: '1,999', unit: 'lines', text: 'in the longest test file. It is all about bags.'},
  {n: '10', unit: 'minutes', text: 'for the automatic check of one change. That is the median of 333 checks at the end of December.'},
];

// ---- The running server ----

export const running: Fact[] = [
  {n: '1.3', unit: 's', text: 'to start, the median of 80 starts in December. The fastest took 1.1 seconds and the slowest 3.4. It is counted from the first line in the log. With what comes before that line, the median is about 3.6 seconds.'},
  {n: '69', unit: 'kinds', text: 'of events can be stored. 45 of them happened in the game between 10 and 23 December 2026.'},
  {n: '13', unit: 'summaries', text: 'are made of the events.', link: ['The database', '/ideas/the-database']},
];

// The days when the game was run against the server and the folders were kept.
export const sessionDates = '10 to 23 December 2026';
export const sessions: Fact[] = [
  {n: '7.6', unit: 'hours', text: 'with the game open, in about 80 runs. The longest took 36 minutes.'},
  {n: '939,000', unit: 'lines', text: 'of log were written by the server.'},
];

// Shares in per cent, rounded.
export const stored: Row[] = [
  ['Where a character stands', 33],
  ['Something a character has learned or seen', 22],
  ['An item put in a bag, changed or taken out', 17],
  ['Skills and experience', 9],
  ['What a character wears', 4],
  ['A step in a quest', 4],
  ['A piece of the map uncovered', 3],
  ['Gold going in or out', 1],
  ['Everything else', 8],
];

// ---- The work ----

// Tickets on 30 December 2026. The first one is from 31 July 2026.
export const tickets: Row[] = [
  ['Finished', 603],
  ['Dropped', 37],
  ['Open', 237],
];

export const work: Fact[] = [
  {n: '994', unit: 'changes', text: 'have been merged since the end of July 2026. The record for one day is 86, on 22 December.'},
  {n: '15', unit: 'minutes', text: 'from proposing a change to merging it (median).'},
  {n: '1,474', unit: 'commits', text: 'of 1,782 have an AI as a co-author.', link: ['Working with AI', '/ideas/working-with-ai']},
  {n: '607', unit: 'entries', text: 'in the diary of the work, since August 2026. They have about 450,000 words. That is almost as long as The Lord of the Rings.'},
  {n: '50', unit: 'commits', text: 'say that they are refactoring. 29 of those are among the first 63.', link: ['The commit museum', '/history/commit-museum#statistics']},
];

// What the 1,782 commits say they are, by their first word.
export const commits: Row[] = [
  ['Notes and plans', 657],
  ['A fix', 304],
  ['Something new', 292],
  ['Tests', 156],
  ['Tools', 104],
  ['Something else, or nothing', 269],
];
