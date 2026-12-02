const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach(t => {
    const selected = t === tab;
    t.setAttribute('aria-selected', selected ? 'true' : 'false');
    t.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    select(tabs[next]); tabs[next].focus();
  });
});
select(tabs[0]);
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
document.querySelectorAll('.screenshot').forEach(btn => btn.addEventListener('click', () => {
  lightboxImage.src = btn.dataset.image;
  lightboxImage.alt = btn.querySelector('img').alt;
  lightbox.showModal();
}));
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

const reportPage = document.querySelector('#report-page');
const reportImage = document.querySelector('#report-image');
const reportPrev = document.querySelector('#report-prev');
const reportNext = document.querySelector('#report-next');
const reportCount = document.querySelector('#report-count');
function showReportPage(page) {
  const number = Math.max(1, Math.min(reportPage.options.length, Number(page)));
  reportPage.value = String(number);
  reportImage.src = `report/page-${number}.png`;
  reportImage.alt = `Dog and Gloom Final Project Report, ${reportPage.selectedOptions[0].textContent}`;
  reportCount.textContent = `${number} / ${reportPage.options.length}`;
  reportPrev.disabled = number === 1;
  reportNext.disabled = number === reportPage.options.length;
  document.querySelector('.report-paper').scrollTop = 0;
}
reportPage.addEventListener('change', () => showReportPage(reportPage.value));
reportPrev.addEventListener('click', () => showReportPage(Number(reportPage.value) - 1));
reportNext.addEventListener('click', () => showReportPage(Number(reportPage.value) + 1));
document.querySelector('.report-paper').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showReportPage(Number(reportPage.value) + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
