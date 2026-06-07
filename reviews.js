/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Reviews Page Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection, insertRecord } from './supabase.js';

export async function loadReviewsPage() {
  const container = document.getElementById('reviews-grid-container');
  const starInputContainer = document.getElementById('review-rating-stars');
  const ratingValueInput = document.getElementById('review-rating-value');
  const form = document.getElementById('testimonial-form');

  if (!container) return;

  try {
    // Render list
    const testimonials = await fetchSection('testimonials', { is_published: true });
    
    // Sort
    testimonials.sort((a, b) => a.display_order - b.display_order);

    container.innerHTML = testimonials.map(t => `
      <div class="review-card reveal">
        <div class="stars" style="margin-bottom: var(--space-sm);">
          ${Array(t.rating).fill('<span class="star">★</span>').join('')}
          ${Array(5 - t.rating).fill('<span class="star empty">★</span>').join('')}
        </div>
        <blockquote class="review-card-quote">"${t.content}"</blockquote>
        <div style="display: flex; align-items: center; gap: 0.75rem; margin-top: var(--space-md);">
          <img src="${t.client_photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80'}" style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover;" alt="${t.client_name}">
          <div>
            <div style="font-weight: 600; font-size: var(--text-sm);">${t.client_name}</div>
            <div style="font-size: var(--text-xs); color: var(--lc-ink-muted);">${t.role}, ${t.company}</div>
          </div>
        </div>
        ${t.result_metric ? `
          <div style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid rgba(107,63,160,0.04); display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: var(--text-xs); color: var(--lc-ink-muted); text-transform: uppercase;">Outcome</span>
            <span style="font-family: var(--font-mono); font-size: var(--text-sm); color: var(--lc-plum); font-weight: 500;">${t.result_metric}</span>
          </div>
        ` : ''}
      </div>
    `).join('');

    // Trigger entrances
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));

    // Rating Selection interactive stars
    if (starInputContainer && ratingValueInput) {
      const starBtns = starInputContainer.querySelectorAll('.rating-star-btn');
      starBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const ratingVal = parseInt(btn.getAttribute('data-rating'));
          ratingValueInput.value = ratingVal;
          
          starBtns.forEach((b, idx) => {
            if (idx < ratingVal) {
              b.classList.add('active');
            } else {
              b.classList.remove('active');
            }
          });
        });
      });
    }

    // Audio Testimonial Play Logic
    const playBtn = document.getElementById('play-statement-btn');
    const audioEl = document.getElementById('testimonial-audio');
    if (playBtn && audioEl) {
      playBtn.addEventListener('click', () => {
        if (audioEl.paused) {
          audioEl.play();
          playBtn.innerText = 'Pause Statement ⏸';
        } else {
          audioEl.pause();
          playBtn.innerText = 'Play Statement ▻';
        }
      });
      audioEl.addEventListener('ended', () => {
        playBtn.innerText = 'Play Statement ▻';
      });
    }

    // Submit Form
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const record = {
          client_name: document.getElementById('review-client-name').value,
          role: document.getElementById('review-client-role').value,
          company: document.getElementById('review-company').value,
          rating: parseInt(ratingValueInput.value),
          content: document.getElementById('review-content').value,
          result_metric: document.getElementById('review-metric').value || null,
          result_label: document.getElementById('review-metric-label').value || null,
          client_photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80', // placeholder avatar
          type: 'written',
          is_featured: false,
          is_published: true, // Auto-publish for demonstration/offline CRM flow
          display_order: 99
        };

        try {
          const submitBtn = form.querySelector('button[type="submit"]');
          submitBtn.disabled = true;
          submitBtn.innerText = 'Submitting...';

          await insertRecord('testimonials', record);

          // Send Email via FormSubmit API
          const formData = new FormData(form);
          await fetch('https://formsubmit.co/ajax/lightcraftmedia1@gmail.com', {
            method: 'POST',
            body: formData
          });

          // Success notification
          const successDiv = document.createElement('div');
          successDiv.className = 'feedback feedback-success';
          successDiv.style.marginTop = '1rem';
          successDiv.innerText = 'Your review has been successfully submitted! It will appear on the feed shortly.';
          form.appendChild(successDiv);

          // Refresh grid dynamically
          setTimeout(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerText = 'Submit Testimony →';
            successDiv.remove();
            loadReviewsPage(); // Reload list
          }, 2000);

        } catch (err) {
          console.error(err);
          const errDiv = document.createElement('div');
          errDiv.className = 'feedback feedback-error';
          errDiv.style.marginTop = '1rem';
          errDiv.innerText = 'Failed to submit review. Please try again.';
          form.appendChild(errDiv);
          setTimeout(() => errDiv.remove(), 4000);
        }
      });
    }

  } catch (err) {
    console.error('Error rendering reviews', err);
  }
}
