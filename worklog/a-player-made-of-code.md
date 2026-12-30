---
title: "A player made of code"
description: "What the fake player can do, and why it is not proof."
date: 2026-12-17T18:00:00Z
slug: a-player-made-of-code
changes:
  - area: behind
    text: "A fake player tries small things on the server, so I don't have to do it all by hand."
hide_table_of_contents: true
---

Since the middle of December the server has a second regular visitor: a test program that logs in, plays small scenes and reports what broke. It only works with my own server on the same PC.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

Checking one small thing by hand takes a login, a walk and a lot of clicking. The fake player does the same in seconds, every time something changes.

At the end of December it could:

- make a character, log in, log out, come back after a restart
- loot bodies, crates and barrels, and use up a looted key in a lock
- mine, harvest, skin and fish
- buy and sell, turn in quests, take rewards
- share a scene with other fake players, take hits, die and stand up
- learn that it can't smelt without coal

It has no graphics and no idea of what it's doing. It can't tell if a wolf looks right or if the text on a scroll makes sense.

It also only knows what we have taught it. If I have understood something wrong, the server and the fake player are wrong together and agree perfectly. So on the [status page](/status) "tested" and "seen in the game" are separate things.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The problem

The fake player is only worth something if it can disagree with the server. If it were built from the server's code, it would expect exactly what the server does, bugs included.

So what it expects is written down separately, without looking at the server's code. The compiler helps: the fake player's project has no access to the server's game logic, so it can't peek.

## A check that cannot fail

Keeping them apart is not enough. A check can also be written so that it passes whatever happens. This one was in the plan:

```csharp
// the test server saves only warnings and errors; a normal goodbye is neither
var goodbyes = log.Lines("disconnected");                    // always empty
Assert.That(goodbyes, Has.All.Contains("closed by peer"));   // passes on an empty list
```

It was meant to check that every goodbye was a polite one. There were no goodbyes to look at, and "all of nothing is polite" counts as true. The mistake was noticed while it was still only a plan.

## Breaking it on purpose

So a green report is trusted only after the fake player has been seen to go red. It was given three faults:

- an answer that never comes
- a wrong answer
- something the server should send on its own, gone missing

Then came a fourth run with no fault at all, and that one had to pass. Otherwise the fake player could simply be red every time.

Two of the three faults are made on the fake player's own side. They show that it notices, not that the server would ever do that.

## What it still cannot do

What it expects comes from my notes about the game. Where the notes are wrong or silent, the fake player is too. Before building it we went through 28 bugs that had been found by playing the real game. Would a fake player have caught them?

| | Bugs |
|---|---|
| Yes | 6 |
| Only with the right character, or in a scene nobody had planned | 8 |
| Never | 14 |

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
