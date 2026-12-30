---
title: "The Chaos client"
description: "The game got a new network, and my server had to learn it."
date: 2026-12-16T18:00:00Z
slug: chaos
changes:
  - area: getting-in
    was: "My server only knew the August beta."
    text: "You can log in with the version of the game I updated to in December, and get to the tutorial."
    rows:
      - "Log in"
      - "Pick a character and enter the world"
  - area: character
    was: "The mirror got no answer and the game just stood there."
    text: "A new look from the Magic Mirror is kept."
    rows:
      - "Changes made at the Magic Mirror are kept"
hide_table_of_contents: true
---

In August the beta of the Chaos client turned up with a completely new network underneath. Everything I had done since 2022 was made for the old one, and the October before I had even made [my own version of a network library](/history/my-own-enet) for it.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The title screen says "Rebirth of Chaos" in big letters, the new servers are called Chaos, and players call the game itself the Chaos client. So that's the name I use here.

I was hoping that most of my server would survive the new network. It did. The network side was written again, and the part with the rules of the game hardly changed.

## From hello to the tutorial

- **End of August.** The new game connected for the first time. It said hello, asked a couple of things and got its answers. It took three tries to see that, because my own log wasn't showing it.
- **September.** I made a new character and got into the tutorial.
- **December.** I updated the game. I hadn't done that for a while, so I got months of changes at once. I got into the tutorial again, and most of the catching up came after that.

There was a lot new that I did not touch then. [Ships](/status#new), for example.

## The Magic Mirror

I changed my looks, saved, and logged out and in. Still the new face. In an earlier try the mirror got no answer at all, and the game just stood there waiting.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The problem

The new game sends its messages over a completely different network. The rules of the game had to stay as they were, and keep working with the old network too.

## A seam between them

The rules do not know what carries the messages. So the new network became its own project next to the old one, and both plug into the same small interface, the seam. The adapter behind it turns messages into something the rules understand:

```text
old network ─┐
             ├─ seam ─ adapter ─ rules of the game ─ database
new network ─┘
```

```csharp
interface INetwork
{
    void Start();
    void Stop();
    Action<IConnection, Request>? Received { get; set; }   // a message came in
}
```

## Where it leaked anyway

A request crosses the seam as a set of values, and each value is typed only as "object". The interface does not say what is really inside.

On 3 September, the first run in the world on the new network logged 67 errors. All of them were one bug. Some requests carry a list of ids. The code that read them expected a list of strings. The new network could hand over a list of plain objects, with the same strings in it.

Those requests were thrown away. The connection stayed up and the game looked fine.

The tests had not noticed, because every test built its lists as lists of strings, exactly what the reader expected.

## The fix

The reader now takes both:

```diff
  value switch
  {
      string[] ids => ids,
+     object[] ids => ids.Select(AsText).ToArray(),
      _            => throw NotAList()
  };
```

The fix is in the reader and not in the network. A list of plain objects could hold strings or numbers, and only the reader knows which it asked for.

A new test now sends a list in the new network's shape all the way to the reader. Without the fix it fails.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
