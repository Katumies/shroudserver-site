---
title: "Three prototypes"
description: "2023 to 2025: a lot of folders, a few working answers, and the word refactoring."
sidebar_position: 4
hide_table_of_contents: true
---

Between August 2023 and May 2025 I built the server about three times. The commit messages count to three, and the borders are blurry, so take the split below as my best guess.

## The first: many small servers

The game talked to several servers, so I made several servers. In August 2023 the project had nine parts. By June 2024 it had more than twenty, with nearly the same layers repeated for each server. It was tidy on paper. In practice one small change meant opening the same folder in many places.

On 23 August, eleven days after the first commit, came "handlers are now called. yay". A message from the game reached the code that was meant for it. All five of those handlers threw `NotImplementedException` when they got there, but they were called.

Later it could answer the first few questions.

By 1 September 2023 the message was: "Still trying to figure out best way to express intent with domain usecases and services and etc.." Then nothing for half a year.

## The second: a queue in the middle

June 2024 brought the login, "almost working". In September came the message queue, which I have written about in [The Photon years](/history/the-photon-years). It lasted days as the main road.

## The third: one server

In October 2024 I went the other way. On 7 October one commit added 1,126 lines and removed 2,599. The many small servers began to melt into one.

This was the best of the three. It had a database, and tests that started the whole thing and looked in the database afterwards. "Huge progress", said the message, and it was true.

It also had too many layers for what it did. To answer one question from the game I had to write a request, a processor, a handler, a response and the registration for all of them. There was even a template that made the files for me.

## The end

On 23 May 2025: "prototype 3 done, this is not the way".

[That story continues here](/history/the-last-restart).
