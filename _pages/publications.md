---
layout: lab
permalink: /publications/
title: Publications
description: Selected conference papers, journal articles, and preprints from HiACE Lab at Texas Tech University.
nav: true
nav_order: 3
---

<section class="shell inner publications">
  <header class="page-head">
    <h1>Publications</h1>
    <div class="search-tools">
      <label class="paper-query">
        <svg><use href="#search"/></svg>
        <input type="search" placeholder="Search papers" title="Search title, author, or venue" aria-label="Search title, author, or venue" autocomplete="off">
      </label>
      <select aria-label="Publication year"><option value="">All years</option></select>
    </div>
  </header>
  <div class="paper-options">
    <div class="filters" role="group" aria-label="Publication type">
      <button data-type="all" aria-pressed="true">All</button>
      <button data-type="conference" aria-pressed="false">Conferences</button>
      <button data-type="journal" aria-pressed="false">Journals</button>
      <button data-type="preprint" aria-pressed="false">Preprints</button>
    </div>
    <span role="status" class="paper-count"></span>
  </div>
  <div class="papers">
    {% bibliography --template lab-paper --query @*[selected=true] %}
  </div>
  <div class="empty" hidden>
    <h2>No matching publications</h2>
    <button class="more">Clear filters <svg><use href="#arrow"/></svg></button>
  </div>
</section>
