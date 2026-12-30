---
title: "The Photon years"
description: "A commercial server in front, my server behind it, and a bridge I was not proud of."
sidebar_position: 3
hide_table_of_contents: true
---

From August 2023 to the autumn of 2025 a real Photon server stood between the game and my code.

## The landlord

The Photon server kit is made for .NET Framework 4.8, the old Windows version of .NET. For the first year my server simply lived inside it, and was as old as its landlord.

In September 2024 I wanted to move to modern .NET. The two cannot live in the same program, so there had to be a bridge.

## The queue returns

The first bridge was a queue. RabbitMQ was back, between the two halves. The commit from 25 September says: "this commit looks bad, but it saves functioning environment".

Two days later it worked as a proof of concept. Three days after that I was already building the next bridge.

## The slimy one

This one used HTTP. Photon received a message, packed it, and sent it to my server as if it were a web page. My server answered, and the answer went back the same way. In an older post, on the site before this one, I called it "slimy" and "disgusting", and I stand by that.

It stayed for a year. The disgusting ones always do.

## What it was good for

It would be easy to call these years wasted. They were not:

- The game had something real to talk to, so I could learn one question and one answer at a time.
- The game rules and the network ended up in separate programs, because in the end they had to. [That split](/ideas/rules-and-network) is still there, now by choice.
- In July 2025 the login worked, and then I found out what it could not do. The bridge could only answer. It could not start a conversation.

That last one was the beginning of the end for the bridge.
