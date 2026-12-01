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
    button.onclick = () => {
      const name = button.dataset.portal;
      window.selected = name;
      document.querySelector('#title').textContent = `${name} 내부`;
      document.querySelector('#desc').textContent = name === '감자만' ? '포근하고 장난스러운 감정의 방입니다.' : '빛과 소리가 천천히 흐르는 고요한 방입니다.';
      document.querySelector('#status').textContent = `● ${name}에 머무는 중`;
      document.querySelector('#back').classList.add('show');
      controls.classList.add('hidden');
      modal.classList.remove('open');
    };
  });
  enterButton.addEventListener('click', () => {
    const name = document.querySelector('#mTitle').textContent.replace(/\s*포털\s*$/, '').trim();
    if (!name) return;
    document.querySelector('#title').textContent = `${name} 내부`;
    document.querySelector('#desc').textContent = name === '감자만' ? '포근하고 장난스러운 감정의 방입니다.' : '빛과 소리가 천천히 흐르는 고요한 방입니다.';
    document.querySelector('#status').textContent = `● ${name}에 머무는 중`;
    document.querySelector('#back').classList.add('show');
    modal.classList.remove('open');
    controls.classList.add('hidden');
  });
});
