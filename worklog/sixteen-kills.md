---
title: "Sixteen kills with a bow"
description: "Combat works, as far as it has been tried."
date: 2026-12-23T08:00:00Z
slug: sixteen-kills
changes:
  - area: fighting
    text: "You can kill things with a bow, die, and get up at an ankh."
    rows:
      - "Fight and kill creatures"
      - "Creatures fight back"
      - "Take damage and die"
      - "Come back to life at an ankh"
  - area: character
    text: "Skills go up as you use them, and so do your levels."
    rows:
      - "Skills go up when you use them"
      - "Adventurer and producer levels"
hide_table_of_contents: true
---

You can fight on this server. On 23 December I went around Solace Bridge Outskirts with a bow and killed six Bandit Archers, five Small Grey Wolves, three Bandit Thugs, a Zombie and a Caiman.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

```text
... attacks Bandit Archer and hits, dealing 6 points of damage from Bow.
... attacks Bandit Archer and hits, dealing 11 points of damage from Aimed Shot.
Bandit Archer has been slain by ...'s Aimed Shot!
```

They shoot and bite back, too. I had the bow with Aimed Shot and Disabling Shot, and skills go up as you use them. So do adventurer and producer levels.

If you die, you can go to an ankh and get up with full health. The server also remembers when you died, so that logging out isn't a way to get up. That hasn't been tried in the game.

The first zombie on [the Chaos client](/worklog/chaos) died on 3 September. The diary from that day says "Killed zombie, no loot". Loot came later.

## Not tried

Magic. I haven't cast a single spell, so I can't say anything about focus or reagents. Melee only a little: fists in December, and in August, on the old version, a zombie died to a sword I had picked up along the way.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

Until 22 December my server did nothing with damage to a player. Nobody had written that part. My words then: "I know I'm hit, but I never die."

## What happens now

The server keeps your health. When a hit arrives:

1. It takes the hit off your health.
2. It sends back the new total.
3. If that hit took you to zero, it also says you are dead.

## Dying only once

Arrows and teeth don't stop just because you are down. The death must be announced by one hit, and the hits after it must change nothing.

```csharp
if (dead) return;                              // later hits do nothing
var next = Math.Clamp(health + hit, 0, max);   // a hit is negative
if (next <= 0.001f) next = 0;                  // a crumb is zero
bool died = health > 0 && next == 0;           // true for one hit only
health = next;
if (died) { dead = true; AnnounceDeath(); }
```

The crumb line is there because of rounding. Computers don't store most decimal numbers exactly, and a killing blow could leave a tiny bit of health behind. Then you would be alive, at nothing.

## What is saved

The health number is not saved, so a new login starts over. The time of your death is saved, which is meant to stop you from logging out to get up. That hasn't been tried in the game.

## Tested

In the game I took damage, died and got up at an ankh on 22 December. The [fake player](/worklog/a-player-made-of-code) dies and gets up at an ankh in the tests as well.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
