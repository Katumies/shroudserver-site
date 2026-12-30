---
title: "Two games, nobody there"
description: "I logged in twice to meet myself. I did not show up."
date: 2026-08-14T20:00:00Z
slug: two-games-one-room
changes:
  - area: together
    text: "Two characters were online at once and could not see each other. Since December, fake players can."
    rows:
      - "See other players appear, move and leave"
hide_table_of_contents: true
---

On 14 August I had two characters on my server at the same time, for the first time.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

In the tutorial they didn't see each other. The AI was ready to write that down as a fault, but everybody is alone in the tutorial. That's how the game works. So I tried the places where they should. Solace Bridge Outskirts, nothing. The overworld, on the very same spot, nothing. A player town, nothing.

My server never told the second one that there was already a room with somebody in it, so everybody got a new one. We were both playing Single Player Online without choosing it.

## Since Christmas

Up to five can share Solace Bridge Outskirts. They see each other come, go and move. Doors, chests and plants are shared, and so are health and death in a fight. Loot is not shared, and a kill gives no experience to the others.

All of that has only been tested with [fake players](/worklog/twenty-in-one-room). The game itself hasn't been tried with two since August.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

My server never kept a list of open rooms. Asked for one, it always gave an empty list. That is a perfectly good answer: no room to join, so a new one is made.

Eight rooms were made that day, and nobody joined one. The two characters walked into the player town three seconds apart and got a room each. No log had an error, because each room was fine on its own.

## A real list has a danger of its own

Now the server keeps a list in memory. A player who asks gets the list once, and after that the changes to it. Without care, this could happen:

1. B asks. The server makes the list: one room, A's.
2. A leaves. The server sends "that room is gone".
3. Only now the server sends the list it made in step 1.

B gets the removal first and the old list last. B is left with a room that is no longer there.

## The fix

Answering and changing the list happen under one lock. The answer is put in the send queue before the lock is let go, so no later change can get ahead of it.

```csharp
await listLock.WaitAsync();
try
{
    var openRooms = rooms.Where(r => r.HasPlayers && r.HasFreePlace);
    Send(asker, openRooms);     // only queued here, so it is quick
    followers.Add(asker);       // gets the changes from here on
}
finally { listLock.Release(); }
```

## The proof

A test holds the first answer back and lets the other player leave in the meantime. The change has to wait, and arrives after the list. When the answer was queued outside the lock on purpose, a test failed.

Two fake players now find each other's room. This is done only for Solace Bridge Outskirts.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
