---
title: "Twenty players in one room, none of them real"
description: "Many players in the same scene, tested with fake ones."
date: 2026-12-25T18:00:00Z
slug: twenty-in-one-room
changes:
  - area: together
    was: "Everybody was alone in their scene."
    text: "Up to five players can share Solace Bridge Outskirts."
    rows:
      - "Several players in one scene"
      - "See other players appear, move and leave"
      - "See others open doors and chests"
      - "Fight side by side"
hide_table_of_contents: true
---

Until Christmas everybody on this server was alone in their scene. Now up to five can be in Solace Bridge Outskirts together. No two real players have tried it yet.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The guests are [fake players](/worklog/a-player-made-of-code), test programs that can only talk to a server on the same PC. Five of them spent ten minutes in the same scene, walking around, opening doors and fighting. Everything one did reached the other four.

Then twenty went into the same room, to see how far it goes. Every update arrived, half of them in under 50 milliseconds. That was on one PC without a real network in between, so don't read it as a promise.

The limit is five. Twenty fit in the measurement, but five is what has been tested properly.

Next was two real computers. At the end of December that hadn't happened yet.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The question

With five players in a room, everything one of them does has to reach the other four, once. A message that goes missing, or arrives twice, is easy to miss by looking. You see that the door opened, not that it stayed shut for one of the five.

A room takes one turn at a time. A change is stored and the messages about it are queued inside the same turn, so everybody hears things in the same order.

## Counting, not looking

Five fake players walk around, open doors and fight. After each thing they do, the test compares what each player received with what they should have received:

```csharp
foreach (var player in room)
    Assert(SameMessages(heard[player], expected[player]));   // exactly, not "at least"
```

One message too many fails it, just like one too few. That includes the player who did the thing, who must not get an extra copy back.

The ten-minute run was 12 rounds of walking, doors and fighting, and it found no fault. The delay in the middle of the pack (the median) was 62 ms in the first minute and 62 ms in the last.

## With more players

The room is meant for five. A separate measurement went up to twenty. Every expected update arrived.

| Players | Updates per second to each | Median delay | 95% arrived within | Slowest |
|---|---|---|---|---|
| 3 | 6.7 | 42 ms | 59 ms | 92 ms |
| 5 | 13.4 | 40 ms | 59 ms | 75 ms |
| 10 | 30.2 | 39 ms | 58 ms | 87 ms |
| 20 | 63.8 | 46 ms | 84 ms | 183 ms |

Each row is one run of 30 seconds, with the players and the server on one PC that was doing other things too. There is no real network in it: no real delay and no lost packets. The game itself was not in the room.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
