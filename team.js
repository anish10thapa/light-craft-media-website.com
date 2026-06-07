/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Team Page Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection } from './supabase.js';

export async function loadTeamPage() {
  const container = document.getElementById('team-cards-container');
  const drawerOverlay = document.getElementById('team-drawer-overlay');
  const drawerContent = document.getElementById('drawer-content');
  const closeBtn = document.getElementById('close-drawer-btn');

  if (!container) return;

  try {
    const team = await fetchSection('team_members', { is_active: true });
    
    // Sort so featured comes first, then by display_order
    team.sort((a, b) => {
      if (a.is_featured && !b.is_featured) return -1;
      if (!a.is_featured && b.is_featured) return 1;
      return a.display_order - b.display_order;
    });

    container.innerHTML = team.map(member => {
      const featClass = member.is_featured ? 'featured' : '';
      return `
        <div class="team-card ${featClass} reveal" data-id="${member.id}" style="cursor: none;">
          <div class="team-card-image">
            <img src="${member.image_url}" alt="${member.name}">
          </div>
          <div class="team-card-content">
            <span class="overline">${member.role}</span>
            <h3 class="team-card-name">${member.name}</h3>
            <p>${member.bio ? member.bio.substring(0, 100) + '...' : ''}</p>
            <button class="btn btn-ghost btn-sm" style="padding-left:0; margin-top: 1rem;">View Full Profile →</button>
          </div>
        </div>
      `;
    }).join('');

    // Trigger entrances
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));

    // Bind card clicks to open profile drawer
    const cards = container.querySelectorAll('.team-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const memberId = card.getAttribute('data-id');
        const member = team.find(m => m.id === memberId);
        if (member) {
          openProfileDrawer(member, drawerOverlay, drawerContent);
        }
      });
    });

    if (closeBtn && drawerOverlay) {
      closeBtn.addEventListener('click', () => {
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

  } catch (e) {
    console.error('Error loading team page data', e);
  }
}

function openProfileDrawer(member, overlay, contentContainer) {
  let skills = [];
  try {
    skills = JSON.parse(member.skills) || [];
  } catch (e) {}

  let socials = {};
  try {
    socials = JSON.parse(member.social_links) || {};
  } catch (e) {}

  // Render SVG gradient indicator arcs for skills
  // Circumference of a 24-radius circle = 2 * Math.PI * 24 = ~150.8
  const radius = 24;
  const circumference = 2 * Math.PI * radius;

  const skillsHTML = skills.map(s => {
    const offset = circumference - (s.percentage / 100) * circumference;
    return `
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
        <div class="skill-arc">
          <svg width="60" height="60">
            <defs>
              <linearGradient id="grad-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--lc-lavender)"></stop>
                <stop offset="100%" stop-color="var(--lc-peach)"></stop>
              </linearGradient>
            </defs>
            <circle class="skill-arc-bg" cx="30" cy="30" r="${radius}"></circle>
            <circle class="skill-arc-fill" cx="30" cy="30" r="${radius}" 
              stroke-dasharray="${circumference}" 
              stroke-dashoffset="${offset}"></circle>
          </svg>
          <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 10px; font-family: var(--font-mono);">
            ${s.percentage}%
          </div>
        </div>
        <div>
          <h5 style="margin: 0; font-family: var(--font-body); font-weight: 500;">${s.name}</h5>
        </div>
      </div>
    `;
  }).join('');

  contentContainer.innerHTML = `
    <div class="split split-45-55" style="align-items: flex-start; gap: var(--space-xl);">
      <div>
        <img src="${member.image_url}" alt="${member.name}" style="width: 100%; border-radius: var(--radius-md); aspect-ratio: 1; object-fit: cover; margin-bottom: var(--space-md);">
        <h3 style="margin-bottom: 2px;">${member.name}</h3>
        <span class="overline" style="color: var(--lc-plum);">${member.role}</span>
        ${member.personal_motto ? `<p style="font-style: italic; margin-top: var(--space-md); font-size: var(--text-sm); opacity: 0.8;">"${member.personal_motto}"</p>` : ''}
      </div>
      <div>
        <h4 style="margin-bottom: var(--space-sm);">About</h4>
        <p>${member.bio || 'Professional creator at LightCraft Media.'}</p>
        
        <h4 style="margin-top: var(--space-lg); margin-bottom: var(--space-sm);">Core Competencies</h4>
        <div style="margin-top: 1rem;">
          ${skillsHTML || '<p style="font-size: var(--text-sm);">Interactive design & luxury production specialists.</p>'}
        </div>

        <h4 style="margin-top: var(--space-lg); margin-bottom: var(--space-sm);">Social Outposts</h4>
        <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
          ${Object.entries(socials).map(([key, val]) => `
            <a href="${val}" class="btn btn-secondary btn-sm" target="_blank" style="text-transform: capitalize;">${key}</a>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
