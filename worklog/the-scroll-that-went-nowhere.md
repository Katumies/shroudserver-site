---
title: "The scroll that went nowhere"
description: "I used a recall scroll. The scroll left, I did not."
date: 2026-12-22T18:00:00Z
slug: the-scroll-that-went-nowhere
changes:
  - area: travel
    was: "If you were not bound anywhere, the scroll was used up and you stayed where you were."
    text: "A recall scroll takes you to where you are bound. If you are not bound anywhere, you keep the scroll."
    rows:
      - "A recall scroll takes you to your bind point"
      - "Bind at a town crier"
      - "A recall scroll is not used up if you haven't bound anywhere"
  - area: quests
    text: "The town crier pays 250 gold for your first bind."
    rows:
      - "The town crier's gold for your first bind"
hide_table_of_contents: true
---

On 22 December I used a recall scroll in Greenfall. The scroll was gone and I was standing exactly where I had been standing. I tried another one, to be sure.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

My guess was that this had something to do with never having bound anywhere. It did. The game should have told me so and let me keep the scrolls. What it said was this:

```text
You hit nothing! (Recall)
```

The mistake was on my side. My server had told the game that I had a bind point, only with nothing in it. So the game used the scroll and had nowhere to take me.

Now I keep the scroll and get the right message:

```text
You must first bind yourself to a location.  You can do this
at a town crier or at the sign in front of your housing lot.
```

## With a bind point

After that I bound at the Greenfall town crier, and in a later run a scroll took the character back there from Solace Bridge Outskirts. The crier also pays the 250 gold for your first bind. Greenfall's is the only crier I have tried.

## The aeroplane

The same day the AI reported that a character was stuck in a falling pose. I had to explain that nobody was falling. The character stands with its arms out and plays aeroplane. It even makes the sound.

Somebody at the real game once had a good day at work, and it made mine.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

A recall scroll takes you to your bind point, the place you have bound yourself to. This character had never bound anywhere, so there was no bind point to go to.

At login the server tells the game what the bind point is. When there was none, it should have said "there is none". Instead it sent a bind point with nothing filled in:

```diff
  // nothing stored for this character
- return new RecallPoint();   // "here is one, it's empty"
+ return null;                // "there is none"
```

That was enough to use up the scroll, and not enough to take me anywhere. With `null` the scroll is refused, and you keep it.

The server saw nothing wrong. It had answered the question, and nothing had crashed.

## The comment that said no

One word fixes it. So why wasn't it `null` from the start?

Because there was a comment above that line: this must not be null. The rule was right somewhere else. Another answer in the server looks almost the same, and that one really must not be `null`. Somebody had to guess whether the rule was true here too, and the guess was yes.

A note from 15 August already said that `null` was probably right here, and left the decision for later. Later came after two of my scrolls were gone.

## The test that agreed

There was a test for exactly this case. It checked that a character with no bind point gets an empty one, so the wrong answer was the one that passed. The test and the code had been written from the same guess. Only the game could disagree.

## How it was shown to work

| Where | What was seen |
|---|---|
| Unit test | with nothing stored, the answer is `null` |
| Network test | the `null` is still there when the answer comes out at the other end |
| [Fake player](/worklog/a-player-made-of-code) | checks for the `null` at every login |
| The game, not bound | two attempts, both refused, three scrolls before and three after |
| The game, bound | a scroll took the character from the Outskirts to Greenfall |

The last one was done after a new login, so the bind point had to come from the database.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
