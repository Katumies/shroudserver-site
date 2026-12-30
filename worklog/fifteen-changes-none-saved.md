---
title: "Fifteen changes of clothes, none saved"
description: "All tests were green. In the game, not one change was stored."
date: 2026-09-08T18:00:00Z
slug: fifteen-changes-none-saved
changes:
  - area: character
    was: "Fifteen changes in one session, none saved."
    text: "Changes of gear are saved."
    rows:
      - "Worn gear is kept"
hide_table_of_contents: true
---

I changed my character's gear fifteen times in one session. Everything looked right on the screen. In the database afterwards, not one of the changes was there.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

One of the libraries writes a piece of the server's code by itself while the server is running. For this one feature that failed, every time. In the tests, with the same settings, it worked.

The AI had a fine theory about why. Then it had six more. They were all tested, and all seven were wrong.

Then I remembered that the generated code was supposed to be kept with the rest of the code in the first place. We did that, and before lunch the same day I changed gear twice and both were saved.

Why it failed only there was still unknown at the end of December.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

My server uses a library called Wolverine to hand each request from the game to the right piece of my code. For that it writes a little glue code of its own, one piece for each kind of request.

It was set to write and compile that glue inside the running server, the first time it was needed. For gear changes the compiling failed: it could not find even `System.String`, the type for plain text. So my code never ran and nothing was saved. The screen still looked right.

```text
in one run          sent    saved
gear changes          15        0
```

In the same run 29 saves of my position went through fine.

## Why the tests passed

The tests sent the same gear change through the same library, many at once, with the same setting. Everything was saved. A server running inside a test program and a server started for real do not compile the same way.

We tried seven explanations that day, and each one was shot down. The cause was never found.

## The fix

So the fix goes around it. The glue code is now written beforehand and kept with the rest of the code. The running server has nothing left to compile.

```diff
- handlerCode = Compile.InsideTheRunningServer;
+ handlerCode = Compile.AheadAndCommit;
```

The same day I changed gear twice in the game, and both changes were saved.

## The price

Stored glue code can fall behind the code it serves, and Wolverine does not notice. So on every change an automatic check writes the glue again and compares it with the stored copy. A test also fails if anyone switches the old setting back on.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
