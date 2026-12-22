const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('dialog');
const media = document.querySelector('#media');
const categories = {
  all: 'All', bridal: 'Bridal', engagement: 'Engagement / Reception',
  party: 'Party Makeup', 'haldi mehendi': 'Haldi / Mehendi', others: 'Others'
};
let visibleLooks;
let currentIndex;

for (let index = looks.length - 1; index > 0; index--) {
  const other = Math.floor(Math.random() * (index + 1));
  [looks[index], looks[other]] = [looks[other], looks[index]];
}

function showLook(index) {
  currentIndex = (index + visibleLooks.length) % visibleLooks.length;
  const [source, title, , description] = visibleLooks[currentIndex];
  const isVideo = source.endsWith('.mp4');
  const element = document.createElement(isVideo ? 'video' : 'img');
  if (isVideo) {
    element.controls = element.autoplay = element.playsInline = true;
    element.setAttribute('aria-label', title);
  } else element.alt = description;
  element.src = source;
  media.replaceChildren(element);
  if (!dialog.open) dialog.showModal();
}

function render(category) {
  visibleLooks = looks.filter(look => category === 'all' || look[2] === category);
  for (const filter of filters.children) {
    filter.setAttribute('aria-pressed', filter.value === category);
  }
  gallery.replaceChildren();
  visibleLooks.forEach(([source, title, type, description], index) => {
    const card = document.createElement('button');
    const image = new Image();
    image.alt = description;
    image.loading = index < 3 ? 'eager' : 'lazy';
    image.src = source.replace('.mp4', '.jpg');
    if (source.endsWith('.mp4')) {
      card.className = 'video';
      card.setAttribute('aria-label', 'Play ' + title);
    }
    const caption = document.createElement('span');
    caption.textContent = title;
    const label = document.createElement('small');
    label.textContent = type;
    caption.append(label);
    card.append(image, caption);
    card.onclick = () => showLook(index);
    gallery.append(card);
  });
}

for (const [category, label] of Object.entries(categories)) {
  const button = document.createElement('button');
  button.value = category;
  button.textContent = label;
  button.onclick = () => render(category);
  filters.append(button);
}
render('all');
document.querySelector('#close').onclick = () => dialog.close();
document.querySelector('#prev').onclick = () => showLook(currentIndex - 1);
document.querySelector('#next').onclick = () => showLook(currentIndex + 1);
dialog.onclose = () => media.replaceChildren();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
dialog.onkeydown = event => {
  if (event.key === 'ArrowLeft') showLook(currentIndex - 1);
  if (event.key === 'ArrowRight') showLook(currentIndex + 1);
};
