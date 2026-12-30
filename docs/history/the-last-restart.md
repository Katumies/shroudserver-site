---
title: "The last restart"
description: "Summer 2025: throw away 2,820 lines, and find a shape that fits."
sidebar_position: 5
hide_table_of_contents: true
---

On 23 May 2025 I committed the third prototype with the message "prototype 3 done, this is not the way, starting over with wolverine and marten and simpler architecture".

On 7 June 2025 I deleted 2,820 lines and wrote 36.

## What went

Most of the old code was there to carry things to other code: a processor for each operation, ports, adapters, registrations. Wolverine finds the handler by itself, Marten stores the events, and all of that could go. The Entity Framework mappings went too.

## Two weeks later

On 21 June the first piece ran on the new base: one question from the game, one handler, a couple of events in the database. The next day I wrote it again, so that the handler became a plain function. It gets what it needs and returns what should happen. That is still what they look like.

I had read about event sourcing before. This was the first time it fit. In the older versions I had always been unsure where a thing belonged. Now there was one question to ask: what happened?

## The speed of a good shape

In the three weeks that followed, the server got further than any of the prototypes had:

| Day | What worked |
|---|---|
| 21 June 2025 | The first question answered |
| 28 June | Tests that start the whole server |
| 3 July | The first part done, "time to login" |
| 6 July | The login itself |
| 15 July | Answering is not enough any more |

That last row was a wall. The server could answer, but it had no way to say something on its own. The road past it was [my own ENet](/history/my-own-enet).

## Why this one stayed

I think it is because it is smaller. One program of my own, one database, two libraries. Photon still stood in front of it, but not for long. Everything that has been added since has been added to this, and what has been thrown away was thrown away one piece at a time.
