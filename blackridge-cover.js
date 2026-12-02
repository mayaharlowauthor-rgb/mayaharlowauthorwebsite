const coverLink = document.querySelector('[data-cover-link]');
const coverDialog = document.querySelector('#cover-dialog');
if (coverLink && coverDialog && typeof coverDialog.showModal === 'function') {
  coverLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    coverDialog.showModal();
  });
  coverDialog.querySelector('.br-close').addEventListener('click', () => coverDialog.close());
  coverDialog.addEventListener('click', event => {
    const rect = coverDialog.getBoundingClientRect();
    if (event.target === coverDialog && (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom)) coverDialog.close();
  });
  coverDialog.addEventListener('close', () => coverLink.focus());
}
