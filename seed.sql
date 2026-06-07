-- ═══════════════════════════════════════════════════════════════
-- LIGHTCRAFT MEDIA — Seed Data with Sample Images & Content
-- Run this in the Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════

-- ── 0. Backfill Missing Columns (Prevents "column does not exist" errors) ──
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS tagline text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS long_description text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS features jsonb;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS process_steps jsonb;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS tools jsonb;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS expected_results text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS results_list jsonb;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS illustration_url text;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS faq jsonb;

ALTER TABLE public.packages ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE public.packages ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;
ALTER TABLE public.packages ADD COLUMN IF NOT EXISTS is_recommended boolean DEFAULT false;
ALTER TABLE public.packages ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;

ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS skills jsonb;
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS social_links jsonb;
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS personal_motto text;

ALTER TABLE public.portfolio_projects ADD COLUMN IF NOT EXISTS is_published boolean DEFAULT true;
ALTER TABLE public.portfolio_projects ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;
ALTER TABLE public.portfolio_projects ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;

ALTER TABLE public.testimonials ADD COLUMN IF NOT EXISTS is_published boolean DEFAULT true;
ALTER TABLE public.testimonials ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;
ALTER TABLE public.testimonials ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;

ALTER TABLE public.package_addons ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;
ALTER TABLE public.package_addons ADD COLUMN IF NOT EXISTS display_order int DEFAULT 0;

-- ── 1. Site Settings ──
INSERT INTO public.site_settings (key, value, type, label) VALUES
  ('agency_name', 'LightCraft Media', 'text', 'Agency Name'),
  ('tagline', 'We craft light ideas.', 'text', 'Hero Tagline'),
  ('secondary_tagline', 'A premium motion, branding, and interactive production agency for luxury marks.', 'text', 'Hero Description'),
  ('contact_email', 'hello@lightcraft.media', 'text', 'Contact Email'),
  ('contact_phone', '+1 (800) 555-0199', 'text', 'Contact Phone'),
  ('address', '100 Studio Way, Suite 400, New York, NY', 'text', 'Address'),
  ('brand_story_text', 'LightCraft began with a single vision: to transform digital noise into cinematic resonance. We do not just build interfaces; we sculpt reflections. Every pixel is a glass prism, bending light to illuminate your brand truth. In a world drowning in templates, we choose craft. In a market flooded with clutter, we choose clarity.', 'text', 'Brand Story'),
  ('cta_headline', 'Are you ready to craft your light?', 'text', 'CTA Headline'),
  ('cta_subline', 'Partner with us to create a digital legacy that sets a new industry standard.', 'text', 'CTA Subtitle'),
  ('cta_button_label', 'Begin Collaboration', 'text', 'CTA Button Text'),
  ('footer_description', 'LightCraft Media is a luxury creative agency and interactive studio crafting digital legacies for ambitious brands worldwide.', 'text', 'Footer Description'),
  ('projects_count', '120+', 'text', 'Projects Count'),
  ('clients_count', '45+', 'text', 'Clients Count'),
  ('years_count', '15+', 'text', 'Years Count'),
  ('client_logos', '["https://images.unsplash.com/photo-1599305445671-ac291c95aba9?w=200&auto=format&fit=crop&q=60","https://images.unsplash.com/photo-1516876437184-593fda40c7cf?w=200&auto=format&fit=crop&q=60","https://images.unsplash.com/photo-1551490175-9988a75cf620?w=200&auto=format&fit=crop&q=60","https://images.unsplash.com/photo-1603349206295-dde20617cb6a?w=200&auto=format&fit=crop&q=60","https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=60","https://images.unsplash.com/photo-1557683316-973673baf926?w=200&auto=format&fit=crop&q=60"]', 'json', 'Client Logos')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- ── 2. CEO / Founder ──
INSERT INTO public.ceo (name, title, bio_paragraph_1, bio_paragraph_2, bio_paragraph_3, image_url, vision_statement, achievements, belief_statements, quotes, social_links)
VALUES (
  'Elena Rostova',
  'Founder & Creative Director',
  'Elena leads LightCraft with over fifteen years of experience directing high-end visual campaigns across fashion, architecture, and luxury hospitality. Her philosophy centers on confident gentleness—bringing luxury design sensibilities to interactive web productions that move audiences.',
  'Before founding LightCraft, she spent a decade art directing in Paris and Milan, working with couture fashion houses to translate tactile craftsmanship into digital expressions that honor the original material.',
  'She believes that animation is not decoration; it is behavior. A site must move like it has weight and memory. Every interaction should feel inevitable.',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
  'To create websites that feel like holding frosted glass up to the light—translucent, heavy, and undeniably precious.',
  '[{"label":"Projects Completed","value":"120+"},{"label":"Awwwards Nominations","value":"18"},{"label":"Industry Years","value":"15"}]',
  '["Simplicity is the final stage of sophistication.","If a detail does not serve the brand core, it is noise.","Motion is emotion made functional.","Restraint is the most powerful design tool."]',
  '[{"quote":"Luxury is not the addition of features; it is the absolute refinement of fundamentals.","context":"Interview with Design Weekly"}]',
  '{"linkedin":"https://linkedin.com","instagram":"https://instagram.com"}'
);

-- ── 3. Team Members ──
INSERT INTO public.team_members (name, role, bio, image_url, skills, social_links, personal_motto, display_order, is_featured, is_active) VALUES
  ('Julian Vance', 'Head of Motion & 3D', 'Julian turns digital canvases into immersive physical spaces using custom Three.js and shader-based rendering pipelines. His work has been featured in Awwwards and FWA.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', '[{"name":"Three.js","percentage":95},{"name":"WebGL Shaders","percentage":90},{"name":"Motion Design","percentage":88}]', '{"linkedin":"#","twitter":"#"}', 'Make pixels weigh something.', 1, true, true),
  ('Sophia Sterling', 'Lead Brand Strategist', 'Sophia defines the tone, posture, and positioning of luxury marks in a hyper-connected age. She has consulted for Fortune 500 companies and emerging couture houses alike.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', '[{"name":"Brand Strategy","percentage":98},{"name":"Copywriting","percentage":92},{"name":"Market Research","percentage":85}]', '{"linkedin":"#","instagram":"#"}', 'Position with precision.', 2, true, true),
  ('Marcus Chen', 'Senior Frontend Architect', 'Obsessed with fluid layout engines, spring physics, and loading times below 200ms. Marcus architects the performance backbone of every LightCraft project.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80', '[{"name":"JavaScript","percentage":98},{"name":"CSS Architecture","percentage":95},{"name":"Performance","percentage":93}]', '{"linkedin":"#","github":"#"}', 'Every millisecond matters.', 3, true, true),
  ('Amara Johnson', 'Art Director', 'Amara brings a decade of editorial design experience from Vogue and Harper''s Bazaar into the digital realm. She curates visual narratives that feel both timeless and contemporary.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80', '[{"name":"Art Direction","percentage":96},{"name":"Photography","percentage":88},{"name":"Color Theory","percentage":92}]', '{"linkedin":"#","behance":"#"}', 'Beauty in the restraint.', 4, false, true),
  ('Leo Nakamura', 'Sound & Audio Engineer', 'Leo crafts atmospheric audio landscapes that complement visual narratives. His background in film scoring brings cinematic depth to every web experience.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80', '[{"name":"Audio Design","percentage":94},{"name":"Music Production","percentage":90},{"name":"Post-Production","percentage":87}]', '{"linkedin":"#","soundcloud":"#"}', 'Sound is the invisible architecture.', 5, false, true);

-- ── 4. Services ──
INSERT INTO public.services (slug, name, tagline, description, long_description, features, process_steps, tools, expected_results, results_list, illustration_url, faq, display_order, is_active) VALUES
  ('interactive-design', 'Interactive Design', 'Sculpted digital experiences.', 'Websites that respond to the human touch with spring-physics motion and three-dimensional depth.', 'We construct digital platforms that function as immersive showrooms. By employing custom WebGL rendering, physics-based interactions, and hand-coded animations, your website becomes a memorable sensory experience that sets you apart from template-driven competitors. Every gesture, scroll, and hover is designed to feel organic and intentional.', '["3D Centerpieces & WebGL Scenes","Fluid Page Shader Transitions","Micro-interaction Libraries","Custom Cursor Choreography","Parallax Depth Systems"]', '[{"step":1,"title":"Visual Sculpting","description":"Drafting core motion assets and 3D prototypes"},{"step":2,"title":"Interactive Translation","description":"Programming physics engines and scroll triggers"},{"step":3,"title":"Performance Tuning","description":"GPU optimization and adaptive quality scaling"}]', '["Three.js","GSAP","WebGL","Vite","Custom Shaders"]', 'Unprecedented user engagement rates, 3x session duration increases, and high-fidelity brand retention across all device classes.', '[{"metric":"+312%","label":"Session Duration"},{"metric":"4.2s","label":"Avg. Page Time"},{"metric":"89%","label":"Scroll Depth"}]', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80', '[{"question":"Does this run smoothly on mobile?","answer":"Absolutely. We optimize GPU processing, toggle features dynamically based on device capability, and ensure 60fps on all target devices."},{"question":"Can I update the 3D content myself?","answer":"Yes, we build admin interfaces that let you swap 3D models and adjust parameters without touching code."}]', 1, true),
  ('luxury-branding', 'Luxury Branding', 'Unmistakable positioning.', 'Minimalist brand identities built on historical elegance, golden-ratio grids, and mathematical proportion.', 'We define how your brand speaks, moves, and breathes across digital and tactile touchpoints. From logo marks utilizing golden-ratio grids to custom serif type curation, we ensure a premium posture that positions your brand above the noise. Every color choice, every spacing decision, every typographic pairing is deliberate.', '["Logo Sculpting & Monograms","Custom Typographic Systems","Brand Style Manuals","Color Palette Architecture","Voice & Tone Guidelines"]', '[{"step":1,"title":"Strategic Auditing","description":"Assessing competitor landscapes and market positioning"},{"step":2,"title":"Aesthetic Blueprinting","description":"Curating unique visual and verbal assets"},{"step":3,"title":"Identity Delivery","description":"Comprehensive brand kit with usage guidelines"}]', '["Illustrator","Figma","Type Curation","Pantone Systems"]', 'A unified luxury identity that commands premium pricing and instant recognition across all channels.', '[{"metric":"2.5x","label":"Brand Recall"},{"metric":"+180%","label":"Perceived Value"},{"metric":"94%","label":"Brand Consistency"}]', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80', '[{"question":"Do you provide assets for print?","answer":"Yes, we deliver full print-ready vectors, Pantone-matched colors, and comprehensive branding guidelines for both digital and physical applications."},{"question":"How long does a full rebrand take?","answer":"Typically 4-6 weeks for a complete identity system, including research, concepting, and final delivery."}]', 2, true),
  ('cinematic-production', 'Cinematic Production', 'Motion with memory.', 'High-production values in web video, storytelling timelines, and atmospheric sound design.', 'We blend analog film texture with modern digital rendering to construct narratives that engage users on a visceral level. Every frame is curated to breathe with elegance. From atmospheric scroll-triggered video sequences to immersive audio landscapes, we create web experiences that feel like short films.', '["Atmospheric Shader Effects","Film Grain & Texture Grading","Spatial Audio Landscapes","Scroll-triggered Narratives","Cinematic Typography Animation"]', '[{"step":1,"title":"Storyboarding","description":"Creating key visual blocks and narrative arcs"},{"step":2,"title":"Production","description":"Filming, recording, and asset creation"},{"step":3,"title":"Compositing","description":"Post-production, color grading, and web optimization"}]', '["Premiere Pro","DaVinci Resolve","After Effects","Spatial Audio Tools"]', 'Elevated client conversion rates through emotional storytelling and immersive narrative experiences.', '[{"metric":"+80%","label":"Form Completion"},{"metric":"3.5m","label":"Cinematic Views"},{"metric":"12x","label":"Social Shares"}]', 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80', '[{"question":"Are video assets optimized for web load?","answer":"Yes, we render in high-performance WebM/MP4 with intelligent fallbacks, lazy loading, and adaptive bitrate streaming."},{"question":"Do you handle voiceover and music?","answer":"Absolutely. We have in-house audio production capabilities and partnerships with licensed music libraries."}]', 3, true);

-- ── 5. Portfolio Projects ──
INSERT INTO public.portfolio_projects (title, client_name, category_tag, challenge, solution, results, images, video_url, thumbnail_url, live_url, client_quote, client_name_for_quote, is_featured, is_published, display_order) VALUES
  ('Onyx Timepieces', 'Onyx Switzerland', 'Interactive Design', 'Onyx wanted to showcase a new mechanical watch online in a way that felt as tactile and premium as holding it in-store.', 'We built a high-fidelity 3D model with custom transmission materials, allowing users to scroll to wind the mechanism and inspect individual watch gears in real-time.', '[{"metric":"4.2%","label":"Pre-order Conversion"},{"metric":"+280%","label":"Time on Site"},{"metric":"92%","label":"Scroll Completion"}]', '["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1000&auto=format&fit=crop&q=80"]', '', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', '#', 'The 3D scroll interface achieved exactly what we wanted: virtual craftsmanship that honors our watchmaking heritage.', 'Henri de Voet, Creative Director at Onyx', true, true, 1),
  ('Maison de L''Art', 'Maison Art Gallery', 'Luxury Branding', 'Maison Art needed to reposition their contemporary art gallery for a younger, digital-first collector audience without losing their heritage credentials.', 'A visual identity built around a responsive serif monogram and a digital catalog that behaves like a physical art book—complete with page-turn animations and curated typography.', '[{"metric":"+150%","label":"Collector Inquiries"},{"metric":"3x","label":"Online Sales"},{"metric":"98%","label":"Brand Approval"}]', '["https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=1000&auto=format&fit=crop&q=80"]', '', 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=600&auto=format&fit=crop&q=80', '#', 'LightCraft brought a level of visual discipline we did not think possible on the web. Our collectors now prefer browsing online.', 'Sofia Laurent, Founder of Maison Art', true, true, 2),
  ('Elysian Fragrances', 'Elysian Paris', 'Cinematic Production', 'Elysian wanted to capture the sensory essence of their new perfume line in a digital format that could rival a television commercial.', 'An atmospheric, scroll-triggered video narrative overlayed with subtle animated film grain, ambient organic particle fields, and spatial audio that shifts as users move through the experience.', '[{"metric":"3.5m","label":"Cinematic Views"},{"metric":"+220%","label":"Brand Awareness"},{"metric":"12x","label":"Social Shares"}]', '["https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=1000&auto=format&fit=crop&q=80"]', '', 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80', '#', 'It is a stunning, cinematic masterclass. It feels like art, not an advertisement. Our customers are captivated.', 'Arthur Pendelton, CEO of Elysian Paris', true, true, 3);

-- ── 6. Testimonials ──
INSERT INTO public.testimonials (client_name, company, role, client_photo, type, content, rating, result_metric, result_label, is_featured, is_published, display_order) VALUES
  ('Marcus Chen', 'Solari Automotive', 'VP of Product Strategy', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', 'written', 'LightCraft designed a custom interactive platform that elevated Solari into the digital luxury space. The scroll animation feels heavy and organic, perfectly matching our brand values of precision engineering.', 5, '+300%', 'Form Conversion', true, true, 1),
  ('Clara Dubois', 'Aether Jewellers', 'Creative Director', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', 'written', 'Their visual restraint is outstanding. They knew exactly when to animate and when to keep still. The result is a website that feels like walking through a curated gallery—every moment is intentional.', 5, '20s+', 'Avg. Session Increase', false, true, 2),
  ('James Worthington', 'Meridian Hotels', 'Chief Marketing Officer', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', 'written', 'From the initial strategy session to final delivery, LightCraft demonstrated an extraordinary attention to detail. Our booking conversions have never been higher, and guests consistently praise our digital presence.', 5, '+180%', 'Booking Conversions', false, true, 3);

-- ── 7. Packages ──
INSERT INTO public.packages (name, slug, tagline, price, price_period, currency, features, deliverables, timeline, expected_outcome, is_recommended, is_active, display_order) VALUES
  ('Digital Identity', 'digital-identity', 'The core foundations.', 4500, 'project', 'USD', '[{"text":"High-end Logo Design & Type Curation","included":true},{"text":"Premium Custom Webpage (Up to 5 sections)","included":true},{"text":"Fully Responsive Motion Integration","included":true},{"text":"3D Interactive Components","included":false},{"text":"CMS Admin Dashboard","included":false}]', '["Style Guide PDF","Interactive Webpage Code","Logo Vector Kit","Brand Color System"]', '3-4 weeks', 'A premium, unified launchpad for your brand that commands attention and communicates quality from the first impression.', false, true, 1),
  ('Cinematic Experience', 'cinematic-experience', 'Complete visual takeover.', 9500, 'project', 'USD', '[{"text":"High-end Logo Design & Type Curation","included":true},{"text":"Custom Multi-page Showcase (Up to 10 pages)","included":true},{"text":"3D Interactive Glass Centerpiece","included":true},{"text":"Custom WebGL Shader Transitions","included":true},{"text":"CMS Admin Dashboard","included":true}]', '["Style Guide PDF","Complete WebGL-Enabled Site","Video Walkthroughs","Admin CMS Training","Performance Reports"]', '6-8 weeks', 'A showstopping digital presence that commands authority, captivates audiences, and converts visitors into loyal clients.', true, true, 2),
  ('Enterprise Legacy', 'enterprise-legacy', 'For market leaders.', 18000, 'project', 'USD', '[{"text":"High-end Logo Design & Type Curation","included":true},{"text":"Bespoke Interactive Platform","included":true},{"text":"3D Glass Centerpiece & Particles","included":true},{"text":"Full CRM & CMS Admin Integrations","included":true},{"text":"Ongoing Performance Optimization","included":true}]', '["Custom Branding System","Full-Scale Enterprise Portal","Continuous Optimization Program","Dedicated Account Manager","Priority Support"]', '10-12 weeks', 'A completely bespoke digital ecosystem with zero boundaries. Enterprise-grade performance meets luxury aesthetics.', false, true, 3);

-- ── 8. Package Add-ons ──
INSERT INTO public.package_addons (name, description, price, period, is_active, display_order) VALUES
  ('Interactive 3D Asset Integration', 'Implementation of high-poly 3D models with interactive shaders, optimized for web performance across all devices.', 2500, 'one-time', true, 1),
  ('Monthly Content Management', 'Active adjustments of your CMS content, images, copy, and layout by our design team. Includes performance monitoring.', 800, 'month', true, 2),
  ('Video Production Package', 'Professional video content creation including storyboarding, filming, editing, and web-optimized delivery.', 3500, 'one-time', true, 3);
