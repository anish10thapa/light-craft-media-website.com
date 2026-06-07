/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Shared Admin Layout Helper
   Auto-injects sidebar, topbar, checks auth, and handles logout.
   ═══════════════════════════════════════════════════════════════ */

import { mockAuth, dataSync } from '../js/supabase.js';

export function checkAuthAndInjectLayout(pageTitle) {
  // 1. Session check
  const session = mockAuth.getSession();
  if (!session) {
    window.location.href = './login.html';
    return;
  }

  // 2. Wrap body content in standard admin layout elements
  const originalContent = document.body.innerHTML;
  
  document.body.innerHTML = `
    <div class="admin-layout" id="admin-main-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="admin-sidebar-logo">
          <svg width="24" height="24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="fill: none;">
            <circle cx="50" cy="50" r="45" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />
            <text x="50" y="58" font-family="var(--font-display)" font-size="28" font-weight="600" fill="var(--lc-lavender)" text-anchor="middle">LC</text>
          </svg>
          <span class="admin-sidebar-logo-text">LightCraft OS</span>
        </div>
        
        <nav class="admin-sidebar-nav">
          <a href="./index.html" class="admin-nav-link" id="nav-dash">
            <span class="admin-nav-link-icon">⎔</span> Dashboard
          </a>
          <a href="./crm.html" class="admin-nav-link" id="nav-crm">
            <span class="admin-nav-link-icon">⎗</span> CRM Leads
          </a>
          <a href="./content.html" class="admin-nav-link" id="nav-cms">
            <span class="admin-nav-link-icon">⌬</span> CMS Content
          </a>
          <a href="./live-editor.html" class="admin-nav-link" id="nav-live">
            <span class="admin-nav-link-icon">⎈</span> Live Site Editor
          </a>
          <a href="./media.html" class="admin-nav-link" id="nav-media">
            <span class="admin-nav-link-icon">⌺</span> Media Library
          </a>
          <a href="./finance.html" class="admin-nav-link" id="nav-finance">
            <span class="admin-nav-link-icon">⌸</span> Finance Ledger
          </a>
        </nav>

        <div style="margin-top: auto; display: flex; flex-direction: column; gap: 0.5rem;">
          <button class="btn btn-ghost btn-sm" id="admin-sync-btn" style="width: 100%; color: var(--lc-lavender); cursor: pointer; border: 1px solid rgba(201,168,224,0.2);">
            ⟳ Data Sync
          </button>
          <button class="btn btn-ghost btn-sm" id="admin-logout-btn" style="width: 100%; color: var(--lc-blush); cursor: pointer;">
            Logout ⏏
          </button>
        </div>
      </aside>

      <!-- Main Panel -->
      <main class="admin-main">
        <!-- Top Bar -->
        <header class="admin-topbar">
          <h1 class="admin-topbar-title">${pageTitle}</h1>
          <div class="admin-topbar-actions">
            <div class="admin-notification-bell" style="cursor: pointer;">
              <span>🔔</span>
              <div class="admin-notification-badge" id="notifications-badge" style="display: none;"></div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" alt="Admin Avatar">
              <span style="font-size: var(--text-xs); font-weight: 500;">Alexander</span>
            </div>
          </div>
        </header>

        <!-- Main Content Area -->
        <div class="admin-content">
          ${originalContent}
        </div>
      </main>
    </div>

    <!-- Data Sync Modal -->
    <div class="modal-overlay" id="sync-modal-overlay">
      <div class="modal" style="max-width: 500px;">
        <button class="btn-ghost" id="close-sync-modal" style="position: absolute; top: 1rem; right: 1rem; cursor: pointer;">✕</button>
        <h3 style="margin-bottom: 1rem;">⟳ Cross-Device Data Sync</h3>
        <p style="font-size: var(--text-sm); color: var(--lc-ink-muted); margin-bottom: 1.5rem;">
          Export your data as JSON from this device, then import it on another device to sync all content.
        </p>
        
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <button class="btn btn-primary" id="sync-export-btn" style="width: 100%; cursor: pointer;">
            ↓ Export All Data (Download JSON)
          </button>
          
          <div style="position: relative;">
            <button class="btn btn-secondary" id="sync-import-btn" style="width: 100%; cursor: pointer;">
              ↑ Import Data (Upload JSON)
            </button>
            <input type="file" id="sync-import-file" accept=".json" style="display: none;">
          </div>
          
          <hr style="border: none; border-top: 1px solid rgba(107,63,160,0.1);">
          
          <button class="btn btn-ghost" id="sync-reset-btn" style="width: 100%; color: var(--lc-blush); border: 1px solid rgba(244,172,183,0.3); cursor: pointer;">
            ⟲ Reset All Data to Defaults
          </button>
        </div>
      </div>
    </div>
  `;

  // 3. Highlight current active link
  const path = window.location.pathname;
  if (path.endsWith('index.html') || path.endsWith('/admin/')) {
    document.getElementById('nav-dash')?.classList.add('active');
  } else if (path.includes('crm.html')) {
    document.getElementById('nav-crm')?.classList.add('active');
  } else if (path.includes('content.html')) {
    document.getElementById('nav-cms')?.classList.add('active');
  } else if (path.includes('live-editor.html')) {
    document.getElementById('nav-live')?.classList.add('active');
  } else if (path.includes('media.html')) {
    document.getElementById('nav-media')?.classList.add('active');
  } else if (path.includes('finance.html')) {
    document.getElementById('nav-finance')?.classList.add('active');
  }

  // 4. Bind logout
  document.getElementById('admin-logout-btn')?.addEventListener('click', async () => {
    await mockAuth.signOut();
    window.location.href = './login.html';
  });

  // 5. Bind Data Sync Modal
  const syncModalOverlay = document.getElementById('sync-modal-overlay');
  document.getElementById('admin-sync-btn')?.addEventListener('click', () => {
    syncModalOverlay.classList.add('active');
  });
  document.getElementById('close-sync-modal')?.addEventListener('click', () => {
    syncModalOverlay.classList.remove('active');
  });

  // Export
  document.getElementById('sync-export-btn')?.addEventListener('click', () => {
    const jsonStr = dataSync.exportAll();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lightcraft-data-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    alert('Data exported! Transfer this file to your other device and use Import.');
  });

  // Import
  const importFileInput = document.getElementById('sync-import-file');
  document.getElementById('sync-import-btn')?.addEventListener('click', () => {
    importFileInput.click();
  });
  importFileInput?.addEventListener('change', () => {
    if (importFileInput.files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const success = dataSync.importAll(e.target.result);
        if (success) {
          alert('Data imported successfully! Page will reload.');
          window.location.reload();
        } else {
          alert('Import failed. Please check the JSON file format.');
        }
      };
      reader.readAsText(importFileInput.files[0]);
    }
  });

  // Reset
  document.getElementById('sync-reset-btn')?.addEventListener('click', () => {
    if (confirm('This will erase ALL your changes and reset to default data. Are you sure?')) {
      dataSync.resetToDefaults();
      alert('Data reset to defaults. Page will reload.');
      window.location.reload();
    }
  });

  // 6. Custom cursor
  const cursorDot = document.getElementById('lc-cursor-dot');
  if (!cursorDot) {
    import('../js/cursor.js').then(module => { module.initCustomCursor(); });
  }

  // 7. Notifications
  checkUnreadLeadsCount();
  window.addEventListener('realtime_leads', (e) => {
    if (e.detail && e.detail.event === 'INSERT') { triggerNotificationBadge(); }
  });

  // 8. Listen for cross-tab sync to auto-reload
  window.addEventListener('lc_data_sync', () => {
    window.location.reload();
  });
}

function checkUnreadLeadsCount() {
  const leads = JSON.parse(localStorage.getItem('lc_leads') || '[]');
  const unreadCount = leads.filter(l => l.status === 'new').length;
  const badge = document.getElementById('notifications-badge');
  if (badge) {
    badge.style.display = unreadCount > 0 ? 'block' : 'none';
  }
}

function triggerNotificationBadge() {
  const badge = document.getElementById('notifications-badge');
  if (badge) {
    badge.style.display = 'block';
    const bell = document.querySelector('.admin-notification-bell');
    if (bell) {
      bell.style.transform = 'scale(1.2)';
      bell.style.transition = 'transform 0.15s ease';
      setTimeout(() => { bell.style.transform = 'scale(1)'; }, 150);
    }
  }
}
