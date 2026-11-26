---
layout: post
title: "Breakpoint: how we won iFX Hack Hong Kong"
category: build
summary: "A 3D supply-chain stress test for people in finance who don't come from STEM. One day to qualify, five days to rebuild, two solo pitches, first place."
---

Most people going into banking can tell you Nvidia's multiple. Very few can tell you where the memory on an AI chip is made, or what happens to a data-centre build-out when transformers run short. Our team was three people who wanted to work in finance and didn't know that either. So that's what we built.

**Breakpoint** is software for analysts who need to understand how deep tech is physically built and how the pieces depend on each other. You start at the chip, click any part to see what it is, who makes it and how tight supply is, then zoom out to the rack, the data centre and the grid connection. On the scenarios page you shock AI demand and watch which constraint binds first. The name comes from the threshold where the answer flips: at +25% demand, grid power is the first thing to break. Drop below roughly +7.5% and transformers take the top spot. That crossover is the breakpoint.

## The hackathon

In October, iFX Hack ran at HKU in two rounds. Round one was the qualifier: about 50 teams, 9am start, pitches at 7pm. The top 7 went through. We then had Sunday to Thursday to rebuild for the final at iFX EXPO Asia, where we took first place. Teams were self-picked, up to five people.

I pitched both rounds solo: 3 minutes in the qualifier, 7 in the final.

## Who did what

- **Krish** (from my cloud computing course): slides and go-to-market. He made sure the numbers in the pitch held up.
- **Henry** (Krish's friend, maths at Warwick): the maths behind the supply chain shocks and the scenario analysis.
- **Me**: the UI and the 3D models of the chip, rack and data centre.

We worked in three separate lanes, and that's the reason it came together in time.

## Stack

- Next.js and React, TypeScript, Tailwind
- three.js via React Three Fiber for the 3D scenes, with models built in Blender
- A deterministic scenario engine: ten linked nodes (HBM, CoWoS packaging, accelerators, networking, grid, electrical equipment, power/cooling, data-centre delivery), every assumption tagged with a range. Same inputs, same answer, and no LLM touches the numbers.
- 47 reviewed sources behind it, each tagged as empirical, forecast or derived
- Vitest for tests, deployed as a static site on Cloudflare Pages

## What broke

Two things.

The first was the pitch. After round one it was clear we hadn't explained who the product was for. The idea made sense to us because we *were* the user. A judge who hadn't sat in our heads only saw a 3D chip.

The second was the model, and that one hurt more, because accurate numbers were the whole selling point. Around 3am we realised we didn't really know how to build it properly. The first version had structural errors. We had it audited, fixed it, and froze it before the final, with tests that fail if anyone touches the frozen files. It got much better, but I wouldn't call it calibrated.

The other 3am problem was that I had to stand up alone and sell all of it.

## Why I think we won

It was a fintech hackathon, and most teams built trading algorithms or KYC tools. Those are good ideas, but the judges had seen plenty of them. Ours was a product we would have used ourselves, and I think that came through in the pitch. We knew the problem first-hand because we had it.

## At the Expo

We presented on an open stage where anyone could walk up. Afterwards the organisers told us ours had drawn the biggest crowd in that area all day. That meant more to me than it sounds, because the other projects there were strong.

The most useful feedback came from two people working in IB in Hong Kong. Neither was on a tech coverage team, but they said that if they moved to one, this is software they'd actually use. Their main point surprised me. We had built Breakpoint around a clean high-level overview, assuming finance people wanted the simple version. They said the opposite: put in as much detail as possible and let the user pick out what they need, rather than give them a neat summary and leave them to research the rest on their own.

## What I'd change

Their feedback and our 3am problem point the same way: go deeper rather than simpler. I'd connect every source directly to the model, build a simple model alongside it to sanity-check the numbers, and spend real time on calibration. If people are going to dig into the detail, the detail has to hold up.

This post is a few weeks late, and the project is on pause for exam season. It's the most ambitious thing I've built and one of the more useful ones, so we may well come back to it with more in the new year.

**Live demo:** [breakpoint-lv1.pages.dev](https://breakpoint-lv1.pages.dev)

*Breakpoint is a tool for researching exposure, not investment advice.*
