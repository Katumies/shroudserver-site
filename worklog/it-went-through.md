---
title: "It went through (it did not)"
description: "The friends list works. Whispers did not, whatever the screen said."
date: 2026-09-21T19:00:00Z
slug: it-went-through
changes:
  - area: together
    text: "You can add a friend, and the friend stays on the list."
    rows:
      - "Add a friend"
  - area: together
    text: "Block, unfriend and notes are built too."
    rows:
      - "Block and unfriend people, and write notes about friends"
  - area: together
    text: "Whispers are written, and set aside until there is a second player."
    rows:
      - "Whispers"
hide_table_of_contents: true
---

The friends list works. On 21 September I added a friend, logged out, came back, and the friend was still there.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

Not on the first try, though. I typed only the first name of my other character, got nowhere, and didn't think about it further. The friend request had never left the game.

I also sent whispers. On the screen they went out fine. On the server there was no message, only a question about a character that didn't exist. The game had split my text at the first space.

Whispers and the notice when a friend logs in are written, but they need a second player to try them with. In December they were set aside until there is one. Block, unfriend and notes are built too, and I haven't tried them in the game.

## Per character

Friends belong to the character and not to the account, so a new alt starts with an empty list and isn't on anybody else's. That was my call.

</TabItem>
<TabItem value="jargon" label="In jargon">

The whispers never got as far as my code, so this side is about the friends.

## What a friend add does

My server keeps a list for each character, as a stream of events. Adding a friend is one event on my list:

```csharp
record RelationChanged(string Other, Flags Status);    // friend, block or nothing
```

After that, both sides are told: me, and the other one if they are online. The notice says how each of us stands towards the other. To fill it in, the server has to read their list too.

## The trap

The event is not saved at the moment it is added. Everything is saved together, when the server has finished handling the whole request.

So the order is:

1. Add the "friend" event to my list. It is not saved yet.
2. Read their list, for the notice.
3. Send the notices.
4. Save.

If step 2 threw an error, step 4 would never happen. I would lose the friendship because a detail for a notice could not be read.

## The fix

An error from that read is caught and written to the log, and the server carries on:

```csharp
Append(me, new RelationChanged(them, Friend));    // not saved yet

Relation? theirs = null;
try   { theirs = await ReadList(them); }
catch { Log("sending without their side"); }   // the add must survive this

Push(me, them, theirs);         // theirs may be missing
```

The notice then goes out without their side of it. The friendship is saved.

One gap is still open. The notices don't wait for the save, so if the save itself failed, both sides would have heard about a friendship that isn't there.

## The proof

In the game: one stored event, and the friend was still on the list after a new login. The caught error itself has not been tested.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
