---
title: "The first fish"
description: "One worm, one cast, one minnow."
date: 2026-12-23T20:00:00Z
slug: the-first-fish
changes:
  - area: crafting
    text: "You can fish with bait."
    rows:
      - "Fish with bait"
hide_table_of_contents: true
---

On 23 December I trained Fishing with Lieutenant Corliss in the Outskirts, put a Red Worm on the hook and cast once.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

```text
Your lure splashes down in water about 6 meters deep.
You gained an item (Minnow (Bait)) from fishing.
```

Fishing also went up to level 4 from that. It was one cast, so I have a 100% success rate and I'm not going to ruin it.

The worm came out of a clay node. You always get one from clay, some of the dead in the tavern have them, and a few merchants sell them.

## What bites

Eight kinds of fish, from Bass to Minnow, and the same ones for every bait, in fresh and salt water. The odds are made up, not the real game's.

At the end of December there was no lava fishing, no junk and no trophies, and the time of day didn't matter.

</TabItem>
<TabItem value="jargon" label="In jargon">

## A cast is a loot roll

I didn't need new code to pick a fish. My server already fills a dead man's pockets by rolling a loot table, and a cast does the same. The bait and the water decide which table.

Every bait has one table for fresh water and one for salt water. They all hold the same fish:

```csharp
// simplified, invented names
class AnyFish(string tableId) : Table(tableId)
{
    protected override Fish[] MayBite => [Bass, Salmon, /* ... */ Minnow];
}

class WormFresh()   : AnyFish("id for a worm in fresh water");
class MinnowFresh() : AnyFish("id for a minnow in fresh water");
```

Each table is one line, and the only thing that differs is its id. Every bait in every water has an id of its own, so each needs a table, even while they all hold the same fish.

## A typo looks like bad luck

The id is how the server finds the table. If one of the ids has a typo, that bait in that water gives nothing. Every other bait works, and nothing crashes. The player thinks the fish aren't biting. The only trace is a warning in the server's log.

You won't find this just by fishing for a while, because you would have to try every bait in both kinds of water.

## The check

A test has its own copy of the ids and the fish, typed in by hand. It loads the tables the way the server does and compares the two. A typo on one side shows up as a difference. The test can't tell whether the ids I copied were the right ones to begin with.

The [fake player](/worklog/a-player-made-of-code) has fished with a worm and a minnow, in both waters. In the game only a red worm in fresh water has been tried: the server rolled the table in 7 milliseconds and I got my minnow.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
