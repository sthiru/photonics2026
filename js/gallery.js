import PhotoSwipeLightbox from 'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.js';

for (let day = 0; day < 5; day++) {
  const gallery = document.querySelector('#gallery-day-' + day);
  if (!gallery) continue;

  const lightbox = new PhotoSwipeLightbox({
    gallery: '#gallery-day-' + day,
    children: 'a.gallery-thumb',
    pswpModule: () => import('https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js')
  });

  lightbox.on('uiRegister', function () {
    lightbox.pswp.ui.registerElement({
      name: 'download-button',
      order: 8,
      isButton: true,
      tagName: 'a',
      html: {
        isCustomSVG: true,
        inner: '<path d="M20.5 14.3 17.1 18V10h-2.2v7.9l-3.4-3.6L10 16l6 6.1 6-6.1ZM23 23H9v2h14Z" id="pswp__icn-download"/>',
        outlineID: 'pswp__icn-download'
      },
      onInit: (el, pswp) => {
        el.setAttribute('download', '');
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');

        pswp.on('change', () => {
          el.href = pswp.currSlide.data.src;
        });
      }
    });
  });

  lightbox.init();
}

// --- Multi-select + download ---

function getActiveTabPane() {
  return document.querySelector('.tab-pane.active') || document.querySelector('.tab-pane.show');
}

function updateSelectionBar(paneOverride) {
  const bar = document.getElementById('gallery-selection-bar');
  const countEl = document.getElementById('gallery-selection-count');
  if (!bar || !countEl) return;

  const pane = paneOverride || getActiveTabPane();
  const checked = pane ? pane.querySelectorAll('.gallery-select:checked') : [];
  const count = checked.length;

  if (count > 0) {
    bar.style.display = 'flex';
    countEl.textContent = count + (count === 1 ? ' selected' : ' selected');
  } else {
    bar.style.display = 'none';
  }
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

document.addEventListener('change', (e) => {
  if (e.target.classList && e.target.classList.contains('gallery-select')) {
    updateSelectionBar();
  }
});

const galleryPage = document.getElementById('gallery-page');
const selectModeToggle = document.getElementById('gallery-select-mode-toggle');

if (galleryPage && selectModeToggle) {
  selectModeToggle.addEventListener('click', () => {
    const turningOn = !galleryPage.classList.contains('selecting');
    galleryPage.classList.toggle('selecting', turningOn);
    selectModeToggle.textContent = turningOn ? 'Cancel Selection' : 'Select Photos to Download';
    selectModeToggle.classList.toggle('btn-outline-primary', !turningOn);
    selectModeToggle.classList.toggle('btn-secondary', turningOn);

    if (!turningOn) {
      document.querySelectorAll('.gallery-select:checked').forEach((cb) => {
        cb.checked = false;
      });
      updateSelectionBar();
    }
  });
}

document.querySelectorAll('#galleryTabs .nav-link').forEach((tabLink) => {
  tabLink.addEventListener('click', () => {
    const targetSelector = tabLink.getAttribute('href');
    const targetPane = targetSelector ? document.querySelector(targetSelector) : null;
    updateSelectionBar(targetPane);
  });
});

const clearBtn = document.getElementById('gallery-clear-selected');
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    const pane = getActiveTabPane();
    if (!pane) return;
    pane.querySelectorAll('.gallery-select:checked').forEach((cb) => {
      cb.checked = false;
    });
    updateSelectionBar();
  });
}

const downloadBtn = document.getElementById('gallery-download-selected');
if (downloadBtn) {
  downloadBtn.addEventListener('click', async () => {
    const pane = getActiveTabPane();
    if (!pane) return;
    const checked = [...pane.querySelectorAll('.gallery-select:checked')];
    if (checked.length === 0) return;

    if (checked.length === 1) {
      const cb = checked[0];
      triggerDownload(cb.dataset.src, 'day-' + cb.dataset.day + '-photo-' + cb.dataset.n + '.jpg');
      return;
    }

    const originalText = downloadBtn.textContent;
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Zipping...';

    try {
      const { default: JSZip } = await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm');
      const zip = new JSZip();

      await Promise.all(checked.map(async (cb) => {
        const response = await fetch(cb.dataset.src);
        const blob = await response.blob();
        zip.file('day-' + cb.dataset.day + '-photo-' + cb.dataset.n + '.jpg', blob);
      }));

      const content = await zip.generateAsync({ type: 'blob' });
      const zipUrl = URL.createObjectURL(content);
      triggerDownload(zipUrl, 'photonics2026-gallery-day-' + checked[0].dataset.day + '.zip');
      URL.revokeObjectURL(zipUrl);
    } finally {
      downloadBtn.disabled = false;
      downloadBtn.textContent = originalText;
    }
  });
}
