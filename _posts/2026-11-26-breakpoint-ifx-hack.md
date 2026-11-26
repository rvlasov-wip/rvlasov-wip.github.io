---
layout: post
title: "Breakpoint – winning iFX Hack Hong Kong"
category: build
summary: "A 3D representation of the AI chip and data centre supply chain. Designed for finance professionals who do not study STEM. Qualify in one day and re-build in 5. Two individual presentations. Won 1st prize."
---

Many people moving into banking can state Nvidia's multiple. Far fewer can say where the memory on an AI chip is produced or what will happen to a data centre rollout if there is a shortage of transformers. Two others and I aimed to enter finance and were unaware of these facts. Thus we created something to address this.

Breakpoint analyses and illustrates the physical nature of deep technology and the inter-relationships between elements. Users can investigate the various elements starting with a chip. Simply clicking reveals information about it including manufacturer and supply availability. Further levels allow investigation of racks, data centres and grid connectivity. Users can also manipulate AI demand and analyse which element becomes the limiting factor. 'Breakpoint' refers to the point at which this changes. With a +25% increase in demand, grid electricity is the initial limiting factor. Below ~+7.5%, the key element is transformers. This is our breakpoint.

## Hackathon

iFX Hack was held at HKU in October. Stage 1 was used as a qualifying round. Approximately 50 teams participated. Presentations were at 7pm after a 9am start. We won the round and the top 7 teams progressed. We then re-built our project over Sunday-Thursday ready for the final, which was held at iFX EXPO Asia where we again won 1st prize. Teams were self-formed and could be of up to 5 people.

I presented in both stages. Presentation times were 3 and 7 minutes respectively.

## Roles

- **Krish** (from my cloud computing course) – produced presentation material and undertook market analysis. Checked that the numbers in our presentation were correct.
- **Henry** (Krish's friend, studying maths at Warwick) – conducted quantitative analysis of the supply chain and scenario analysis.
- **Me** – developed the interface and 3D models for chip, rack and data centre.

As we all worked on different aspects of the project, this enabled us to complete it on time.

## Stack

- Next.js and React
- TypeScript
- Tailwind
- 3D visualisation using three.js (via React Three Fiber). Models were produced using Blender.
- A deterministic scenario analysis engine. Eight nodes exist within the supply chain (HBM, CoWoS packaging, accelerators, networks, grid, electricals, power/cooling and data centre delivery). Quantitative assumptions are labelled with a range. Identical input results in identical outputs. No LLMs were involved in quantitative analysis.
- There are 47 underpinning sources which have been labelled as empirical, forecast or derived.
- Vitest was used for testing. The website was static and published on Cloudflare Pages.

## What failed

Primarily, our presentation. Post-qualifying it became apparent we had not communicated who our product was aimed at. Although we understood our proposition as we were the target audience, those judging us only saw a 3D chip.

Secondly, our model. This was particularly disappointing as our quantitative work was central to the product. Around 3am we recognised that we did not truly understand how best to create our model. Initial versions contained structural issues. We had our model independently checked, amended it and then locked it ahead of the final. There are tests in place so that if locked files are altered, these tests will not pass. Subsequently our model improved significantly. However, I would not describe it as well-calibrated.

Also, I had to present the entire project by myself.

## Why we won

Generally, competing teams created trading algorithms or KYC products at this hackathon which are both solid concepts. However, judges had seen numerous examples of these. Our product was something we would have wanted to use. I believe this was communicated successfully during our presentation. As we had lived the issue, we understood it well.

## At the Expo

Our team presented on an open platform meaning members of the public were able to approach us. Post-event, organisers informed us that our project had attracted the most people in our section all day. Given the calibre of other projects, this meant a lot to us.

Most insightful comments were received from 2 IB professionals in Hong Kong. Neither worked in a tech analysis role but suggested that should they do so, they would utilise our software. Surprisingly, they argued that rather than providing users with a simplified summary, as we had done, our model should be as detailed as possible and allow users to select relevant areas for investigation. They felt people should not then be left to research further by themselves.

## Areas for improvement

Both the feedback we received and our 3am issue emphasise the importance of increasing detail. I would connect each underpinning source directly to our model. In addition, I would develop a simple model to sanity-check our more complex one. More time would also need to be invested in calibration. If people are to investigate detailed information then this must be robust.

This post has been slightly delayed. Currently the project is on hiatus due to exam period. It has been my most ambitious and also fairly practical project so we may well revive it in the new year and add further elements.

**Live demo:** [breakpoint-lv1.pages.dev](https://breakpoint-lv1.pages.dev)

*Please note that Breakpoint is analytical in nature and not investment advice.*
