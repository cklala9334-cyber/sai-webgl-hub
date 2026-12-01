// Stable HTML controls for the two portals. These remain usable even when
// the 3D canvas or the model-viewer overlaps the visual portal labels.
document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelector('#portalControls');
  const modal = document.querySelector('#modal');
  const enterButton = document.querySelector('#enter');
  if (!controls || !modal || !enterButton) return;
  controls.style.display = 'none';
  controls.style.zIndex = '10';
  controls.style.top = '190px';
  controls.style.bottom = 'auto';
  controls.style.zIndex = '30';
  modal.style.zIndex = '20';
  const decor = document.createElement('div');
  decor.className = 'sai-decor';
  decor.innerHTML = '<div class="ring-name ring-potato">감자만</div><div class="ring-name ring-cecilia">세실리아</div><div class="sai-orb"><span>마음의 우물</span><small>오늘의 감정을 잠시 내려놓는 곳</small></div><div class="sai-lounge"><b>작은 안내 라운지</b><span>잠시 있어도 괜찮아요</span></div><div class="sai-board"><b>경청 게시판</b><span>익명 마음 카드가 머무는 곳</span></div><div class="sai-bench">✦ 별빛 벤치 · 앉아서 쉬기</div>';
  document.body.appendChild(decor);
  const rings = document.createElement('div');
  rings.className = 'ring-actions';
  rings.innerHTML = '<button class="ring-hit potato-hit"><b>감자만</b><small>따뜻한 놀이의 방</small><em>입장</em></button><button class="ring-hit cecilia-hit"><b>세실리아</b><small>고요한 음악의 방</small><em>입장</em></button>';
  document.body.appendChild(rings);
  rings.querySelector('.potato-hit').onclick = () => enterFromRing('감자만', '포근하고 장난스러운 감정의 방입니다.');
  rings.querySelector('.cecilia-hit').onclick = () => enterFromRing('세실리아', '빛과 소리가 천천히 흐르는 고요한 방입니다.');
  function enterFromRing(name, description) {
    document.querySelector('#title').textContent = `${name} 내부`;
    document.querySelector('#desc').textContent = description;
    document.querySelector('#status').textContent = `● ${name}에 머무는 중`;
    document.querySelector('#back').classList.add('show');
    rings.classList.add('hidden');
  }
  const style = document.createElement('style');
  style.textContent = '.card{top:100px!important;max-width:300px!important}.interior-note{top:300px!important}.portal-controls{display:none!important}.sai-decor{position:fixed;inset:0;z-index:4;pointer-events:none;color:#f4dfb5;font-size:12px}.ring-name{display:none}.ring-actions{position:fixed;inset:0;z-index:35;pointer-events:none}.ring-hit{position:absolute;top:68%;transform:translate(-50%,-50%);width:170px;height:170px;border-radius:50%;pointer-events:auto;background:#101a2b66;border:1px solid #ffffff30;color:#fff4df;text-align:center;cursor:pointer;text-shadow:0 2px 5px #000}.ring-hit b,.ring-hit small,.ring-hit em{display:block}.ring-hit b{font-size:21px;font-style:normal}.ring-hit small{margin-top:7px;color:#e1e9f3;font-size:11px}.ring-hit em{margin-top:14px;color:#f4dfb5;font-style:normal;font-size:12px}.potato-hit{left:27%;border-color:#e9b15caa}.cecilia-hit{left:73%;border-color:#86c9d9aa}.ring-hit:hover{background:#26334dbb;transform:translate(-50%,-50%) scale(1.03)}.ring-actions.hidden{display:none}.sai-orb{position:absolute;left:72%;top:24%;transform:translate(-50%,-50%);width:140px;height:140px;border:2px solid #e7bd62aa;border-radius:50%;background:radial-gradient(circle,#ffe9a8 0,#e7bd6250 18%,#19233a 62%);box-shadow:0 0 40px #e7bd6255;text-align:center;padding-top:44px}.sai-orb span,.sai-orb small,.sai-lounge b,.sai-lounge span,.sai-board b,.sai-board span{display:block}.sai-orb span{font-size:15px}.sai-orb small{margin-top:5px;font-size:9px;color:#d2d9e5}.sai-lounge,.sai-board{position:absolute;bottom:28px;padding:12px 15px;border:1px solid #ffffff35;border-radius:14px;background:#111b2bd9;box-shadow:0 8px 25px #0005}.sai-lounge{left:28px}.sai-board{right:28px}.sai-lounge span,.sai-board span{margin-top:5px;color:#bfc9d7;font-size:10px}.sai-board{border-color:#86c9d977}.sai-bench{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);padding:8px 14px;border:1px solid #ffffff30;border-radius:999px;background:#111b2bcc;color:#d9e3f0;font-size:10px}@media(max-width:700px){.card{top:90px!important;max-width:none!important}.interior-note{top:255px!important}.ring-hit{top:66%;width:130px;height:130px}.ring-hit b{font-size:16px}.ring-hit small{font-size:9px}.ring-hit em{margin-top:10px;font-size:10px}.potato-hit{left:27%}.cecilia-hit{left:73%}.sai-orb{left:78%;top:28%;width:110px;height:110px;padding-top:33px}.sai-orb span{font-size:12px}.sai-lounge{left:12px;bottom:18px}.sai-board{right:12px;bottom:18px}.sai-bench{bottom:82px}}';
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
