---
title: "Publications"
layout: page
bibtex: true
---

{% assign scholar = site.external | where: "title", "Google Scholar" | first %}
{% if scholar.url and scholar.url != "" %}<p class="more">Also listed on <a href="{{ scholar.url }}">Google Scholar</a>.</p>{% endif %}

{% assign by_year = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for group in by_year %}
## {{ group.name }}

{% for pub in group.items %}
{% include publication.html pub=pub %}
{% endfor %}
{% endfor %}
