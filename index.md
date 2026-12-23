---
title: "Muhammad Pirzada"
layout: home
redirect_from: /about/
bibtex: true
---

I'm a Postgraduate Doctoral Researcher in Computer Science at the University of Manchester, and a software engineer specialising in computer security.

My research combines **automated reasoning** with **large language models** to verify software. I build tools that let a bounded model checker verify programs with unbounded loops, and I'm an active contributor to the [ESBMC]({{ "/projects/" | relative_url }}) model checker.

## Research at a glance

{% include pipeline.html %}

## Research interests

<ul class="chips">
  <li>Software security and verification</li>
  <li>Formal methods</li>
  <li>Automated reasoning</li>
  <li>Bounded model checking</li>
  <li>Invariant synthesis</li>
  <li>SMT solving</li>
  <li>LLMs for verification</li>
  <li>Prompt engineering</li>
</ul>

## News

{% include news.html %}

## Featured publication

{% assign featured = site.data.publications | where: "featured", true | first | default: site.data.publications.first %}
{% include publication.html pub=featured compact=true %}

<p class="more"><a href="{{ "/publications/" | relative_url }}">All publications →</a></p>

## Toolbox

<ul class="chips">
  <li>ESBMC</li>
  <li>ESBMC ibmc</li>
  <li>Vampire</li>
  <li>Z3</li>
  <li>Boolector</li>
  <li>Python</li>
  <li>Java</li>
  <li>C</li>
  <li>C++</li>
</ul>

## Contact

I'm happy to talk about bounded model checking, invariant generation, prompt engineering, and LLMs for software verification. The best way to reach me is by [email](mailto:muhammad.pirzada@postgrad.manchester.ac.uk).
