---
title: "The key was never there"
description: "The backpack lesson had eight empty containers, and the week had 27 more."
date: 2026-12-24T12:00:00Z
slug: the-empty-chest
changes:
  - area: items
    was: "I opened eight, all empty."
    text: "The containers in the backpack lesson have their keys and items. Only the fake player has tried them."
    rows:
      - "The backpack lesson's containers give their keys and items"
      - "A looted key is used up in a lock"
hide_table_of_contents: true
---

In the backpack lesson you open containers, find a key and get out. On 23 December I opened eight of them, one chest four times. All empty.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

I got out anyway, through a door that had no business opening without the key. I don't know why it did.

The keys and the rest of the items are in now. The fake player gets a key out of the chest and uses it. At the end of December I didn't know whether the lock opens. I hadn't been back myself.

## Everything drops something

I had made it a rule that same morning, as it happens. If a body, a chest or a node can be opened, there is something in it. If something still comes up empty, the server writes a warning. I didn't want it to slip in a coin instead, because then I'd never find out.

The night before Christmas Eve, while I slept, the AI traced every empty bag from the past week. There were 35: these eight and 27 others. Every one had a cause. The 27 already had their fix in the server's newest code.

## Looted stays looted

A looted body doesn't fill up again. Some chests do.

</TabItem>
<TabItem value="jargon" label="In jargon">

## A chest with no table

A container has a list of loot tables. Opening it rolls each of them and puts the results inside. The lesson's eight containers needed five tables that I had never written.

## Why nothing complained

A missing table was not an error. The server skipped it:

```csharp
foreach (var name in chestWants)
{
    var table = Find(name);
    if (table is null) continue;    // never written: skip it
    bag.Add(Roll(table));
}
return Ok;                          // even with nothing in the bag
```

"Ok, and nothing inside" looks just like an empty chest. The server did write down that it couldn't find the table, but as an ordinary information line among thousands of others.

## The fix

- I added the five tables. That needed no new server code.
- The line in the log became a warning that same day. It tells a missing table apart from a table that rolled nothing.
- A test now checks that every table always gives something. Two small tables that only add something extra to another one may come up empty.

The test only checks tables that exist. A table nobody has written isn't there to be checked. Somebody still has to open the chest, and then read the warning.

## What has been proved

The [fake player](/worklog/a-player-made-of-code) gets the key out of the chest and uses it. I haven't been back to the lesson since. When I was there, the door opened without any key, so an open door alone proves nothing. The next time has to show the key being used.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
