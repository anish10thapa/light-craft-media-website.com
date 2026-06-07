import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY, USE_MOCK_DATA } from './config.js';

// Initialize Supabase Client
let supabaseInstance = null;
if (!USE_MOCK_DATA && SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co') {
  try {
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (e) {
    console.warn('Failed to initialize Supabase client. Falling back to mock data.', e);
  }
}

export const supabase = supabaseInstance;

// ═══════════════════════════════════════════════════════════════
// CROSS-TAB SYNC via BroadcastChannel
// ═══════════════════════════════════════════════════════════════
let syncChannel = null;
try {
  syncChannel = new BroadcastChannel('lightcraft_data_sync');
  syncChannel.onmessage = (event) => {
    if (event.data && event.data.type === 'DATA_CHANGED') {
      const { table, action } = event.data;
      window.dispatchEvent(new CustomEvent(`realtime_${table}`, {
        detail: { event: action, source: 'broadcast' }
      }));
      window.dispatchEvent(new CustomEvent('lc_data_sync', { detail: event.data }));
    }
  };
} catch (e) {
  console.warn('BroadcastChannel not supported', e);
}

function broadcastChange(table, action) {
  if (syncChannel) {
    try { syncChannel.postMessage({ type: 'DATA_CHANGED', table, action }); } catch(e) {}
  }
}

// ═══════════════════════════════════════════════════════════════
// MOCK DATABASE — localStorage with proper default seeding
// ═══════════════════════════════════════════════════════════════
const DEFAULTS = {
  site_settings: [
    // GLOBAL & FOOTER
    { id: 'set-1', key: 'global_agency_name', value: 'LightCraft Media', type: 'text', label: 'Agency Name' },
    { id: 'set-2', key: 'global_contact_email', value: 'hello@lightcraft.media', type: 'text', label: 'Contact Email' },
    { id: 'set-3', key: 'global_contact_phone', value: '+1 (800) 555-0199', type: 'text', label: 'Contact Phone' },
    { id: 'set-4', key: 'global_address', value: '100 Studio Way, Suite 400, New York, NY', type: 'text', label: 'Address' },
    { id: 'set-5', key: 'footer_tagline', value: 'We craft light ideas.', type: 'text', label: 'Footer Tagline' },
    { id: 'set-6', key: 'footer_description', value: 'LightCraft Media is a luxury creative agency and interactive studio crafting digital legacies.', type: 'text', label: 'Footer Description' },
    
    // HOME: HERO
    { id: 'set-7', key: 'home_hero_overline', value: 'LightCraft Media', type: 'text', label: 'Overline' },
    { id: 'set-8', key: 'home_hero_headline', value: 'We craft <span class="highlight">light</span> ideas.', type: 'text', label: 'Headline' },
    { id: 'set-9', key: 'home_hero_subheadline', value: 'A <span class="highlight">premium motion</span>, branding, and interactive production agency for <span class="highlight">luxury</span> marks.', type: 'text', label: 'Sub-headline' },
    { id: 'set-10', key: 'home_hero_btn1', value: 'Start Your Journey', type: 'text', label: 'Primary Button' },
    { id: 'set-11', key: 'home_hero_btn2', value: 'View Our Work', type: 'text', label: 'Secondary Button' },
    { id: 'set-12', key: 'home_hero_scroll', value: 'SCROLL', type: 'text', label: 'Scroll Label' },

    // HOME: TRUST STATS
    { id: 'set-13', key: 'home_trust_label1', value: 'Projects Completed', type: 'text', label: 'Stat 1 Label' },
    { id: 'set-14', key: 'home_trust_label2', value: 'Happy Clients', type: 'text', label: 'Stat 2 Label' },
    { id: 'set-15', key: 'home_trust_label3', value: 'Years of Craft', type: 'text', label: 'Stat 3 Label' },

    // HOME: SERVICES
    { id: 'set-16', key: 'home_services_overline', value: 'Capabilities', type: 'text', label: 'Overline' },
    { id: 'set-17', key: 'home_services_title', value: 'Our Curation of <span class="highlight">Services</span>', type: 'text', label: 'Title' },
    { id: 'set-18', key: 'home_services_desc', value: 'Mathematical proportions, custom <span class="highlight">interactive engines</span>, and cinematic storytelling.', type: 'text', label: 'Description' },

    // HOME: CEO
    { id: 'set-19', key: 'home_ceo_btn', value: 'Read the Full Story', type: 'text', label: 'Button Text' },

    // HOME: TEAM
    { id: 'set-20', key: 'home_team_overline', value: 'Our Specialists', type: 'text', label: 'Overline' },
    { id: 'set-21', key: 'home_team_title', value: 'The Creators Behind the Light', type: 'text', label: 'Title' },
    { id: 'set-22', key: 'home_team_desc', value: 'A global team of artists, physical-motion creators, and performance frontend developers.', type: 'text', label: 'Description' },
    { id: 'set-23', key: 'home_team_btn', value: 'Meet the Whole Collective', type: 'text', label: 'Button Text' },

    // HOME: PORTFOLIO
    { id: 'set-24', key: 'home_portfolio_overline', value: 'Showcase', type: 'text', label: 'Overline' },
    { id: 'set-25', key: 'home_portfolio_title', value: 'Select Commissions', type: 'text', label: 'Title' },
    { id: 'set-26', key: 'home_portfolio_desc', value: 'A glimpse into our visual artifacts designed for high-calibre digital products.', type: 'text', label: 'Description' },
    { id: 'set-27', key: 'home_portfolio_btn', value: 'Enter The Gallery', type: 'text', label: 'Button Text' },

    // HOME: PACKAGES
    { id: 'set-28', key: 'home_packages_overline', value: 'Collaborations', type: 'text', label: 'Overline' },
    { id: 'set-29', key: 'home_packages_title', value: 'Select Your Path', type: 'text', label: 'Title' },
    { id: 'set-30', key: 'home_packages_desc', value: 'Transparent structures mapped to premium expectations. Choose a blueprint to begin.', type: 'text', label: 'Description' },
    { id: 'set-31', key: 'home_packages_btn', value: 'View Detailed Deliverables & Add-ons', type: 'text', label: 'Button Text' },

    // HOME: CTA
    { id: 'set-32', key: 'home_cta_title', value: 'Are you ready to craft your <span class="highlight">light</span>?', type: 'text', label: 'Headline' },
    { id: 'set-33', key: 'home_cta_desc', value: 'Partner with us to create a digital legacy that sets a new <span class="highlight">industry standard</span>.', type: 'text', label: 'Sub-headline' },
    { id: 'set-34', key: 'home_cta_btn', value: 'Begin Collaboration', type: 'text', label: 'Button Text' },
  ],
  ceo: [
    {
      id: 'ceo-1',
      name: 'Elena Rostova',
      title: 'Founder & Creative Director',
      bio_paragraph_1: 'Elena leads LightCraft with over fifteen years of experience directing high-end visual campaigns.',
      bio_paragraph_2: 'Before founding LightCraft, she spent a decade art directing in Paris and Milan.',
      bio_paragraph_3: 'She believes that animation is not decoration; it is behavior.',
      image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
      vision_statement: 'To create websites that feel like holding frosted glass up to the light.',
      achievements: JSON.stringify([
        { label: 'Projects Completed', value: '120+' },
        { label: 'Awwwards Nominations', value: '18' },
        { label: 'Industry Years', value: '15' }
      ]),
      belief_statements: JSON.stringify([
        'Simplicity is the final stage of sophistication.',
        'If a detail does not serve the brand core, it is noise.',
        'Motion is emotion made functional.'
      ]),
      quotes: JSON.stringify([{ quote: 'Luxury is not the addition of features; it is the absolute refinement of fundamentals.', context: 'Interview with Design Weekly' }]),
      social_links: JSON.stringify({ linkedin: 'https://linkedin.com', instagram: 'https://instagram.com' })
    }
  ],
  team_members: [
    { id: 'team-1', name: 'Julian Vance', role: 'Head of Motion & 3D', bio: 'Julian turns digital canvases into immersive physical spaces.', image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', display_order: 1, is_featured: false, is_active: true },
    { id: 'team-2', name: 'Sophia Sterling', role: 'Lead Brand Strategist', bio: 'Sophia defines the tone and positioning of luxury marks.', image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', display_order: 2, is_featured: false, is_active: true },
    { id: 'team-3', name: 'Marcus Sterling', role: 'Senior Frontend Architect', bio: 'Obsessed with fluid layout engines and spring physics.', image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80', display_order: 3, is_featured: false, is_active: true }
  ],
  services: [
    { id: 'serv-1', slug: 'interactive-design', name: 'Interactive Design', tagline: 'Sculpted digital experiences.', description: 'Websites that respond to the human touch with spring-physics motion and three-dimensional depth.', long_description: 'We construct digital platforms that function as immersive showrooms.', expected_results: 'Unprecedented user engagement rates.', display_order: 1, is_active: true, features: JSON.stringify(['3D Centerpieces', 'Fluid Page Shaders', 'Micro-interactions']), process_steps: JSON.stringify([{step:1,title:'Visual Sculpting',description:'Drafting core motion assets'}]), tools: JSON.stringify(['Three.js','GSAP','Vite']), results_list: JSON.stringify([{metric:'+312%',label:'Session Duration'}]), faq: JSON.stringify([{question:'Does this run smoothly on mobile?',answer:'Yes.'}]) },
    { id: 'serv-2', slug: 'luxury-branding', name: 'Luxury Branding', tagline: 'Unmistakable positioning.', description: 'Minimalist brand identities built on historical elegance.', long_description: 'We define how your brand speaks, moves, and breathes.', expected_results: 'A unified luxury identity.', display_order: 2, is_active: true, features: JSON.stringify(['Logo Sculpting','Typographic Systems','Style Manuals']), process_steps: JSON.stringify([{step:1,title:'Strategic Auditing',description:'Assessing competitor landscapes'}]), tools: JSON.stringify(['Illustrator','Figma']), results_list: JSON.stringify([{metric:'2.5x',label:'Brand Recall Value'}]), faq: JSON.stringify([{question:'Do you provide assets for print?',answer:'Yes.'}]) },
    { id: 'serv-3', slug: 'cinematic-production', name: 'Cinematic Production', tagline: 'Motion with memory.', description: 'High-production values in web video, storytelling timelines, and atmospheric sound.', long_description: 'We blend analog film texture with modern digital rendering.', expected_results: 'Elevated conversion through emotional storytelling.', display_order: 3, is_active: true, features: JSON.stringify(['Atmospheric Shaders','Film Grain','Audio Scapes']), process_steps: JSON.stringify([{step:1,title:'Storyboarding',description:'Creating key visual blocks'}]), tools: JSON.stringify(['Premiere','DaVinci Resolve']), results_list: JSON.stringify([{metric:'+80%',label:'Form Completion'}]), faq: JSON.stringify([{question:'Are video assets optimized?',answer:'Yes.'}]) }
  ],
  portfolio_projects: [
    { id: 'proj-1', title: 'Onyx Timepieces', client_name: 'Onyx Switzerland', service_id: 'serv-1', category_tag: 'Interactive Design', challenge: 'Onyx wanted to showcase a new mechanical watch online.', solution: 'We built a high-fidelity 3D model with custom materials.', results: JSON.stringify([{metric:'4.2%',label:'Pre-order Conversion'}]), images: JSON.stringify(['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80']), video_url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', thumbnail_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', live_url: 'https://onyx.example.com', client_quote: 'The 3D scroll interface achieved exactly what we wanted.', client_name_for_quote: 'Henri de Voet', is_featured: true, is_published: true, display_order: 1 },
    { id: 'proj-2', title: "Maison de L'Art", client_name: 'Maison Art', service_id: 'serv-2', category_tag: 'Luxury Branding', challenge: 'Reposition art gallery for digital-first collectors.', solution: 'A visual identity built around a responsive serif monogram.', results: JSON.stringify([{metric:'+150%',label:'Private Collector Inquiries'}]), images: JSON.stringify(['https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000&auto=format&fit=crop&q=80']), video_url: '', thumbnail_url: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=600&auto=format&fit=crop&q=80', live_url: '', client_quote: 'LightCraft brought a level of visual discipline.', client_name_for_quote: 'Sofia Laurent', is_featured: true, is_published: true, display_order: 2 },
    { id: 'proj-3', title: 'Elysian Fragrances', client_name: 'Elysian Paris', service_id: 'serv-3', category_tag: 'Cinematic Production', challenge: 'Capture the essence of a new perfume line.', solution: 'Atmospheric scroll-triggered video narrative.', results: JSON.stringify([{metric:'3.5m',label:'Cinematic Views'}]), images: JSON.stringify(['https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000&auto=format&fit=crop&q=80']), video_url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', thumbnail_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80', live_url: '', client_quote: 'Stunning cinematic masterclass.', client_name_for_quote: 'Arthur Pendelton', is_featured: true, is_published: true, display_order: 3 },
    { id: 'proj-4', title: 'Aurora Fashion Week', client_name: 'Aurora Group', service_id: 'serv-1', category_tag: 'Motion Graphics', challenge: 'Modern digital campaign for fashion week.', solution: 'Engaging motion graphics for the digital runway.', results: JSON.stringify([{metric:'+200%',label:'Social Engagement'}]), images: JSON.stringify(['https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=1000&auto=format&fit=crop&q=80']), video_url: '', thumbnail_url: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&auto=format&fit=crop&q=80', live_url: '', client_quote: 'Stunning visuals that captured the spirit.', client_name_for_quote: 'Clara Hughes', is_featured: true, is_published: true, display_order: 4 }
  ],
  testimonials: [
    { id: 'test-1', client_name: 'Marcus Chen', company: 'Solari Automotive', role: 'VP of Product Strategy', client_photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', type: 'written', content: 'LightCraft designed a custom platform that elevated Solari into the digital space.', rating: 5, result_metric: '+300%', result_label: 'Form Conversion', is_featured: true, is_published: true, display_order: 1 },
    { id: 'test-2', client_name: 'Clara Dubois', company: 'Aether Jewellers', role: 'Creative Director', client_photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', type: 'written', content: 'Their visual restraint is outstanding. They knew exactly when to animate and when to keep still.', rating: 5, result_metric: '20s+', result_label: 'Avg. Session Length Increase', is_featured: false, is_published: true, display_order: 2 }
  ],
  packages: [
    { id: 'pkg-1', name: 'Digital Identity', slug: 'digital-identity', tagline: 'The core foundations.', price: 4500, price_period: 'project', currency: 'USD', features: JSON.stringify([{text:'Logo Design & Type Curation',included:true},{text:'Premium Custom Webpage (Up to 5 sections)',included:true},{text:'Fully Responsive Motion Integration',included:true},{text:'3D Interactive Components',included:false}]), deliverables: JSON.stringify(['Style Guide PDF','Interactive Webpage Code','Logo Vector Kit']), timeline: '3-4 weeks', expected_outcome: 'A premium, unified launchpad.', is_recommended: false, is_active: true, display_order: 1 },
    { id: 'pkg-2', name: 'Cinematic Experience', slug: 'cinematic-experience', tagline: 'Complete visual takeover.', price: 9500, price_period: 'project', currency: 'USD', features: JSON.stringify([{text:'Logo Design & Type Curation',included:true},{text:'Custom Multi-page Showcase',included:true},{text:'3D Interactive Glass Centerpiece',included:true},{text:'Custom WebGL Shader Transitions',included:true}]), deliverables: JSON.stringify(['Style Guide PDF','Complete WebGL-Enabled Site','Video Walkthroughs']), timeline: '6-8 weeks', expected_outcome: 'A showstopping digital presence.', is_recommended: true, is_active: true, display_order: 2 },
    { id: 'pkg-3', name: 'Enterprise Legacy', slug: 'enterprise-legacy', tagline: 'For market leaders.', price: 18000, price_period: 'project', currency: 'USD', features: JSON.stringify([{text:'Logo Design & Type Curation',included:true},{text:'Bespoke Interactive Platform',included:true},{text:'3D Glass Centerpiece & Particles',included:true},{text:'Full CRM & CMS Integrations',included:true}]), deliverables: JSON.stringify(['Custom Branding System','Full-Scale Enterprise Portal']), timeline: '10-12 weeks', expected_outcome: 'A completely bespoke digital ecosystem.', is_recommended: false, is_active: true, display_order: 3 }
  ],
  package_addons: [
    { id: 'addon-1', name: 'Interactive 3D Asset Integration', description: 'Implementation of high-poly 3D models with interactive shaders.', price: 2500, period: 'one-time', is_active: true, display_order: 1 },
    { id: 'addon-2', name: 'Monthly Content Management', description: 'Active adjustments of your CMS by our design team.', price: 800, period: 'month', is_active: true, display_order: 2 }
  ],
  leads: [],
  lead_notes: [],
  lead_status_history: [],
  finance_entries: [
    { id: 'fin-1', date: '2026-06-01', client_name: 'Onyx Switzerland', service_id: 'serv-1', amount: 9500, currency: 'USD', type: 'income', category: 'Project Fee', notes: 'First milestone' },
    { id: 'fin-2', date: '2026-06-03', client_name: 'Maison Art', service_id: 'serv-2', amount: 4500, currency: 'USD', type: 'income', category: 'Project Fee', notes: 'Contract signing deposit' }
  ],
  media_library: [
    { id: 'med-1', filename: 'watch_thumbnail.jpg', file_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', file_type: 'image', mime_type: 'image/jpeg', file_size: 142000, folder: 'portfolio' },
    { id: 'med-2', filename: 'gallery_thumbnail.jpg', file_url: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=600&auto=format&fit=crop&q=80', file_type: 'image', mime_type: 'image/jpeg', file_size: 98000, folder: 'portfolio' }
  ],
  admin_profiles: [
    { id: 'admin-1', full_name: 'Alexander Grey', role: 'super_admin', avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' }
  ]
};

const initLocalStorage = () => {
  Object.entries(DEFAULTS).forEach(([key, val]) => {
    const existing = localStorage.getItem(`lc_${key}`);
    if (!existing || existing === '[]' || existing === 'undefined') {
      localStorage.setItem(`lc_${key}`, JSON.stringify(val));
    } else if (key === 'site_settings') {
      // Merge missing site settings
      try {
        const currentSettings = JSON.parse(existing);
        let updated = false;
        val.forEach(defaultSetting => {
          if (!currentSettings.find(s => s.key === defaultSetting.key)) {
            currentSettings.push(defaultSetting);
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem(`lc_${key}`, JSON.stringify(currentSettings));
        }
      } catch (e) {
        console.error('Error merging site settings', e);
      }
    }
  });
};

initLocalStorage();

// Local Helper
const mockDb = {
  get: (table) => JSON.parse(localStorage.getItem(`lc_${table}`) || '[]'),
  set: (table, data) => localStorage.setItem(`lc_${table}`, JSON.stringify(data))
};

// ═══════════════════════════════════════════════════════════════
// CRUD Operations
// ═══════════════════════════════════════════════════════════════
export const fetchSection = async (table, filters = {}) => {
  if (supabase) {
    let query = supabase.from(table).select('*');
    Object.entries(filters).forEach(([key, val]) => { query = query.eq(key, val); });
    const { data, error } = await query;
    if (error) throw error;
    if (!data || data.length === 0) {
      let mockData = mockDb.get(table);
      Object.entries(filters).forEach(([key, val]) => { mockData = mockData.filter(item => item[key] === val); });
      return mockData;
    }
    return data;
  } else {
    await new Promise(r => setTimeout(r, 150));
    let data = mockDb.get(table);
    Object.entries(filters).forEach(([key, val]) => { data = data.filter(item => item[key] === val); });
    return data;
  }
};

export const insertRecord = async (table, record) => {
  if (supabase) {
    const { data, error } = await supabase.from(table).insert([record]).select();
    if (error) throw error;
    return data;
  } else {
    await new Promise(r => setTimeout(r, 100));
    const data = mockDb.get(table);
    const newRecord = { id: `mock-${Date.now()}-${Math.random().toString(36).slice(2)}`, created_at: new Date().toISOString(), ...record };
    data.push(newRecord);
    mockDb.set(table, data);
    broadcastChange(table, 'INSERT');
    window.dispatchEvent(new CustomEvent(`realtime_${table}`, { detail: { event: 'INSERT', new: newRecord } }));
    return [newRecord];
  }
};

export const updateRecord = async (table, id, updates) => {
  if (supabase) {
    const { data, error } = await supabase.from(table).update(updates).eq('id', id).select();
    if (error) throw error;
    return data;
  } else {
    await new Promise(r => setTimeout(r, 100));
    const data = mockDb.get(table);
    let index = data.findIndex(item => String(item.id) === String(id));
    if (index === -1) index = data.findIndex(item => item.key && String(item.key) === String(id));
    if (index === -1) throw new Error('Record not found: ' + id);
    const oldRecord = data[index];
    const updatedRecord = { ...oldRecord, ...updates, updated_at: new Date().toISOString() };
    data[index] = updatedRecord;
    mockDb.set(table, data);
    broadcastChange(table, 'UPDATE');
    window.dispatchEvent(new CustomEvent(`realtime_${table}`, { detail: { event: 'UPDATE', new: updatedRecord, old: oldRecord } }));
    return [updatedRecord];
  }
};

export const deleteRecord = async (table, id) => {
  if (supabase) {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) throw error;
    return true;
  } else {
    await new Promise(r => setTimeout(r, 100));
    let data = mockDb.get(table);
    let oldRecord = data.find(item => String(item.id) === String(id));
    if (!oldRecord) oldRecord = data.find(item => item.key && String(item.key) === String(id));
    data = data.filter(item => String(item.id) !== String(id) && !(item.key && String(item.key) === String(id)));
    mockDb.set(table, data);
    broadcastChange(table, 'DELETE');
    window.dispatchEvent(new CustomEvent(`realtime_${table}`, { detail: { event: 'DELETE', old: oldRecord } }));
    return true;
  }
};

// ═══════════════════════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════════════════════
export const mockAuth = {
  signIn: async (email, password) => {
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    } else {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (email === 'Anish@Thapa' && password === '20661116') {
        const session = { user: { email, id: 'admin-1' }, access_token: 'mock-token' };
        sessionStorage.setItem('lc_session', JSON.stringify(session));
        return session;
      }
      throw new Error('Invalid credentials. Access denied.');
    }
  },
  signOut: async () => {
    if (supabase) { await supabase.auth.signOut(); } else { sessionStorage.removeItem('lc_session'); }
  },
  getSession: () => {
    if (supabase) { return supabase.auth.getSession(); } else {
      const session = sessionStorage.getItem('lc_session');
      return session ? JSON.parse(session) : null;
    }
  }
};

// ═══════════════════════════════════════════════════════════════
// CROSS-DEVICE DATA EXPORT / IMPORT
// ═══════════════════════════════════════════════════════════════
export const dataSync = {
  exportAll: () => {
    const allData = {};
    const tables = Object.keys(DEFAULTS);
    tables.forEach(t => { allData[t] = mockDb.get(t); });
    return JSON.stringify(allData, null, 2);
  },
  importAll: (jsonString) => {
    try {
      const allData = JSON.parse(jsonString);
      Object.entries(allData).forEach(([table, records]) => {
        if (Array.isArray(records)) { mockDb.set(table, records); }
      });
      return true;
    } catch (e) {
      console.error('Import failed', e);
      return false;
    }
  },
  resetToDefaults: () => {
    Object.entries(DEFAULTS).forEach(([key, val]) => {
      localStorage.setItem(`lc_${key}`, JSON.stringify(val));
    });
  }
};
