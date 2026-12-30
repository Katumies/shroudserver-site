---
title: "Before the first commit"
description: "Experiments, a winter with Java, and a server that said Hello World."
sidebar_position: 2
hide_table_of_contents: true
---

The oldest folders have no version history. What is left is the files and their dates, so some of this is detective work.

## September 2022: does it even start?

The game used Photon for its networking at the time. Photon is a commercial product with a server you can run yourself, so that is where I started. Over a few days in September 2022 I made three small test projects. All they had to do was start up and notice that somebody was there.

One of the three did not use Photon at all. It used ENet, an open source network library. It took me three years to finish that thought.

## A queue, for the first time

In November 2022 I wrote a test program that sent a hundred messages through RabbitMQ to nobody in particular. Remember this one. It comes back.

## The Java winter

Then the server was written in Java. In the last days of November 2022 I set up a project with Spring Boot 3, which was only a few days old.

It was very tidy. There was a module for the domain, one for the application, one for the infrastructure, one for the REST adapter, and then the common versions of most of those. It came to 61 Java files. They knew the names of a handful of the first questions the game asks. The answer to the first one was `null`.

One part of it I still like. The **data recorder** was a small service of its own, with its own database. Its only job was to write down what was said during development, so that tests could use it later. The idea came back in 2026: record first, then test against the recording.

Next to the project, from January 2023, is a folder called `harjoitus`. That is Finnish for "practice".

## Spring 2023: back to .NET

In March 2023 I started a new solution, in .NET this time, and in April it got a folder called `Enet-Photon-Server`. The idea was to manage without Photon's own server.

The code in that folder opens a socket and prints "Hello, World!". Next to it is a small ENet server that can tell when somebody connects. That is as far as it got. It was the second time I had the right idea, and the second time I put it down again.
