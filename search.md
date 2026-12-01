---
layout: page
title: Search
permalink: /search/
---

<form class="search-form" role="search">
  <label for="search-input">Search reports</label>
  <input id="search-input" type="search" autocomplete="off" placeholder="query...">
</form>
<div id="search-results" aria-live="polite"></div>
<script src="{{ '/assets/js/search.js' | relative_url }}"></script>
