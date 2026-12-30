---
title: Starting this site over
description: The old site was quiet for over a year. Here is what changed, and what you will find here from now on.
date: 2026-12-29T12:00:00Z
slug: starting-over
changes:
  - area: behind
    was: "The newest post was from October 2025."
    text: "This site was started over."
hide_table_of_contents: true
---

I opened this site for the first time in a long while and noticed that the newest post was from October 2025. There was a long break in the project too, but in the summer of 2026 it took off, and I hadn't written a word about it.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

## Why a fresh start

The old pages described a version of the project that no longer exists, and some were only a list of things I was going to write later. Fixing them would have taken longer than starting again, so I started again.

To fill the gap, the entries before this one were written afterwards, from notes and commits. They carry the date when things happened. The earlier years are under [History](/history).

## What is different

This site has a narrower focus. The game is alive, and it has an owner who works on it. I have no wish to make their work harder. So there are no downloads here, and no instructions for running or joining a server.

The server's code is private too. I write about what works, what doesn't, and what I learned.

## What stays the same

This is still a worklog. I write when something worth telling has happened, and I promise no dates. The [worklog](/worklog) is sorted by month, and each month by the same parts of the game as the [status page](/status): first what changed, then a link to the story. If you want the short version, Status shows what works today.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The problem

The site says what works in several places: the Status page, the worklog list, the front page, each entry and [How it is built](/ideas). Written by hand in each place, sooner or later two of them would disagree.

## One list

So what works is written in one file, as a list of rows. Those five places read it. An entry does not repeat what works. It names the rows it is about, at the top of its own file:

```yaml
changes:
  - area: travel
    was: "how it was before"
    text: "how it is after"
    rows: ["the Status row, word for word"]
```

- `was` and `text` tell what changed back then. They are never updated.
- `rows` is looked up in the list every time the site is built, so "Where it stands today" under an entry is never older than Status.
- Status marks each row as seen in the game, tested only, or missing. A line in the worklog gets the mark of its weakest row, so it never looks better than Status does.

## When they stop matching

An entry finds its row by the row's exact words. If I reword a row and forget an entry that names it, the build stops and says which row is missing. No site comes out until the two agree.

The price is that fixing a typo in a row means fixing it in the entries too. The build at least says where.

</TabItem>
</Tabs>
