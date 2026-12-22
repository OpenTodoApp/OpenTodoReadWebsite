---
title: "I made a reader. OpenTodo stays a task manager."
summary: OpenTodo Read is a separate app for people who follow too much, me first. Why I made it, what it already does as a reader, and what is still missing.
publishedAt: 2026-12-22T17:05:00Z
author: raffaele
category: news
video: a-morning-in-five
---

First of all, don't worry: this is not a new feature of OpenTodo. I promised that OpenTodo would stay focused on what it is for, and it does. There is no feed hiding in your task list, and there won't be.

OpenTodo Read is a separate app. You install it on its own, and if you never do, nothing changes for you. If you use both, you can connect them. More on that below.

## My problem

I follow too much. Every time I opened my reader I found a full container. I felt overwhelmed, picked something more or less at random, and closed it.

And what I did read, I soon forgot. A week later I couldn't find it again.

I didn't need more to read. I wanted about five good things a day, the rest within reach in case I had time, and a place that remembers what I read.

## What it is

Read is first of all a reader. You follow sites, blogs and newsletters, you put them in folders, you search, you read. If you have an OPML file from another reader, it goes straight in. When a feed gives you only the first lines, Read gets the rest from the article's page and shows it in the same place.

**None of this needs an AI.** You can use Read every day and never connect one.

What is different is what happens when you open it. You don't start from everything. Once a day Read takes what came in and puts five articles in front, using plain signals: other sources of yours write about the same thing, it follows up something you kept, you open that source a lot, or it is just new. Each article says which. If a pick is wrong you say so, and it counts the next day.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-stays-a-task-manager/five-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-stays-a-task-manager/five-light.webp" width="1600" height="1092" loading="lazy" alt="Your five of today, each with a word on why it is there, and beside them how they were chosen from 29 articles, the next three in line and what is still to read" />
  </picture>
  <figcaption>Five out of 29, with the reasons. The articles in these pictures are made up, the app is real.</figcaption>
</figure>

After the five it tells you that you are done. If you have more time you can ask for five more. And if you want the full list, it is always there.

When an article is worth remembering, you keep it. The whole text stays on your server, with what you highlighted and your notes, even if the site takes it down. You can find it later without remembering the exact words.

Lately I am playing with an idea I called routes. You start from a question and put the articles you kept in a line, in the order that makes sense to you. Where one contradicts the others, the line bends ([here is an example](/learn/a-decision-that-takes-months/)). I don't know yet if other people will find it useful. I'd like to know.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-stays-a-task-manager/route-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-stays-a-task-manager/route-light.webp" width="1520" height="1200" loading="lazy" alt="A route called: Is a heat pump right for an old house? Three kept articles on a line that bends at the second one, and three more offered at the end" />
  </picture>
  <figcaption>A route: one question, three articles, and the point where the line bends.</figcaption>
</figure>

If you do want an AI, you bring your own key or a model on your own machine. It can write summaries, answer questions from your articles and help with the five. And everything is on an API, a command line and an MCP server, so you can also build your own thing on top.

The rest is as in OpenTodo: your server, one container, open source, no telemetry.

## If you use OpenTodo

You can link the two in Read's settings. You choose what goes across: the articles you put off for later, the five, what you keep, or only the ones you send by hand. They become tasks. Tick one in OpenTodo and it is read in Read, and the other way round.

It is off until you set it up, and you set it up in Read.

## It is early

This is an early project. The first version came out this week, 0.4 is out today, and things still move around from one version to the next.

If you are happy with a complete RSS app, Read will not replace it today. This is what you would miss:

- **Podcasts are basic.** You can follow one and play an episode, but Read doesn't remember where you stopped and has no queue.
- **It doesn't read articles aloud.**
- **A site needs a feed.** If a page has none, Read can't follow it.
- **Other reader apps can't connect to it.** It has its own API, not the ones they speak.
- **On a phone you use it from the browser.** There is an Android app, without a signed release for now, and no iPhone app.
- **It is for one person.** If two of you want it, you run two.

I use it with Docker. There are [templates for many other platforms](/run/install/), but most of them have not been tried on the real thing yet.

I still hope you'll try it. There is a [demo](https://demo-read.open-todo.app) if you just want a look, and this is all it takes on your own server:

```sh
docker run -d --name read --restart unless-stopped \
  -p 8082:8080 -v read:/data \
  ghcr.io/opentodoapp/opentodoread
```

Open port 8082 and type the setup code you find in `docker logs read`.

If you already run Read, make a backup before you update to 0.4 (`otr backup`). Saved articles move into the memory, and you can only go back with a backup from before. If you have scripts, `otr save` is now `otr keep`, and the MCP tool `save_articles` is now `keep_articles`.

Then tell me what doesn't work, on [Discord](https://discord.gg/mmSsuCRduD) or in the [issues on GitHub](https://github.com/OpenTodoApp/OpenTodoRead/issues). At this stage that helps me more than anything else.
