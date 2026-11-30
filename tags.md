---
layout: page
title: Tags
permalink: /tags/
---

{% assign tags = site.posts | map: 'tags' | join: ',' | split: ',' | uniq | sort %}
{% for tag in tags %}
<section class="tag-group" id="{{ tag | slugify }}">
  <h2>#{{ tag }}</h2>
  {% for post in site.posts %}{% if post.tags contains tag %}{% include post-card.html post=post %}{% endif %}{% endfor %}
</section>
{% endfor %}
