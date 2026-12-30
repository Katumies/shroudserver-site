---
title: "Sixteen lost memories"
description: "Sixteen of 43 quest flags were lost, because the server saved them side by side."
date: 2026-07-31T18:00:00Z
slug: sixteen-lost-memories
changes:
  - area: getting-in
    text: "A character stood in the world for the first time."
    rows:
      - "Pick a character and enter the world"
  - area: quests
    was: "In one run sixteen of 43 quest flags were lost."
    text: "Quest progress is stored, even when several things happen at once."
    rows:
      - "Quest progress is still there after a new login"
hide_table_of_contents: true
---

On 29 July 2026 a character stood in the world on my server for the first time. Two days later I noticed that it was forgetting things.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

Your progress is kept in small flags: you have met this NPC, you have heard about that, this quest step is done. NPC greetings and quests hang on them.

In one run there were 43 of them to store. 27 were stored and sixteen were lost.

Often two or three come up at the same instant, for example when you answer somebody. The server handled them side by side, both changed the same list, the first one was saved and the second one failed. On the screen everything was fine. After the next login some NPC would have introduced himself again.

They are now stored one at a time, in the order they came.

</TabItem>
<TabItem value="jargon" label="In jargon">

## What went wrong

Quest progress is stored as small flags. On 31 July the game gave the server 43 of them to store. It stored 27, and sixteen were lost. On the screen everything looked fine. It showed in the server's log, and when the stored ones were counted.

## How a flag is stored

Each character has a list of flag changes in the database, called a stream. Nothing in it is overwritten. A new change goes at the end and gets the next number, and the database refuses to take the same number twice.

So to store a flag, the server first looks up the newest number and then writes the one after it:

```csharp
// simplified, invented names
var newest = await NewestNumber(stream);    // look
stream.Add(newest + 1, flag);               // write
await Save();                               // fails if that number is taken
```

## Two at once

That is fine one at a time. Now let two writes, A and B, run at the same moment:

1. A looks. The newest number is 7.
2. B looks. The newest number is still 7.
3. A saves its flag as number 8.
4. B tries to save its flag as number 8.

The database refuses B. B's write is thrown away, and that flag is gone.

On the player's side nothing showed that a flag had been lost. The error went into the server's log and the game carried on.

Running at the same moment was no accident either. The server did these writes in the background, as many side by side as the machine has processor cores. And flags come in bunches: [one yes to Charlotte](/worklog/charlotte) is three flags in the same millisecond.

## The fix: wait your turn

Flag writes now stand in one queue, and the next one starts when the one before it has finished. B looks only after A has saved, sees 8 and writes 9.

```csharp
// simplified, invented names
Send<SetCharacterFlag>().To("flags").OneAtATime();
Send<DropCharacterFlag>().To("flags").OneAtATime();
Send<DropAllCharacterFlags>().To("flags").OneAtATime();
Send<SetAccountFlag>().To("flags").OneAtATime();
Send<DropAccountFlag>().To("flags").OneAtATime();
```

All five kinds of flag write share the queue. With a queue for each kind, setting one flag and removing another could still run side by side and read the same number. What matters is which stream a write adds to, not what kind of write it is.

The queue also keeps the writes in the order they came, which matters for flags. Trying a failed write again could have saved the flag, but not always in the right order. The price is that all characters wait in the same line. The 43 flags arrived over several minutes, so here the line is short.

When a player is waiting for the result, as with a quest reward, it is done another way: see [Never pay twice](/worklog/never-pay-twice).

## The test

The other tests sent one message, waited, and sent the next, so none of them could see this. The new one sends 40 flags without waiting and counts what was stored:

| How the writes run | Stored |
|---|---|
| side by side | 9 of 40 |
| one at a time | 40 of 40 |

By the end of December the flags had been seen stored in the game. Reading them back after a new login had been checked by tests and the fake player, but not in the game.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
