---
title: "Tests that tested nothing"
description: "Green tests that checked nothing, and checks that never ran."
date: 2026-07-31T19:00:00Z
slug: tests-that-tested-nothing
changes:
  - area: behind
    was: "1,870 fast tests, all green. About 330 of them checked nothing useful."
    text: "Fewer tests, and they covered more."
hide_table_of_contents: true
---

At the end of July I found out that a good part of my testing did nothing. If you came for the game, this one can be skipped.

{/* truncate */}

<Tabs groupId="told" queryString>
<TabItem value="english" label="In English" default>

A test does something on the server and checks that the right thing happened. Green means that it did.

## 1,870 fast tests, all green

That was the count at the end of July. When they were read through, about 330 turned out to check nothing useful. 54 of them reported success on their first line. After the cleanup, with some new ones written in the same go, there were 1,604. They covered more of the code than all of them had before.

## Checks that never ran

Every change was also supposed to be checked on GitHub automatically, and the task for that was marked as done. The checks had run zero times. They had never been uploaded. On 31 July they ran for the first time.

</TabItem>
<TabItem value="jargon" label="In jargon">

## What was wrong

One test was meant to check a rule that concerns only some of the messages the server handles. It still ran once for every message, 68 times. Simplified:

```csharp
[TestCaseSource(nameof(EveryMessage))]      // 68 cases
public void FollowsTheRule(Case c)
{
    if (!c.RuleApplies) Assert.Pass();      // 54 of them stop here, as "passed"
    Assert.That(FollowsRule(c));
}
```

In 54 cases the test had nothing to check, so it said "passed" on its first line and stopped. The other 14 were checked properly.

## Why nobody saw it

The test report shows a passed case the same way whether it checked something or not. 54 of the green ticks were these, among 1,870 that all looked alike.

## The fix

Now it is one test. It first picks the cases the rule is about, then checks only those:

```csharp
[Test]
public void TheOnesItConcerns_FollowTheRule()
{
    var concerned = EveryMessage().Where(c => c.RuleApplies);
    Assert.That(concerned, Is.Not.Empty);   // checking an empty list would pass too
    Assert.That(concerned.All(FollowsRule));
}
```

The `Is.Not.Empty` line makes sure there is something to check. If the list ever came out empty, the test would be green again without checking anything.

## The result

Other tests were cleaned the same way. The largest group was about 250 cases that only checked that our own recorded test files are intact. They became four loops that still check every file.

| | Before | After |
|---|---|---|
| Passed cases | 1,870 | 1,604 |
| Share of the server's code that the tests run | 67.2% | 79.6% |

Some new tests were written in the same job. The server's own code did not change, so both percentages are counted over the same lines.

</TabItem>
</Tabs>

*Written at the end of December 2026, from notes and logs.*
