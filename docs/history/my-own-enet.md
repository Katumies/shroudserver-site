---
title: "My own ENet"
description: "Instead of building a better bridge, I took an open source network library and changed it."
sidebar_position: 6
hide_table_of_contents: true
---

In July 2025 my server needed to say something without being asked, and [the bridge](/history/the-photon-years) could only answer. I had two choices. I could build a better bridge to a server kit from another era, or I could get rid of the server kit.

## Why ENet

ENet is an open source library that makes sure that messages sent over the internet arrive, and arrive in order. It didn't do everything I needed, so I changed it.

## Third time lucky

I added a first ENet library the same evening that I hit the wall. It did not last. By October I had also tried to write the thing myself. That did not last either.

On 7 October 2025 I added a version written in C#, and that one stayed. The commit message is in Finnish and has a typo in the name of the library.

## Surgery

I changed a good part of it. It was slow work, with a lot of staring at numbers.

It took under two weeks to get the game to connect to it. What I wrote about that day shows one log line, and remarks that it does not seem like a big deal after all that hassle.

The Photon server was gone. So was the road to my own server, because it had gone through Photon. That was built again the next summer.

## Then nothing

The last commit of that autumn is from 23 October 2025. The next one is from June 2026: "started coding again after long time".

There was no crisis. There is a job, there are kids, and winter in Finland is long. Hobby projects are allowed to sleep.

## What happened to it

It served until August 2026. By then it had carried the first character into the world.

It also had one last lesson in it. In August there were four separate tasks about things that were too big to send, each with a clever way around the problem. I asked if this was simply about my library not being able to send a message in pieces. It was.

When the game moved to another network library, mine retired. It is still in the project, it still compiles, and its tests still pass. I have not had the heart to delete it.
