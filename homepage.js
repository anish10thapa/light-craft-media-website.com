/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Homepage Data Renderer
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection } from './supabase.js';

export async function loadHomepageData() {
  try {
    // Show skeleton loaders on async sections
    toggleSkeletons(true);

    // Fetch site settings, ceo, services, team, reviews, projects, packages in parallel
    const [
      settings,
      ceoList,
      services,
      team,
      testimonials,
      projects,
      packages
    ] = await Promise.all([
      fetchSection('site_settings').catch(() => []),
      fetchSection('ceo').catch(() => []),
      fetchSection('services', { is_active: true }).catch(() => []),
      fetchSection('team_members', { is_active: true }).catch(() => []),
      fetchSection('testimonials', { is_published: true }).catch(() => []),
      fetchSection('portfolio_projects', { is_published: true }).catch(() => []),
      fetchSection('packages', { is_active: true }).catch(() => [])
    ]);

    // Convert settings list to key-value map for quick lookup
    const settingMap = {};
    settings.forEach(s => {
      settingMap[s.key] = s.value;
    });

    // ── Render Header & Footer & Hero text (Global Site Settings) ──
    const agencyName = settingMap['global_agency_name'] || 'LightCraft Media';

    // HERO
    if (settingMap['home_hero_overline']) setTextContent('hero-overline-node', settingMap['home_hero_overline']);
    if (settingMap['home_hero_headline']) document.getElementById('hero-headline-node').innerHTML = settingMap['home_hero_headline'];
    if (settingMap['home_hero_subheadline']) document.getElementById('hero-subheadline-node').innerHTML = settingMap['home_hero_subheadline'];
    if (settingMap['home_hero_btn1'] && document.getElementById('hero-cta-btn1-node')) document.getElementById('hero-cta-btn1-node').innerHTML = `${settingMap['home_hero_btn1']} <span class="btn-arrow">→</span>`;
    if (settingMap['home_hero_btn2']) setTextContent('hero-cta-btn2-node', settingMap['home_hero_btn2']);
    if (settingMap['home_hero_scroll']) setTextContent('hero-scroll-label-node', settingMap['home_hero_scroll']);

    // TRUST STATS
    if (settingMap['home_trust_label1']) setTextContent('trust-label1-node', settingMap['home_trust_label1']);
    if (settingMap['home_trust_label2']) setTextContent('trust-label2-node', settingMap['home_trust_label2']);
    if (settingMap['home_trust_label3']) setTextContent('trust-label3-node', settingMap['home_trust_label3']);

    // SERVICES
    if (settingMap['home_services_overline']) setTextContent('services-overline-node', settingMap['home_services_overline']);
    if (settingMap['home_services_title']) document.getElementById('services-title-node').innerHTML = settingMap['home_services_title'];
    if (settingMap['home_services_desc']) document.getElementById('services-desc-node').innerHTML = settingMap['home_services_desc'];

    // CEO
    if (settingMap['home_ceo_btn']) setTextContent('ceo-btn-node', settingMap['home_ceo_btn']);

    // TEAM
    if (settingMap['home_team_overline']) setTextContent('team-overline-node', settingMap['home_team_overline']);
    if (settingMap['home_team_title']) document.getElementById('team-title-node').innerHTML = settingMap['home_team_title'];
    if (settingMap['home_team_desc']) document.getElementById('team-desc-node').innerHTML = settingMap['home_team_desc'];
    if (settingMap['home_team_btn']) setTextContent('team-btn-node', settingMap['home_team_btn']);

    // PORTFOLIO
    if (settingMap['home_portfolio_overline']) setTextContent('portfolio-overline-node', settingMap['home_portfolio_overline']);
    if (settingMap['home_portfolio_title']) document.getElementById('portfolio-title-node').innerHTML = settingMap['home_portfolio_title'];
    if (settingMap['home_portfolio_desc']) document.getElementById('portfolio-desc-node').innerHTML = settingMap['home_portfolio_desc'];
    if (settingMap['home_portfolio_btn'] && document.getElementById('portfolio-btn-node')) document.getElementById('portfolio-btn-node').innerHTML = `${settingMap['home_portfolio_btn']} <span class="btn-arrow">→</span>`;

    // PACKAGES
    if (settingMap['home_packages_overline']) setTextContent('packages-overline-node', settingMap['home_packages_overline']);
    if (settingMap['home_packages_title']) document.getElementById('packages-title-node').innerHTML = settingMap['home_packages_title'];
    if (settingMap['home_packages_desc']) document.getElementById('packages-desc-node').innerHTML = settingMap['home_packages_desc'];
    if (settingMap['home_packages_btn']) setTextContent('packages-btn-node', settingMap['home_packages_btn']);

    // CTA
    if (settingMap['home_cta_title']) document.getElementById('cta-headline-node').innerHTML = settingMap['home_cta_title'];
    if (settingMap['home_cta_desc']) document.getElementById('cta-subline-node').innerHTML = settingMap['home_cta_desc'];
    if (settingMap['home_cta_btn'] && document.getElementById('cta-btn-node')) document.getElementById('cta-btn-node').innerHTML = `${settingMap['home_cta_btn']} <span class="btn-arrow">→</span>`;

    // FOOTER
    setTextContent('footer-tagline-node', settingMap['footer_tagline'] || 'We craft light ideas.');
    setTextContent('footer-description-node', settingMap['footer_description'] || 'LightCraft Media is a luxury creative agency and interactive studio crafting digital legacies.');
    setTextContent('footer-email-node', settingMap['global_contact_email'] || 'hello@lightcraft.media');
    setTextContent('footer-phone-node', settingMap['global_contact_phone'] || '+1 (800) 555-0199');
    setTextContent('footer-address-node', settingMap['global_address'] || '100 Studio Way, Suite 400, New York, NY');

    // ── Render Stats (Counters) ──
    // Don't overwrite — let GSAP count-up handle these. Only set fallback if empty.
    const statProjects = document.getElementById('stat-projects');
    const statClients = document.getElementById('stat-clients');
    const statYears = document.getElementById('stat-years');
    if (statProjects && statProjects.innerText === '0') statProjects.innerText = '0';
    if (statClients && statClients.innerText === '0') statClients.innerText = '0';
    if (statYears && statYears.innerText === '0') statYears.innerText = '0';

    // ── Render Promotional Marquee (replaces client logos) ──
    const marqueeTrack = document.getElementById('client-marquee-track');
    if (marqueeTrack) {
      const promoItems = [
        { type: 'logo', src: './assets/logo.jpg', alt: 'LightCraft Media' },
        { type: 'text', content: '✦ Premium Motion & Branding Agency' },
        { type: 'text', content: '✧ Cinematic Visual Storytelling' },
        { type: 'logo', src: './assets/logo.jpg', alt: 'LightCraft Media' },
        { type: 'text', content: '✦ WebGL & Interactive Experiences' },
        { type: 'text', content: '✧ Luxury Brand Identity Design' },
        { type: 'logo', src: './assets/logo.jpg', alt: 'LightCraft Media' },
        { type: 'text', content: '✦ From Concept to Digital Legacy' },
        { type: 'text', content: '✧ 3D Immersive Web Platforms' },
        { type: 'logo', src: './assets/logo.jpg', alt: 'LightCraft Media' },
        { type: 'text', content: '✦ Award-Winning Creative Team' },
        { type: 'text', content: '✧ Transform Your Digital Presence' },
      ];
      // Double for seamless infinite scroll
      const doubled = [...promoItems, ...promoItems];
      marqueeTrack.innerHTML = doubled.map(item => {
        if (item.type === 'logo') {
          return `<img src="${item.src}" class="marquee-logo" alt="${item.alt}" loading="lazy">`;
        }
        return `<span class="marquee-promo-text">${item.content}</span>`;
      }).join('');
    }

    // ── Render Services Grid (all services shown properly) ──
    const servicesTrack = document.getElementById('services-horizontal-track');
    const displayServices = services.length > 0 ? services : FALLBACK_SERVICES;
    if (servicesTrack) {
      servicesTrack.innerHTML = displayServices.map((service, index) => `
        <div class="service-card">
          <div class="service-card-number">0${index + 1}</div>
          <div class="service-card-icon">${service.icon || SERVICE_ICONS[index % SERVICE_ICONS.length]}</div>
          <h3 class="service-card-name">${service.name}</h3>
          <p class="service-card-tagline">${service.tagline || ''}</p>
          <p class="service-card-description">${service.description || ''}</p>
          <a href="./service-detail.html?service=${service.slug}" class="service-card-link">
            Learn More <span>→</span>
          </a>
        </div>
      `).join('');
    }

    // ── Render CEO Spotlight ──
    const ceo = ceoList[0] || FALLBACK_CEO;
    if (ceo) {
      const ceoImg = document.getElementById('ceo-spotlight-image');
      if (ceoImg && ceo.image_url) ceoImg.src = ceo.image_url;
      setTextContent('ceo-spotlight-name', ceo.name);
      setTextContent('ceo-spotlight-title', ceo.title || "FOUNDER'S VISION");
      setTextContent('ceo-spotlight-bio', ceo.bio_paragraph_1);
      
      const beliefsContainer = document.getElementById('ceo-beliefs-container');
      if (beliefsContainer && ceo.belief_statements) {
        try {
          const beliefs = typeof ceo.belief_statements === 'string' 
            ? JSON.parse(ceo.belief_statements) 
            : ceo.belief_statements;
          beliefsContainer.innerHTML = beliefs.map((b, i) => `
            <div class="ceo-belief" style="transition-delay: ${i * 0.15}s;">"${b}"</div>
          `).join('');
        } catch (e) {
          console.error('Error parsing belief statements', e);
        }
      }
    }

    // ── Render Signature Writing Section ──
    const signatureContainer = document.getElementById('signature-lines-container');
    const signatureLines = [
      "We believe that every brand deserves",
      "a visual language that speaks in light,",
      "not noise. Our craft is rooted in the",
      "intersection of elegance and innovation —",
      "where each pixel tells a story of purpose."
    ];
    if (signatureContainer) {
      signatureContainer.innerHTML = signatureLines.map((line, i) => `
        <div class="signature-line" data-line-index="${i}">
          ${line.split('').map((char, ci) => 
            `<span class="sig-char" style="transition-delay: ${ci * 0.03 + i * 0.5}s;">${char === ' ' ? '&nbsp;' : char}</span>`
          ).join('')}
        </div>
      `).join('');
    }

    // Update signature name from CEO data
    const sigName = document.getElementById('signature-name');
    if (sigName && ceo) {
      sigName.textContent = `— ${ceo.name || 'Elena Rostova'}`;
    }

    // ── Render Team Teaser portraits (with proper data & images) ──
    const portraitsContainer = document.getElementById('team-portraits-container');
    const displayTeam = team.length > 0 ? team : FALLBACK_TEAM;
    if (portraitsContainer) {
      portraitsContainer.innerHTML = displayTeam.slice(0, 6).map((member, idx) => `
        <div class="team-card">
          <div class="team-card-image">
            <img src="${member.image_url}" alt="${member.name}" loading="lazy">
          </div>
          <div class="team-card-info">
            <h4 class="team-card-name">${member.name}</h4>
            <p class="team-card-role">${member.role}</p>
            ${member.bio ? `<p class="team-card-bio">${member.bio}</p>` : ''}
          </div>
          <div class="team-card-social">
            ${member.linkedin ? `<a href="${member.linkedin}" target="_blank" aria-label="LinkedIn">LI</a>` : ''}
            ${member.twitter ? `<a href="${member.twitter}" target="_blank" aria-label="Twitter">TW</a>` : ''}
          </div>
        </div>
      `).join('');
    }

    // ── Render Featured Review (proper layout, no excess spacing) ──
    const reviewContainer = document.getElementById('featured-review-container');
    const displayTestimonials = testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS;
    const featuredReview = displayTestimonials.find(t => t.is_featured) || displayTestimonials[0];
    if (reviewContainer && featuredReview) {
      reviewContainer.innerHTML = `
        <div class="review-card-featured">
          <div class="review-stars">
            ${Array(featuredReview.rating || 5).fill('<span class="star-filled">★</span>').join('')}
            ${Array(5 - (featuredReview.rating || 5)).fill('<span class="star-empty">★</span>').join('')}
          </div>
          <blockquote class="review-quote">"${featuredReview.content}"</blockquote>
          <div class="review-author-row">
            <img src="${featuredReview.client_photo}" class="review-author-photo" alt="${featuredReview.client_name}" loading="lazy">
            <div class="review-author-info">
              <div class="review-author-name">${featuredReview.client_name}</div>
              <div class="review-author-role">${featuredReview.role || ''} ${featuredReview.company ? '— ' + featuredReview.company : ''}</div>
            </div>
          </div>
          ${featuredReview.result_metric ? `
            <div class="review-metric">
              <span class="review-metric-value">${featuredReview.result_metric}</span>
              <span class="review-metric-label">${featuredReview.result_label || ''}</span>
            </div>
          ` : ''}
        </div>

        ${displayTestimonials.length > 1 ? `
          <div class="review-grid-secondary">
            ${displayTestimonials.slice(1, 4).map(t => `
              <div class="review-card-mini">
                <div class="review-stars-sm">
                  ${Array(t.rating || 5).fill('<span class="star-filled">★</span>').join('')}
                </div>
                <p class="review-mini-quote">"${t.content.length > 120 ? t.content.substring(0, 120) + '...' : t.content}"</p>
                <div class="review-mini-author">
                  <img src="${t.client_photo}" alt="${t.client_name}" loading="lazy">
                  <div>
                    <strong>${t.client_name}</strong>
                    <span>${t.company || ''}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;
    }

    // ── Render Portfolio Teaser (4 projects with links & data) ──
    const portfolioContainer = document.getElementById('portfolio-teaser-container');
    const displayProjects = projects.length > 0 ? projects : FALLBACK_PROJECTS;
    if (portfolioContainer) {
      const projectsToShow = displayProjects.slice(0, 4);
      portfolioContainer.innerHTML = projectsToShow.map((p, idx) => {
        return `
          <a href="./portfolio.html?project=${p.id}" class="portfolio-teaser-item">
            <div class="portfolio-teaser-img-wrapper">
              <img src="${p.thumbnail_url}" alt="${p.title}" loading="lazy">
            </div>
            <div class="portfolio-teaser-info">
              <div class="portfolio-teaser-tag">${p.category_tag || ''}</div>
              <h3 class="portfolio-teaser-title">${p.title}</h3>
            </div>
          </a>
        `;
      }).join('');
    }

    // ── Render Packages Preview ──
    const packagesContainer = document.getElementById('packages-preview-container');
    const displayPackages = packages.length > 0 ? packages : FALLBACK_PACKAGES;
    if (packagesContainer) {
      packagesContainer.innerHTML = displayPackages.map(pkg => {
        let featuresArr = [];
        try {
          featuresArr = typeof pkg.features === 'string' ? JSON.parse(pkg.features) : (pkg.features || []);
        } catch (e) {}
        
        const recClass = pkg.is_recommended ? 'recommended' : '';
        const btnClass = pkg.is_recommended ? 'btn-primary' : 'btn-secondary';
        const price = typeof pkg.price === 'number' ? pkg.price.toLocaleString() : pkg.price;
        
        return `
          <div class="package-card ${recClass} reveal">
            ${pkg.is_recommended ? '<div class="package-badge">★ Most Popular</div>' : ''}
            <h3 class="package-name">${pkg.name}</h3>
            <p class="package-tagline">${pkg.tagline || ''}</p>
            <div class="package-price">$${price}</div>
            <div class="package-period">per ${pkg.price_period || 'project'}</div>
            <ul class="package-features">
              ${featuresArr.map(f => `
                <li class="${f.included ? 'included' : 'excluded'}">
                  ${f.included ? '<span class="feature-check">✓</span>' : '<span class="feature-dash">—</span>'}
                  ${f.text}
                </li>
              `).join('')}
            </ul>
            <a href="./inquiry.html?package=${pkg.slug}" class="btn ${btnClass} package-btn">
              Select Plan
            </a>
          </div>
        `;
      }).join('');
    }

    // Hide skeletons once successfully finished
    toggleSkeletons(false);

  } catch (err) {
    console.error('Failed to load homepage data from Supabase/LocalStorage', err);
    // Show fallback gracefully, hiding skeletons
    toggleSkeletons(false);
  }
}

// ═══════════════════════════════════════════════════════════════
// FALLBACK DATA (used when Supabase returns empty arrays)
// ═══════════════════════════════════════════════════════════════

const SERVICE_ICONS = ['✧', '✦', '✷', '◈', '❖', '✵'];

const FALLBACK_CEO = {
  name: 'Elena Rostova',
  title: 'Founder & Creative Director',
  bio_paragraph_1: 'Elena leads LightCraft with over fifteen years of experience directing high-end visual campaigns across fashion, architecture, and luxury hospitality.',
  image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
  belief_statements: '["Simplicity is the final stage of sophistication.","If a detail does not serve the brand core, it is noise.","Motion is emotion made functional."]'
};

const FALLBACK_SERVICES = [
  { slug: 'interactive-design', name: 'Interactive Design', tagline: 'Sculpted digital experiences.', description: 'Websites that respond to the human touch with spring-physics motion and three-dimensional depth.', icon: '✧' },
  { slug: 'luxury-branding', name: 'Luxury Branding', tagline: 'Unmistakable positioning.', description: 'Minimalist brand identities built on historical elegance and mathematical proportion.', icon: '✦' },
  { slug: 'cinematic-production', name: 'Cinematic Production', tagline: 'Motion with memory.', description: 'High-production values in web video, storytelling timelines, and atmospheric sound.', icon: '✷' },
  { slug: 'web-development', name: 'Web Development', tagline: 'Engineered for performance.', description: 'Custom-coded websites with pixel-perfect responsive design and blazing-fast load speeds.', icon: '◈' },
  { slug: 'social-media-strategy', name: 'Social Media Strategy', tagline: 'Curated digital presence.', description: 'Strategic content calendars, influencer partnerships, and data-driven growth across all platforms.', icon: '❖' },
  { slug: 'motion-graphics', name: 'Motion Graphics', tagline: 'Stories in motion.', description: 'Bespoke animated graphics, logo reveals, and cinematic title sequences for premium brands.', icon: '✵' }
];

const FALLBACK_TEAM = [
  { name: 'Julian Vance', role: 'Head of Motion & 3D', bio: 'Award-winning motion designer with 10+ years in luxury brand animation.', image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' },
  { name: 'Sophia Sterling', role: 'Lead Brand Strategist', bio: 'Former brand director at top London agencies, specializing in luxury positioning.', image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' },
  { name: 'Marcus Chen', role: 'Senior Frontend Architect', bio: 'Full-stack engineer passionate about WebGL, shaders, and interactive storytelling.', image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' },
  { name: 'Amara Johnson', role: 'Art Director', bio: 'Visual storyteller with a background in fashion photography and editorial design.', image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' },
  { name: 'David Park', role: 'Creative Developer', bio: 'Specializes in Three.js, GSAP animations, and immersive web experiences.', image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' },
  { name: 'Luna Rivera', role: 'UX/UI Designer', bio: 'Creates intuitive, beautiful interfaces with a focus on accessibility and delight.', image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80', linkedin: '#', twitter: '#' }
];

const FALLBACK_TESTIMONIALS = [
  { client_name: 'Marcus Chen', company: 'Solari Automotive', role: 'VP of Product Strategy', client_photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', content: 'LightCraft designed a custom platform that elevated Solari into the digital luxury space. The scroll animation feels heavy and organic, matching our brand values.', rating: 5, result_metric: '+300%', result_label: 'Form Conversion', is_featured: true },
  { client_name: 'Isabella Moretti', company: 'Vesper Couture', role: 'CEO', client_photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&auto=format&fit=crop&q=80', content: 'The team delivered beyond expectations. Our new website has become a talking point in the fashion industry. Pure elegance in every interaction.', rating: 5, is_featured: false },
  { client_name: 'Alexander Novak', company: 'Onyx Timepieces', role: 'Brand Director', client_photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', content: 'Working with LightCraft felt like collaborating with artists who understand the language of luxury. Every detail was intentional and perfect.', rating: 5, is_featured: false },
  { client_name: 'Priya Sharma', company: 'Aura Wellness', role: 'Founder', client_photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80', content: 'From branding to our immersive website, LightCraft transformed our vision into a digital masterpiece that our clients absolutely love.', rating: 5, is_featured: false }
];

const FALLBACK_PROJECTS = [
  { id: '1', title: 'Onyx Timepieces', category_tag: 'Interactive Design', thumbnail_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', is_featured: true },
  { id: '2', title: 'Maison de L\'Art', category_tag: 'Luxury Branding', thumbnail_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80', is_featured: true },
  { id: '3', title: 'Elysian Fragrances', category_tag: 'Cinematic Production', thumbnail_url: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&auto=format&fit=crop&q=80', is_featured: true },
  { id: '4', title: 'Aurora Fashion Week', category_tag: 'Motion Graphics', thumbnail_url: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&auto=format&fit=crop&q=80', is_featured: true }
];

const FALLBACK_PACKAGES = [
  { name: 'Digital Identity', slug: 'digital-identity', tagline: 'The core foundations.', price: 4500, price_period: 'project', features: '[{"text":"Logo Design & Type Curation","included":true},{"text":"Premium Custom Webpage","included":true},{"text":"Responsive Motion Integration","included":true},{"text":"3D Interactive Components","included":false}]', is_recommended: false },
  { name: 'Cinematic Experience', slug: 'cinematic-experience', tagline: 'Complete visual takeover.', price: 9500, price_period: 'project', features: '[{"text":"Logo Design & Type Curation","included":true},{"text":"Multi-page Showcase","included":true},{"text":"3D Glass Centerpiece","included":true},{"text":"WebGL Shader Transitions","included":true}]', is_recommended: true },
  { name: 'Enterprise Legacy', slug: 'enterprise-legacy', tagline: 'For market leaders.', price: 18000, price_period: 'project', features: '[{"text":"Logo Design & Type Curation","included":true},{"text":"Bespoke Interactive Platform","included":true},{"text":"3D Centerpiece & Particles","included":true},{"text":"Full CRM & CMS Integrations","included":true}]', is_recommended: false }
];

// ── Helper utilities ──
function setTextContent(id, text) {
  const node = document.getElementById(id);
  if (node && text) node.innerText = text;
}

function toggleSkeletons(show) {
  const skeletons = document.querySelectorAll('.skeleton');
  skeletons.forEach(s => {
    s.style.display = show ? 'block' : 'none';
  });
}
