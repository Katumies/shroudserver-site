---
title: "Glossary"
description: "Words used on this site, in plain English."
displayed_sidebar: null
hide_table_of_contents: true
---

## About the server

**Adapter.** A piece that translates between two parts that should not know each other. See [The rules do not know the network](/ideas/rules-and-network).

**Admin page.** A page where I can read what has happened on the server. It [can only look](/ideas/the-admin-page).

**Content.** Everything that is not the program: what a chest holds, what a quest pays, what a recipe needs. [More about it](/ideas/content).

**Event.** One thing that happened, written down and never changed: "found 25 gold".

**Event sourcing.** Storing what happened and not only how things are now. A bank statement, not a balance. See [Everything leaves a trace](/ideas/everything-leaves-a-trace).

**Handler.** The piece of code that deals with one kind of request. When it is called, one says ["yay"](/history/commit-museum).

**Idempotency.** Asking twice changes nothing more than asking once.

**Marten and Wolverine.** Two open source libraries for .NET. Marten stores the history, and Wolverine brings each request to its handler. Animals of the same family, which is not an accident.

**PostgreSQL.** The database. Open source, older than most of my code, and more reliable.

**Projection.** The rule that turns the events into a summary of how things are now. See [The database](/ideas/the-database).

**Read model.** What a projection makes: the present, ready to be read.

**Request.** Something the game asks the server for.

**Room.** A place in the game with the players who are in it at the same time.

**Stream.** The history of one thing, such as an account or a chest.

## About testing

**Fake player.** A program that plays small scenes on my server so that I don't have to. It has [a story of its own](/worklog/a-player-made-of-code).

**Integration test.** A test that starts the whole server with a real database, and looks at what comes out.

**Real run.** A test with the game itself and not with the fake player, on my own server. Only this can move something to "seen in the game" on the [status page](/status).

**Red proof.** Breaking something on purpose, to see that the test notices.

## From the old days

**ENet.** An open source library that gets messages across the internet, and can make sure that all of them arrive, in order. I once made [a version of my own](/history/my-own-enet).

**Photon.** A commercial networking product that the game used until 2026. My server lived behind it for [two years](/history/the-photon-years).

**RabbitMQ.** A message queue: a post office for programs. I have moved in twice and moved out twice.

## About the code

**Commit.** One saved step in the history of the code, with a message about what was done. Some of mine are in [the museum](/history/commit-museum).

**Refactoring.** Changing how the code is arranged without changing what it does. Also a hobby.

**Tunkkaus.** Finnish. Forcing something to work without quite knowing why it now does. Common in the early years, and denied in the later ones.

## From the game

**Chaos client.** What players call the version of the game with the new network, first seen as a beta in August 2026. Its title screen says "Rebirth of Chaos", and the new servers are called Chaos too. See [the entry about it](/worklog/chaos).

**Tutorial areas.** The first areas of the game. Playing through them is [one of the next goals](/ideas/where-it-is-going).
