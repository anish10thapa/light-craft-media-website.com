/* ═══════════════════════════════════════════════════════════════
   LIGHTCRAFT MEDIA — Cinematic Film Grain
   ═══════════════════════════════════════════════════════════════ */

export function initFilmGrain() {
  const grainDiv = document.createElement('div');
  grainDiv.id = 'lc-film-grain';

  const styles = `
    #lc-film-grain {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      z-index: var(--z-grain); pointer-events: none;
      opacity: 0.02; mix-blend-mode: overlay;
    }
  `;

  const styleSheet = document.createElement('style');
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
  document.body.appendChild(grainDiv);

  let baseFrequency = 0.65;

  const updateGrain = () => {
    baseFrequency = 0.6 + Math.random() * 0.1;
    
    const svgNoise = `
      <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="${baseFrequency}" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.1 0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(%23noise)"/>
      </svg>
    `;
    
    const encoded = btoa(svgNoise.trim());
    grainDiv.style.backgroundImage = `url("data:image/svg+xml;base64,${encoded}")`;
  };

  setInterval(updateGrain, 150);
}
