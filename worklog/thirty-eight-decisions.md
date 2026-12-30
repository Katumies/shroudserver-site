---
title: "Thirty-eight decisions"
description: "I left the AI alone with the project and asked it to write down everything it decided."
date: 2026-11-09T18:00:00Z
slug: thirty-eight-decisions
changes:
  - area: behind
    text: "The AI worked while I was away and wrote down every decision. One number was thrown out."
hide_table_of_contents: true
---

On 8 November the AI worked on the server while I was away. The deal was: use your own recommendations, and write down every decision.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

When I came back there was a list numbered from 1 to 38. Number 5 is missing. I have not asked.

Two examples:

- When the last player leaves a room, the things in it stay as they are. Cleaning up is a separate decision.
- What happens if you ask an NPC to reset a quest? Nothing yet, was the answer. We didn't know what the game expects after a yes.

I went through all of them the next day and accepted them, except for the number in row 35.

That one was a limit on how much the server may send about a player when somebody enters a room, and it was presented as all the game can take. I doubted it. It turned out that the limit was ours. We had set it ourselves earlier, to be careful.

It is a very human mistake. It was nice to see it made by somebody else.

</TabItem>
<TabItem value="jargon" label="In jargon">

## How I checked a day of work

The AI had been told to keep going, pick the option it would recommend itself, and write each decision down: the question, the choice, the reason and where it was used.

That made the check easy. I didn't have to find the decisions in the code. I read the list, and stopped where something looked odd.

## Row 35

When a player enters a room, the server sends some information about that player. Row 35 was about what to do if there is too much of it: send that information empty, and log a warning.

The rule was fine. But the row also said how much is too much, a bit under one kilobyte, and it said so as if the game couldn't take more. I doubted that, and asked if a bigger one could be sent in pieces.

## Where the number came from

We had chosen it ourselves. The network can split a big message into pieces and put it together again at the other end. We had decided to be careful and use that only for a few big answers. Everything else had to fit in one piece:

```csharp
const int OnePiece = ...;                        // how much fits in one piece
const int Limit    = OnePiece - OurOwnHeaders;   // "the limit"
```

That is a choice, not a fact about the game. But in the code it was only called a limit. Read two months later, a limit looks like something you can't go over.

## What happened to it

The rule stayed and the number was thrown out. Saying that took me one sentence. Taking it out of the code turned into four separate tasks, and they were still open at the end of December.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
