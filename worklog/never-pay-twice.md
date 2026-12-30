---
title: "Never pay twice"
description: "Most quest rewards can be claimed once, ever."
date: 2026-11-09T19:00:00Z
slug: never-pay-twice
changes:
  - area: quests
    was: "The server kept no list of rewards taken."
    text: "The server remembers which quest rewards a character has taken, and most can be taken only once."
    rows:
      - "A reward is paid only once"
hide_table_of_contents: true
---

The server now keeps a list of which quest rewards each character has taken.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

Most rewards you get once per character, ever. The AI suggested it and it stayed that way.

There are exceptions, some of them daily. The town crier's welcome gold is once per town, but the gold for your first bind comes only once.

At the end of December the server knew 70 rewards. Nine of them could be repeated.

If two claims for the same thing race each other, only one of them is paid. So far only tests have tried it.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The problem

The obvious way to use the list is to look, and pay if the reward is not there. Now let the same claim arrive twice at the same moment:

1. A looks at the list. Not taken.
2. B looks at the list. Still not taken.
3. A pays.
4. B pays too.

One reward has been paid twice.

[Flag writes solve this by waiting in a queue](/worklog/sixteen-lost-memories). That works because nobody waits for a flag. With a reward the player is waiting for an answer, so it runs right away.

## The fix: save only if nobody else did

The list is a stream: entries are only added at the end. So the server can note how long the list was when it looked, and save only if it is still that long.

```csharp
// simplified, invented names
var list = await ReadWithLength(character);   // say, 4 claims
if (!MayClaim(list, reward, now)) return No;
list.Add(new NewClaim(reward, now));
Pay(reward);
if (!await Save()) return No;                 // no longer 4: someone was first
return Yes;
```

A and B both see 4 claims and both get past the check. A saves, and the list has 5. B's save is refused.

The new line in the list and the payout are saved together, both or neither. So B gets nothing, and a payout that fails does not leave the reward marked as taken. And because the save happens before the answer is sent, B can be told no.

## The test

There are two tests. Each lets two claims race, and one of them is paid. Then the length check was taken out, to see whether the test notices:

| The race is for | Without the check |
|---|---|
| a character's first reward ever | the test fails |
| a list that already has claims | the test still passes |

So when the list exists, something else stops the loser too, and the test doesn't tell what. The second test proves that one claim is paid, not that the length check is what did it.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
