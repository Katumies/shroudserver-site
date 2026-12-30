---
title: "The loaf that survived"
description: "Food buffs survive a logout, and a server restart."
date: 2026-10-02T18:00:00Z
slug: the-loaf-that-survived
changes:
  - area: character
    was: "All buffs were gone when you logged out."
    text: "Food buffs survive a logout and a server restart."
    rows:
      - "Food effects are kept"
hide_table_of_contents: true
---

Until this autumn all your buffs were gone when you logged out of my server. On 2 October I ate a loaf of bread, closed the game, shut down the server, started everything again and logged in.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The Bread loaf buff was still there, with 19:50 left of 30 minutes.

The timer runs while you are away, so don't eat before going to bed. It also runs while the server is off.

I only tested the loaf. Other buffs are stored the same way, so they should work too.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

My server had no code at all for saving buffs. While you played, everything looked fine. You found out at your next login.

## Saving only what changed

Now the server keeps a list of buffs for each character. A save changes that list, it doesn't replace it.

So say you have a bread buff, and then you get a second one. The save may mention only the second. If the server replaced the whole list with it, your bread would be gone.

```csharp
foreach (var (key, row) in changes)
    if (row is null) buffs.Remove(key);   // it ended
    else buffs[key] = row;                // new or changed
// a buff that is not mentioned stays as it was
```

`key` says which buff it is. A `null` in place of the row says that the buff is gone.

## Time

The server never counts anything down. The timer still ran while the server was off: the loaf had 19:50 left of its 30 minutes.

## Proof

Walking to another scene proves nothing, because the list is only read at login. So I closed the game, shut down the server and started both again. Then the loaf could only come from the database, and it did.

Removing a buff is covered by tests. That run never got there.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
