---
layout: single
title: ""
permalink: /
author_profile: true
classes: wide
---

<div class="academic-home">
  <section class="about-section" id="about" aria-labelledby="about-title">
    <h1 id="about-title">About</h1>
    <p>
      Hello! I am <strong>Wenpeng Mu (穆文鹏)</strong>, a Ph.D. student in
      Cyberspace Security at Shanghai Jiao Tong University. My research lies at
      the intersection of generative AI, multimedia security, and digital forensics.
    </p>
    <p>
      I focus on detecting and attributing AI-generated visual content, especially
      generalization to unseen generators and robustness under real-world
      transformations and transmission. My goal is to develop reliable and practical
      methods that make digital media more trustworthy.
    </p>

    <div class="research-focus" id="research" aria-label="Research interests">
      <p class="focus-label">Research interests</p>
      <ul>
        <li>AI-generated content forensics</li>
        <li>Detection and source attribution</li>
        <li>Robust and trustworthy AI</li>
      </ul>
    </div>
  </section>

  <section class="home-section" id="news" aria-labelledby="news-title">
    <div class="section-title-row">
      <h2 id="news-title">Recent News</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>
    <div class="news-list">
      {% for item in site.data.news %}
      <article class="news-item">
        <time>{{ item.date }}</time>
        <p>{{ item.text }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-section" id="publications" aria-labelledby="publications-title">
    <div class="section-title-row">
      <h2 id="publications-title">Selected Publications</h2>
      <span class="section-rule" aria-hidden="true"></span>
      <a class="all-publications" href="https://scholar.google.com/citations?user=4sEagR4AAAAJ&hl=en" target="_blank" rel="noopener">
        Full list on Google Scholar <span aria-hidden="true">↗</span>
      </a>
    </div>

    <div class="publication-list">
      {% for paper in site.data.publications %}
      <article class="publication-item">
        <div class="publication-venue">
          <span>{{ paper.venue }}</span>
          <time>{{ paper.year }}</time>
        </div>
        <div class="publication-content">
          <h3>
            {% if paper.paper_url %}
            <a href="{{ paper.paper_url }}" target="_blank" rel="noopener">{{ paper.title }}</a>
            {% else %}
            {{ paper.title }}
            {% endif %}
          </h3>
          <p class="authors">{{ paper.authors | replace: "Wenpeng Mu", "<strong>Wenpeng Mu</strong>" }}</p>
          {% if paper.paper_url or paper.code_url %}
          <div class="publication-actions">
            {% if paper.paper_url %}
            <a href="{{ paper.paper_url }}" target="_blank" rel="noopener">Paper</a>
            {% endif %}
            {% if paper.code_url %}
            <a href="{{ paper.code_url }}" target="_blank" rel="noopener">Code</a>
            {% endif %}
          </div>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-section" id="experience" aria-labelledby="experience-title">
    <div class="section-title-row">
      <h2 id="experience-title">Education</h2>
      <span class="section-rule" aria-hidden="true"></span>
    </div>
    <div class="education-list">
      <article class="education-item">
        <time>2024.09 — Present</time>
        <div>
          <h3>Shanghai Jiao Tong University</h3>
          <p>Ph.D. student in Cyberspace Security</p>
        </div>
        <span class="education-place">Shanghai, China</span>
      </article>
      <article class="education-item">
        <time>2020.09 — 2024.06</time>
        <div>
          <h3>Nanjing University of Information Science and Technology</h3>
          <p>Bachelor's degree</p>
        </div>
        <span class="education-place">Nanjing, China</span>
      </article>
    </div>
  </section>

  <section class="contact-section" id="contact" aria-labelledby="contact-title">
    <div>
      <p class="contact-label">Contact</p>
      <h2 id="contact-title">Open to academic discussion and collaboration.</h2>
    </div>
    <a href="mailto:wpmu@sjtu.edu.cn">wpmu@sjtu.edu.cn <span aria-hidden="true">↗</span></a>
  </section>
</div>
