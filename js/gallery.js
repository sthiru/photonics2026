import PhotoSwipeLightbox from 'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.js';

function initLightbox(day) {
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

function buildGalleryItem(day, n, photo, src) {
  if (!src) src = '/img/gallery/day-' + day + '/' + photo.file;

  const item = document.createElement('div');
  item.className = 'gallery-item';

  const link = document.createElement('a');
  link.className = 'gallery-thumb';
  link.href = src;
  link.target = '_blank';
  link.setAttribute('data-pswp-width', photo.w);
  link.setAttribute('data-pswp-height', photo.h);

  const img = document.createElement('img');
  img.src = src;
  img.alt = 'Day ' + day + ' photo';
  img.loading = 'lazy';
  link.appendChild(img);

  const label = document.createElement('label');
  label.className = 'gallery-select-label';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'gallery-select';
  checkbox.dataset.day = day;
  checkbox.dataset.n = n;
  checkbox.dataset.src = src;

  const box = document.createElement('span');
  box.className = 'gallery-select-box';

  label.appendChild(checkbox);
  label.appendChild(box);

  item.appendChild(link);
  item.appendChild(label);
  return item;
}

function showPlaceholders(grid, day) {
  grid.innerHTML = '';
  for (let n = 1; n <= 24; n++) {
    grid.appendChild(buildGalleryItem(day, n, { w: 1600, h: 1067 }, '/img/gallery/placeholder.jpg'));
  }
}

async function loadDay(day) {
  const grid = document.querySelector('#gallery-day-' + day);
  if (!grid) return;

  try {
    const response = await fetch('/img/gallery/day-' + day + '/manifest.json');
    const manifest = await response.json();
    const photos = manifest.photos || [];

    if (photos.length === 0) {
      showPlaceholders(grid, day);
    } else {
      grid.innerHTML = '';
      photos.forEach((photo, index) => {
        grid.appendChild(buildGalleryItem(day, index + 1, photo));
      });
    }
  } catch (err) {
    showPlaceholders(grid, day);
  }

  initLightbox(day);
}

for (let day = 0; day < 5; day++) {
  loadDay(day);
}

// --- Multi-select + download (selection spans all day tabs) ---

function getAllChecked() {
  return [...document.querySelectorAll('.gallery-select:checked')];
}

function updateSelectionBar() {
  const bar = document.getElementById('gallery-selection-bar');
  const countEl = document.getElementById('gallery-selection-count');
  if (!bar || !countEl) return;

  const count = getAllChecked().length;

  if (count > 0) {
    bar.style.display = 'flex';
    countEl.textContent = count + ' selected';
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

const clearBtn = document.getElementById('gallery-clear-selected');
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    getAllChecked().forEach((cb) => {
      cb.checked = false;
    });
    updateSelectionBar();
  });
}

const downloadBtn = document.getElementById('gallery-download-selected');
if (downloadBtn) {
  downloadBtn.addEventListener('click', async () => {
    const checked = getAllChecked();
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
      triggerDownload(zipUrl, 'photonics2026-gallery-selected.zip');
      URL.revokeObjectURL(zipUrl);
    } finally {
      downloadBtn.disabled = false;
      downloadBtn.textContent = originalText;
    }
  });
}
