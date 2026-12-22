---
layout: academic
permalink: /
news_limit: 4
---

<section class="profile" id="about" aria-labelledby="profile-title">
  <div class="identity">
    <h1 id="profile-title">{{ site.name }} <span lang="zh-Hans">{{ site.author.name_zh }}</span></h1>
    <p class="role">Ph.D. Student in Cyberspace Security</p>
    <p class="affiliation">Shanghai Jiao Tong University <span>{{ site.author.location }}</span></p>
  </div>
  <img class="portrait" src="{{ site.author.avatar | relative_url }}" width="1200" height="800" alt="{{ site.author.name | escape }}" fetchpriority="high">
  <p class="bio" id="research">
    My research lies at the intersection of generative AI, multimedia security, and digital forensics.
    I focus on <strong>detecting and attributing AI-generated visual content</strong>, especially
    generalization to unseen generators and robustness under real-world transformations and
    transmission. My goal is to develop reliable and practical methods that make digital media
    more trustworthy.
  </p>
  <ul class="profile-links" aria-label="Contact and academic profiles">
    <li><a href="mailto:{{ site.author.email }}">{% include icon.html name="email" %}{{ site.author.email }}</a></li>
    {% for link in site.author.links %}
    <li>
      <a href="{{ link.url | escape }}" rel="me noopener" target="_blank">
        {% if link.symbol %}{% include icon.html name=link.symbol %}{% endif %}{{ link.label | escape }}
      </a>
    </li>
    {% endfor %}
  </ul>
</section>

<section id="news" aria-labelledby="news-title">
  <div class="heading">
    <h2 id="news-title">Recent News</h2>
    {% if site.data.news.size > page.news_limit %}
    <button class="news-toggle" type="button" aria-controls="news-list" aria-expanded="true" data-limit="{{ page.news_limit }}" hidden>
      <span class="more">Show all ({{ site.data.news.size }})</span><span class="less">Show less</span>
      {% include icon.html name="chevron" %}
    </button>
    {% endif %}
  </div>
  <ul id="news-list" class="news-list">
    {% for item in site.data.news %}
    {% assign month = item.date | replace: ".", "-" %}
    <li class="news-item">
      <time datetime="{{ month }}">{{ month | append: "-01" | date: "%b %Y" }}</time>
      <p>{{ item.text | remove_first: "🎉 " | escape }}</p>
    </li>
    {% endfor %}
  </ul>
</section>

<section id="publications" aria-labelledby="publications-title">
  <div class="heading">
    <h2 id="publications-title">Selected Publications</h2>
    {% assign scholar = site.author.links | where: "label", "Google Scholar" | first %}
    {% if scholar %}
    <a class="scholar" href="{{ scholar.url | escape }}" target="_blank" rel="noopener">
      <span><span class="full-list">Full list on </span>Google Scholar</span>{% include icon.html name="arrow" %}
    </a>
    {% endif %}
  </div>
  {% for paper in site.data.publications %}
  <article class="publication-item">
    <div class="venue"><span>{{ paper.venue | escape }}</span> <time>{{ paper.year }}</time></div>
    <div>
      <h3>
        {% if paper.paper_url %}
        <a href="{{ paper.paper_url | escape }}" target="_blank" rel="noopener">{{ paper.title | escape }}</a>
        {% else %}
        {{ paper.title | escape }}
        {% endif %}
      </h3>
      <p class="authors">{{ paper.authors | escape | replace: "Wenpeng Mu", "<strong>Wenpeng Mu</strong>" }}</p>
      {% if paper.paper_url or paper.code_url %}
      <div class="resources">
        {% if paper.paper_url %}
        <a href="{{ paper.paper_url | escape }}" target="_blank" rel="noopener" aria-label="Paper: {{ paper.title | escape }}">{% include icon.html name="paper" %}Paper</a>
        {% endif %}
        {% if paper.code_url %}
        <a href="{{ paper.code_url | escape }}" target="_blank" rel="noopener" aria-label="Code: {{ paper.title | escape }}">{% include icon.html name="code" %}Code</a>
        {% endif %}
      </div>
      {% endif %}
    </div>
  </article>
  {% endfor %}
</section>

<section id="experience" aria-labelledby="education-title">
  <div class="heading"><h2 id="education-title">Education</h2></div>
  <div class="education-item">
    <div>
      <h3>Shanghai Jiao Tong University</h3>
      <p>Ph.D. student in Cyberspace Security <span>Shanghai, China</span></p>
    </div>
    <p class="period"><time datetime="2024-09">Sep 2024</time> – Present</p>
  </div>
  <div class="education-item">
    <div>
      <h3>Nanjing University of Information Science and Technology</h3>
      <p>Bachelor's degree <span>Nanjing, China</span></p>
    </div>
    <p class="period"><time datetime="2020-09">Sep 2020</time> – <time datetime="2024-06">Jun 2024</time></p>
  </div>
</section>

<section id="contact" aria-labelledby="contact-title">
  <div class="heading"><h2 id="contact-title">Contact</h2></div>
  <p>Open to academic discussion and collaboration. <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>
</section>
