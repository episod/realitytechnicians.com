---
title: Selected Tenstorrent work
description: Highlights from building for Tenstorrent's AI hardware — interactive education, model bring-ups, applied AI, demos, and the tools that keep it all running.
---

# Selected Tenstorrent work

As head of developer relations, these projects were one part of a wider effort: put Tenstorrent
hardware in front of individual developers, work with students and faculty, and build the
on-ramps that let someone take a model off the shelf and run it on the chip — with the deep,
low-level work already handled. That through-line runs through everything below: interactive
education, model bring-ups on Blackhole, applied AI that runs entirely on local machines, demos
that make the architecture legible, and the tools that keep it all running.

The full portfolio — every project, microsite, and Hugging Face package — lives at
[tsingletarytt.github.io](https://tsingletarytt.github.io).

## Highlights

Six of these, up close. Four of them move:

<div class="spotlight">

<div class="spotlight-card">
  <figure>
    <video src="../img/projects/tt-toplike.mp4" poster="../img/projects/tt-toplike.webp"
           autoplay loop muted playsinline preload="metadata"
           aria-label="Arcade mode: a starfield of Tensix cores, a Memory Castle panel and a memory-flow lane, all pulsing in colour across four Blackhole chips under load."></video>
    <figcaption>Arcade mode, four Blackhole chips under LLM inference. Hue tracks temperature, drifts with time, and offsets per core — so the grid shows a wave instead of flipping all at once.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://github.com/tenstorrent/tt-toplike">tt-toplike</a></h3>
    <p>Real-time hardware monitoring for Grayskull, Wormhole and Blackhole silicon — top(1) if it had been designed to be looked at. Every particle, star and colour shift maps to a real signal off the chip: power, die temperature, clock domains, DDR training state, ECC counters, PCIe throughput.</p>
    <p class="spotlight-links"><a href="https://github.com/tenstorrent/tt-toplike">Repository</a> · <a href="https://docs.tenstorrent.com/tt-toplike/">Docs</a></p>
  </div>
</div>

<div class="spotlight-card">
  <figure>
    <img src="../img/projects/tt-local-generator-animatediff.gif"
         alt="AnimateDiff finishing across four Blackhole chips and delivering the result, with the live hardware monitor.">
    <figcaption>AnimateDiff finishing across four Blackhole chips and delivering the result, with the live hardware monitor.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://github.com/tenstorrent/tt-local-generator">tt-local-generator</a></h3>
    <p>A desktop UI for generating video, images and generative art entirely on your own Tenstorrent hardware — Wan2.2 and SkyReels for text- and image-to-video, FLUX.1 and Z-Image for stills, AnimateDiff for looping GIFs, plus a local LLM that writes the imaginative prompts to feed them. Nothing leaves the box.</p>
    <p class="spotlight-links"><a href="https://github.com/tenstorrent/tt-local-generator">Repository</a> · <a href="https://docs.tenstorrent.com/tt-local-generator/">Docs</a></p>
  </div>
</div>

<div class="spotlight-card spotlight-card--square">
  <figure>
    <img src="../img/projects/tt-animatediff-mayan-temple.gif"
         alt="A Mayan temple, rendered as a looping animation.">
    <figcaption>A Mayan temple loop from Phase 2.5 of the bring-up: the hardware does the spatial denoising; the CPU does the inter-frame coordination.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://tenstorrent.com/developers/blog/generating-spooky-loops-with-animatediff-on-tenstorrent-blackhole">Generating Spooky Loops with AnimateDiff on Blackhole</a></h3>
    <p>The full story of bringing the venerable AnimateDiff to Blackhole — illusory wins, earnest experimentation, and the mistakes along the way. You don't need the newest, most clever model to make great loops.</p>
    <p class="spotlight-links"><a href="https://tenstorrent.com/developers/blog/generating-spooky-loops-with-animatediff-on-tenstorrent-blackhole">Read the post</a> · <a href="https://github.com/tenstorrent/tt-animatediff">Repository</a> · <a href="https://huggingface.co/spaces/episod/tt-animatediff-demo">Demo Space</a></p>
  </div>
</div>

<div class="spotlight-card">
  <figure>
    <img src="../img/projects/tt-awesome.webp" loading="lazy" decoding="async"
         alt="The tt-awesome site: a category sidebar, a search box over 151 entries, headline counts of 151 projects and 13 categories, and a grid of category cards each previewing an entry.">
    <figcaption>The directory itself — 151 entries, 13 categories, searchable, with a submit button that opens an issue template.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://github.com/tenstorrent/tt-awesome">tt-awesome</a></h3>
    <p>The community directory for the Tenstorrent ecosystem — over 150 projects, tools, models and papers across 13 categories. Entries are JSON files; the README and the site are both generated from them, and anyone can submit one through an issue template.</p>
    <p class="spotlight-links"><a href="https://github.com/tenstorrent/tt-awesome">Repository</a> · <a href="https://docs.tenstorrent.com/tt-awesome/">Docs</a></p>
  </div>
</div>

<div class="spotlight-card">
  <figure>
    <img src="../img/projects/tt-vscode-toolkit.webp" loading="lazy" decoding="async"
         alt="VS Code with the toolkit open: a lesson tree on the left, a particle-life lesson with code in the middle, its rendered output top-right, and simulation results in the terminal.">
    <figcaption>A lesson mid-run — tree of 53 on the left, the code, its output, and live device telemetry in the status bar.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://github.com/tenstorrent/tt-vscode-toolkit">tt-vscode-toolkit</a></h3>
    <p>A complete learning and development environment for Tenstorrent hardware, shipped on the VS Code Marketplace: 53 interactive lessons from hardware detection through custom training, click-to-run commands instead of copy-paste, live device telemetry in the status bar, and hardware auto-detection that tailors the guidance to whatever accelerator you actually have.</p>
    <p class="spotlight-links"><a href="https://github.com/tenstorrent/tt-vscode-toolkit">Repository</a> · <a href="https://docs.tenstorrent.com/tt-vscode-toolkit/">Docs</a></p>
  </div>
</div>

<div class="spotlight-card">
  <figure>
    <video src="../img/projects/tensixinet-kernels.mp4" poster="../img/projects/tensixinet-kernels.webp"
           autoplay loop muted playsinline preload="metadata"
           aria-label="The soundtrack made on four real chips: each chip runs its own gong, shimmer, drone ripple, AVDog and delay mix as TT-Lang kernels, with the run log colour-coded like the Ciat-Lonbarde jacks."></video>
    <figcaption>The microsite's hero loop, excerpted and muted here: the soundtrack made on four real chips, each running its own gong, shimmer, drone ripple, AVDog and delay mix as TT-Lang kernels. The site has it with sound.</figcaption>
  </figure>
  <div class="spotlight-body">
    <h3><a href="https://github.com/tsingletaryTT/tensixinet">tensixinet</a></h3>
    <p>Your Tenstorrent chips, playing in a band. Every chip reports its temperature, clock, power, current, and memory state, and tensixinet turns those readings into music: each chip joins a band of eleven synthesizers inspired by Ciat-Lonbarde instruments, and the band trades solos. Some voices run as TT-Lang kernels on the chips themselves.</p>
    <p class="spotlight-links"><a href="https://github.com/tsingletaryTT/tensixinet">Repository</a> · <a href="https://tsingletarytt.github.io/tensixinet/">Microsite</a> · <a href="https://huggingface.co/spaces/episod/tensixinet-demo">Play it on Hugging Face</a></p>
  </div>
</div>

</div>

## Interactive developer education

<div class="grid cards" markdown="1">

-   ### [ttsim-blackhole](https://github.com/tsingletaryTT/ttsim-blackhole)

    A public playground that runs real ttnn code against a simulated Tenstorrent Blackhole
    chip, with no Tenstorrent hardware anywhere in the container — type a kernel, pick a
    backend, and it streams back output from a real device driver talking to a virtual
    chip. The missing first step: anyone can try the actual API before they have the
    actual silicon.

    [Repository](https://github.com/tsingletaryTT/ttsim-blackhole) ·
    [Live playground](https://episod-ttsim-blackhole.hf.space)

</div>

## Model bring-ups on Blackhole

<div class="grid cards" markdown="1">

-   ### [tt-tnt](https://github.com/tsingletaryTT/tt-tnt)

    A small Llama-3-style language model built Tenstorrent-first — trained from random
    initialization on Blackhole hardware with ttml, packaged with tt-kernel, and served
    through the Tenstorrent vLLM plugin. The point isn't capability; it's showing end to
    end what a model designed for Tenstorrent from the first line looks like when it's
    trained, published, and served entirely on Tenstorrent tooling. Weights and the corpus
    recipe are public.

    [Repository](https://github.com/tsingletaryTT/tt-tnt) ·
    [Microsite](https://tsingletarytt.github.io/tt-tnt/) ·
    [Weights on Hugging Face](https://huggingface.co/episod/tt-tnt)

</div>

## Applied AI, on your own machine

<div class="grid cards" markdown="1">

-   ### [tt-arex2-agent](https://github.com/tsingletaryTT/tt-arex2-agent)

    A research lab page for a 27B agent model served on two Blackhole chips. The model is
    trained to work in loops: propose, measure, reflect, revise, with tools. The page runs
    the loop and shows every step — its reasoning, the tool it called, the result — with an
    evidence board that marks each claim in the answer as backed, computed or not backed.

    [Repository](https://github.com/tsingletaryTT/tt-arex2-agent) ·
    [Model package](https://huggingface.co/episod/arex-2-p300)

-   ### [tt-midi-maker](https://github.com/tsingletaryTT/tt-midi-maker)

    Multi-track MIDI generation from text prompts, running on Tenstorrent hardware. Exposes
    generation as a fully-featured MCP server — meaning any MCP-compatible client can
    compose music through it.

    [Repository](https://github.com/tsingletaryTT/tt-midi-maker) ·
    [Microsite](https://tsingletarytt.github.io/tt-midi-maker/)

</div>

## Demos & games

<div class="grid cards" markdown="1">

-   ### [tt-zork-and-more](https://github.com/tsingletaryTT/tt-zork-and-more)

    Zork I (and II, III, Hitchhiker's, Planetfall, Colossal Cave) running on a Blackhole
    accelerator across three hardware stages — culminating in a Z-machine kernel executing
    on the chip's RISC-V management cores. An optional remix layer has Llama-3.3-70B on
    Tensix rewrite every response as you play.

    [Repository](https://github.com/tsingletaryTT/tt-zork-and-more) ·
    [Microsite](https://tsingletarytt.github.io/tt-zork-and-more/)

-   ### [tt-bio-demo](https://github.com/tsingletaryTT/tt-bio-demo)

    A turnkey conference demo: watch a protein condense out of noise into its folded
    structure in real time, on the chips a few feet away. Four chips fold four molecules at
    once in a quad view, streaming the model's actual denoising trajectory a step at a
    time. Built to run unattended on a show floor all day.

    [Repository](https://github.com/tsingletaryTT/tt-bio-demo) ·
    [Microsite](https://tsingletarytt.github.io/tt-bio-demo/)

</div>

## Developer tools

<div class="grid cards" markdown="1">

-   ### [tt-orchard](https://github.com/tsingletaryTT/tt-orchard)

    A local-only agent harness that brings a new Hugging Face model up on Blackhole
    hardware and stops at a review bundle for a person to read. Every step goes into an
    append-only ledger, so a run can be paused, resumed, and recovered after a crash — and
    the agents doing the work are open-source models served on the same box.

    [Repository](https://github.com/tsingletaryTT/tt-orchard) ·
    [Microsite](https://tsingletarytt.github.io/tt-orchard/)

-   ### [tt-gozer](https://github.com/tsingletaryTT/tt-gozer)

    Cooperative chip leasing for Tenstorrent boxes, so several agents — Claude Code
    sessions, aider, shell scripts, cron jobs — can share one machine without corrupting
    each other's runs. A lease says who is using which chips and why; the kernel says
    whether that's actually true, and when the two disagree the kernel wins.

    [Repository](https://github.com/tsingletaryTT/tt-gozer) ·
    [Microsite](https://tsingletarytt.github.io/tt-gozer/)

</div>

---

*The complete catalog — every project, microsite, and Hugging Face package, plus the
writing archive — lives at
[tsingletarytt.github.io](https://tsingletarytt.github.io).*