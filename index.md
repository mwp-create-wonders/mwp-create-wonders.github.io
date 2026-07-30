---
layout: single
title: ""
permalink: /
author_profile: true
classes: wide
---

<div class="academic-home">
  <section class="hero-panel" id="about" aria-labelledby="about-title">
    <p class="eyebrow">AI · Multimedia Security · Digital Forensics</p>
    <h1 id="about-title">Making digital media<br><span>more trustworthy.</span></h1>
    <p class="hero-lead">
      I am a Ph.D. student in Cyberspace Security at Shanghai Jiao Tong University,
      working at the intersection of generative AI and multimedia security.
    </p>
    <p>
      My research focuses on detecting and attributing AI-generated visual content,
      with particular interests in generalization to unseen generators and robustness
      under real-world transformations and transmission.
    </p>
    <div class="hero-actions">
      <a class="home-button home-button--primary" href="#publications">
        View publications <span aria-hidden="true">↓</span>
      </a>
      <a class="home-button" href="mailto:wpmu@sjtu.edu.cn">
        Get in touch <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>

  <section class="home-section research-section" id="research" aria-labelledby="research-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Research</p>
        <h2 id="research-title">What I work on</h2>
      </div>
      <p>Reliable and practical methods for trustworthy digital media.</p>
    </div>
    <div class="research-grid">
      <article class="research-card">
        <span class="card-index">01</span>
        <h3>Content Forensics</h3>
        <p>Detecting synthetic images and videos across rapidly evolving generative models.</p>
      </article>
      <article class="research-card">
        <span class="card-index">02</span>
        <h3>Detection &amp; Attribution</h3>
        <p>Tracing generated content back to its source while remaining effective on unseen generators.</p>
      </article>
      <article class="research-card">
        <span class="card-index">03</span>
        <h3>Robust &amp; Trustworthy AI</h3>
        <p>Building forensic systems that withstand compression, transmission, and real-world editing.</p>
      </article>
    </div>
  </section>

  <section class="home-section" id="news" aria-labelledby="news-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Updates</p>
        <h2 id="news-title">Recent news</h2>
      </div>
    </div>
    <div class="news-timeline">
      {% for item in site.data.news %}
      <article class="news-item">
        <time>{{ item.date }}</time>
        <span class="news-marker" aria-hidden="true"></span>
        <p>{{ item.text }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-section" id="publications" aria-labelledby="publications-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Selected work</p>
        <h2 id="publications-title">Publications</h2>
      </div>
      <a class="section-link" href="https://scholar.google.com/citations?user=4sEagR4AAAAJ&hl=en" target="_blank" rel="noopener">
        Google Scholar <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div class="publication-list">
      {% for paper in site.data.publications %}
      <article class="publication-card">
        <div class="publication-meta">
          <span class="venue">{{ paper.venue }}</span>
          <span>{{ paper.year }}</span>
        </div>
        <div class="publication-body">
          <h3>
            {% if paper.paper_url %}
            <a href="{{ paper.paper_url }}" target="_blank" rel="noopener">{{ paper.title }}</a>
            {% else %}
            {{ paper.title }}
            {% endif %}
          </h3>
          <p class="authors">{{ paper.authors | replace: "Wenpeng Mu", "<strong>Wenpeng Mu</strong>" }}</p>
          {% if paper.paper_url or paper.code_url %}
          <div class="publication-links">
            {% if paper.paper_url %}
            <a href="{{ paper.paper_url }}" target="_blank" rel="noopener">Paper <span aria-hidden="true">↗</span></a>
            {% endif %}
            {% if paper.code_url %}
            <a href="{{ paper.code_url }}" target="_blank" rel="noopener">Code <span aria-hidden="true">↗</span></a>
            {% endif %}
          </div>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-section" id="experience" aria-labelledby="experience-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Background</p>
        <h2 id="experience-title">Education</h2>
      </div>
    </div>
    <div class="education-list">
      <article class="education-item">
        <time>2024 — Present</time>
        <div>
          <h3>Ph.D. in Cyberspace Security</h3>
          <p>Shanghai Jiao Tong University</p>
        </div>
        <span class="education-place">Shanghai</span>
      </article>
      <article class="education-item">
        <time>2020 — 2024</time>
        <div>
          <h3>Bachelor's Degree</h3>
          <p>Nanjing University of Information Science and Technology</p>
        </div>
        <span class="education-place">Nanjing</span>
      </article>
    </div>
  </section>

  <section class="contact-panel" id="contact" aria-labelledby="contact-title">
    <p class="section-kicker">Contact</p>
    <h2 id="contact-title">Let’s discuss research.</h2>
    <p>I welcome academic discussions, potential collaborations, and exchanges about trustworthy digital media.</p>
    <a href="mailto:wpmu@sjtu.edu.cn">wpmu@sjtu.edu.cn <span aria-hidden="true">↗</span></a>
  </section>
</div>
