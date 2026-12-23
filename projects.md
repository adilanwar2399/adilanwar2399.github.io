---
title: "Projects"
layout: page
---

Software I build and contribute to.

<div class="cards">
  {%- for p in site.data.projects %}
  <div class="card project">
    <div class="card-head"><h2>{{ p.name }}</h2><span class="tag">{{ p.role }}</span></div>
    <p>{{ p.description }}</p>
    <ul class="chips small">
      {%- for t in p.tags %}<li>{{ t }}</li>{% endfor -%}
    </ul>
    <p class="card-links">
      {%- for l in p.links %}
      <span class="button{% unless forloop.first %} ghost{% endunless %}"><a href="{{ l.url }}">{{ l.title }}</a></span>
      {%- endfor %}
    </p>
  </div>
  {%- endfor %}
</div>
