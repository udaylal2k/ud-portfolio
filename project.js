const projects = {
  fin: {
    name: 'fin.',
    category: 'Product concept, branding and packaging',
    title: 'A gym towel that stays off the floor',
    intro: 'Gym towels slip off benches between sets. fin. fixes that with a built-in magnetic anchor, packaged in a shark-fin box and paired with a reusable door-hanger tag.',
    meta: [
      ['Role', 'Product idea, naming and packaging'],
      ['Scope', 'Identity, box structure, hang-tag and bundles'],
      ['Format', 'Brand presentation deck']
    ],
    visual: `
      <div class="fin-layout">
        <div class="fin-lead-frame" data-zoom="fin-canva-page-20.jpg" data-caption="fin. shark-fin box structure and hang-tag presentation">
          <img src="fin-canva-page-20.jpg" alt="fin. packaging box, folded towel and hang-tag presentation">
        </div>
        <div class="case-gallery-2">
          <div class="case-frame case-frame--slide" data-zoom="fin-canva-page-19.jpg" data-caption="fin. magnetic towel and duffel bag concepts">
            <img src="fin-canva-page-19.jpg" alt="fin. magnetic gym towel and fitness bag product concepts">
          </div>
          <div class="case-frame case-frame--slide" data-zoom="fin-canva-page-11.jpg" data-caption="fin. logo and colour pairings">
            <img src="fin-canva-page-11.jpg" alt="fin. logo across six colour pairings">
          </div>
        </div>
        <div class="case-gallery-3">
          <div class="case-frame case-frame--slide" data-zoom="fin-canva-page-8.jpg" data-caption="Logo proportion grid">
            <img src="fin-canva-page-8.jpg" alt="fin. logo proportion grid">
          </div>
          <div class="case-frame case-frame--slide" data-zoom="fin-canva-page-2.jpg" data-caption="Brand origin and product focus">
            <img src="fin-canva-page-2.jpg" alt="fin. brand story slide">
          </div>
          <div class="case-frame case-frame--slide" data-zoom="fin-canva-page-4.jpg" data-caption="Care-giver brand archetype and positioning">
            <img src="fin-canva-page-4.jpg" alt="fin. brand positioning slide">
          </div>
        </div>
      </div>`,
    sections: [
      ['One clear fix', 'A magnetic anchor lets the towel stick to metal racks and machines instead of touching the gym floor. The whole brand grows out of that single practical detail.'],
      ['Built for the shelf', 'The triangular shark-fin box stands out next to standard folded towels. A door-hanger hang-tag repeats the visual language from shelf to locker room.'],
      ['Bundle logic', 'Instead of discounting single towels, the line pairs towels with charcoal-filtered gym bags to raise order value naturally.']
    ],
    links: [
      ['Open full Canva deck', 'https://www.canva.com/design/DAG53PZ3JOk/OrSKyiNDostGYaQxxbcbzw/edit']
    ]
  },

  khel: {
    name: 'Khel',
    category: 'Product concept and cultural packaging',
    title: 'A wooden play world rooted in Indian states',
    intro: 'Khel turns regional Indian architecture, clothing and folklore into collectible wooden toy sets. The first edition, Rajasthan, builds a palace and characters children can arrange their own way.',
    meta: [
      ['Role', 'Concept, state system and box direction'],
      ['Edition 01', 'Rajasthan Collection'],
      ['Format', 'Product and packaging mockups']
    ],
    visual: `
      <div class="case-gallery-2">
        <div class="case-frame case-frame--square" data-zoom="khel-palace.png" data-caption="Khel Rajasthan wooden palace set with figures and camel">
          <img src="khel-palace.png" alt="Pastel wooden palace toy set with painted domes, arches, figures and camel">
        </div>
        <div class="case-frame case-frame--square" data-zoom="khel-box.png" data-caption="Khel Rajasthan Collection packaging box">
          <img src="khel-box.png" alt="Khel Rajasthan Collection box showing contents and illustrated characters">
        </div>
      </div>`,
    sections: [
      ['Rajasthan in pieces', 'Domes, arches, sandstone tones and folk figures become solid wooden blocks. Nothing dictates one fixed story, so children build and rearrange freely.'],
      ['Designed to collect', 'Each state gets its own palette, monument and characters while keeping the same box system. Families can add new regions without every set feeling identical.'],
      ['Packaging that explains play', 'The box lists folk figures, monuments, animals and open-ended storytelling right on the side panel so parents see what is inside at a glance.']
    ],
    links: []
  },

  thinktree: {
    name: 'ThinkTree OS',
    category: 'Internal product · Think Tree Media',
    title: 'One screen to see how the whole agency runs',
    intro: 'Built during my internship at Think Tree Media, ThinkTree OS turns the team tracking sheet into a clean founder dashboard covering weekly workload, project volume and missing updates.',
    meta: [
      ['Role', 'Product design, workflow logic and build'],
      ['Captured week', '33 people, 602 tasks, 40 projects'],
      ['Client', 'Think Tree Media']
    ],
    visual: `
      <div class="case-frame case-frame--wide" data-zoom="thinktree-overview.png" data-caption="ThinkTree OS Founder Work Dashboard overview">
        <img src="thinktree-overview.png" alt="ThinkTree OS founder dashboard showing 33 people, 602 tasks across 40 projects and weekly brief">
      </div>`,
    sections: [
      ['Weekly pulse at a glance', 'The overview pulls total logged tasks, completion counts, active team members and busiest projects into one readable screen. In the captured week, 33 people logged 602 tasks across 40 projects.'],
      ['Helpful prompts, not surveillance', 'Instead of scoring staff, the dashboard highlights practical follow-ups: recurring open tasks and sheet tabs with no recent entries, including a clear banner when data stopped updating after 30 November.'],
      ['Built for quick decisions', 'Filters for date range, department, project and person sit right at the top alongside one-click summary copy and PDF export for Monday reviews.']
    ],
    links: [
      ['Open live ThinkTree OS dashboard', 'https://tt-founder-dashboard.vercel.app/?utm_source=openbot#overview']
    ]
  },

  lotto: {
    name: 'Lotto',
    category: 'Creator marketing · Footwear',
    title: 'Creator reels built around the shoes',
    intro: 'I sourced and briefed five creators for Lotto, keeping the footwear at the centre of every video instead of chasing unrelated trends. The lead video reached 76K views, and selected creator films ran in brand ads.',
    meta: [
      ['Role', 'Creator sourcing, brief and campaign direction'],
      ['Reach', '76K lead-film views · 247K creator audience'],
      ['Output', '5 creators · selected for brand ads']
    ],
    visual: `
      <div class="video-loop-grid video-loop-grid--two">
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="media/lotto-1-poster.jpg">
              <source src="media/lotto-1.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Selected creator film 01</p>
          <p class="video-loop-sub">Shoe-first framing selected for Lotto brand ads</p>
        </div>
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="media/lotto-2-poster.jpg">
              <source src="media/lotto-2.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Selected creator film 02</p>
          <p class="video-loop-sub">Street-styled campaign reel selected for Lotto ads</p>
        </div>
      </div>`,
    sections: [
      ['Keep the product first', 'Every brief started with how the sneakers look on foot, how they lace and how they move. Creators brought their own style around that anchor.'],
      ['Five creators, one clear thread', 'Working with five distinct creators (including a 247K-follower creator) gave the brand varied angles while keeping the product unmistakably central.'],
      ['From organic reels to paid ads', 'Both videos shown here were picked up by the brand for paid advertising, proving the concepts held attention beyond organic reach.']
    ],
    links: [
      ['Watch original reel 01 on Instagram', 'https://www.instagram.com/reel/DQed4XZDGrd/'],
      ['Watch original reel 02 on Instagram', 'https://www.instagram.com/reel/DQotX5VjN5N/']
    ]
  },

  'ai-video': {
    name: 'AI fashion videos',
    category: 'AI video production · Jewellery, saree and product',
    title: 'Four vertical brand films made without a camera crew',
    intro: 'A set of four vertical short films for jewellery, saree styling and product showcases. Each clip plays cleanly in its natural portrait frame with zero player bars or overlays.',
    meta: [
      ['Role', 'Creative direction and AI video production'],
      ['Format', '4 vertical 9:16 silent-loop films'],
      ['Use case', 'Product launches and social ads without shoots']
    ],
    visual: `
      <div class="video-loop-grid">
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="jewellery-poster.jpg">
              <source src="https://github.com/udaylal2k/ud-portfolio/releases/download/portfolio-media-2026-12-28/jewellery.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Sapphire jewellery editorial</p>
          <p class="video-loop-sub">Full-resolution 1080x1920 close-up film</p>
        </div>
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="media/ai-mirror-poster.jpg">
              <source src="media/ai-mirror.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Mirror and saree styling</p>
          <p class="video-loop-sub">Candlelight reflection and gold choker study</p>
        </div>
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="media/ai-earrings-poster.jpg">
              <source src="media/ai-earrings.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Statement earrings lookbook</p>
          <p class="video-loop-sub">Warm studio portrait highlighting piece detail</p>
        </div>
        <div class="video-loop-item">
          <div class="video-loop-frame">
            <video autoplay muted loop playsinline disablepictureinpicture preload="auto" poster="media/chair-poster.jpg">
              <source src="https://github.com/udaylal2k/ud-portfolio/releases/download/portfolio-media-2026-12-28/saree-chair.mp4" type="video/mp4">
            </video>
          </div>
          <p class="video-loop-title">Mesh chair product reveal</p>
          <p class="video-loop-sub">Material texture to full silhouette ad film</p>
        </div>
      </div>`,
    sections: [
      ['Product accuracy first', 'Every film is guided from real product photos and styling cues so stones, metal finishes, fabric folds and frame geometry stay faithful.'],
      ['Built for mobile feeds', 'All four videos stay in tall 9:16 portrait frames at full source resolution, designed to loop silently on product pages and paid social placements.'],
      ['Faster testing for small brands', 'Brands can test lighting moods, styling and product angles in days instead of booking a studio, models and crew for every variation.']
    ],
    links: [
      ['View mirror film on YouTube', 'https://www.youtube.com/watch?v=LC9D66nYb-o'],
      ['View earrings film on YouTube', 'https://www.youtube.com/watch?v=-fLmIkiU7XU&t=3s']
    ]
  },

  'ai-audits': {
    name: 'AI search audits',
    category: 'Research, scoring and client action plans',
    title: 'Showing brands what AI answers say about them',
    intro: 'I audited how ChatGPT, Perplexity and Google AI Mode describe Sai Teerth, Dave and Buster\'s India and Wet\'nJoy. Each audit tests real visitor questions, traces wrong facts to their source and hands the team a clear 90-day fix list.',
    meta: [
      ['Clients', 'Sai Teerth, Dave & Buster\'s, Wet\'nJoy'],
      ['Platforms', 'Google AI Mode, ChatGPT, Perplexity'],
      ['Deliverables', 'Scored benchmarks, slide decks and copy fixes']
    ],
    visual: `
      <div class="audit-stack">
        <article class="audit-block">
          <div class="audit-head">
            <div>
              <p class="t-label muted">01 · Pilgrimage &amp; hospitality · Shirdi</p>
              <h2>Sai Teerth</h2>
            </div>
            <a class="link" href="sai-teerth-dec-2026.pdf" target="_blank" rel="noopener">Open full PDF deck</a>
          </div>
          <div class="case-gallery-3">
            <div class="case-frame case-frame--slide" data-zoom="audit-sai-results.jpg" data-caption="Sai Teerth completed audit summary and benchmark counts">
              <img src="audit-sai-results.jpg" alt="Sai Teerth audit summary: 33 answers scored, 10 wrong answers traced, 16 fixes">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-sai-sources.jpg" data-caption="Sai Teerth AI answer snapshot evidence">
              <img src="audit-sai-sources.jpg" alt="Sai Teerth AI answer snapshots across search engines">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-sai-plan.jpg" data-caption="Sai Teerth 90-day implementation plan">
              <img src="audit-sai-plan.jpg" alt="Sai Teerth 90-day fix plan and monthly benchmark">
            </div>
          </div>
          <div class="audit-stats">
            <div><span class="audit-stat-val">31 / 33</span><span class="audit-stat-lbl">answers named Sai Teerth</span></div>
            <div><span class="audit-stat-val">23</span><span class="audit-stat-lbl">answers ranked it first</span></div>
            <div><span class="audit-stat-val">16</span><span class="audit-stat-lbl">ranked fixes written with paste-ready copy</span></div>
          </div>
        </article>

        <article class="audit-block">
          <div class="audit-head">
            <div>
              <p class="t-label muted">02 · Entertainment &amp; dining · Bengaluru, Mumbai, Delhi</p>
              <h2>Dave &amp; Buster's India</h2>
            </div>
            <a class="link" href="dave-and-busters-india-dec-2026.pdf" target="_blank" rel="noopener">Open full PDF deck</a>
          </div>
          <div class="case-gallery-3">
            <div class="case-frame case-frame--slide" data-zoom="audit-dnb-results.jpg" data-caption="Dave & Buster's India 43-answer audit scope">
              <img src="audit-dnb-results.jpg" alt="Dave and Buster's India audit scope: 43 answers scored, 45 site pages checked">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-dnb-cities.jpg" data-caption="City-by-city AI visibility across Bengaluru, Mumbai and Delhi">
              <img src="audit-dnb-cities.jpg" alt="Dave and Buster's city visibility breakdown across Indian cities">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-dnb-gaps.jpg" data-caption="Dave & Buster's content and schema gaps">
              <img src="audit-dnb-gaps.jpg" alt="Dave and Buster's AI search gaps and missing venue code">
            </div>
          </div>
          <div class="audit-stats">
            <div><span class="audit-stat-val">43</span><span class="audit-stat-lbl">AI answers scored across 3 cities</span></div>
            <div><span class="audit-stat-val">45</span><span class="audit-stat-lbl">live site pages checked</span></div>
            <div><span class="audit-stat-val">3</span><span class="audit-stat-lbl">venue schema code sets written</span></div>
          </div>
        </article>

        <article class="audit-block">
          <div class="audit-head">
            <div>
              <p class="t-label muted">03 · Theme park &amp; experiences · Lonavala</p>
              <h2>Wet'nJoy</h2>
            </div>
            <a class="link" href="WetNJoy_AI_Visibility_Client_Deck.pdf" target="_blank" rel="noopener">Open full PDF deck</a>
          </div>
          <div class="case-gallery-3">
            <div class="case-frame case-frame--slide" data-zoom="audit-wetnjoy-visibility.jpg" data-caption="Wet'nJoy overall 61/100 AI visibility score">
              <img src="audit-wetnjoy-visibility.jpg" alt="Wet'nJoy 61 out of 100 AI visibility score across engines">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-wetnjoy-occasions.jpg" data-caption="Wet'nJoy occasion-based search gaps">
              <img src="audit-wetnjoy-occasions.jpg" alt="Wet'nJoy AI answers for occasion and group searches">
            </div>
            <div class="case-frame case-frame--slide" data-zoom="audit-wetnjoy-plan.jpg" data-caption="Wet'nJoy 90-day action plan">
              <img src="audit-wetnjoy-plan.jpg" alt="Wet'nJoy 90-day prioritised AI visibility plan">
            </div>
          </div>
          <div class="audit-stats">
            <div><span class="audit-stat-val">61 / 100</span><span class="audit-stat-lbl">overall AI visibility score</span></div>
            <div><span class="audit-stat-val">16 / 26</span><span class="audit-stat-lbl">answers repeated wrong or mixed facts</span></div>
            <div><span class="audit-stat-val">3 / 10</span><span class="audit-stat-lbl">occasion searches mentioned the park</span></div>
          </div>
        </article>
      </div>`,
    sections: [
      ['Start with real customer questions', 'Each audit tests dozens of real prompts across Google AI Mode, ChatGPT and Perplexity, checking who gets named, who ranks first and which sites AI cites.'],
      ['Trace wrong answers to their source', 'When AI repeats old prices, wrong hours or mixes up cities, we locate the exact page or listing causing it so teams know what to fix first.'],
      ['Deliver ready-to-ship updates', 'Clients receive ranked 90-day plans, paste-ready FAQ and page copy, and venue code blocks alongside full benchmark slides.']
    ],
    links: [
      ['Sai Teerth PDF deck', 'sai-teerth-dec-2026.pdf'],
      ['Dave & Buster\'s India PDF deck', 'dave-and-busters-india-dec-2026.pdf'],
      ['Wet\'nJoy PDF deck', 'WetNJoy_AI_Visibility_Client_Deck.pdf']
    ]
  }
};

const order = ['fin', 'khel', 'thinktree', 'lotto', 'ai-video', 'ai-audits'];
const id = new URLSearchParams(location.search).get('id');
const p = projects[id];
const root = document.querySelector('#project-detail');

if (!p) {
  root.innerHTML = `
    <div class="inner-hero">
      <a class="back-link" href="projects.html">&larr; All projects</a>
      <h1>Project not found</h1>
      <p class="t-lead">Pick one of the six projects from the archive.</p>
      <div class="btn-row"><a class="btn btn--primary" href="projects.html">Open all work</a></div>
    </div>`;
} else {
  document.title = `${p.name}: ${p.category} | Uday Lal`;
  const idx = order.indexOf(id);
  const nextId = order[(idx + 1) % order.length];
  const nextProj = projects[nextId];

  root.innerHTML = `
    <div class="inner-hero">
      <a class="back-link" href="projects.html">&larr; All six projects</a>
      <p class="t-label muted">${p.category}</p>
      <h1>${p.title}</h1>
      <p class="t-lead">${p.intro}</p>
    </div>

    <dl class="meta-strip">
      ${p.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>

    ${p.visual}

    <section class="story-grid" aria-label="Project notes">
      ${p.sections.map(([title, body], i) => `
        <article class="story-col">
          <span class="story-num">${String(i + 1).padStart(2, '0')}</span>
          <h2>${title}</h2>
          <p>${body}</p>
        </article>`).join('')}
    </section>

    ${p.links.length ? `
      <div class="resource-links">
        ${p.links.map(([label, href]) => `<a class="btn btn--secondary" href="${href}" target="_blank" rel="noopener">${label}</a>`).join('')}
      </div>` : ''}

    <nav class="case-pager" aria-label="Project navigation">
      <a class="link" href="projects.html">All six projects</a>
      <a class="btn btn--primary" href="project.html?id=${nextId}">Next: ${nextProj.name}</a>
    </nav>`;

  // Slide / image lightbox
  const modal = document.querySelector('#slide-modal');
  const modalImg = document.querySelector('#slide-modal-img');
  const modalCap = document.querySelector('#slide-modal-caption');
  const modalClose = document.querySelector('#slide-modal-close');

  if (modal && modalImg) {
    root.querySelectorAll('[data-zoom]').forEach(el => {
      el.addEventListener('click', () => {
        modalImg.src = el.dataset.zoom;
        modalImg.alt = el.dataset.caption || '';
        if (modalCap) modalCap.textContent = el.dataset.caption || '';
        modal.showModal();
      });
    });
    modalClose?.addEventListener('click', () => modal.close());
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.close();
    });
  }
}
