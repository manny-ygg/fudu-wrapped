const ROSTER = [
  { id: "tkachuk", name: "Tkachuk de Sand Bath", place: 1, w: 97, l: 71, t: 30, pts: 224, moves: 22 },
  { id: "saj", name: "SAJsationals", place: 2, w: 97, l: 80, t: 21, pts: 215, moves: 27 },
  { id: "evan", name: "Evan “Norris” Bouchard", place: 3, w: 93, l: 76, t: 29, pts: 215, moves: 36 },
  { id: "helly", name: "What the Helly", place: 4, w: 94, l: 80, t: 24, pts: 212, moves: 20 },
  { id: "adb", name: "DOUG DIMIDOV", place: 5, w: 93, l: 86, t: 19, pts: 205, moves: 25 },
  { id: "dildo", name: "Dildo Baggins", place: 6, w: 80, l: 82, t: 36, pts: 196, moves: 5 },
  { id: "kapreys", name: "Take My Kapreys Off", place: 7, w: 83, l: 90, t: 25, pts: 191, moves: 38 },
  { id: "mykill", name: "My-Kill Grand-Lund", place: 8, w: 78, l: 90, t: 30, pts: 186, moves: 26 },
  { id: "legionnaires", name: "Legionnaires", place: 9, w: 73, l: 96, t: 29, pts: 175, moves: 9 },
  { id: "toronto", name: "Toronto General Hospital", place: 10, w: 66, l: 103, t: 29, pts: 161, moves: 17 },
];

function ordinal(n) {
  const suffix = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (suffix[(v - 20) % 10] || suffix[v] || suffix[0]);
}

function stubSlides(team) {
  const who = "This season.";
  return [
    {
      ms: 6400,
      tone: "night",
      layout: "hero",
      kicker: who,
      title: team.name,
      compact: team.name.length > 16,
      ghost: ordinal(team.place),
      line: "Right now.",
      receipt: "Place and record are the public Yahoo standings on Dec 16, 2026. Week 12 is still live.",
    },
    {
      ms: 7000,
      tone: "bone",
      layout: "stat",
      kicker: "Standings",
      stat: ordinal(team.place),
      label: team.name,
      line: `${team.w} wins, ${team.l} losses, ${team.t} ties. ${team.pts} points.`,
      receipt: "Category record and points from the Dec 16 standings page, with week 12 still in progress.",
    },
    {
      ms: 7200,
      tone: "green",
      layout: "stat",
      kicker: "Roster moves",
      stat: String(team.moves),
      xl: true,
      label: "moves this season",
      line: "This card is only this season. The long cuts are Manny and Frankie.",
      receipt: "Move count is the season total on the Dec 16 standings. Draft slot, rivalries, and who left are cut for Manny first.",
    },
  ];
}

function legionSlides() {
  return [
    {
      ms: 6200,
      tone: "night",
      layout: "opener",
      kicker: "FUDU Wrapped",
      title: "Legionnaires",
      line: "10th last year. Manny. 💩",
      receipt: "2024–25, 2025–26, and 2026–27 through the last finished week. Week 12 is live, so it stays off the tape.",
    },
    {
      ms: 7600,
      tone: "bone",
      layout: "draft",
      kicker: "Where you pick",
      stat: "7.7",
      xl: true,
      label: "Your average first pick",
      line: "That is your usual spot in round one. Every year, you spend it on a goalie.",
      tickets: [
        ["8", "Hellebuyck", "2024–25"],
        ["5", "Hellebuyck", "2025–26"],
        ["10", "Vasilevskiy", "2026–27"],
      ],
      receipt: "Round-one slots were 8th, 5th, and 10th. Connor Hellebuyck, Connor Hellebuyck, Andrei Vasilevskiy. The average is 7.7.",
    },
    {
      ms: 7800,
      tone: "night",
      layout: "places",
      kicker: "How the seasons ended",
      line: "You finished 2nd in 2024, dead last in 2025, and you are 9th right now.",
      places: [
        ["2nd", "Finalist", "2024–25"],
        ["10th", "Last", "2025–26", true],
        ["9th", "Right now", "Week 12 live"],
      ],
      receipt: "Final places were 2nd and 10th. Ninth is the Dec 16 standing, with week 12 still live. The three-number average is 7th. The two finished seasons average 6th.",
    },
    {
      ms: 8600,
      tone: "bone",
      layout: "run",
      kicker: "The 2024 playoffs",
      names: true,
      line: "You snuck in as the 5 seed and made the final. Your score is the first number.",
      scores: [
        ["10–8", "You won", "Herman"],
        ["14–4", "You blew them out", "Rajbir"],
        ["3–13", "They crushed you", "Vishal", true],
      ],
      receipt: "Playoff seed was 5th. That year the goalies finished 1st in saves and 2nd in wins, goals-against average, save percentage, and shutouts. Shorthanded points were 1st among skaters.",
    },
    {
      ms: 7600,
      tone: "red",
      layout: "stat",
      kicker: "Your biggest rival",
      name: "Vishal",
      stat: "5–1",
      label: "Their wins, to yours",
      line: "He is your biggest rival. Five wins for him, one for you. In the 2024 final he beat you 13 to 3 and won the league.",
      receipt: "Six meetings: 7–10, a 10–4 win, the 3–13 final, 7–9, 5–11, and 7–8. Two of the six were within two categories. In 2024–25 this account was named JT The Great and won the league. The match uses the since-2017 header and a logo file that stayed the same. Rajbir is also 1–5 against you. The final is why this card is the rival.",
    },
    {
      ms: 7000,
      tone: "night",
      layout: "stat",
      kicker: "Who destroys you",
      name: "Harjot",
      stat: "0",
      xl: true,
      hot: true,
      label: "Times you have beaten him",
      line: "He is the one who destroys you. It happened in 2024, it happened in 2025, and it is happening again this year.",
      receipt: "The five meetings were 4–11, 5–10, an 8–8 tie, 6–10, and 3–11. Average score about 5 categories to 10. This account is the other since-2017 team, the one whose logo changed every year.",
    },
    {
      ms: 9000,
      tone: "night",
      layout: "run",
      kicker: "How Harjot beats you",
      line: "Your score is first. Every season is a blowout. The only time it was even, you tied 8 to 8 in 2025.",
      scores: [
        ["4–11", "2024–25", "Also that year: you 5, him 10", true],
        ["6–10", "2025–26", "Plus an 8–8 tie that year", true],
        ["3–11", "This year", "He won by eight", true],
      ],
      receipt: "The five meetings were 4–11, 5–10, an 8–8 tie, 6–10, and 3–11. You are 0 wins, 4 losses, 1 tie. Average score about 5 categories to 10.",
    },
    {
      ms: 8200,
      tone: "night",
      layout: "stat",
      kicker: "Who you punish most",
      name: "Arundeep",
      stat: "+14",
      xl: true,
      gold: true,
      label: "Your cushion on Arundeep",
      line: "Across all three seasons, Arundeep is the one you punish. You lead him 4 wins to 3. Nobody else is down this many categories to you.",
      receipt: "Wins were 11–5, 13–3, 11–4, and 10–6. Losses were 6–8, 6–9, and 5–13. Plus 14 categories across seven meetings. ADB is the since-2019 account: TAKE A TUCH, then THE COMISSIONER, now DOUG DIMIDOV.",
    },
    {
      ms: 9000,
      tone: "bone",
      layout: "run",
      kicker: "The weeks you steamrolled Arundeep",
      line: "Your score is first. You buried them in 2024 and again in 2025. This year they buried you.",
      scores: [
        ["13–3", "2024–25", "Also that year: you 11, them 5"],
        ["11–4", "2025–26", "Also that year: you 10, them 6"],
        ["5–13", "This year", "They blew you out", true],
      ],
      receipt: "The other meetings were a 6–8 loss in 2024 and a 6–9 loss in 2025. The four wins were the landslides. This year's 5–13 is the one that went the other way. Series is still 4 wins to 3 in your favor, plus 14 categories.",
    },
    {
      ms: 8000,
      tone: "bone",
      layout: "stat",
      kicker: "Who you beat the most",
      name: "Herman",
      stat: "5–2",
      label: "Your wins, to theirs",
      line: "This is who you beat most often, across all three seasons. You win the count. The games are usually close.",
      receipt: "The seven meetings were 7–11, 9–8, 10–7, a 10–8 quarterfinal, 6–10, 9–7, and 10–5. Five wins, mostly by a category or two.",
    },
    {
      ms: 7800,
      tone: "night",
      layout: "split",
      name: "Frankie",
      halves: [
        { tone: "bone", stat: "3", xl: true, who: "Times you beat him" },
        { tone: "night", stat: "3", xl: true, who: "Times he beat you" },
      ],
      sticker: "Dead even. Four of the six games were decided by a whisker.",
      receipt: "Meetings were 7–9, 13–4, 8–7, 6–8, a 5–10 consolation game, and 8–6. The 13–4 and the consolation are the two that got away from a coin flip.",
    },
    {
      ms: 7200,
      tone: "night",
      layout: "stat",
      kicker: "Rivalry week",
      name: "Anmoldeep",
      stat: "3–1–1",
      gold: true,
      label: "Your wins, loss, and tie",
      line: "This is your rivalry-week opponent, and you are the one winning it. Three wins, one loss, one tie.",
      receipt: "Played rivalry weeks were 8–6, 5–11, 9–7, 8–8, and 11–4. The full series is 4–2–1, adding a 6–11 and a 10–6 from 2024–25, before the rivalry tag. Week 19 this year has not started.",
    },
    {
      ms: 7600,
      tone: "bone",
      layout: "shift",
      kicker: "He stepped up",
      name: "Matt Boldy",
      from: "0.82",
      to: "1.12",
      line: "0.82 a game in a Sajit sweater. He came here and stepped his game up to 1.12, and he stayed. Seems it was not a bold decision to leave Sajit.",
      receipt: "2024–25 on Sajit: 74 games, 61 points, 0.82 a game. 2025–26 here: 70 games, 79 points, 1.13. This year: 34 games, 38 points, 1.12. Nobody has played a full season here in all three years. Rasmus Andersson is the only name on the log every year, and one of those years was 2 games.",
    },
    {
      ms: 7600,
      tone: "night",
      layout: "stat",
      kicker: "Sebastian Aho left you for",
      name: "Rajbir",
      stat: "+33%",
      xl: true,
      hot: true,
      label: "More points per game",
      line: "He was a point a game on your team. On Rajbir he is scoring 33 percent more.",
      receipt: "Last year here: 74 points in 72 games, 1.03 a game. This year for Rajbir: 45 points in 33 games, 1.36. Mike Matheson did it across two full seasons: 27 points in 72 games here, then 37 in 72 for Ikdeep. Plus 37 percent.",
    },
    {
      ms: 8200,
      tone: "night",
      layout: "split",
      name: "Connor Hellebuyck",
      halves: [
        { tone: "bone", stat: "20–21", team: "Manny", who: "20 wins, 21 losses. Last year." },
        { tone: "red", stat: "15–2", team: "Rajbir", who: "15 wins, 2 losses. This year." },
      ],
      sticker: "A losing record with you. A winning one after he left.",
      receipt: "2024–25 here was the peak: 54 games, 38–12, .922, 2.08 goals-against. 2025–26 here: 51 games, 20–21, .897, 2.80. This year for Rajbir: 18 games, 15–2, .911, 2.31. Wins per start doubled against the down year. The .922 season was still yours.",
    },
    {
      ms: 7400,
      tone: "green",
      layout: "stat",
      kicker: "You rode your guys",
      stat: "24",
      xl: true,
      label: "Players who scored for you",
      line: "Last year that was the shortest list in the league. Other teams ran 40, 50, even 80 players through. You stuck with yours.",
      receipt: "Players who scored for you: 31 in 2024–25, when every other account had between 43 and 80. 24 last year, the shortest log. 26 this year. As of the Dec 16 standings, 9 moves used and 1st waiver priority.",
    },
    {
      ms: 11000,
      tone: "bone",
      layout: "tape",
      kicker: "The tape",
      line: "You draft goalies. You keep the roster small. Harjot runs you over. You run over Arundeep.",
      tracks: {
        a: [
          ["7.7", "your average first pick"],
          ["2nd", "you made the 2024 final"],
          ["5–1", "Vishal beats you"],
          ["0", "wins against Harjot"],
        ],
        b: [
          ["+14", "your cushion on Arundeep"],
          ["5–2", "you beat Herman most"],
          ["+33%", "Aho left and scored more"],
          ["24", "shortest roster last year"],
        ],
      },
      footer: "Three seasons: 21 wins, 33 losses, 3 ties",
      receipt: "21 wins, 33 losses, 3 ties across finished weeks only. Five of those meetings were playoff or consolation games, and the 2024–25 run was the one that reached the final.",
    },
    {
      ms: 8600,
      tone: "bone",
      layout: "hero",
      kicker: "Your title",
      title: "Goalie Union Member",
      compact: true,
      photo: "mask.jpg",
      photoAlt: "A plain goalie mask",
      line: "Membership looks mandatory. Round one is a goalie, every year. 32 moves in three years, fewest in the league.",
      receipt: "Round one was Hellebuyck, Hellebuyck, then Vasilevskiy. Moves were 16, then 7, then 9. That is 32. Frankie is next at 76.",
    },
    {
      ms: 7400,
      tone: "night",
      layout: "hero",
      kicker: "The avatar",
      title: "Generated",
      compact: true,
      line: "We built an avatar from the team. The picture was generated. We did not tell it what body to draw.",
      receipt: "The next card is the picture. The card after that is the same avatar, moving.",
    },
    {
      ms: 9000,
      tone: "night",
      layout: "hero",
      kicker: "Your character",
      title: "Legionnaire",
      compact: true,
      photo: "legionnaire.png",
      photoAlt: "The Legionnaires character in a plain goalie mask",
      photoFit: "contain",
      line: "Mask, stick, and pads. It decided the rest.",
      receipt: "Generated for the team, not as a portrait. The materials were a plain goalie mask, a goalie stick, and goalie pads. The file is legionnaire.png.",
    },
    {
      ms: 14000,
      tone: "night",
      layout: "sprite",
      kicker: "Brought to life",
      title: "Alive",
      sprite: "manny",
      idleFrames: 8,
      victoryFrames: 41,
      line: "Idle first. Then it celebrates.",
      receipt: "Pixel sprite facing south-west. Idle is 8 frames. Victory is 41 frames, and it starts after one idle breath.",
    },
  ];
}

function dildoSlides() {
  return [
    {
      ms: 6200,
      tone: "night",
      layout: "opener",
      kicker: "FUDU Wrapped",
      title: "Dildo Baggins",
      line: "9th last year. Frankie.",
      receipt: "2024–25, 2025–26, and 2026–27 through the last finished week. Week 12 is live, so it stays off the tape. The name has been Dildo Baggins the whole time.",
    },
    {
      ms: 7800,
      tone: "bone",
      layout: "draft",
      kicker: "Where you pick",
      stat: "3.3",
      xl: true,
      label: "Your average first pick",
      line: "You pick early, and you spend it on the stars. Fifth, fourth, and this year you had the first pick.",
      tickets: [
        ["5", "Miller", "2024–25"],
        ["4", "Matthews", "2025–26"],
        ["1", "McDavid", "2026–27"],
      ],
      receipt: "Round-one slots were 5th, 4th, and 1st. J.T. Miller, Auston Matthews, Connor McDavid. The average is 3.3.",
    },
    {
      ms: 7800,
      tone: "night",
      layout: "places",
      kicker: "How the seasons ended",
      line: "You finished 8th, then 9th. Right now you are 6th, and week 12 is still live.",
      places: [
        ["8th", "Eighth", "2024–25"],
        ["9th", "Ninth", "2025–26", true],
        ["6th", "Right now", "Week 12 live"],
      ],
      receipt: "Final places were 8th and 9th. Sixth is the Dec 16 standing, with week 12 still live. The three-number average is 7.7. The two finished seasons average 8.5. Category records: 158–171–49 in 2024–25, 128–191–41 in 2025–26, and 80–82–36 right now.",
    },
    {
      ms: 7600,
      tone: "red",
      layout: "stat",
      kicker: "Who destroys you",
      name: "Sajit",
      stat: "5–0",
      label: "Their wins, to yours",
      line: "He has beaten you every time. Five wins for him, none for you. In 2025 he beat you 16 to 1.",
      receipt: "Your score first: 6–11 and 6–7 in 2024–25, 6–9 and 1–16 in 2025–26, 5–10 this year. No ties. They lead by 29 categories, about six a meeting. SAJsationals is one of the two since-2013 accounts. The pair was split by the logo file.",
    },
    {
      ms: 9000,
      tone: "night",
      layout: "run",
      kicker: "How Sajit beats you",
      line: "Your score is first. You have not won one, and you have not tied one.",
      scores: [
        ["6–11", "2024–25", "Also that year: you 6, them 7", true],
        ["1–16", "2025–26", "They also beat you 6 to 9", true],
        ["5–10", "This year", "Still no win", true],
      ],
      receipt: "Five meetings, all losses. The 1–16 was week 17 of 2025–26, a regular-season week. The other scores were 6–11, 6–7, 6–9, and 5–10.",
    },
    {
      ms: 8200,
      tone: "night",
      layout: "stat",
      kicker: "You have never beaten",
      name: "Herman",
      stat: "0",
      xl: true,
      hot: true,
      label: "Times you have beaten them",
      line: "Not once, in three seasons. You tied them twice, both 7 to 7. In 2025 they beat you 14 to 3, then 13 to 4.",
      receipt: "Your score first: a 7–7 tie and a 7–9 loss in 2024–25, 3–14 and 4–13 in 2025–26, and a 7–7 tie this year. Zero wins, three losses, two ties. They lead by 22 categories.",
    },
    {
      ms: 9000,
      tone: "red",
      layout: "stat",
      kicker: "Rivalry week",
      name: "Arundeep",
      stat: "1–4",
      label: "Your wins, to theirs",
      line: "This is who you are scheduled to play in rivalry week. One win for you, four for him. In the 2024 consolation final he beat you 17 to 1.",
      receipt: "Rivalry weeks, your score first: 8–9, 7–9, and 8–9 in 2025–26, then 13–3 and 6–7 this year. Week 19 has not started. The full series is 2 wins to 7: add a 7–10 loss and a 13–2 win in 2024–25, the 1–17 consolation final, and a 5–10 consolation loss in 2025–26. ADB is the since-2019 account: TAKE A TUCH, then THE COMISSIONER, now DOUG DIMIDOV.",
    },
    {
      ms: 8200,
      tone: "bone",
      layout: "stat",
      kicker: "Who you punish most",
      name: "Anmoldeep",
      stat: "+12",
      xl: true,
      gold: true,
      label: "Your cushion on Anmoldeep",
      line: "Four wins for you, three for them. You also beat them more often than anyone else. Nobody else is down this many categories to you.",
      receipt: "Your score first: 4–10, 13–1, 13–4, and an 11–5 consolation win in 2024–25. Then 5–10 and 6–11 in 2025–26. Then 8–7 this year. Plus 12 categories across seven meetings. Ikdeep is the next-best series, and that one is only plus 1.",
    },
    {
      ms: 9000,
      tone: "bone",
      layout: "run",
      kicker: "The weeks you buried Anmoldeep",
      line: "Your score is first. The big wins were all in 2024. In 2025 they won both meetings.",
      scores: [
        ["13–1", "2024–25", "Also that year: you 13, them 4, and you 11, them 5"],
        ["5–10", "2025–26", "They also beat you 6 to 11", true],
        ["8–7", "This year", "Won by one category"],
      ],
      receipt: "The 11–5 was the 2024–25 consolation semifinal, after a first-week loss of 4–10. The 13–1 and 13–4 were regular season. Series is 4 wins to 3, plus 12 categories.",
    },
    {
      ms: 7800,
      tone: "night",
      layout: "split",
      name: "Manny",
      halves: [
        { tone: "bone", stat: "3", xl: true, who: "Times you beat them" },
        { tone: "night", stat: "3", xl: true, who: "Times they beat you" },
      ],
      sticker: "Dead even. Four of the six were a whisker.",
      receipt: "Your score first: 9–7, then 4–13, then 7–8, 8–6, a 10–5 consolation win, and 6–8 this year. The 4–13 and the consolation are the two that got away from a coin flip. Four of the six were within two categories. You are down 3 categories overall.",
    },
    {
      ms: 8600,
      tone: "bone",
      layout: "shift",
      kicker: "Your first pick",
      name: "Connor McDavid",
      from: "1.64",
      to: "2.08",
      line: "1.64 a game on Herman last year. You took him with the first pick. This year he has 75 points in 36 games.",
      receipt: "2024–25 on Ikdeep: 90 points in 62 games, 1.45 a game. 2025–26 on Herman: 126 points in 77 games, 1.64. This year here: 22 goals and 53 assists, 75 points in 36 games, 2.08. Week 12 is still live, so the rate can move.",
    },
    {
      ms: 8200,
      tone: "night",
      layout: "stat",
      kicker: "He scored 106 for you",
      name: "Macklin Celebrini",
      stat: "106",
      xl: true,
      label: "Points in 75 games",
      line: "Under a point a game for Harjot, and for Sajit. Then 106 points here, in one season. This year he plays for Vishal, and he is scoring about the same.",
      receipt: "2024–25: 18 points in 23 games for Harjot, and 21 in 25 for Sajit. 2025–26 here: 41 goals and 65 assists, 106 points in 75 games, 1.41 a game. This year for Vishal: 50 points in 35 games, 1.43. He left, and the rate did not jump.",
    },
    {
      ms: 8000,
      tone: "bone",
      layout: "stat",
      kicker: "The one who stayed",
      name: "Vince Dunn",
      stat: "157",
      xl: true,
      label: "Games he has played for you",
      line: "He has been here all three seasons. 95 points in those games. Devon Toews stayed too. The stars did not.",
      receipt: "Dunn: 37 points in 54 games, then 40 in 73, then 18 in 30. Toews is the other three-year regular: 5 in 16, 21 in 57, and 20 in 28, 46 points in 101 games. Matthews played the first two seasons here and is on Anmoldeep this year, scoring about what he averaged for you.",
    },
    {
      ms: 8600,
      tone: "night",
      layout: "stat",
      kicker: "Nick Schmaltz left you for",
      name: "Arundeep",
      stat: "+34%",
      xl: true,
      hot: true,
      label: "More points per game",
      line: "25 points in 34 games here. The next year, on Arundeep, he scored 55 in 56. This year he is on Manny, with 21 in 19.",
      receipt: "2024–25 here: 10 goals and 15 assists, 0.74 a game. 2025–26 for Arundeep: 24 goals and 31 assists, 0.98 a game, plus 34 percent. This year for Manny: 21 points in 19 games, 1.11 a game. Zach Hyman did one hot year and cooled off: 37 points in 61 games here, then 45 in 53 for Herman, and 4 in 11 for Harjot this year.",
    },
    {
      ms: 8600,
      tone: "night",
      layout: "split",
      name: "Linus Ullmark",
      halves: [
        { tone: "bone", stat: "44–21", team: "Frankie", who: "44 wins, 21 losses. Two years here." },
        { tone: "red", stat: "14–2", team: "Harjot and Rajbir", who: "14 wins, 2 losses. Nine and two for Harjot. Five and oh for Rajbir." },
      ],
      sticker: "He won for you. He is 14 and 2 since he left.",
      receipt: "2024–25 here: 36 games, 21–11, .909, 2.77 goals-against. 2025–26 here: 42 games, 23–10, .887, 2.78. This year: 9–2 in 12 for Harjot, .926 and 1.76, and 5–0 in 5 for Rajbir, .948 and 1.10. The save percentage is up. The sample after he left is 17 games. Rajbir is the other since-2013 account.",
    },
    {
      ms: 7600,
      tone: "green",
      layout: "stat",
      kicker: "You stopped churning",
      stat: "5",
      xl: true,
      label: "Moves this year",
      line: "Fewest in the league. You made 47 and finished 8th. You made 24 and finished 9th. Five moves so far, and you are 6th.",
      receipt: "Moves on the standings: 47 in 2024–25, 24 in 2025–26, and 5 as of Dec 16. Next-lowest this year is Manny at 9. The other clubs are between 17 and 38. Week 12 is live, so the 5 can still climb.",
    },
    {
      ms: 11000,
      tone: "bone",
      layout: "tape",
      kicker: "The tape",
      line: "You draft the stars early. Sajit runs you over. You run over Anmoldeep. McDavid is at two a game, and you are 6th.",
      tracks: {
        a: [
          ["3.3", "your average first pick"],
          ["8th", "then you finished 9th"],
          ["5–0", "Sajit has never lost to you"],
          ["1–4", "Arundeep owns rivalry week"],
        ],
        b: [
          ["+12", "your cushion on Anmoldeep"],
          ["2.08", "McDavid, this year"],
          ["+34%", "Schmaltz left and scored more"],
          ["5", "fewest moves in the league"],
        ],
      },
      footer: "Three seasons: 15 wins, 35 losses, 6 ties",
      receipt: "Finished weeks only: 8–13–2 in 2024–25, 4–16–2 in 2025–26, and 3–6–2 this year through week 11. That is 15 wins, 35 losses, 6 ties. Each of the two finished years had a consolation bye, then two consolation games. The 1–17 was the 2024 consolation final. The 10–5 over Manny was a 2025 consolation game. Week 12 is excluded.",
    },
    {
      ms: 8600,
      tone: "bone",
      layout: "hero",
      kicker: "Your title",
      title: "All Dressed",
      photo: "alldressed.jpg",
      photoAlt: "A mid pile of ketchup, barbecue, and vinegar chips",
      line: "All dressed chips are ketchup, barbecue, and salt and vinegar, and they are still mid. Your average first pick is 3.3, the earliest, so you leave with the stars. Then you show up with 15 wins, the fewest. All the toppings. Just meh.",
      receipt: "Round-one slots were 5, 4, and 1. Average 3.3. Rajbir is next at 4.7. Finished weeks are 8–13–2, 4–16–2, and 3–6–2. That is 15 wins. Anmoldeep is next at 17.",
    },
    {
      ms: 7400,
      tone: "night",
      layout: "hero",
      kicker: "The avatar",
      title: "Generated",
      compact: true,
      line: "We built an avatar from the team. The picture was generated. We did not tell it what body to draw.",
      receipt: "The next card is the picture. The card after that is the same avatar, moving.",
    },
    {
      ms: 9000,
      tone: "night",
      layout: "hero",
      kicker: "Your character",
      title: "All Dressed",
      compact: true,
      photo: "frankie.png",
      photoAlt: "The Dildo Baggins character in chip colors with a hockey stick",
      photoFit: "contain",
      line: "Chips, a stick, and a star. It decided the rest.",
      receipt: "Generated for the team, not as a portrait. The materials were ketchup, barbecue, and salt-and-vinegar chips, a hockey stick, and a star. The file is frankie.png.",
    },
    {
      ms: 14000,
      tone: "night",
      layout: "sprite",
      kicker: "Brought to life",
      title: "Alive",
      sprite: "frankie",
      idleFrames: 8,
      victoryFrames: 23,
      line: "Idle first. Then it celebrates.",
      receipt: "Pixel sprite facing south-west. Idle is 8 frames. Victory is 23 frames, and it starts after one idle breath.",
    },
  ];
}

const SLIDES = {
  tkachuk: tkachukSlides,
  saj: sajSlides,
  evan: evanSlides,
  helly: hellySlides,
  adb: adbSlides,
  dildo: dildoSlides,
  kapreys: kapreysSlides,
  mykill: mykillSlides,
  legionnaires: legionSlides,
  toronto: torontoSlides,
};

const teams = ROSTER.map((team) => ({
  ...team,
  ready: Boolean(SLIDES[team.id]),
  slides: SLIDES[team.id] ? SLIDES[team.id]() : stubSlides(team),
}));

const rail = document.getElementById("rail");
const stage = document.getElementById("stage");
const bars = document.getElementById("bars");
const main = document.getElementById("main");
const pos = document.getElementById("pos");
const pauseBtn = document.getElementById("pause");
const receiptBtn = document.getElementById("receipt-btn");
const receipt = document.getElementById("receipt");
const receiptBody = document.getElementById("receipt-body");

let currentId = null;
let index = 0;
let paused = false;
let receiptOpen = false;
let acc = 0;
let last = 0;

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function currentTeam() {
  return teams.find((team) => team.id === currentId) || null;
}

function slides() {
  const team = currentTeam();
  return team ? team.slides : [];
}

function renderRail() {
  rail.innerHTML = teams
    .map((team) => {
      const on = team.id === currentId ? " on" : "";
      const tag = team.ready ? "Full tape" : ordinal(team.place);
      return `<button class="team${on}" type="button" data-id="${team.id}">
        <span class="rank">${String(team.place).padStart(2, "0")}</span>
        <span>${esc(team.name)}<small>${tag}</small></span>
      </button>`;
    })
    .join("");
}

function renderBars() {
  const list = slides();
  bars.innerHTML = list
    .map((_, i) => {
      const state = i < index ? "done" : i === index ? "now" : "";
      const scale = i < index ? 1 : 0;
      return `<div class="bar ${state}"><i style="transform:scaleX(${scale})"></i></div>`;
    })
    .join("");
}

function statClass(slide) {
  const names = ["stat"];
  if (slide.xl || String(slide.stat || "").length <= 3) names.push("xl");
  if (slide.gold) names.push("gold");
  if (slide.hot) names.push("hotstat");
  return names.join(" ");
}

function renderSlide() {
  const team = currentTeam();
  main.dataset.tone = "night";
  main.classList.toggle("lobby-only", !team);
  if (!team) {
    bars.innerHTML = "";
    pos.textContent = "Pick a team";
    pauseBtn.hidden = true;
    receiptBtn.hidden = true;
    receipt.hidden = true;
    stage.innerHTML = `<article class="frame tone-night">
      <div class="opener">
        <div>
          <p class="kicker">NHL FUDU</p>
          <h1 class="wordmark">Fudu<br>Wrapped</h1>
          <p class="line">Ten tapes. All ten are cut. Start with whoever you want.</p>
        </div>
        <div class="vinyl" aria-hidden="true"><span>FUDU</span></div>
      </div>
    </article>`;
    document.title = "FUDU Wrapped";
    startSprite();
    return;
  }

  const slide = slides()[index];
  main.dataset.tone = slide.tone;
  pauseBtn.hidden = false;
  receiptBtn.hidden = false;
  pos.textContent = `${String(index + 1).padStart(2, "0")}  /  ${String(slides().length).padStart(2, "0")}`;
  document.title = `${team.name} — FUDU Wrapped`;
  const named = slide.name ? " has-name" : "";
  stage.innerHTML = `<article class="frame tone-${slide.tone} layout-${slide.layout}${named}">${layout(slide)}</article>`;
  renderBars();
  paintReceipt();
  startSprite();
}

function layout(slide) {
  if (slide.layout === "opener") {
    return `<div class="opener">
      <div>
        <p class="kicker">${esc(slide.kicker)}</p>
        <h1 class="wordmark">${esc(slide.title)}</h1>
        <p class="line">${esc(slide.line)}</p>
      </div>
      <div class="vinyl" aria-hidden="true"><span>FUDU</span></div>
    </div>`;
  }
  if (slide.layout === "sprite") {
    return `<div class="sprite-stage">
      <div>
        <p class="kicker">${esc(slide.kicker)}</p>
        <h1 class="wordmark compact">${esc(slide.title)}</h1>
        <p class="line">${esc(slide.line)}</p>
      </div>
      <img class="sprite-frame" alt="" data-base="sprites/${esc(slide.sprite)}" data-rev="3" data-idle="${slide.idleFrames}" data-victory="${slide.victoryFrames}" src="sprites/${esc(slide.sprite)}/idle/0.png?v=3">
    </div>`;
  }
  if (slide.layout === "hero") {
    const copy = `<div>
        <p class="kicker">${esc(slide.kicker)}</p>
        <h1 class="wordmark${slide.compact ? " compact" : ""}">${esc(slide.title)}</h1>
        <p class="line">${esc(slide.line)}</p>
      </div>`;
    if (slide.photo) {
      const fit = slide.photoFit === "contain" ? " fit" : "";
      return `<div class="hero has-photo${fit}">
        ${copy}
        <img class="hero-photo${fit}" src="${esc(slide.photo)}" alt="${esc(slide.photoAlt || "")}">
      </div>`;
    }
    return `<div class="hero">
      <p class="ghost">${esc(slide.ghost || "")}</p>
      ${copy}
    </div>`;
  }
  if (slide.layout === "draft") {
    const tickets = slide.tickets
      .map(([slot, name, year]) => `<li><b>${esc(slot)}</b><span>${esc(name)}</span><small>${esc(year)}</small></li>`)
      .join("");
    return `<p class="kicker">${esc(slide.kicker)}</p>
      <p class="${statClass(slide)}">${esc(slide.stat)}</p>
      <p class="label">${esc(slide.label)}</p>
      <p class="line">${esc(slide.line)}</p>
      <ul class="tickets">${tickets}</ul>`;
  }
  if (slide.layout === "places") {
    const cards = slide.places
      .map(([n, word, year, hot]) => `<article class="${hot ? "hot" : ""}"><b>${esc(n)}</b><em>${esc(word)}</em><span>${esc(year)}</span></article>`)
      .join("");
    return `<p class="kicker">${esc(slide.kicker)}</p>
      <div class="places">${cards}</div>
      <p class="line">${esc(slide.line)}</p>`;
  }
  if (slide.layout === "run") {
    const rows = slide.scores
      .map(([score, round, who, hot]) => `<li class="${hot ? "hot" : ""}"><b class="score">${esc(score)}</b><small>${esc(round)}</small><${slide.names ? "strong" : "em"} class="${slide.names ? "foe" : ""}">${esc(who)}</${slide.names ? "strong" : "em"}></li>`)
      .join("");
    return `<p class="kicker">${esc(slide.kicker)}</p>
      <p class="line">${esc(slide.line)}</p>
      <ol class="run">${rows}</ol>`;
  }
  if (slide.layout === "split") {
    const halves = slide.halves
      .map((half) => `<div class="half tone-${half.tone}" style="background:var(--bg);color:var(--fg)">
          <p class="${half.xl ? "stat xl" : "stat"}">${esc(half.stat)}</p>
          ${half.team ? `<p class="half-team">${esc(half.team)}</p>` : ""}
          <p class="who">${esc(half.who)}</p>
        </div>`)
      .join("");
    const banner = slide.name ? `<p class="shout split-name">${esc(slide.name)}</p>` : "";
    return `${banner}${halves}<p class="sticker">${esc(slide.sticker)}</p>`;
  }
  if (slide.layout === "shift") {
    const name = slide.name ? `<p class="shout">${esc(slide.name)}</p>` : "";
    const label = slide.label ? `<p class="label">${esc(slide.label)}</p>` : "";
    return `<p class="kicker">${esc(slide.kicker)}</p>
      ${name}
      <div class="shift">
        <p class="stat">${esc(slide.from)}</p>
        <span class="arrow">to</span>
        <p class="stat hotstat">${esc(slide.to)}</p>
      </div>
      ${label}
      <p class="line">${esc(slide.line)}</p>`;
  }
  if (slide.layout === "tape") {
    const side = (rows) => rows.map(([n, name]) => `<li><b>${esc(n)}</b><span>${esc(name)}</span></li>`).join("");
    return `<p class="kicker">${esc(slide.kicker)}</p>
      <div class="tape">
        <div><p class="side">Side A</p><ol>${side(slide.tracks.a)}</ol></div>
        <div><p class="side">Side B</p><ol>${side(slide.tracks.b)}</ol></div>
      </div>
      <p class="line">${esc(slide.line)}</p>
      <p class="meetings">${esc(slide.footer)}</p>`;
  }
  const name = slide.name ? `<p class="shout">${esc(slide.name)}</p>` : "";
  return `<p class="kicker">${esc(slide.kicker)}</p>
    ${name}
    <p class="${statClass(slide)}">${esc(slide.stat)}</p>
    <p class="label">${esc(slide.label)}</p>
    ${slide.line ? `<p class="line">${esc(slide.line)}</p>` : ""}`;
}

function paintReceipt() {
  const slide = slides()[index];
  receiptOpen = receiptOpen && !!slide;
  receipt.hidden = !receiptOpen;
  receiptBtn.textContent = receiptOpen ? "Close" : "Receipt";
  if (slide && receiptOpen) receiptBody.textContent = slide.receipt;
}

function show(id, nextIndex, options = {}) {
  const holdPause = options.holdPause && id === currentId && paused;
  currentId = id;
  index = nextIndex;
  acc = 0;
  last = 0;
  paused = holdPause;
  receiptOpen = false;
  pauseBtn.textContent = paused ? "Play" : "Pause";
  renderRail();
  renderSlide();
  const selected = rail.querySelector(".team.on");
  if (selected) selected.scrollIntoView({ block: "nearest" });
  const hash = `#${id}/${index}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

function lobby() {
  currentId = null;
  index = 0;
  acc = 0;
  paused = false;
  receiptOpen = false;
  renderRail();
  renderSlide();
  if (location.hash) history.replaceState(null, "", location.pathname);
}

function next() {
  const list = slides();
  if (!list.length) return;
  show(currentId, index >= list.length - 1 ? 0 : index + 1, { holdPause: true });
}

function prev() {
  const list = slides();
  if (!list.length) return;
  show(currentId, index === 0 ? list.length - 1 : index - 1, { holdPause: true });
}

let spriteToken = 0;

function startSprite() {
  spriteToken += 1;
  const token = spriteToken;
  const img = stage.querySelector(".sprite-frame");
  if (!img || typeof advanceSprite !== "function") return;
  let state = {
    mode: "idle",
    frame: 0,
    acc: 0,
    idleLoops: 0,
    idleFrames: Number(img.dataset.idle),
    victoryFrames: Number(img.dataset.victory),
  };
  const base = img.dataset.base;
  let last = 0;
  function loop(now) {
    if (token !== spriteToken) return;
    if (!paused && !receiptOpen) {
      if (!last) last = now;
      const dt = Math.min(80, now - last);
      last = now;
      const prev = spriteFile(state);
      state = advanceSprite(state, dt);
      const file = spriteFile(state);
      if (file !== prev) img.src = `${base}/${file}?v=${img.dataset.rev || "3"}`;
    } else {
      last = 0;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function tick(now) {
  const list = slides();
  const slide = list[index];
  if (currentId && slide && !paused && !receiptOpen && index < list.length - 1) {
    if (!last) last = now;
    acc += now - last;
    last = now;
    const dur = slide.ms || 6800;
    const p = Math.min(1, acc / dur);
    const bar = bars.querySelector(".bar.now i");
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (p >= 1) {
      acc = 0;
      last = 0;
      show(currentId, index + 1);
    }
  } else {
    last = 0;
  }
  requestAnimationFrame(tick);
}

function readHash() {
  const [id, raw] = location.hash.replace("#", "").split("/");
  const team = teams.find((item) => item.id === id);
  if (!team) {
    lobby();
    return;
  }
  const n = Number(raw);
  const safe = Number.isFinite(n) ? Math.max(0, Math.min(team.slides.length - 1, n)) : 0;
  show(team.id, safe);
}

rail.addEventListener("click", (event) => {
  const button = event.target.closest(".team");
  if (!button) return;
  show(button.dataset.id, 0);
});

document.getElementById("brand").addEventListener("click", lobby);
document.getElementById("zone-next").addEventListener("click", next);
document.getElementById("zone-prev").addEventListener("click", prev);

pauseBtn.addEventListener("click", () => {
  if (!currentId) return;
  paused = !paused;
  last = 0;
  pauseBtn.textContent = paused ? "Play" : "Pause";
});

receiptBtn.addEventListener("click", () => {
  if (!currentId) return;
  receiptOpen = !receiptOpen;
  last = 0;
  paintReceipt();
});

window.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    next();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    prev();
  } else if (event.key === " ") {
    event.preventDefault();
    pauseBtn.click();
  } else if (event.key === "r" || event.key === "R") {
    receiptBtn.click();
  } else if (event.key === "Escape") {
    lobby();
  } else if (/^[1-9]$/.test(event.key)) {
    const team = teams[Number(event.key) - 1];
    if (team) show(team.id, 0);
  } else if (event.key === "0") {
    show(teams[9].id, 0);
  }
});

function grain() {
  const canvas = document.createElement("canvas");
  canvas.width = 180;
  canvas.height = 180;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(180, 180);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 180 + Math.random() * 75;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = Math.random() * 90;
  }
  ctx.putImageData(image, 0, 0);
  document.querySelector(".grain").style.backgroundImage = `url(${canvas.toDataURL("image/png")})`;
}

grain();
readHash();
requestAnimationFrame(tick);
