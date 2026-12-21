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
  '13': [{src: '../../img/projects/usados-copados/03_usadoscopados_style-guide.jpg', alt: 'Usados Copados original visual identity style guide', contain: true}],
  '14': [
    {src: '../../img/projects/usados-copados/04_usadoscopados_UI-componentes.jpg', alt: 'Original Figma UI kit containing components and variants', contain: true, kind: 'UI kit'},
    {src: '../../img/projects/usados-copados/05_usadoscopados_component.jpg', alt: 'Component system and atomic organization', contain: true, kind: 'Component organization'},
    {src: '../../img/projects/usados-copados/06b_usadoscopados_layers.png', alt: 'Original Figma layer organization', contain: true, kind: 'Figma layers'}
  ],
  '11': [{src: './assets/ueni/UENI_web-example-1.webp', alt: 'Full community counseling homepage designed at UENI, featuring a warm palette and empathetic photography', position: 'center top', longPage: true}],
  '12': [{src: './assets/ueni/UENI_web-example-2.webp', alt: 'Full business consulting homepage designed at UENI, featuring a blue and orange palette and professional imagery', position: 'center top', longPage: true}],
  '01': [
    {layout: 'triptych', group: [
      {src: './assets/la-fabrica/identity/identity_vertical-logo-years-white.webp', alt: 'Vertical anniversary logo on white'},
      {src: './assets/la-fabrica/identity/identity_vertical-logo-years-green.webp', alt: 'Vertical anniversary logo on green'},
      {src: './assets/la-fabrica/identity/identity_vertical-logo-years-yellow.webp', alt: 'Vertical anniversary logo on yellow'}
    ], kind: 'Vertical logo — Color variations'},
    {src: './assets/la-fabrica/identity/identity_before-afer.webp', alt: 'Comparison of the previous chicken logo and the redesigned stacked La Fábrica logo', kind: 'Before & after — Brand redesign', white: true},
    {layout: 'lockups', group: [
      {src: './assets/la-fabrica/identity/identity_vertical-logo-slogan.webp', alt: 'Stacked La Fábrica logo with the tagline'},
      {src: './assets/la-fabrica/identity/identity_full-horizontal-logo.webp', alt: 'Horizontal La Fábrica logo with the tagline and anniversary mark'}
    ], kind: 'Logo lockups — Tagline integration'},
    {src: './assets/la-fabrica/identity/identity_horizontal-logo-year.webp', alt: 'Horizontal anniversary logo in three brand color variations', kind: 'Horizontal logo — Color variations', white: true},
    {src: './assets/la-fabrica/identity/identity_isotype.webp', alt: 'Brand symbol in three brand color variations', kind: 'Brand symbol — Color variations', white: true},
    {src: './assets/la-fabrica/identity/identity_visual-sistem.webp', alt: 'Original visual system showing typography and corrected Pantone, CMYK, RGB and hexadecimal color specifications', kind: 'Visual system — Typography & color specifications', white: true}
  ],
  '02': [
    {src: './assets/la-fabrica/labels/labels_pack-chiken_mila_1-ink_mockup.webp', alt: 'AI-generated mockup of the single-ink chicken cutlet label on a packaged product', kind: 'AI-generated mockup'},
    {src: './assets/la-fabrica/labels/labels_pack-chiken_mila_1-ink.webp', alt: 'Original single-ink chicken cutlet label artwork', kind: 'Original label artwork', white: true},
    {src: './assets/la-fabrica/labels/labels_pack-chiken_hamb_1-ink.webp', alt: 'Original single-ink chicken burger label artwork', kind: 'Original label artwork', white: true},
    {src: './assets/la-fabrica/labels/labels_pack-chiken_hamb_1-ink_mockup.webp', alt: 'AI-generated mockup of the single-ink chicken burger label on a packaged product', kind: 'AI-generated mockup', contain: true},
    {src: './assets/la-fabrica/labels/labels_nutritional-info_1-ink.webp', alt: 'Original black-ink chicken cutlet label with nutritional information', kind: 'Original label artwork', contain: true},
    {src: './assets/la-fabrica/labels/labels_pack-chiken_mila-posed.webp', alt: 'Chicken cutlet label imposition on a print sheet with trim marks', kind: 'Prepress imposition', contain: true},
    {src: './assets/la-fabrica/labels/labels_pack-chiken_hamb-posed.webp', alt: 'Chicken burger label imposition on a print sheet with simple cuts', kind: 'Prepress imposition', contain: true},
    {src: './assets/la-fabrica/labels/LF_labels-cajoncito_mockup.webp', alt: 'AI-generated mockup of a yellow chicken meatball display label at a deli counter', kind: 'AI-generated mockup', contain: true},
    {src: './assets/la-fabrica/labels/LF_etiquetas-cajoncitos-posado_exported.webp', alt: 'Exported full-color display label imposition with print specifications and trim marks', kind: 'Prepress imposition', contain: true},
    {src: './assets/la-fabrica/labels/LF_labels-cajoncito-posed(2).webp', alt: 'Illustrator workspace for the display label imposition, showing guides and alignment', kind: 'Illustrator workspace', contain: true}
  ],
  '03': [
    {src: './assets/la-fabrica/signage/4_signageL1_fina-product.webp', alt: 'Photograph of the rebranded exterior signage installed at La Fábrica’s original storefront', kind: 'Final installation', position: 'center 32.5%'},
    {src: './assets/la-fabrica/signage/2_signageL1_manual-sketch.webp', alt: 'Hand-drawn sketch of the original store façade and proposed sign', kind: 'Hand-drawn concept', contain: true},
    {src: './assets/la-fabrica/signage/1_signageL1_digital-asset.webp', alt: 'Original large-format signage artwork for La Fábrica’s first store', kind: 'Original artwork\n4.95 × 2.13 m · 194.9 × 83.9 in', contain: true},
    {src: './assets/la-fabrica/signage/3_signageL1_digital-composition.webp', alt: 'Digital composition of the proposed signage on the original storefront', kind: 'Digital mockup', position: 'center 32.5%'}
  ],
  '04': [
    {src: './assets/la-fabrica/signage/4_signageL2_final-product.webp', alt: 'Photograph of the finished storefront signage for La Fábrica’s second location', kind: 'Final installation', position: 'center 20.5%'},
    {src: './assets/la-fabrica/signage/2_signageL2_manual-sketch.webp', alt: 'Hand-drawn sketch of the second store facade and awning', kind: 'Hand-drawn concept', contain: true},
    {src: './assets/la-fabrica/signage/1_signageL2_digital-asset.webp', alt: 'Original large-format signage artwork listing the products sold at the second store', kind: 'Original artwork\n2.80 × 1.20 m · 110.2 × 47.2 in', contain: true},
    {src: './assets/la-fabrica/signage/3_signageL2_digital-composition.webp', alt: 'Digital composition showing the proposed signage on the second storefront', kind: 'Digital mockup', position: 'center 20.5%'}
  ],
  '10': [
    {src: './assets/la-fabrica/uniforms/uniforms_green-tshirt.webp', alt: 'Original green staff T-shirt design mockup with the white and yellow La Fábrica logo', kind: 'Original design mockup — Green T-shirt', yellow: true},
    {src: './assets/la-fabrica/uniforms/uniforms_white-tshirt.webp', alt: 'Original white staff T-shirt design mockup with the green and yellow La Fábrica logo', kind: 'Original design mockup — White T-shirt', yellow: true},
    {src: './assets/la-fabrica/uniforms/uniforms_hats.webp', alt: 'Original white and green cap design mockups with the La Fábrica symbol', kind: 'Original design mockups — Caps', padded: true}
  ],
  '06': [
    {src: './assets/la-fabrica/sales/wholesale_order-pad.webp', alt: 'Monochrome wholesale order pad with product categories, quantities, pricing and balance fields', kind: 'Wholesale order pad', zoomed: true, position: 'center top'},
    {src: './assets/la-fabrica/sales/consumer_flyer-1-ink-front.webp', alt: 'Single-ink promotional flyer with product price lists, delivery and ordering information', kind: 'Promotional flyer — Front', contain: true},
    {src: './assets/la-fabrica/sales/consumer_flyer-1-ink-back.webp', alt: 'Reverse of the single-ink promotional flyer with meal bundles and a QR code', kind: 'Promotional flyer — Back', contain: true},
    {src: './assets/la-fabrica/sales/consumer_delivery-enjoy.webp', alt: 'Single-ink delivery insert thanking customers and inviting feedback', kind: 'Delivery thank-you card', contain: true},
    {src: './assets/la-fabrica/sales/consumer_online-card-transfer-pay-redacted.webp', alt: 'Digital payment information card showing the La Fábrica brand; all personal and bank details permanently redacted', kind: 'Digital payment card — Details redacted', contain: true}
  ],
  '09': [
    {src: './assets/la-fabrica/social/ig_post-rebranding.webp', alt: 'Published Instagram rebranding announcement designed by Laura Mujica', kind: 'Rebranding announcement — My design', white: true},
    {src: './assets/la-fabrica/social/ig_rebranding-proposal.webp', alt: 'Original Instagram announcement design mockup, with illustrative interface and engagement figures', kind: 'Rebranding announcement — Design mockup', white: true},
    {layout: 'social-examples', group: [
      {src: './assets/la-fabrica/social/ig_post.webp', alt: 'External agency product promotion using La Fábrica’s brand assets'},
      {src: './assets/la-fabrica/social/ig_post1-1.webp', alt: 'External agency recipe carousel cover using La Fábrica’s brand assets'}
    ], kind: 'Brand applications — External agency'},
    {layout: 'social-carousel', group: [
      {src: './assets/la-fabrica/social/ig_post1-2.webp', alt: 'External agency recipe carousel ingredients slide'},
      {src: './assets/la-fabrica/social/ig_post1-5.webp', alt: 'External agency recipe carousel closing slide with the logo, store locations and ordering information'}
    ], kind: 'Carousel design — External agency'}
  ],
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
const dialogStage = document.getElementById('dialog-stage');
const dialogPlaceholder = document.querySelector('#dialog-stage .gallery-placeholder');
const dialogTitle = document.getElementById('dialog-title');
const dialogControls = document.getElementById('dialog-controls');
const dialogKind = document.getElementById('dialog-kind');
let activeGallery = null;
let activeIndex = 0;
let opener = null;
function stepIndex(index, step, length) { return (index + step + length) % length; }

function renderMedia(image, placeholder, item) {
  const hasImage = Boolean(item.src);
  const hasGroup = Boolean(item.group?.length);
  image.hidden = !hasImage;
  placeholder.hidden = hasImage || hasGroup;
  image.classList.toggle('gallery-image-white', Boolean(item.white));
  image.classList.toggle('gallery-image-yellow', Boolean(item.yellow));
  image.classList.toggle('gallery-image-padded', Boolean(item.padded));
  image.classList.toggle('gallery-image-zoomed', Boolean(item.zoomed));
  image.classList.toggle('gallery-image-contained', Boolean(item.contain || item.white));
  image.style.setProperty('--gallery-thumb-position', item.position || 'center');
  let group = image.parentElement.querySelector('.gallery-image-group');
  if (hasGroup) {
    if (!group) {
      group = document.createElement('div');
      image.after(group);
    }
    group.className = 'gallery-image-group gallery-image-group--' + item.layout;
    group.hidden = false;
    group.replaceChildren(...item.group.map(part => {
      const child = document.createElement('img');
      child.alt = part.alt;
      child.src = part.src;
      return child;
    }));
  } else if (group) {
    group.hidden = true;
    group.replaceChildren();
  }
  if (hasImage) {
    image.src = item.src;
    image.alt = item.alt;
  } else {
    image.removeAttribute('src');
    image.alt = '';
  }
}
function renderKind(element, item) {
  element.textContent = item.kind || '';
  element.hidden = !item.kind;
}
function renderDialog() {
  const item = activeGallery.images[activeIndex];
  dialog.classList.toggle('work-dialog--long-page', Boolean(item.longPage));
  dialogStage.scrollTop = 0;
  renderMedia(dialogImage, dialogPlaceholder, item);
  renderKind(dialogKind, item);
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
  const kind = document.createElement('span');
  kind.className = 'gallery-kind';
  const position = document.createElement('div');
  position.className = 'gallery-position';
  position.setAttribute('aria-live', 'polite');
  position.append(kind, count);
  function render() {
    renderMedia(image, placeholder, images[index]);
    renderKind(kind, images[index]);
    count.textContent = (index + 1) + ' / ' + images.length;
    button.setAttribute('aria-label', 'Enlarge ' + title + ', image ' + (index + 1) + ' of ' + images.length);
  }
  if (images.length > 1) {
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    for (const step of [-1, 1]) {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = step === -1 ? '←' : '→';
      control.setAttribute('aria-label', (step === -1 ? 'Previous ' : 'Next ') + title + ' image');
      control.addEventListener('click', () => { index = stepIndex(index, step, images.length); render(); });
      if (step === 1) controls.append(position);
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
  dialog.classList.remove('work-dialog--long-page');
});
dialog.addEventListener('keydown', event => {
  if (!activeGallery || activeGallery.images.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveDialog(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

/* Optional section notes use a separate dialog to preserve every gallery's state. */
const notesDialog = document.getElementById('notes-dialog');
const notesTitle = document.getElementById('notes-title');
const notesBody = document.getElementById('notes-body');
let notesOpener = null;
document.querySelectorAll('[data-notes]').forEach(button => {
  button.addEventListener('click', () => {
    const template = document.getElementById('notes-' + button.dataset.notes);
    if (!template) return;
    notesOpener = button;
    notesTitle.textContent = template.dataset.title;
    notesBody.replaceChildren(template.content.cloneNode(true));
    notesDialog.showModal();
    notesBody.scrollTop = 0;
  });
});
document.getElementById('notes-close').addEventListener('click', () => notesDialog.close());
notesDialog.addEventListener('click', event => { if (event.target === notesDialog) notesDialog.close(); });
notesDialog.addEventListener('close', () => { notesOpener?.focus(); notesOpener = null; });

/* Web demonstrations based on the inspected Figma component properties, not a replacement for the Figma file. */
const ucVariant = document.getElementById('uc-variant');
const ucPrimary = document.getElementById('uc-primary-preview');
ucVariant.addEventListener('change', () => { ucPrimary.dataset.variant = ucVariant.value; });
const ucChip = document.getElementById('uc-filter-chip');
ucChip.addEventListener('click', () => {
  const selected = ucChip.getAttribute('aria-pressed') !== 'true';
  ucChip.setAttribute('aria-pressed', String(selected));
  document.getElementById('uc-chip-status').textContent = 'Filter chip: Selected = ' + (selected ? 'True' : 'False') + ' · Click to toggle';
});
const ucWidth = document.getElementById('uc-card-width');
const ucCard = document.getElementById('uc-product-card');
ucWidth.addEventListener('input', () => {
  const width = ucWidth.value + 'px';
  ucCard.style.setProperty('--uc-width', width);
  document.getElementById('uc-card-width-output').value = ucWidth.value + ' px';
});
/* Open the actual design file, targeted to the selected original component. */
const figmaDialog = document.getElementById('figma-dialog');
const figmaOpen = document.getElementById('figma-open');
const figmaFrame = document.getElementById('figma-frame');
const figmaDirect = document.getElementById('figma-direct');
const figmaTabs = [...figmaDialog.querySelectorAll('[data-figma-node]')];
let activeFigmaNode = '916-7206';
function setFigmaNode(node) {
  activeFigmaNode = node;
  figmaTabs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.figmaNode === node)));
  const figmaPath = '/design/vN3JBEAWVuOlprHGdol2je/Usados-Copados?node-id=' + node + '&page-id=901%3A6125';
  figmaFrame.src = 'https://embed.figma.com' + figmaPath + '&embed-host=share';
  figmaDirect.href = 'https://www.figma.com' + figmaPath;
}
figmaOpen.addEventListener('click', () => {
  figmaDialog.showModal();
  setFigmaNode(activeFigmaNode);
});
figmaTabs.forEach(button => button.addEventListener('click', () => {
  if (activeFigmaNode !== button.dataset.figmaNode) setFigmaNode(button.dataset.figmaNode);
}));
document.getElementById('figma-close').addEventListener('click', () => figmaDialog.close());
figmaDialog.addEventListener('click', event => { if (event.target === figmaDialog) figmaDialog.close(); });
figmaDialog.addEventListener('close', () => { figmaFrame.removeAttribute('src'); figmaOpen.focus(); });
