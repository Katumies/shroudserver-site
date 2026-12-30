---
title: "A bow and no arrows"
description: "New characters got a bow and could not shoot it."
date: 2026-09-09T18:00:00Z
slug: a-bow-and-no-arrows
changes:
  - area: getting-in
    was: "They had a bow and no arrows."
    text: "New characters start with 400 arrows for the bow."
    rows:
      - "A new character starts with gear"
hide_table_of_contents: true
---

New characters on my server started with the simple bow and zero arrows.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The starting gear had been done in two separate tasks, and both were marked as finished. Nobody had noticed that the arrows were missing.

Now you get 400 of them, and the bow works. There are more to be found: the dead guard by the practice yard at Solace Bridge has a big pile, and some tougher archers and skeleton archers should drop a few, though I haven't seen that in the game. The Bandit Archers in the Outskirts don't, as of December.

The merchant in the Outskirts has bundles of arrows for sale, but I haven't tried buying one, so I'm not sure what you get.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

My server has a list of what a new character gets. Arrows were not on it. The list could not even say "400 of something": every line meant one item.

To the server, arrows are an ordinary stack in your bag. If the stack isn't there, nothing has failed, so the log had nothing to say.

## The fix

Each line can now say how many. The arrows are the only line that does.

```diff
- record StartingThing(string What);
+ record StartingThing(string What, int HowMany = 1);
+ // ... and one new line: basic arrows, 400
```

`= 1` means that a line which says nothing still gives one item, so the other lines did not have to change.

## The number nobody checked

In review, that `1` was changed to `0` on purpose. Now a new character got zero of every other item. All 46 tests still passed.

The tests checked which items you get. Only the arrows had a check for how many. A new test now checks that every other item comes as exactly one.

## Proof

The tests can show that the server creates 400 arrows. They can't show that the game lets the bow use them. For that I made a new character. The stack of 400 was in the database, and the "no ammo" icon was gone. What a bow does after that is in [sixteen kills](/worklog/sixteen-kills).

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
