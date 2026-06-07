/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — About Page Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection } from './supabase.js';

export async function loadAboutData() {
  try {
    const settings = await fetchSection('site_settings');
    const settingMap = {};
    settings.forEach(s => {
      settingMap[s.key] = s.value;
    });

    // Populate titles/paragraphs
    setTextContent('about-hero-title', settingMap['about_opening_statement'] || 'Shaping Digital Reflections');
    setTextContent('about-origin-1', settingMap['origin_story_1'] || 'LightCraft was founded on the belief that luxury marks deserve more than grid frameworks...');
    setTextContent('about-origin-2', settingMap['origin_story_2'] || 'Today, we are a full team of design engineers, brand designers, and creative directors...');
    setTextContent('about-mission-text', settingMap['mission_text'] || 'We craft systems that retain attention, engage visual senses, and command value.');
    setTextContent('about-vision-text', settingMap['vision_text'] || 'Creating a future where interactive technology mimics physical premium craftsmanship.');

    // Render Core Values
    const valuesContainer = document.getElementById('about-values-container');
    if (valuesContainer) {
      const defaultValues = [
        { icon: '✧', name: 'Absolute Curation', description: 'No placeholders. No template layouts. Every line is hand-designed.' },
        { icon: '✦', name: 'Fluid Intention', description: 'Motion must be functional. If an animation does not communicate value, it is noise.' },
        { icon: '✷', name: 'Restraint First', description: 'Elegance is not showing off; it is absolute refinement of core mechanics.' },
        { icon: '✸', name: 'Craft Sincerity', description: 'We design with transmission materials and organic physics for tactile feel.' }
      ];
      
      const values = settingMap['values'] ? JSON.parse(settingMap['values']) : defaultValues;
      valuesContainer.innerHTML = values.map(v => `
        <div class="value-card">
          <div class="value-card-icon">${v.icon}</div>
          <h4>${v.name}</h4>
          <p>${v.description}</p>
        </div>
      `).join('');
    }

    // Render Milestones
    const milestonesContainer = document.getElementById('about-milestones-container');
    if (milestonesContainer) {
      const defaultMilestones = [
        { year: '2022', title: 'Studio Launch', description: 'Elena Rostova founds the studio in Paris with 3 core developers.' },
        { year: '2023', title: 'Awwwards Nomination', description: 'Our Onyx瑞士 watch showcase wins Design Site of the Month.' },
        { year: '2024', title: 'Global Network Expansion', description: 'Opened studios in Paris and New York.' },
        { year: '2026', title: 'LightCraft Platform 3.0', description: 'Complete rebuild utilizing real-time Supabase state databases.' }
      ];

      const milestones = settingMap['milestones'] ? JSON.parse(settingMap['milestones']) : defaultMilestones;
      milestonesContainer.innerHTML = milestones.map(m => `
        <div class="milestone">
          <div class="milestone-year">${m.year}</div>
          <h4>${m.title}</h4>
          <p>${m.description}</p>
        </div>
      `).join('');
    }

    // Render Culture Gallery
    const cultureContainer = document.getElementById('about-culture-container');
    if (cultureContainer) {
      const defaultCultureItems = [
        { img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&auto=format&fit=crop&q=80', title: 'Studio 01 / Paris', desc: 'Where the digital magic begins.' },
        { img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop&q=80', title: 'Design Sprint', desc: 'Reviewing interactive prototypes.' },
        { img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80', title: 'Moodboarding', desc: 'Curating the luxury aesthetic.' },
        { img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&auto=format&fit=crop&q=80', title: 'Team Sync', desc: 'Aligning our core vision.' }
      ];
      
      const items = settingMap['culture_items'] ? JSON.parse(settingMap['culture_items']) : defaultCultureItems;
      cultureContainer.innerHTML = items.map(item => `
        <div class="culture-card reveal">
          <div class="culture-card-img">
            <img src="${item.img}" alt="${item.title}">
          </div>
          <div class="culture-card-content">
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
      `).join('');
    }

    // Trigger page elements reveal
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('revealed');
    });

  } catch (e) {
    console.error('Error loading about data', e);
  }
}

function setTextContent(id, text) {
  const node = document.getElementById(id);
  if (node && text) node.innerText = text;
}
