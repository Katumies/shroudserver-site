---
title: "The gold that stayed on the body"
description: "I looted all of the gold and received none of it."
date: 2026-12-16T20:00:00Z
slug: the-gold-that-stayed
changes:
  - area: items
    was: "Looted gold stayed on the body."
    text: "Looted gold goes to your purse and stays there."
    rows:
      - "Looted gold goes to the purse and stays there"
hide_table_of_contents: true
---

On 16 December I looted three dead townspeople in Battle of Solace Bridge. I had 10,000 gold before and 10,000 gold after.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

The chat window did mention it:

```text
Some items could not be moved. Your inventory has been refreshed from the server.
```

The part of the server that pays looted gold had never been written. There was a placeholder that said no every time.

It was fixed the same day:

```text
You picked up 6 gold.
You picked up 4 gold.
You picked up 3 gold.
```

I was at 9,900 by then. That became 9,913, and it was still 9,913 after a new login. I watched that number for longer than I would like to admit.

Gold is per account here, so your alts share it. At the end of December, sharing looted gold with a party didn't work: the server refused it.

</TabItem>
<TabItem value="jargon" label="In jargon">

## The bug

Nobody had written the code that pays looted gold. There was only a placeholder, and it gave the game the same answer every time:

```csharp
return (NotFound, gold: 0);
```

The game got a "not found", put the gold back on the body and carried on. For the server that was a normal answer, so there was no error in the log.

## The danger

Paying gold sounds simple: add it to the account, remove it from the body. The hard part is doing it only once.

Say the same request arrives twice at the same moment:

1. Request A looks at the body. The gold is there.
2. Request B looks at the body. The gold is still there.
3. A pays.
4. B pays too.

Now one pile of gold has been paid twice. The numbering in [Sixteen lost memories](/worklog/sixteen-lost-memories) doesn't help here. It refuses two writes that land at the same moment, but payments to an account take turns, so each gets a number of its own.

## The fix

```csharp
Lock(body);                   // B has to wait here until A is done
var pile = FindGold(body);    // look only after the lock
if (pile is null) return NotFound;

Pay(account, pile);
RemoveFrom(body, pile);
Commit();                     // both changes are saved, or neither
```

The lock makes B wait. When its turn comes, A has already taken the gold, so B finds nothing and gets a "not found". Unlike the old one, this "not found" is true.

The commit saves both changes together. If something fails halfway, the gold is still on the body and nothing has been paid.

## The test

The test sends the same request eight times at once, for a pile of 7 gold. It was also run with the lock taken out, to see that it really catches the bug.

| | Paid | Gold received |
|---|---|---|
| Without the lock | 8 of 8 | 56 |
| With the lock | 1 of 8 | 7 |

Sending the requests one after another would not find this bug, because then the first one is always finished before the second one looks. The test also needs a real database, since the lock is in the database.

## In the game

Later the same day I looted two more bodies: 6 gold from the first, 4 and 3 from the second. Each took the server less than 30 milliseconds.

My account was at 9,900 by then, and went to 9,913. Then I logged out and in again, to see the number the server had really saved. It was still 9,913.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
