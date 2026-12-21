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

// Each gallery accepts Laura's approved originals: [{src, alt}, ...].
// Until supplied, three neutral preview slides allow the carousel to be reviewed.
const galleries = {
  '08': [
    {src: './assets/la-fabrica/photography/LF_photography1.JPG', alt: 'Stuffed chicken roulade with mixed salad'},
    {src: './assets/la-fabrica/photography/LF_photography2.JPG', alt: 'Sliced chicken roulade and cherry tomatoes'},
    {src: './assets/la-fabrica/photography/LF_photography3.webp', alt: 'Breaded cutlet on a patterned pink background'},
    {src: './assets/la-fabrica/photography/LF_photography4.webp', alt: 'Breaded patty served with lemon and carrots'},
    {src: './assets/la-fabrica/photography/LF_photography5.webp', alt: 'Breaded croquettes with herbs and grains'},
    {src: './assets/la-fabrica/photography/LF_photography6.webp', alt: 'Assorted breaded products with sliced tomatoes'},
    {src: './assets/la-fabrica/photography/LF_photography7.webp', alt: 'Croquettes and salad on a checkered table'},
    {src: './assets/la-fabrica/photography/LF_photography8.webp', alt: 'Breaded drumstick-shaped products on a blue backdrop'},
    {src: './assets/la-fabrica/photography/LF_photography9.webp', alt: 'Breaded patties and a drumstick-shaped product on a black plate'},
    {src: './assets/la-fabrica/photography/LF_photography10.webp', alt: 'Breaded cutlets on a black plate with tomato and herbs'}
  ]
};
const previewSlides = Array.from({length:3}, () => ({src:null, alt:''}));
const dialog = document.getElementById('work-dialog');
const dialogImage = document.getElementById('dialog-image');
const dialogPlaceholder = document.querySelector('#dialog-stage .gallery-placeholder');
const dialogTitle = document.getElementById('dialog-title');
const dialogControls = document.getElementById('dialog-controls');
let activeGallery = null;
let activeIndex = 0;
let opener = null;
function stepIndex(index, step, length) { return (index + step + length) % length; }

function renderMedia(image, placeholder, item) {
  const hasImage = Boolean(item.src);
  image.hidden = !hasImage;
  placeholder.hidden = hasImage;
  if (hasImage) {
    image.src = item.src;
    image.alt = item.alt;
  } else {
    image.removeAttribute('src');
    image.alt = '';
  }
}
function renderDialog() {
  const item = activeGallery.images[activeIndex];
  renderMedia(dialogImage, dialogPlaceholder, item);
  dialogTitle.textContent = activeGallery.title;
  dialogControls.hidden = activeGallery.images.length < 2;
  document.getElementById('dialog-count').textContent = (activeIndex + 1) + ' / ' + activeGallery.images.length;
}
document.querySelectorAll('[data-gallery]').forEach(figure => {
  const selected = galleries[figure.dataset.gallery];
  const images = selected?.length ? selected : previewSlides;
  const title = (figure.querySelector('.showcase-work-title') || figure.querySelector('figcaption')).textContent.trim();
  const media = figure.querySelector('.showcase-work-media');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gallery-open';
  button.setAttribute('aria-label', 'Enlarge ' + title);
  const image = document.createElement('img');
  image.loading = 'lazy';
  const placeholder = document.createElement('div');
  placeholder.className = 'gallery-placeholder';
  placeholder.setAttribute('aria-hidden', 'true');
  button.append(placeholder,image);
  media.replaceChildren(button);
  let index = 0;
  const count = document.createElement('span');
  function render() {
    renderMedia(image, placeholder, images[index]);
    count.textContent = (index + 1) + ' / ' + images.length;
    button.setAttribute('aria-label', 'Enlarge ' + title + ', image ' + (index + 1) + ' of ' + images.length);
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
    activeGallery = {title, images, select: next => { index = next; render(); }};
    activeIndex = index;
    renderDialog();
    dialog.showModal();
  });
});
function moveDialog(step) {
  if (!activeGallery) return;
  activeIndex = stepIndex(activeIndex, step, activeGallery.images.length);
  renderDialog();
}
document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
dialog.querySelectorAll('[data-dialog-step]').forEach(button => button.addEventListener('click', () => {
  moveDialog(Number(button.dataset.dialogStep));
}));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  activeGallery?.select(activeIndex);
  opener?.focus();
  activeGallery = null;
});
dialog.addEventListener('keydown', event => {
  if (!activeGallery || activeGallery.images.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveDialog(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
