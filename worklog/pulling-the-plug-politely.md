---
title: "Pulling the plug, politely"
description: "The server was restarted with three fake players in the room."
date: 2026-12-26T18:00:00Z
slug: pulling-the-plug-politely
changes:
  - area: getting-in
    text: "Players can log back in after a server restart and find each other."
    rows:
      - "Players can come back after a server restart"
hide_table_of_contents: true
---

What happens if the server is restarted while people are playing? On Boxing Day it was tried with three fake players in the same scene.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

All three were disconnected, logged back in and found each other again. The restart itself took 0.8 seconds.

In another test five players were in the room and three of them dropped without logging out, like when your internet dies. They were back in the room before the server had noticed that their old connections were dead. In the end the other two had seen each of them leave once and come back once.

## What you keep

Characters, items, gold, experience, skills and your place in the world are in the database. This test looked at the characters and their places, and those came back.

## What is forgotten

Mined nodes and open doors. On Boxing Day they were kept in memory only, and after the restart they were fresh. If you were standing next to a node with a pickaxe, congratulations.

## A real crash

Not tried. Some writes wait in memory for a moment, so, judging by the code, the very last thing you did could be lost.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The question

What is still there after the server is restarted while people are playing? That depends on where a thing lives:

| In the database, survives | In memory, gone |
|---|---|
| accounts, characters, saved places | rooms and who is in them |
| everything else kept as events | open doors, emptied nodes |
| | writes still waiting to be saved |

## The session that never ends

A play session is stored as two events: one when it starts and one when it ends. When the server stops, the sessions that are open get no end, even when the stop is orderly. Read as they are, those players are still online, forever.

So each time the server starts, it stores one "server started" event. Whoever looks at the sessions later can see that everything opened before that event is over. Nothing in the server looks at them yet, but the rule would be:

```csharp
bool StillPlaying(Session session) =>
    session.End == null && session.Start > lastBoot;   // older ones died with the server
```

Nothing has to run at shutdown for this, so it would cover a crash too.

## The test

Three fake players are in a room. The whole server, with a real PostgreSQL, is stopped in an orderly way and started again on the same database. All three log back in and end up in one room.

The server should say goodbye to everybody before it stops. The test checks for that goodbye. Checking only that the connection ended would prove little, because it ends sooner or later anyway.

A crash was not tried. The server runs inside the test program here, so that needs a test that starts it as a separate one.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
