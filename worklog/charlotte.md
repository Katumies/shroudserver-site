---
title: "Charlotte"
description: "She follows and she fights. Calling her is another matter."
date: 2026-12-24T12:30:00Z
slug: charlotte
changes:
  - area: quests
    was: "She said yes, walked out and disappeared for good."
    text: "Charlotte comes with you and fights next to you."
    rows:
      - "A companion joins you and follows"
  - area: quests
    was: "Keeping her through a new login was not in the server yet."
    text: "She is still with you after a new login. Only the fake player has tried it."
    rows:
      - "Your companion is still with you after a new login"
hide_table_of_contents: true
---

Charlotte can come with you if you ask her at her house. On my server she used to say yes, walk out and disappear for good.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

You are supposed to get an item that calls her. The server refused to give it, but she had already left the house. No Charlotte and no second chance for that character.

On 22 December it worked. She came along and fought next to me until I handed her over to Edvard.

Coming back after a relog was not in the server that day. It is now, but only the fake player has tried it. Calling her with the item has been tried once in the game. The answer was "Cannot summon companion.", but that try was set up wrong, so it says nothing about her.

</TabItem>
<TabItem value="jargon" label="In jargon">

## What went wrong

When you say yes to Charlotte, the game asks the server for a quest reward: one item that calls her. With the item, she comes along. My server did not have that reward in its content yet, so it answered no:

```csharp
// simplified, invented names
if (!content.Has(reward)) return No;   // she leaves her house all the same
return HandOver(reward.Item);
```

## Why a no was not safe

When the server doesn't have something, saying no is normally harmless: nothing happens. Here Charlotte left her house anyway.

So the character had no item and no Charlotte at home to ask again. Adding the reward later could not bring her back for that character.

## The fix

The reward was added to the content. On 22 December, from the yes:

```text
0.0 s   yes; the server gives the item (21 ms)
0.1 s   she has left her house
2.4 s   she is summoned
```

That was the summoning that came with the yes. Using the item to call her again later is another matter, and it has been tried only once, with a setup that was wrong.

## Why the tests had not noticed

The reward code had tests. But the tests that run the whole server had never loaded my real content, so no test had ever claimed one of its rewards through a running server.

The new test loads the content, claims the item and reads it back in a new session. It checks that it is still the same item, because the record of who is following you names that exact one.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
