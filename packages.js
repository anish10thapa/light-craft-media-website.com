/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Packages Page Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection } from './supabase.js';

export async function loadPackagesPage() {
  const container = document.getElementById('packages-list-container');
  const addonsContainer = document.getElementById('addons-list-container');
  const calcPkgName = document.getElementById('calc-package-name');
  const calcAddonsCount = document.getElementById('calc-addons-count');
  const calcTotalPrice = document.getElementById('calc-total-price');
  const submitBtn = document.getElementById('calc-submit-btn');

  if (!container) return;

  try {
    const [packages, addons] = await Promise.all([
      fetchSection('packages', { is_active: true }),
      fetchSection('package_addons', { is_active: true })
    ]);

    // Sort
    packages.sort((a, b) => a.display_order - b.display_order);
    addons.sort((a, b) => a.display_order - b.display_order);

    // State
    let selectedPackage = packages.find(p => p.is_recommended) || packages[0];
    let selectedAddons = [];

    // Render Packages
    const renderPackages = () => {
      container.innerHTML = packages.map(pkg => {
        let features = [];
        let deliverables = [];
        try {
          features = JSON.parse(pkg.features) || [];
          deliverables = JSON.parse(pkg.deliverables) || [];
        } catch (e) {}

        const isSelected = selectedPackage && selectedPackage.id === pkg.id;
        const selectedClass = isSelected ? 'selected' : '';
        const recClass = pkg.is_recommended ? 'recommended' : '';

        const featuresHTML = features.map(f => `
          <li style="opacity: ${f.included ? 1 : 0.4};">
            ${f.included ? '✓' : '✕'} ${f.text}
          </li>
        `).join('');

        const deliverablesHTML = deliverables.map(d => `
          <span class="chip" style="margin-bottom:0.25rem;">${d}</span>
        `).join('');

        return `
          <div class="package-card ${recClass} ${selectedClass} reveal" data-id="${pkg.id}" style="cursor: none; border-color: ${isSelected ? 'var(--lc-plum)' : ''};">
            ${pkg.is_recommended ? '<span class="badge badge-sparkle" style="position: absolute; top: 1rem; right: 1rem;">Recommended</span>' : ''}
            <h3 class="package-name">${pkg.name}</h3>
            <p class="package-tagline">${pkg.tagline}</p>
            <div class="package-price">$${pkg.price.toLocaleString()}</div>
            <div class="package-period">per ${pkg.price_period}</div>
            
            <ul class="package-features" style="margin-top: 1rem;">
              ${featuresHTML}
            </ul>

            <div style="margin-top: 1rem; border-top: 1px solid rgba(107,63,160,0.04); padding-top: 1rem;">
              <span class="overline" style="font-size: 9px; display: block; margin-bottom: 0.5rem;">Deliverables</span>
              ${deliverablesHTML}
            </div>

            <button class="btn ${isSelected ? 'btn-primary' : 'btn-secondary'}" style="width: 100%; margin-top: 1.5rem;">
              ${isSelected ? 'Selected Plan' : 'Configure Blueprint'}
            </button>
          </div>
        `;
      }).join('');

      // Add click listeners to cards
      container.querySelectorAll('.package-card').forEach(card => {
        card.addEventListener('click', () => {
          const id = card.getAttribute('data-id');
          selectedPackage = packages.find(p => p.id === id);
          renderPackages();
          calculateTotal();
        });
      });
    };

    // Render Addons
    const renderAddons = () => {
      if (!addonsContainer) return;
      
      addonsContainer.innerHTML = addons.map(addon => {
        const isSelected = selectedAddons.some(a => a.id === addon.id);
        const selClass = isSelected ? 'selected' : '';
        const checked = isSelected ? 'checked' : '';

        return `
          <div class="addon-row ${selClass}" data-id="${addon.id}">
            <input type="checkbox" class="addon-checkbox" ${checked}>
            <div>
              <strong style="font-size: var(--text-sm);">${addon.name}</strong>
              <p style="margin: 0.25rem 0 0 0; font-size: var(--text-xs); color: var(--lc-ink-muted);">${addon.description}</p>
            </div>
            <div style="font-family: var(--font-mono); font-size: var(--text-sm); font-weight: 500; color: var(--lc-plum);">$${addon.price.toLocaleString()}</div>
          </div>
        `;
      }).join('');

      // Add click handlers to addon rows
      addonsContainer.querySelectorAll('.addon-row').forEach(row => {
        row.addEventListener('click', (e) => {
          const id = row.getAttribute('data-id');
          const addon = addons.find(a => a.id === id);
          
          // Toggle checkbox state if target is not the input (to prevent double click events)
          const checkbox = row.querySelector('.addon-checkbox');
          if (e.target !== checkbox) {
            checkbox.checked = !checkbox.checked;
          }

          if (checkbox.checked) {
            if (!selectedAddons.some(a => a.id === id)) {
              selectedAddons.push(addon);
            }
          } else {
            selectedAddons = selectedAddons.filter(a => a.id !== id);
          }

          renderAddons();
          calculateTotal();
        });
      });
    };

    // Calculate Total
    const calculateTotal = () => {
      if (!selectedPackage) return;

      const packagePrice = Number(selectedPackage.price);
      const addonsPrice = selectedAddons.reduce((sum, a) => sum + Number(a.price), 0);
      const total = packagePrice + addonsPrice;

      if (calcPkgName) calcPkgName.innerText = selectedPackage.name;
      if (calcAddonsCount) calcAddonsCount.innerText = `${selectedAddons.length} Selected`;
      if (calcTotalPrice) calcTotalPrice.innerText = `$${total.toLocaleString()}`;
    };

    // Initialize Page
    renderPackages();
    renderAddons();
    calculateTotal();

    // Trigger reveal fade transitions
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));

    // Submit Action
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (!selectedPackage) return;
        const addonsQuery = selectedAddons.map(a => a.id).join(',');
        window.location.href = `./inquiry.html?package=${selectedPackage.slug}&addons=${addonsQuery}`;
      });
    }

  } catch (err) {
    console.error('Error rendering packages pricing', err);
  }
}
