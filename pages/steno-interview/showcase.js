// Reuse the original site menu and noise from js/main.js.
const menuButton = document.getElementById('burgerBtn');
const menuOverlay = document.getElementById('menuOverlay');
function closeShowcaseMenu() {
  if (menuButton.getAttribute('aria-expanded') === 'true') menuButton.click();
}
menuOverlay.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', closeShowcaseMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeShowcaseMenu();
    menuButton.focus();
  }
});

// Add only Laura's approved original images to the numbered galleries.
// Each entry is an array of {src, alt}. Empty frames have no interactive control.
const galleries = {};
const dialog = document.getElementById('work-dialog');
const dialogImage = document.getElementById('dialog-image');
const dialogTitle = document.getElementById('dialog-title');
const dialogControls = document.getElementById('dialog-controls');
let activeGallery = null;
let activeIndex = 0;
let opener = null;
function stepIndex(index, step, length) { return (index + step + length) % length; }
function renderDialog() {
  const item = activeGallery.images[activeIndex];
  dialogImage.src = item.src;
  dialogImage.alt = item.alt;
  dialogTitle.textContent = activeGallery.title;
  dialogControls.hidden = activeGallery.images.length < 2;
  document.getElementById('dialog-count').textContent = (activeIndex + 1) + ' / ' + activeGallery.images.length;
}
document.querySelectorAll('[data-gallery]').forEach(figure => {
  const images = galleries[figure.dataset.gallery] || [];
  if (!images.length) return;
  const title = figure.querySelector('figcaption').textContent;
  const media = figure.querySelector('.showcase-work-media');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gallery-open';
  button.setAttribute('aria-label', 'Enlarge ' + title);
  const image = document.createElement('img');
  image.loading = 'lazy';
  button.append(image);
  media.replaceChildren(button);
  let index = 0;
  const count = document.createElement('span');
  function render() {
    image.src = images[index].src;
    image.alt = images[index].alt;
    count.textContent = (index + 1) + ' / ' + images.length;
  }
  if (images.length > 1) {
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    count.setAttribute('aria-live', 'polite');
    for (const step of [-1, 1]) {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = step === -1 ? '←' : '→';
      control.setAttribute('aria-label', (step === -1 ? 'Previous ' : 'Next ') + title + ' image');
      control.addEventListener('click', () => { index = stepIndex(index, step, images.length); render(); });
      if (step === 1) controls.append(count);
      controls.append(control);
    }
    media.append(controls);
  }
  render();
  button.addEventListener('click', () => {
    opener = button;
    activeGallery = {title, images};
    activeIndex = index;
    renderDialog();
    dialog.showModal();
  });
});
document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
dialog.querySelectorAll('[data-dialog-step]').forEach(button => button.addEventListener('click', () => {
  activeIndex = stepIndex(activeIndex, Number(button.dataset.dialogStep), activeGallery.images.length);
  renderDialog();
}));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { opener?.focus(); activeGallery = null; });
dialog.addEventListener('keydown', event => {
  if (!activeGallery || activeGallery.images.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    activeIndex = stepIndex(activeIndex, event.key === 'ArrowLeft' ? -1 : 1, activeGallery.images.length);
    renderDialog();
  }
});
