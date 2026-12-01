// Stable HTML controls for the two portals. These remain usable even when
// the 3D canvas or the model-viewer overlaps the visual portal labels.
document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelector('#portalControls');
  const modal = document.querySelector('#modal');
  const enterButton = document.querySelector('#enter');
  if (!controls || !modal || !enterButton) return;
  controls.style.zIndex = '10';
  controls.style.top = '190px';
  controls.style.bottom = 'auto';
  controls.style.zIndex = '30';
  modal.style.zIndex = '20';
  const decor = document.createElement('div');
  decor.className = 'sai-decor';
  decor.innerHTML = '<div class="ring-name ring-potato">감자만</div><div class="ring-name ring-cecilia">세실리아</div><div class="sai-orb"><span>마음의 우물</span><small>오늘의 감정을 잠시 내려놓는 곳</small></div><div class="sai-lounge"><b>작은 안내 라운지</b><span>잠시 있어도 괜찮아요</span></div><div class="sai-board"><b>경청 게시판</b><span>익명 마음 카드가 머무는 곳</span></div><div class="sai-bench">✦ 별빛 벤치 · 앉아서 쉬기</div>';
  document.body.appendChild(decor);
  const style = document.createElement('style');
  style.textContent = '.card{top:100px!important;max-width:300px!important}.interior-note{top:300px!important}.portal-controls{top:390px!important;bottom:auto!important;z-index:30!important}.portal-btn{background:#111b2bf5!important;min-width:190px!important;text-shadow:0 1px 2px #000}.sai-decor{position:fixed;inset:0;z-index:4;pointer-events:none;color:#f4dfb5;font-size:12px}.ring-name{position:absolute;top:72%;transform:translate(-50%,-50%);font-size:18px;font-weight:600;letter-spacing:.04em;text-shadow:0 2px 5px #000;z-index:8}.ring-potato{left:27%;color:#fff0c8}.ring-cecilia{left:73%;color:#e6f8ff}.sai-orb{position:absolute;left:82%;top:56%;transform:translate(-50%,-50%);width:140px;height:140px;border:2px solid #e7bd62aa;border-radius:50%;background:radial-gradient(circle,#ffe9a8 0,#e7bd6250 18%,#19233a 62%);box-shadow:0 0 40px #e7bd6255;text-align:center;padding-top:44px}.sai-orb span,.sai-orb small,.sai-lounge b,.sai-lounge span,.sai-board b,.sai-board span{display:block}.sai-orb span{font-size:15px}.sai-orb small{margin-top:5px;font-size:9px;color:#d2d9e5}.sai-lounge,.sai-board{position:absolute;bottom:28px;padding:12px 15px;border:1px solid #ffffff35;border-radius:14px;background:#111b2bd9;box-shadow:0 8px 25px #0005}.sai-lounge{left:28px}.sai-board{right:28px}.sai-lounge span,.sai-board span{margin-top:5px;color:#bfc9d7;font-size:10px}.sai-board{border-color:#86c9d977}.sai-bench{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);padding:8px 14px;border:1px solid #ffffff30;border-radius:999px;background:#111b2bcc;color:#d9e3f0;font-size:10px}@media(max-width:700px){.card{top:90px!important;max-width:none!important}.interior-note{top:255px!important}.portal-controls{top:335px!important;width:calc(100% - 24px)!important}.portal-btn{min-width:0!important;padding:10px!important}.ring-name{top:70%;font-size:14px}.sai-orb{left:78%;top:57%;width:110px;height:110px;padding-top:33px}.sai-orb span{font-size:12px}.sai-lounge{left:12px;bottom:18px}.sai-board{right:12px;bottom:18px}.sai-bench{bottom:82px}}';
  document.head.appendChild(style);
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
