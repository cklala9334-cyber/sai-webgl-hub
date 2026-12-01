// Stable HTML controls for the two portals. These remain usable even when
// the 3D canvas or the model-viewer overlaps the visual portal labels.
document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelector('#portalControls');
  const modal = document.querySelector('#modal');
  const enterButton = document.querySelector('#enter');
  if (!controls || !modal || !enterButton) return;
  controls.style.zIndex = '10';
  controls.style.bottom = '150px';
  modal.style.zIndex = '20';
  controls.querySelectorAll('.portal-btn').forEach((button) => {
    button.addEventListener('click', () => { window.selected = button.dataset.portal; });
  });
  enterButton.addEventListener('click', () => {
    if (!window.selected) return;
    document.querySelector('#title').textContent = `${window.selected} 내부`;
    document.querySelector('#status').textContent = `● ${window.selected}에 머무는 중`;
    document.querySelector('#back').classList.add('show');
    modal.classList.remove('open');
    controls.classList.add('hidden');
  });
});
