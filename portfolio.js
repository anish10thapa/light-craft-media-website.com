/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Portfolio Page Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection } from './supabase.js';

export async function loadPortfolioPage() {
  const grid = document.getElementById('portfolio-grid-container');
  const filtersContainer = document.getElementById('portfolio-category-filters');
  const modalOverlay = document.getElementById('project-modal-overlay');
  const modalContent = document.getElementById('modal-project-content');
  const closeBtn = document.getElementById('close-modal-btn');

  if (!grid) return;

  try {
    const projects = await fetchSection('portfolio_projects', { is_published: true });
    
    // Sort projects by display_order
    projects.sort((a, b) => a.display_order - b.display_order);

    const renderGrid = (filter = 'all') => {
      const filtered = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category_tag === filter);

      grid.innerHTML = filtered.map(proj => `
        <div class="portfolio-card reveal" onclick="openPortfolioModal('${proj.id}')">
          <div class="portfolio-card-img-wrapper">
            <img src="${proj.thumbnail_url}" alt="${proj.title}">
          </div>
          <div class="portfolio-card-info">
            <span class="overline">${proj.category_tag}</span>
            <h3>${proj.title}</h3>
          </div>
        </div>
      `).join('');

      // Re-trigger reveals
      grid.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));

      // Bind click triggers
      const cards = grid.querySelectorAll('.portfolio-card');
      cards.forEach(card => {
        card.addEventListener('click', () => {
          const id = card.getAttribute('data-id');
          const p = projects.find(item => item.id === id);
          if (p) openProjectModal(p, modalOverlay, modalContent);
        });
      });
    };

    renderGrid('all');

    // Filter Buttons logic
    if (filtersContainer) {
      filtersContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        filtersContainer.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.getAttribute('data-filter');
        
        // Grid fade transition
        grid.style.opacity = '0';
        grid.style.transform = 'translateY(10px)';
        grid.style.transition = 'opacity 0.25s, transform 0.25s';

        setTimeout(() => {
          renderGrid(filterVal);
          grid.style.opacity = '1';
          grid.style.transform = 'translateY(0)';
        }, 250);
      });
    }

    if (closeBtn && modalOverlay) {
      closeBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        // Clear query param without page reload
        window.history.pushState({}, '', window.location.pathname);
      });
    }

    // Auto-open modal if URL contains ?project=[id]
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedId = urlParams.get('project');
    if (preselectedId) {
      const match = projects.find(p => p.id === preselectedId);
      if (match) {
        openProjectModal(match, modalOverlay, modalContent);
      }
    }

  } catch (e) {
    console.error('Error rendering portfolio commissions', e);
  }
}

function openProjectModal(project, overlay, contentContainer) {
  let images = [];
  try {
    images = JSON.parse(project.images) || [];
  } catch (e) {}

  let results = [];
  try {
    results = JSON.parse(project.results) || [];
  } catch (e) {}

  const resultsHTML = results.map(r => `
    <div>
      <div style="font-family: var(--font-mono); font-size: 2.2rem; color: var(--lc-plum); font-weight: 500;">${r.metric}</div>
      <div style="font-size: var(--text-xs); color: var(--lc-ink-muted); text-transform: uppercase;">${r.label}</div>
    </div>
  `).join('');

  contentContainer.innerHTML = `
    <div>
      <div class="carousel-image-container" style="margin-bottom: var(--space-lg);">
        ${project.video_url ? `
          <video controls autoplay muted loop style="width: 100%; border-radius: var(--radius-lg); aspect-ratio: 16/9; object-fit: cover;">
            <source src="${project.video_url}" type="video/mp4">
          </video>
        ` : `
          <img id="modal-carousel-img" src="${images[0] || project.thumbnail_url}" alt="Project slide" style="width: 100%; border-radius: var(--radius-lg); aspect-ratio: 16/9; object-fit: cover;">
          ${images.length > 1 ? `
            <button class="carousel-btn carousel-btn-prev" id="prev-slide-btn">←</button>
            <button class="carousel-btn carousel-btn-next" id="next-slide-btn">→</button>
          ` : ''}
        `}
      </div>

      <div class="split split-60-40" style="gap: var(--space-xl); align-items: flex-start;">
        <div>
          <span class="overline" style="color: var(--lc-plum);">${project.category_tag}</span>
          <h2 style="margin-top: 0.5rem; margin-bottom: var(--space-md);">${project.title}</h2>
          
          <h4 style="margin-bottom: 0.5rem;">The Challenge</h4>
          <p style="margin-bottom: var(--space-md);">${project.challenge || 'Confidential brand details.'}</p>
          
          <h4 style="margin-bottom: 0.5rem;">The Solution</h4>
          <p style="margin-bottom: var(--space-lg);">${project.solution || 'Confidential brand details.'}</p>

          ${project.live_url && project.live_url !== '#' ? `
            <a href="${project.live_url}" target="_blank" class="btn btn-primary btn-sm">Visit Live Site →</a>
          ` : ''}
        </div>

        <div>
          <div class="card" style="padding: var(--space-md); margin-bottom: var(--space-md); border-color: rgba(107,63,160,0.06);">
            <h4 style="margin-bottom: 0.5rem;">Performance Results</h4>
            <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
              ${resultsHTML || '<p style="font-size: var(--text-sm); color: var(--lc-ink-muted);">Proprietary metrics.</p>'}
            </div>
          </div>

          ${project.client_quote ? `
            <div class="card" style="padding: var(--space-md); background: rgba(107,63,160,0.02); border-color: rgba(107,63,160,0.06);">
              <p style="font-style: italic; font-size: var(--text-sm); margin-bottom: var(--space-sm); line-height: 1.5;">"${project.client_quote}"</p>
              <strong style="font-size: var(--text-xs); color: var(--lc-plum); text-transform: uppercase;">— ${project.client_name_for_quote || 'Client Partner'}</strong>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  // Bind Carousel Slide triggers if multiple images exist and no video
  if (!project.video_url && images.length > 1) {
    let activeIndex = 0;
    const carouselImg = document.getElementById('modal-carousel-img');
    const nextBtn = document.getElementById('next-slide-btn');
    const prevBtn = document.getElementById('prev-slide-btn');

    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % images.length;
      carouselImg.src = images[activeIndex];
    });

    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + images.length) % images.length;
      carouselImg.src = images[activeIndex];
    });
  }

  // Update url parameter ?project=[id] without reloading page
  window.history.pushState({}, '', `?project=${project.id}`);

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
