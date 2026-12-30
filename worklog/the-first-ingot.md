---
title: The first ingot
description: Four iron ore, coal, a mold and tongs. Crafting works, for one ingot at a time.
date: 2026-12-23T18:00:00Z
slug: the-first-ingot
changes:
  - area: crafting
    was: "Nothing had ever been crafted on this server."
    text: "You can smelt iron ingots."
    rows:
      - "Smelt an iron ingot"
hide_table_of_contents: true
---

On 23 December I smelted an iron ingot in Solace Bridge Outskirts. It's the first thing crafted on this server.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

It took four iron ore, a chunk of coal, an ingot mold and smelting tongs. From the chat window:

```text
Placed 3 items on the crafting table for Recipe: Iron Ingot.
Item (Chunk of Coal) was used up during crafting.
Item (Iron Ore x4) was used up during crafting.
Item (Ingot Mold) was used up during crafting.
Item (Iron Ingot) added to inventory.
Item (Smelting Tongs) took 1 damage to secondary durability.
```

The mold is used up as well, one per ingot, just like the coal. Smelting went up to level 7, from producer experience I had collected earlier. The ingot itself gives none yet.

## What you can craft

Iron ingots, with the basic tongs and exactly the right amounts on the table. With five ore the recipe isn't recognised. Copper ingots are in too, but by the end of December I hadn't smelted one. Those two were the whole recipe book. Leather and cloth work the same way and mostly need the recipes written down.

At the end of December masterworking and enchanting always failed. No bad luck involved, they just weren't done.

## When it says no

If a craft is refused, everything stays on the table and the tongs take no damage. The table is a bag like any other, and a week earlier there had been a bug where a refused move between bags could lose items.

</TabItem>
<TabItem value="jargon" label="In jargon">

## What could go wrong

A recipe for one iron ingot is 4 iron ore, 1 coal, 1 ingot mold and a pair of smelting tongs. A craft takes the ore, coal and mold, wears the tongs a little and gives the ingot. If only half of that happens, you can lose your ore and have nothing to show for it.

## Why it is harder than it looks

First, the server finds the recipe when the ingredients are on the crafting table, and you press craft after that. The table may have changed in between.

Second, a "no" in the middle is dangerous. When the server is done with a request, it saves whatever it has changed, even when the answer is "no". If it had already taken your ore by then, the ore would be gone.

## How the craft does it

The craft looks at everything again, and does all its checking before it writes anything:

```csharp
Lock(table);                  // a second craft has to wait here
Lock(backpack);

if (!StillFits(recipe, table, backpack))
    return No();              // nothing has been touched yet

RemoveFrom(table, ingredients);
PutOn(table, ingot);
WearDown(tongs);
Commit();                     // all three changes are saved, or none
```

The match is exact. With 5 ore instead of 4 the answer is no, and everything stays on the table.

## The proof

- Craft, then craft again from the same table: the second one is refused and nothing changes.
- One ore short, or an unknown recipe: refused, nothing written.
- The craft that works is tested against a real database.
- The [fake player](/worklog/a-player-made-of-code) only tests the refusal, as it has no coal or mold.

In the game on 23 December the craft went through and gave me the ingot.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
