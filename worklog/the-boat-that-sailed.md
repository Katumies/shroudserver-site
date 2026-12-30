---
title: "The boat that sailed"
description: "Battle of Solace Bridge to the Outskirts by boat. The plan said it would not work."
date: 2026-08-13T19:00:00Z
slug: the-boat-that-sailed
changes:
  - area: travel
    text: "The boat from Battle of Solace Bridge to the Outskirts sails."
  - area: crafting
    was: "Mining nodes gave nothing."
    text: "Mining nodes give ore, since 22 December."
    rows:
      - "Mine ore and stone, gather cotton, wood, salt, sulfurous ash and orange crystal"
hide_table_of_contents: true
---

On 13 August a new character took the boat from Battle of Solace Bridge to Solace Bridge Outskirts.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The AI and I had a plan for that evening, and it said the run would end at the pier. Never mind that another character had taken the same boat ten days earlier. Several things the conversations there ask for had not been built. The boat left anyway. The missing parts were really missing, but whatever the boat needed was already there.

In the Outskirts I bought a pickaxe, trained mining and went to try it on a node. The node gave nothing. The server had answered every message and put nothing in the bag. Nodes have given ore since 22 December.

</TabItem>
<TabItem value="jargon" label="In jargon">

This was one evening with two surprises. The boat should have failed and worked. The mining node should have worked and failed.

## The boat: a list that said too much

Before the run we had a list of things that weren't built yet. Some of them had to do with conversations. You talk to somebody before you can take the boat, so the plan said the boat would not leave.

The list was right about what was missing. What nobody had checked was whether this boat needs any of it. "We haven't built X" had quietly turned into "so Y can't work".

## The node: a log that said nothing

The server writes a line to its log when it gets a message it doesn't know. In this run there were none, so everything looked covered. But the code for mining was this:

```csharp
// simplified, invented names
Reply Mine(Node node) => Ok;   // and nothing is put in the bag
```

The server knew the message and answered "ok". It just didn't give anything. Neither side saw an error. The only one who could tell was standing at the node with a pickaxe.

## The fix

The boat needed nothing.

Mining now gives real ore. If the server has nothing written for a node, it says so in the log, by name.

In the run that proved it I went to seven nodes. Six gave items. The one left was garlic, which had no loot written yet, and that is exactly what the log said.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
