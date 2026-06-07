/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Multi-step Inquiry Funnel Logic
   ═══════════════════════════════════════════════════════════════ */

import { fetchSection, insertRecord } from './supabase.js';

export async function loadInquiryPage() {
  const form = document.getElementById('lead-inquiry-form');
  const servicesContainer = document.getElementById('inquiry-services-checkboxes');
  const packagesContainer = document.getElementById('inquiry-packages-radios');
  const addonsContainer = document.getElementById('inquiry-addons-checkboxes');
  const uploadZone = document.getElementById('lead-upload-zone');
  const fileInput = document.getElementById('lead-file-input');
  const filesList = document.getElementById('lead-uploaded-files');

  if (!form) return;

  // Step state
  let currentStep = 1;
  const totalSteps = 5;
  let uploadedFiles = [];

  try {
    // 1. Fetch dynamic options from database
    const [services, packages, addons] = await Promise.all([
      fetchSection('services', { is_active: true }),
      fetchSection('packages', { is_active: true }),
      fetchSection('package_addons', { is_active: true })
    ]);

    // Render Services Checklist (Step 2)
    if (servicesContainer) {
      servicesContainer.innerHTML = services.map(s => `
        <label class="checkbox-card" data-id="${s.id}" style="cursor: none;">
          <input type="checkbox" name="services" value="${s.id}">
          <span>${s.name}</span>
        </label>
      `).join('');
      
      // Bind visual toggles
      servicesContainer.querySelectorAll('.checkbox-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const cb = card.querySelector('input');
          if (e.target !== cb) cb.checked = !cb.checked;
          card.classList.toggle('selected', cb.checked);
        });
      });
    }

    // Render Packages Radios (Step 3)
    if (packagesContainer) {
      packagesContainer.innerHTML = packages.map(p => `
        <label class="checkbox-card radio-card" data-id="${p.id}" style="cursor: none;">
          <input type="radio" name="package" value="${p.id}">
          <div style="text-align: left;">
            <strong>${p.name}</strong><br>
            <span style="font-size: 11px; opacity:0.75;">$${p.price.toLocaleString()}</span>
          </div>
        </label>
      `).join('');

      packagesContainer.querySelectorAll('.checkbox-card').forEach(card => {
        card.addEventListener('click', () => {
          packagesContainer.querySelectorAll('.checkbox-card').forEach(c => c.classList.remove('selected'));
          const radio = card.querySelector('input');
          radio.checked = true;
          card.classList.add('selected');
        });
      });
    }

    // Render Add-ons (Step 3)
    if (addonsContainer) {
      addonsContainer.innerHTML = addons.map(a => `
        <label class="checkbox-card" data-id="${a.id}" style="cursor: none;">
          <input type="checkbox" name="addons" value="${a.id}">
          <div style="text-align: left;">
            <strong>${a.name}</strong><br>
            <span style="font-size: 10px; opacity: 0.75;">+$${a.price.toLocaleString()}</span>
          </div>
        </label>
      `).join('');

      addonsContainer.querySelectorAll('.checkbox-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const cb = card.querySelector('input');
          if (e.target !== cb) cb.checked = !cb.checked;
          card.classList.toggle('selected', cb.checked);
        });
      });
    }

    // 2. Parse URL parameters (preconfigured selections from packages/detail page)
    const urlParams = new URLSearchParams(window.location.search);
    const preService = urlParams.get('service');
    const prePackage = urlParams.get('package');
    const preAddons = urlParams.get('addons') ? urlParams.get('addons').split(',') : [];

    let jumpedToBrief = false;

    if (preService && servicesContainer) {
      const card = servicesContainer.querySelector(`.checkbox-card[data-id="${preService}"]`);
      if (card) {
        const cb = card.querySelector('input');
        cb.checked = true;
        card.classList.add('selected');
        jumpedToBrief = true;
      }
    }

    if (prePackage && packagesContainer) {
      const match = packages.find(p => p.slug === prePackage);
      if (match) {
        const card = packagesContainer.querySelector(`.checkbox-card[data-id="${match.id}"]`);
        if (card) {
          const radio = card.querySelector('input');
          radio.checked = true;
          card.classList.add('selected');
          jumpedToBrief = true;
        }
      }
    }

    if (preAddons.length > 0 && addonsContainer) {
      preAddons.forEach(addonId => {
        const card = addonsContainer.querySelector(`.checkbox-card[data-id="${addonId}"]`);
        if (card) {
          const cb = card.querySelector('input');
          cb.checked = true;
          card.classList.add('selected');
        }
      });
    }

    // High end flow shortcut: if preconfigured, skip setup and jump directly to Brief stage (Step 4)
    if (jumpedToBrief) {
      goToStep(4);
    }

    // 3. Step transition controls
    const nextBtns = form.querySelectorAll('.next-step-btn');
    const prevBtns = form.querySelectorAll('.prev-step-btn');

    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
          goToStep(currentStep + 1);
        }
      });
    });

    prevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        goToStep(currentStep - 1);
      });
    });

    function goToStep(step) {
      currentStep = step;
      
      // Hide all panels
      form.querySelectorAll('.inquiry-step-panel').forEach(p => p.classList.remove('active'));
      
      // Show target panel
      const targetPanel = form.querySelector(`#panel-step-${step}`);
      if (targetPanel) targetPanel.classList.add('active');

      // Update progress indicators
      for (let i = 1; i <= totalSteps; i++) {
        const ind = document.getElementById(`indicator-step-${i}`);
        if (!ind) continue;

        ind.classList.remove('active', 'completed');
        if (i === step) {
          ind.classList.add('active');
        } else if (i < step) {
          ind.classList.add('completed');
        }
      }
    }

    function validateStep(step) {
      if (step === 1) {
        const name = document.getElementById('lead-name').value.trim();
        const company = document.getElementById('lead-company').value.trim();
        const email = document.getElementById('lead-email').value.trim();
        
        if (!name || !company || !email) {
          alert('Please fill out all contact credentials.');
          return false;
        }
      }
      if (step === 2) {
        const checkedServices = form.querySelectorAll('input[name="services"]:checked');
        if (checkedServices.length === 0) {
          alert('Please select at least one required capability.');
          return false;
        }
      }
      if (step === 3) {
        const checkedPkg = form.querySelector('input[name="package"]:checked');
        if (!checkedPkg) {
          alert('Please select an engagement blueprint plan.');
          return false;
        }
      }
      return true;
    }

    // 4. Drag-and-drop file upload logic
    if (uploadZone && fileInput) {
      uploadZone.addEventListener('click', () => fileInput.click());

      uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
      });

      uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
      });

      uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
          handleFiles(e.dataTransfer.files);
        }
      });

      fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
          handleFiles(fileInput.files);
        }
      });
    }

    function handleFiles(files) {
      Array.from(files).forEach(file => {
        const fileId = `file-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
        
        // Output file item to UI
        const item = document.createElement('div');
        item.className = 'uploaded-file-item';
        item.id = fileId;
        item.innerHTML = `
          <span>${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
          <span class="file-progress-lbl">Uploading... 0%</span>
        `;
        filesList.appendChild(item);

        // Emulate upload progress
        let pct = 0;
        const interval = setInterval(() => {
          pct += 20;
          const lbl = item.querySelector('.file-progress-lbl');
          if (pct >= 100) {
            clearInterval(interval);
            lbl.innerText = 'Completed';
            uploadedFiles.push({
              filename: file.name,
              file_url: `https://mock-storage.lightcraft.media/briefs/${file.name}`,
              file_size: file.size,
              mime_type: file.type
            });
          } else {
            lbl.innerText = `Uploading... ${pct}%`;
          }
        }, 150);
      });
    }

    // 5. Submit Form
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Collect data
      const selectedServiceVal = form.querySelector('input[name="services"]:checked')?.value;
      const selectedPkgVal = form.querySelector('input[name="package"]:checked')?.value;
      const selectedAddonsArr = Array.from(form.querySelectorAll('input[name="addons"]:checked')).map(cb => cb.value);

      const lead = {
        full_name: document.getElementById('lead-name').value,
        company: document.getElementById('lead-company').value,
        email: document.getElementById('lead-email').value,
        phone: document.getElementById('lead-phone').value || null,
        service_id: selectedServiceVal,
        package_id: selectedPkgVal,
        selected_addons: JSON.stringify(selectedAddonsArr),
        budget_range: document.getElementById('lead-budget').value,
        timeline: document.getElementById('lead-timeline').value,
        brief: document.getElementById('lead-brief').value,
        files: JSON.stringify(uploadedFiles),
        status: 'new',
        urgency: 'warm'
      };

      try {
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting Brief...';

        // Save locally to mock DB
        await insertRecord('leads', lead);

        // Send Email via FormSubmit API
        const formData = new FormData(form);
        // Append dynamically selected arrays if needed (or rely on what FormData naturally picks up)
        formData.set('services', selectedServiceVal || 'None');
        formData.set('package', selectedPkgVal || 'None');
        formData.set('addons', JSON.stringify(selectedAddonsArr));

        await fetch('https://formsubmit.co/ajax/lightcraftmedia1@gmail.com', {
            method: 'POST',
            body: formData
        });

        // Render success page view within card
        form.innerHTML = `
          <div style="text-align: center; padding: var(--space-xl) 0;">
            <div style="font-size: 3rem; margin-bottom: var(--space-md);">✧</div>
            <h2 style="font-family: var(--font-display); font-size: var(--text-2xl); margin-bottom: 0.5rem;">Brief Lodged Successfully</h2>
            <p style="color: var(--lc-ink-muted); max-width: 500px; margin: 0 auto var(--space-lg);">
              Thank you. Your configuration coordinates have been processed. Elena Rostova and our design team will review details and follow up within one business day.
            </p>
            <a href="./index.html" class="btn btn-secondary">Return Home</a>
          </div>
        `;

      } catch (err) {
        console.error(err);
        alert('Failed to lodge brief. Please try again.');
      }
    });

  } catch (err) {
    console.error('Error initializing inquiry page', err);
  }
}
