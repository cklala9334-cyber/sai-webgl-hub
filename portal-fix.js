// Stable HTML controls for the two portals. These remain usable even when
// the 3D canvas or the model-viewer overlaps the visual portal labels.
document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelector('#portalControls');
  const modal = document.querySelector('#modal');
  const enterButton = document.querySelector('#enter');
  if (!controls || !modal || !enterButton) return;
  const hubCopy = '포근하고 장난스러운 감자만 포털, 고요한 음악의 방 세실리아 포털에서 새로운 마음의 이야기와 마음 운동을 해보세요.';
  document.querySelector('#desc').textContent = hubCopy;
  // The HTML controls are the single source of truth for portal labels.
  // Hide the legacy canvas sprites that were placed below the rings.
  if (window.THREE && THREE.Sprite && !THREE.__saiSpriteWrapped) {
    const LegacySprite = THREE.Sprite;
    THREE.Sprite = class extends LegacySprite { constructor(material) { super(material); this.visible = false; } };
    THREE.__saiSpriteWrapped = true;
  }
  controls.style.display = 'none';
  controls.style.zIndex = '10';
  controls.style.top = '190px';
  controls.style.bottom = 'auto';
  controls.style.zIndex = '30';
  modal.style.zIndex = '20';
  const modalTitle = document.querySelector('#mTitle');
  let dragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  modalTitle.style.cursor = 'move';
  modalTitle.title = '여기를 잡고 창을 이동하세요';
  modalTitle.addEventListener('pointerdown', (event) => {
    dragging = true;
    const rect = modal.getBoundingClientRect();
    dragOffsetX = event.clientX - rect.left;
    dragOffsetY = event.clientY - rect.top;
    modal.setPointerCapture?.(event.pointerId);
  });
  modalTitle.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    modal.style.right = 'auto';
    modal.style.bottom = 'auto';
    modal.style.left = `${Math.max(8, Math.min(innerWidth - modal.offsetWidth - 8, event.clientX - dragOffsetX))}px`;
    modal.style.top = `${Math.max(8, Math.min(innerHeight - modal.offsetHeight - 8, event.clientY - dragOffsetY))}px`;
  });
  modalTitle.addEventListener('pointerup', () => { dragging = false; });
  modalTitle.addEventListener('pointercancel', () => { dragging = false; });
  const decor = document.createElement('div');
  decor.className = 'sai-decor';
  decor.innerHTML = '<div class="ring-name ring-potato">감자만</div><div class="ring-name ring-cecilia">세실리아</div><div class="sai-welcome-banner"><div class="welcome-flags"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>✦</span><b>사이월드에 오신 것을 환영합니다</b><span>✦</span></div><div class="ieum-badge">이음 · 마음과 마음 사이<br><small>함께 걷는 동행자</small></div><div class="sai-orb"><span>마음의 우물</span><small>오늘의 감정을 잠시 내려놓는 곳</small></div><div class="sai-lounge"><b>작은 안내 라운지</b><span>잠시 있어도 괜찮아요</span></div><div class="sai-board"><b>마음 카드</b><span>익명으로 나눈 마음이 머무는 곳</span></div><div class="sai-bench">✦ 별빛 벤치 · 앉아서 쉬기</div>';
  document.body.appendChild(decor);
  const lounge = decor.querySelector('.sai-lounge');
  const board = decor.querySelector('.sai-board');
  lounge.style.pointerEvents = 'auto';
  lounge.style.cursor = 'pointer';
  lounge.setAttribute('role', 'button');
  lounge.setAttribute('tabindex', '0');
  const sitInLounge = () => {
    document.querySelector('#title').textContent = '작은 안내 라운지';
    document.querySelector('#desc').textContent = '잠시 앉아 이음의 안내를 듣고, 머물 곳을 골라보세요.';
    document.querySelector('#status').textContent = '● 라운지에 앉아 있는 중';
    document.querySelector('#toast').textContent = '작은 안내 라운지에 앉았습니다';
    document.querySelector('#toast').classList.add('show');
    setTimeout(() => document.querySelector('#toast').classList.remove('show'), 1800);
  };
  const loungePanel = document.createElement('section');
  loungePanel.className = 'lounge-panel';
  loungePanel.innerHTML = '<button type="button" class="lounge-panel-close" aria-label="작은 안내 라운지 닫기">×</button><div class="lounge-panel-images"><img src="assets/small-information-lounge.png" alt="작은 안내 라운지 안내판"><img src="assets/small-lounge-interior.png" alt="따뜻한 작은 안내 라운지 내부"></div><div class="lounge-next-title">다음으로 무엇을 할까요?</div><div class="lounge-choices"><button type="button" data-lounge-choice="card">마음 카드 둘러보기</button><button type="button" data-lounge-choice="ieum">이음이와 함께</button><button type="button" data-lounge-choice="well">마음의 우물</button></div><div class="lounge-panel-copy"><b>잠시 있어도 괜찮아요</b><span>차 한 잔처럼 천천히 머물며, 필요한 안내를 살펴보세요.</span></div>';
  document.body.appendChild(loungePanel);
  const openLounge = () => { sitInLounge(); loungePanel.classList.add('show'); };
  lounge.onclick = openLounge;
  lounge.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') openLounge(); };
  loungePanel.querySelector('.lounge-panel-close').onclick = () => loungePanel.classList.remove('show');
  loungePanel.querySelectorAll('[data-lounge-choice]').forEach((button) => button.onclick = () => {
    loungePanel.classList.remove('show');
    if (button.dataset.loungeChoice === 'card') board.click();
    if (button.dataset.loungeChoice === 'ieum') document.querySelector('.ieum-activities')?.classList.add('show');
    if (button.dataset.loungeChoice === 'well') {
      document.querySelector('#title').textContent = '마음의 우물';
      document.querySelector('#desc').textContent = '오늘의 감정을 잠시 내려놓는 곳입니다.';
      document.querySelector('#status').textContent = '● 마음의 우물에 머무는 중';
      document.querySelector('#toast').textContent = '마음의 우물로 이동했습니다';
      document.querySelector('#toast').classList.add('show');
      setTimeout(() => document.querySelector('#toast').classList.remove('show'), 1800);
    }
  });
  board.style.pointerEvents = 'auto';
  board.style.cursor = 'pointer';
  board.setAttribute('role', 'button');
  board.setAttribute('tabindex', '0');
  const rings = document.createElement('div');
  rings.className = 'ring-actions';
  rings.innerHTML = '<button class="ring-hit potato-hit"><b>감자만</b><small>따뜻한 놀이의 방</small><em>이음과 함께 입장</em></button><button class="ring-hit cecilia-hit"><b>세실리아</b><small>고요한 음악의 방</small><em>이음과 함께 입장</em></button>';
  document.body.appendChild(rings);
  rings.classList.add('locked');
  const entryNotice = document.createElement('section');
  entryNotice.className = 'entry-notice';
  entryNotice.innerHTML = '<div class="entry-kicker">WELCOME TO SAI WORLD</div><h2>사이월드에 오신 것을 환영합니다</h2><p>먼저 나의 캐릭터를 고른 뒤, 감자만 또는 세실리아 포털로 들어가 보세요.</p><div class="entry-avatars"><button type="button" data-entry-avatar="✦" data-entry-name="별빛 여행자">✦<small>별빛 여행자</small></button><button type="button" data-entry-avatar="🐰" data-entry-name="토끼 산책자">🐰<small>토끼 산책자</small></button><button type="button" data-entry-avatar="🐱" data-entry-name="고양이 탐험가">🐱<small>고양이 탐험가</small></button><button type="button" data-entry-avatar="🎩" data-entry-name="모자 쓴 여행자">🎩<small>모자 쓴 여행자</small></button></div><div class="entry-selected">캐릭터를 하나 골라주세요</div><button type="button" class="entry-continue" disabled>캐릭터를 고르고 포털 선택하기</button></section>';
  document.body.appendChild(entryNotice);
  const characterOptions = [['✦','어린 별빛 여행자'],['🐰','어린 토끼 산책자'],['🐱','어린 고양이 탐험가'],['🧸','어린 곰 친구'],['🌱','어린 새싹 친구'],['🎒','초등 산책자'],['🧢','초등 모험가'],['🛼','초등 롤러 친구'],['🎨','초등 그림 친구'],['⚽','초등 운동 친구'],['🎧','청소년 음악 친구'],['📚','청소년 책 친구'],['🎮','청소년 게임 친구'],['🧣','청소년 겨울 친구'],['🌙','청소년 별빛 친구'],['☕','청년 카페 친구'],['🎸','청년 음악 친구'],['📷','청년 기록 친구'],['🧭','청년 탐험가'],['🌼','청년 꽃길 친구'],['🧢','어른 산책자'],['🎒','어른 여행자'],['📖','어른 독서 친구'],['🌿','어른 쉼표 친구'],['🎩','어른 멋쟁이'],['🧶','중년 뜨개 친구'],['🌳','중년 나무 친구'],['☀️','중년 햇살 친구'],['🕊️','시니어 평온 친구'],['🌟','시니어 별빛 친구']];
  const visibleCharacterOptions = characterOptions.slice(0, 10);
  entryNotice.querySelector('.entry-avatars').innerHTML = visibleCharacterOptions.map(([avatar,name]) => `<button type="button" data-entry-avatar="${avatar}" data-entry-name="${name}">${avatar}<small>${name}</small></button>`).join('');
  let selectedAvatar = '';
  entryNotice.querySelectorAll('[data-entry-avatar]').forEach((choice) => choice.onclick = () => { selectedAvatar = choice.dataset.entryAvatar; entryNotice.querySelector('.entry-selected').textContent = `${choice.dataset.entryName}로 사이월드에 들어갑니다`; entryNotice.querySelectorAll('[data-entry-avatar]').forEach((item) => item.classList.toggle('selected', item === choice)); entryNotice.querySelector('.entry-continue').disabled = false; });
  entryNotice.querySelector('.entry-continue').onclick = () => { entryNotice.classList.remove('show'); rings.classList.remove('locked'); document.querySelector('#status').textContent = `● ${selectedAvatar}와 함께 사이월드에 머무는 중`; };
    const counsel = document.createElement('section');
    counsel.className = 'counsel-panel';
    counsel.innerHTML = '<div class="counsel-tabs"><button type="button" class="active" data-tab="write">마음 털어놓기</button><button type="button" data-tab="read">시·명언·잠언</button><button type="button" data-tab="bible">성경 읽기</button></div><div class="counsel-view counsel-write"><h2>이음아, 들어줘</h2><p>판단하지 않고 들어드릴게요. 이곳의 응답은 전문 상담을 대신하지 않습니다.</p><textarea aria-label="상담 내용" placeholder="지금 어떤 마음인가요?"></textarea><label class="share-feeling"><input type="checkbox"> 이 마음을 익명 마음 카드로 나누기</label><button type="button" class="save-feeling">상담 이어가기</button><div class="counsel-reply" aria-live="polite"></div></div><div class="counsel-view counsel-reading" hidden><h2>오늘의 문장</h2><p class="reading-text">잠시 멈춰도 괜찮아요. 마음은 멈춘 자리에서 다시 방향을 찾기도 하니까요.</p><button type="button" class="next-reading">다른 문장 읽기</button></div><div class="counsel-view counsel-bible" hidden><h2>성경 읽기</h2><p>오늘의 마음에 맞는 말씀을 직접 찾아 읽어보세요.</p><a href="https://www.bible.com/ko" target="_blank" rel="noopener">성경 읽기 열기</a></div>';
    document.body.appendChild(counsel);
  const cardWall = document.createElement('section');
  cardWall.className = 'card-wall';
  cardWall.innerHTML = '<button type="button" class="card-wall-close" aria-label="마음 카드 닫기">×</button><div class="card-wall-hero"><span>✦</span><b>마음 카드</b><small>익명으로 나눈 마음이 잠시 머무는 곳</small></div><div class="card-wall-list"></div><div class="card-wall-actions"><button type="button" data-card-action="write">내 마음도 한마디</button><button type="button" data-card-action="walk">이음이와 산책하기</button><button type="button" data-card-action="counsel">이음아, 들어줘</button></div>';
  document.body.appendChild(cardWall);
  const defaultCards = ['오늘도 잘 버텨낸 나를 다정하게 바라보기','작은 평안이 오래 머물기를','괜찮아, 천천히 가도 돼','누군가에게 따뜻한 사람이 되기','내일은 조금 더 가벼운 마음으로','오늘의 기쁨을 오래 기억하기','잘하고 있다고 말해주기','마음에 햇살이 머물기를','용기를 내어 한 걸음 걷기','나를 너무 몰아붙이지 않기','좋아하는 것을 다시 좋아하기','따뜻한 차 한 잔의 여유','무사히 하루를 건너기','혼자가 아니라는 걸 기억하기','작은 친절을 주고받기','웃을 일이 하나 더 생기기','내 마음의 속도를 존중하기','잠시 쉬어도 괜찮다는 걸 알기','소중한 사람과 오래 만나기','새로운 시작을 두려워하지 않기','오늘 만난 사람에게 감사하기','조용한 평안이 찾아오기','내일의 나를 믿어주기','좋은 꿈을 꾸고 편히 잠들기','상처받은 마음이 천천히 낫기','내가 좋아하는 색으로 물들기','작은 행운을 발견하기','마음의 문을 조금 열어보기','나답게 웃는 순간 만들기','사이월드에서 좋은 기억 남기기'];
  const renderCardWall = () => { const cards = JSON.parse(localStorage.getItem('sai-public-cards') || '[]'); const visible = cards.length ? cards.slice(-30).reverse() : defaultCards.map(text => ({text,name:'익명의 방문자'})); cardWall.querySelector('.card-wall-list').innerHTML = visible.map(card => `<article><span>✦</span><p>${card.text}</p><small>${card.name || '익명의 방문자'}</small></article>`).join(''); };
  const openCardWall = () => { renderCardWall(); cardWall.classList.add('show'); };
  board.onclick = openCardWall;
  board.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') openCardWall(); };
  cardWall.querySelector('.card-wall-close').onclick = () => cardWall.classList.remove('show');
  cardWall.querySelectorAll('[data-card-action]').forEach((button) => button.onclick = () => { cardWall.classList.remove('show'); if (button.dataset.cardAction === 'write') counsel.classList.add('show'); if (button.dataset.cardAction === 'walk') activities.classList.add('show'); if (button.dataset.cardAction === 'counsel') counsel.classList.add('show'); });
  const activities = document.createElement('section');
  activities.className = 'ieum-activities';
  activities.innerHTML = '<button type="button" class="activity-close" aria-label="이음이와 함께 닫기">×</button><h2>이음이와 함께</h2><p>지금 하고 싶은 활동을 골라보세요.</p><div><button data-activity="walk">이음이와 산책하기</button><button data-activity="run">이음이와 달리기</button><button data-activity="sit">이음이와 앉아 듣기</button><button data-activity="card">마음 카드 남기기</button><button data-activity="meal">오늘의 작은 식사</button></div><div class="activity-status" aria-live="polite"></div>';
  document.body.appendChild(activities);
  activities.querySelector('.activity-close').onclick = () => activities.classList.remove('show');
  const walkCourse = document.createElement('section');
  walkCourse.className = 'walk-course';
  walkCourse.innerHTML = '<button type="button" class="walk-course-close" aria-label="산책 코스 닫기">×</button><div class="walk-kicker">SAI WORLD WALK · 천천히 걷는 길</div><h2>이음이와 사이월드 산책</h2><p class="walk-intro">사이월드의 빛과 장소를 천천히 지나며, 지금의 마음을 가볍게 바라봐요.</p><div class="walk-scene"><div class="walk-lamp">✦<small>가로등</small></div><div class="walk-ieum">✧<small>이음이</small></div><div class="walk-walker">●<small>다른 산책자</small></div><div class="walk-rock">◒<small>너른 바위</small></div><div class="walk-lawn">✿　❀　✿<small>꽃이 핀 잔디마당</small></div><div class="walk-facilities"><span>♧ 화장실</span><span>♧ 식수대</span></div></div><div class="walk-route"><div class="walk-stop active"><i>01</i><b>사이월드 입구</b><span>별빛 벤치에서 걸음을 시작해요</span></div><div class="walk-line"></div><div class="walk-stop"><i>02</i><b>마음의 우물</b><span>감정을 잠시 내려놓아요</span></div><div class="walk-line"></div><div class="walk-stop"><i>03</i><b>WISH TREE</b><span>작은 소원을 남겨요</span></div></div><div class="walk-status">사이월드 입구에 도착했어요. 별빛 벤치에서 주변의 빛을 천천히 바라보세요.</div><button type="button" class="walk-next">산책 시작하기</button></section>';
  document.body.appendChild(walkCourse);
  const walkWorld = document.createElement('section');
  walkWorld.className = 'walk-world';
  walkWorld.innerHTML = '<button type="button" class="walk-world-close" aria-label="사이월드 산책 나가기">×</button><div class="walk-world-hud"><b>SAI WORLD WALK</b><span>사이월드 입구 · 함께 걷는 중</span><button type="button" class="avatar-open">내 캐릭터 고르기</button></div><div class="walk-sky"><i></i><i></i><i></i><i></i><i></i></div><div class="walk-world-path"></div><div class="world-lamp world-lamp-a">✦<small>가로등</small></div><div class="world-lamp world-lamp-b">✦<small>가로등</small></div><div class="world-rock">◒<small>너른 바위</small></div><div class="world-garden">✿　❀　✿<small>꽃과 잔디마당</small></div><div class="world-facility"><span>♧ 화장실</span><span>♧ 식수대</span><span>☕ 별빛 간식</span></div><div class="world-shops"><button type="button" data-shop="사이원"><b>사이원</b><small>악세서리 · 놀이용품</small><em>머리띠 · 리본 · 공 · 미니카 · 줄넘기 · 모자 · 운동화</em></button><button type="button" data-shop="사이카페"><b>사이카페</b><small>간식 · 음료</small><em>막대사탕 · 휘몰이감자 · 별사탕 · 젤리 · 팝콘 · 피자 · 주스</em></button><button type="button" data-shop="사이수비니어"><b>사이수비니어</b><small>책 · 문구 · 선물</small><em>동화책 · 스케치북 · 색연필 · 인형 · 엽서</em></button></div><div class="world-avatar world-ieum"><img src="assets/ieum-guide-character.png" alt="사이월드를 안내하는 이음이"><b>이음이</b></div><div class="world-avatar world-walker">●<b>다른 산책자</b></div><div class="world-avatar world-visitor">●<b>나</b></div><div class="avatar-picker"><b>사이월드에서 어떤 모습으로 걸을까요?</b><button type="button" data-avatar="✦" data-name="별빛 여행자">✦<small>별빛 여행자</small></button><button type="button" data-avatar="🐰" data-name="토끼 산책자">🐰<small>토끼 산책자</small></button><button type="button" data-avatar="🐱" data-name="고양이 탐험가">🐱<small>고양이 탐험가</small></button><button type="button" data-avatar="🎩" data-name="모자 쓴 여행자">🎩<small>모자 쓴 여행자</small></button></div><div class="world-guide"><b>이음이</b><p>어서 와요. 이곳은 사이월드 입구예요. 별빛 벤치에서 잠깐 쉬었다가 함께 걸어볼까요?</p><div><button type="button" class="world-guide-next">다음 안내</button><button type="button" class="world-guide-rest">벤치에 앉아 쉬기</button><button type="button" class="world-guide-taste">작은 맛보기</button></div></div><div class="world-caption">이동해서 이음이와 함께 걸어보세요<br><small>WASD · 방향키 · 화면 클릭으로 이동</small></div><button type="button" class="world-route-button">산책 코스 열기</button>';
  document.body.appendChild(walkWorld);
  walkWorld.querySelector('.walk-world-close').onclick = () => walkWorld.classList.remove('show');
  const avatarPicker = walkWorld.querySelector('.avatar-picker');
  const visitorAvatar = walkWorld.querySelector('.world-visitor');
  avatarPicker.querySelector('b').insertAdjacentHTML('afterend', visibleCharacterOptions.map(([avatar,name]) => `<button type="button" data-avatar="${avatar}" data-name="${name}">${avatar}<small>${name}</small></button>`).join(''));
  avatarPicker.querySelectorAll('[data-avatar]').forEach((item, index) => { if (index < 4) item.remove(); });
  walkWorld.querySelector('.avatar-open').onclick = () => avatarPicker.classList.toggle('show');
  avatarPicker.querySelectorAll('[data-avatar]').forEach((choice) => choice.onclick = () => { visitorAvatar.firstChild.textContent = choice.dataset.avatar; visitorAvatar.querySelector('b').textContent = choice.dataset.name; avatarPicker.classList.remove('show'); });
  walkWorld.querySelector('.world-route-button').onclick = () => { walkWorld.classList.remove('show'); walkCourse.classList.add('show'); };
  const visitor = walkWorld.querySelector('.world-visitor');
  const ieum = walkWorld.querySelector('.world-ieum');
  let visitorX = 51;
  const moveTogether = (nextX) => { visitorX = Math.max(28, Math.min(68, nextX)); visitor.style.left = `${visitorX}%`; ieum.style.left = `${Math.max(20, visitorX - 9)}%`; ieum.style.animation = 'none'; };
  walkWorld.addEventListener('keydown', (event) => { const keys = {ArrowLeft:-2, a:-2, ArrowRight:2, d:2}; if (keys[event.key] !== undefined) { event.preventDefault(); moveTogether(visitorX + keys[event.key]); } });
  walkWorld.addEventListener('click', (event) => { if (event.target.closest('button,.world-guide,.world-shops,.walk-world-hud')) return; moveTogether((event.clientX / innerWidth) * 100); });
  walkWorld.tabIndex = 0;
  walkWorld.addEventListener('click', () => walkWorld.focus(), { once: true });
  const guideMessages = ['어서 와요. 여기는 사이월드 입구예요. 우리 벤치에 앉아서 잠깐 쉴까요?', '저기 너른 바위가 보여요. 말하지 않아도 괜찮은 자리라서, 많은 산책자들이 잠시 머물다 가요.', '꽃이 핀 잔디마당이에요. 식수대와 화장실도 이쪽에 있으니 편하게 이용하세요.', '마음의 우물에 도착하면 오늘 내려놓고 싶은 감정을 하나 골라볼 수 있어요. 내 마음도 한마디 남겨볼까요?', '마지막은 WISH TREE예요. 작은 소원 하나를 매달고 산책을 마쳐볼까요?'];
  let guideStep = 0;
  const guideText = walkWorld.querySelector('.world-guide p');
  walkWorld.querySelector('.world-guide-next').onclick = () => { guideStep = (guideStep + 1) % guideMessages.length; guideText.textContent = guideMessages[guideStep]; };
  walkWorld.querySelector('.world-guide-rest').onclick = () => { guideText.textContent = '우리 별빛 벤치에 앉았어요. 잠깐 쉬면서 지나가는 산책자들을 바라봐도 좋아요.'; document.querySelector('#status').textContent = '● 이음이와 벤치에서 쉬는 중'; };
  walkWorld.querySelector('.world-guide-taste').onclick = () => { guideText.textContent = '오늘의 작은 맛보기는 별빛 쿠키와 따뜻한 마음차예요. 천천히 맛보고 다시 걸어가요.'; };
  const shopMessages = { 사이원: '사이원에는 오늘의 기분을 꾸며줄 머리띠와 리본, 작은 공과 미니카가 있어요. 가볍게 골라볼까요?', 사이카페: '사이카페의 별사탕, 젤리, 팝콘과 미니별 아이스크림을 맛보세요. 피치주스와 귤도 준비되어 있어요.', 사이수비니어: '사이수비니어에는 동화책과 스케치북, 색연필, 인형, 엽서가 있어요. 마음에 남는 것을 골라보세요.' };
  walkWorld.querySelectorAll('[data-shop]').forEach((shop) => shop.onclick = () => { guideText.textContent = shopMessages[shop.dataset.shop]; });
  let walkStep = 0;
  const walkMessages = ['사이월드 입구에 도착했어요. 별빛 벤치에서 주변의 빛을 천천히 바라보세요.', '마음의 우물 곁에 도착했어요. 내려놓고 싶은 감정을 하나 골라보세요.', '소원나무 앞에 도착했어요. 오늘의 작은 바람을 남겨보세요.'];
  walkCourse.querySelector('.walk-course-close').onclick = () => walkCourse.classList.remove('show');
  walkCourse.querySelector('.walk-next').onclick = () => {
    if (walkStep < 2) walkStep += 1;
    walkCourse.querySelectorAll('.walk-stop').forEach((stop, index) => stop.classList.toggle('active', index <= walkStep));
    walkCourse.querySelector('.walk-status').textContent = walkMessages[walkStep];
    walkCourse.querySelector('.walk-next').textContent = walkStep === 2 ? '산책 마치기' : '다음 장소로 걷기';
    if (walkStep === 2) document.querySelector('#status').textContent = '● 소원나무 앞에서 산책 중';
  };
  const activityStatus = activities.querySelector('.activity-status');
  const activityMessages = {
    walk: '천천히 걸으며 주변의 빛을 함께 바라보고 있어요.',
    run: '가볍게 달려볼까요? 오늘의 답답함을 바람에 맡겨보세요.',
    sit: '잠시 앉아 이음의 이야기를 들어보세요. 아무 말 없이 있어도 괜찮아요.',
    card: '오늘의 마음을 한 줄로 남겨보세요. 마음 카드가 조용히 머물 거예요.',
    meal: '지금 기분에 어울리는 작은 식사를 골라볼까요?'
  };
  activities.querySelectorAll('button').forEach((button) => button.onclick = () => {
    activityStatus.textContent = activityMessages[button.dataset.activity];
    document.querySelector('#status').textContent = `● ${button.textContent}`;
    if (button.dataset.activity === 'walk') { walkStep = 0; activities.classList.remove('show'); walkWorld.classList.add('show'); }
    if (button.dataset.activity === 'meal') {
      const mood = window.prompt('지금 기분을 한 단어로 적어주세요. 예: 지침, 외로움, 답답함, 기쁨');
      if (!mood) return;
      const menu = /외롭|쓸쓸|지침|피곤/.test(mood) ? '따뜻한 계란죽이나 유부우동' : /답답|불안|걱정/.test(mood) ? '상큼한 과일 요거트와 따뜻한 차' : /기쁨|신남|축하/.test(mood) ? '작은 디저트와 좋아하는 음료' : '부담 없는 계란덮밥이나 샌드위치';
      activityStatus.textContent = `${mood}한 오늘은 ${menu}처럼 부담 없는 식사가 어울려요. 이음이와 천천히 먹어볼까요?`;
    }
  });
    const counselTitle = counsel.querySelector('h2');
    let counselDragging = false;
    let counselOffsetX = 0;
    let counselOffsetY = 0;
    counselTitle.style.cursor = 'move';
    counselTitle.title = '여기를 잡고 상담창을 이동하세요';
    counselTitle.addEventListener('pointerdown', (event) => {
      counselDragging = true;
      const rect = counsel.getBoundingClientRect();
      counselOffsetX = event.clientX - rect.left;
      counselOffsetY = event.clientY - rect.top;
      counsel.setPointerCapture?.(event.pointerId);
    });
    counselTitle.addEventListener('pointermove', (event) => {
      if (!counselDragging) return;
      counsel.style.right = 'auto';
      counsel.style.bottom = 'auto';
      counsel.style.left = `${Math.max(8, Math.min(innerWidth - counsel.offsetWidth - 8, event.clientX - counselOffsetX))}px`;
      counsel.style.top = `${Math.max(8, Math.min(innerHeight - counsel.offsetHeight - 8, event.clientY - counselOffsetY))}px`;
    });
    counselTitle.addEventListener('pointerup', () => { counselDragging = false; });
    counselTitle.addEventListener('pointercancel', () => { counselDragging = false; });
    counsel.addEventListener('pointerdown', (event) => {
      if (event.target.closest('button, textarea, input, a') || event.target === counselTitle) return;
      counselDragging = true;
      const rect = counsel.getBoundingClientRect();
      counselOffsetX = event.clientX - rect.left;
      counselOffsetY = event.clientY - rect.top;
      counsel.setPointerCapture?.(event.pointerId);
    });
    counsel.addEventListener('pointermove', (event) => {
      if (!counselDragging) return;
      counsel.style.right = 'auto';
      counsel.style.bottom = 'auto';
      counsel.style.left = `${Math.max(8, Math.min(innerWidth - counsel.offsetWidth - 8, event.clientX - counselOffsetX))}px`;
      counsel.style.top = `${Math.max(8, Math.min(innerHeight - counsel.offsetHeight - 8, event.clientY - counselOffsetY))}px`;
    });
    counsel.addEventListener('pointerup', () => { counselDragging = false; });
  const wishTree = document.createElement('section');
  wishTree.className = 'wish-tree';
  wishTree.classList.add('collapsed');
  wishTree.innerHTML = '<button type="button" class="wish-toggle" aria-label="WISH TREE 열기">✦</button><img class="wish-tree-art" src="assets/wish-tree-golden.png" alt="WISH TREE 황금빛 소원나무"><div class="wish-nodes" aria-label="소원 감정 노드"><i>평안</i><i>희망</i><i>감사</i><i>용기</i></div><div class="wish-branches" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="wish-lights" aria-hidden="true"></div><div class="wish-lanterns" aria-hidden="true"></div><div class="wish-ribbons" aria-hidden="true"></div><div class="wish-flowers" aria-hidden="true"></div><div class="wish-sign" aria-hidden="true"><b>WISH<br>TREE</b></div><div class="wish-content"><h2>WISH TREE</h2><p>오늘의 소원을 한 줄 남겨보세요. (최대 30자)</p><input class="wish-name" maxlength="12" placeholder="이름(선택)"><input class="wish-text" maxlength="30" placeholder="나의 소원 한 줄"><button type="button" class="wish-submit">소원 달기</button><div class="wish-list"></div></div>';
  document.body.appendChild(wishTree);
  const wishList = wishTree.querySelector('.wish-list');
  const maskName = (name) => name.length < 2 ? '익명' : name[0] + '○'.repeat(Math.max(1, name.length - 2)) + name[name.length - 1];
  const renderWishes = () => { const wishes = JSON.parse(localStorage.getItem('sai-wishes') || '[]'); const ornamentCount = Math.min(Math.max(wishes.length, 8), 12); wishList.innerHTML = wishes.slice(-5).reverse().map(w => `<div class="wish-card">✦ ${w.text}<small>${w.name}</small></div>`).join(''); wishTree.dataset.wishCount = ornamentCount; wishTree.querySelector('.wish-lights').innerHTML = Array.from({length: ornamentCount}, (_, i) => `<i style="--i:${i}">✦</i>`).join(''); wishTree.querySelector('.wish-lanterns').innerHTML = Array.from({length: Math.min(8, ornamentCount)}, (_, i) => `<i style="--i:${i}">▣</i>`).join(''); wishTree.querySelector('.wish-ribbons').innerHTML = Array.from({length: ornamentCount}, (_, i) => `<i style="--i:${i}"></i>`).join(''); wishTree.querySelector('.wish-flowers').innerHTML = Array.from({length: Math.min(8, ornamentCount)}, (_, i) => `<i style="--i:${i}">✿</i>`).join(''); };
  wishTree.querySelector('.wish-toggle').onclick = () => wishTree.classList.toggle('collapsed');
  wishTree.querySelector('.wish-submit').onclick = () => {
    const text = wishTree.querySelector('.wish-text').value.trim();
    if (!text) return;
    const wishes = JSON.parse(localStorage.getItem('sai-wishes') || '[]');
    wishes.push({ text, name: maskName(wishTree.querySelector('.wish-name').value.trim() || '익명') });
    localStorage.setItem('sai-wishes', JSON.stringify(wishes));
    wishTree.querySelector('.wish-text').value = '';
    renderWishes();
  };
  renderWishes();
    const counselButton = counsel.querySelector('.save-feeling');
    const counselReply = counsel.querySelector('.counsel-reply');
    counselButton.onclick = () => {
      const value = counsel.querySelector('textarea').value.trim();
      if (!value) { counselReply.textContent = '짧게라도 괜찮아요. 지금 마음을 한마디 남겨보세요.'; return; }
      const unsafe = /죽고 싶|사라지고 싶|자해|극단적|목숨을 끊|살기 싫|폭력|때리고 싶|죽여|칼로|총으로|욕설|개새|씨발|병신/.test(value);
      if (unsafe) {
        counsel.querySelector('.share-feeling input').checked = false;
        counselReply.textContent = /죽고 싶|사라지고 싶|자해|극단적|목숨을 끊|살기 싫/.test(value)
          ? '이 내용은 저장하거나 공유하지 않습니다. 지금 위험하다면 혼자 있지 말고 112 또는 119에 연락하거나 가까운 사람에게 즉시 알려주세요.'
          : '상처를 줄 수 있는 표현이나 폭력적인 내용은 저장·공유할 수 없어요. 마음을 안전한 말로 다시 적어주세요.';
        return;
      }
      const share = counsel.querySelector('.share-feeling input').checked;
      const records = JSON.parse(localStorage.getItem('sai-activity-records') || '[]');
      records.push({ type: '마음 털어놓기', text: value, shared: share, at: new Date().toISOString() });
      localStorage.setItem('sai-activity-records', JSON.stringify(records.slice(-30)));
      if (share) {
        const cards = JSON.parse(localStorage.getItem('sai-public-cards') || '[]');
        cards.push({ text: value.slice(0, 80), name: '익명의 방문자', at: new Date().toISOString() });
        localStorage.setItem('sai-public-cards', JSON.stringify(cards.slice(-20)));
      }
      const urgent = /죽고 싶|사라지고 싶|자해|극단적|목숨을 끊|살기 싫/.test(value);
      if (urgent) {
        counselReply.textContent = '지금 혼자 버티지 말아주세요. 즉시 112 또는 119에 연락하고, 가까운 사람에게 지금 곁에 있어 달라고 알려주세요. 이음은 전문 긴급상담을 대신할 수 없습니다.';
      } else if (/불안|걱정|초조|두려/.test(value)) {
        counselReply.textContent = '불안과 걱정이 한꺼번에 밀려왔군요. 지금 가장 크게 느껴지는 걱정 하나만 골라, 오늘 할 수 있는 아주 작은 행동을 함께 찾아볼까요?';
      } else if (/외롭|혼자|쓸쓸/.test(value)) {
        counselReply.textContent = '혼자라는 느낌이 오래 머물면 마음이 무거워져요. 지금 연락할 수 있는 사람 한 명에게 안부를 보내는 것부터 시작해도 괜찮아요.';
      } else if (/화가|짜증|분노|속상/.test(value)) {
        counselReply.textContent = '그만큼 마음이 크게 다쳤거나 무시된 느낌이 있었을 수 있어요. 바로 해결하려 하기보다, 무엇이 가장 속상했는지 한 문장으로 적어볼까요?';
      } else {
        counselReply.textContent = '말해줘서 고마워요. 이음이 지금 이야기를 놓치지 않고 듣고 있어요. 그 마음이 생긴 순간에 무슨 일이 있었는지 조금 더 들려주실래요?';
      }
      let actions = counsel.querySelector('.counsel-actions');
      if (!actions) { actions = document.createElement('div'); actions.className = 'counsel-actions'; counselReply.after(actions); }
      actions.innerHTML = '<button type="button" data-action="continue">조금 더 이야기하기</button><button type="button" data-action="calm">마음 가라앉히기</button><button type="button" data-action="read">오늘의 문장 읽기</button>';
      actions.querySelector('[data-action="continue"]').onclick = () => counsel.querySelector('textarea').focus();
      actions.querySelector('[data-action="calm"]').onclick = () => { counselReply.textContent = '천천히 해볼게요. 어깨에 힘을 풀고, 4초 동안 숨을 들이마신 뒤 6초 동안 내쉬어보세요. 이 과정을 세 번 반복해보세요.'; };
      actions.querySelector('[data-action="read"]').onclick = () => counsel.querySelector('[data-tab="read"]').click();
    };
    const readings = [
      '잠시 멈춰도 괜찮아요. 마음은 멈춘 자리에서 다시 방향을 찾기도 하니까요.',
      '오늘의 작은 평안 하나를 발견하는 것부터 시작해보세요.',
      '당신의 속도는 다른 사람의 속도와 달라도 괜찮습니다.'
    ];
    let readingIndex = 0;
    counsel.querySelector('.next-reading').onclick = () => {
      readingIndex = (readingIndex + 1) % readings.length;
      counsel.querySelector('.reading-text').textContent = readings[readingIndex];
    };
    counsel.querySelectorAll('.counsel-tabs button').forEach((tab) => tab.onclick = () => {
      counsel.querySelectorAll('.counsel-tabs button').forEach((item) => item.classList.toggle('active', item === tab));
      counsel.querySelectorAll('.counsel-view').forEach((view) => view.hidden = !view.classList.contains(`counsel-${tab.dataset.tab === 'write' ? 'write' : tab.dataset.tab === 'read' ? 'reading' : 'bible'}`));
    });
  rings.querySelector('.potato-hit').onclick = () => enterFromRing('감자만', '포근하고 장난스러운 감정의 방입니다.');
  rings.querySelector('.cecilia-hit').onclick = () => enterFromRing('세실리아', '빛과 소리가 천천히 흐르는 고요한 방입니다.');
  document.querySelector('#back').addEventListener('click', () => {
    counsel.classList.remove('show');
    activities.classList.remove('show');
    rings.classList.remove('hidden');
    document.querySelector('#desc').textContent = hubCopy;
  });
  function enterFromRing(name, description) {
    document.querySelector('#title').textContent = `${name} 내부`;
    document.querySelector('#desc').textContent = description;
    document.querySelector('#status').textContent = `● ${name}에 머무는 중`;
    document.querySelector('#back').classList.add('show');
    rings.classList.add('hidden');
      counsel.classList.add('show');
      activities.classList.add('show');
  }
  const style = document.createElement('style');
  style.textContent = '.card{top:100px!important;max-width:300px!important}.interior-note{top:300px!important}.portal-controls{display:none!important}.sai-decor{position:fixed;inset:0;z-index:4;pointer-events:none;color:#f4dfb5;font-size:12px}.ring-name{display:none}.ring-actions{position:fixed;inset:0;z-index:35;pointer-events:none}.ring-hit{position:absolute;top:62%;transform:translate(-50%,-50%);width:190px;height:285px;border-radius:50%;pointer-events:auto;background:transparent;border:0;color:#fff4df;text-align:center;cursor:pointer;text-shadow:0 2px 5px #000}.ring-hit b,.ring-hit small,.ring-hit em{display:block}.ring-hit b{font-size:21px;font-style:normal}.ring-hit small{display:none}.ring-hit em{margin-top:10px;color:#f4dfb5;font-style:normal;font-size:12px}.potato-hit{left:27%}.cecilia-hit{left:73%}.ring-hit:hover{background:#ffffff08;transform:translate(-50%,-50%) scale(1.02)}.ring-actions.hidden{display:none}.sai-orb{position:absolute;left:72%;top:24%;transform:translate(-50%,-50%);width:140px;height:140px;border:2px solid #e7bd62aa;border-radius:50%;background:radial-gradient(circle,#ffe9a8 0,#e7bd6250 18%,#19233a 62%);box-shadow:0 0 40px #e7bd6255;text-align:center;padding-top:44px}.sai-orb span,.sai-orb small,.sai-lounge b,.sai-lounge span,.sai-board b,.sai-board span{display:block}.sai-orb span{font-size:15px}.sai-orb small{margin-top:5px;font-size:9px;color:#d2d9e5}.sai-lounge,.sai-board{position:absolute;bottom:28px;padding:12px 15px;border:1px solid #ffffff35;border-radius:14px;background:#111b2bd9;box-shadow:0 8px 25px #0005}.sai-lounge{left:28px}.sai-board{right:28px}.sai-lounge span,.sai-board span{margin-top:5px;color:#bfc9d7;font-size:10px}.sai-board{border-color:#86c9d977}.sai-bench{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);padding:8px 14px;border:1px solid #ffffff30;border-radius:999px;background:#111b2bcc;color:#d9e3f0;font-size:10px}@media(max-width:700px){.card{top:90px!important;max-width:none!important}.interior-note{top:255px!important}.ring-hit{top:62%;width:150px;height:230px}.ring-hit b{font-size:16px}.ring-hit small{display:none}.ring-hit em{margin-top:8px;font-size:10px}.potato-hit{left:27%}.cecilia-hit{left:73%}.sai-orb{left:78%;top:28%;width:110px;height:110px;padding-top:33px}.sai-orb span{font-size:12px}.sai-lounge{left:12px;bottom:18px}.sai-board{right:12px;bottom:18px}.sai-bench{bottom:82px}}';
  style.textContent += '.back{z-index:90!important;top:88px;right:28px;bottom:auto!important}.ring-hit{left:auto;z-index:80!important;color:#fff8ea!important;text-shadow:0 2px 8px #000,0 0 12px #000}.potato-hit{left:35%}.cecilia-hit{left:69%}.ieum-activities{position:fixed;left:28px;bottom:28px;width:300px;z-index:56;display:none;padding:15px;border:1px solid #86c9d977;border-radius:18px;background:#111b2bf2;box-shadow:0 12px 35px #0008}.ieum-activities.show{display:block}.ieum-activities h2{margin:0 0 4px;color:#f4dfb5;font-size:18px;font-weight:400}.ieum-activities p{margin:0 0 10px;color:#c6ccd5;font-size:12px}.ieum-activities button{margin:4px 3px 0 0;padding:7px 9px;background:#ffffff12;color:#f4dfb5;border:1px solid #86c9d977;font-size:11px}.activity-status{margin-top:9px;color:#dce8f3;font-size:11px;line-height:1.5}.wish-tree{position:fixed;left:24px;top:220px;width:190px;min-height:390px;z-index:45;padding:15px;border:1px solid #e7bd6277;border-radius:18px;background:linear-gradient(180deg,#111b2be8,#18243bd9);box-shadow:0 10px 30px #0006;transition:.25s}.wish-toggle{position:absolute;top:8px;right:8px!important;margin:0!important;padding:2px 6px!important;background:transparent!important;color:#f4dfb5!important;border:0!important}.wish-tree:before{content:"✦";display:block;text-align:center;color:#e7bd62;font-size:34px;text-shadow:0 0 18px #e7bd62}.wish-tree h2{margin:0;color:#f4dfb5;font-size:18px;font-weight:400;text-align:center}.wish-tree p{margin:5px 0 10px;color:#c6ccd5;font-size:11px}.wish-tree input{width:100%;margin-top:6px;padding:8px;border-radius:9px;border:1px solid #ffffff25;background:#0b1220;color:#fff;font:inherit;font-size:11px}.wish-tree button{margin-top:8px;padding:7px 10px;background:#e8dcc9;color:#172235;border:0;font-size:11px}.wish-list{margin-top:8px;max-height:150px;overflow:auto}.wish-card{padding:6px 0;color:#f4dfb5;font-size:11px;border-bottom:1px solid #ffffff14}.wish-card small{display:block;color:#9faaba;font-size:9px;margin-top:3px}.wish-tree.collapsed{left:10px;top:auto;bottom:180px;width:110px;min-height:250px;height:250px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}.wish-tree.collapsed:before{content:"";position:absolute;left:50%;bottom:8px;width:8px;height:150px;transform:translateX(-50%);border-radius:8px;background:linear-gradient(90deg,#7d552f,#e9b15c,#7d552f);box-shadow:0 0 12px #e9b15c66}.wish-tree.collapsed:after{content:"";position:absolute;left:50%;top:4px;transform:translateX(-50%);width:110px;height:90px;background:radial-gradient(circle at 50% 12%,#f7e6b5 0 5%,transparent 6%),radial-gradient(circle at 27% 42%,#e7bd62aa 0 16%,transparent 17%),radial-gradient(circle at 73% 42%,#e7bd62aa 0 16%,transparent 17%),radial-gradient(circle at 50% 78%,#e7bd6277 0 25%,transparent 26%);filter:drop-shadow(0 0 10px #e7bd6266)}.wish-tree.collapsed .wish-content{display:none}.wish-tree.collapsed .wish-toggle{position:static!important;width:100%;height:250px;font-size:0!important;color:transparent!important;z-index:2}.counsel-panel{position:fixed;right:28px;bottom:82px;width:360px;z-index:55;display:none;padding:16px;border:1px solid #e7c98a66;border-radius:18px;background:#111b2bf2;box-shadow:0 12px 35px #0008}.counsel-panel.show{display:block}.counsel-tabs{display:flex;gap:5px;margin-bottom:14px}.counsel-tabs button{padding:7px 9px;border-radius:10px;background:#ffffff0d;color:#c6ccd5;border:1px solid #ffffff20;font-size:11px}.counsel-tabs button.active{background:#e8dcc9;color:#172235}.counsel-panel h2{margin:0 0 5px;font-size:18px;font-weight:400;color:#f4dfb5}.counsel-panel p{margin:0 0 10px;color:#c6ccd5;font-size:12px;line-height:1.5}.counsel-panel textarea{width:100%;height:70px;resize:none;border:1px solid #ffffff30;border-radius:10px;background:#0b1220;color:#fff;padding:9px;font:inherit;font-size:12px}.counsel-panel button,.counsel-panel a{margin-top:8px;background:#e8dcc9;color:#172235;border:0}.counsel-panel a{display:inline-block;padding:9px 12px;border-radius:999px;text-decoration:none;font-size:12px}.counsel-reply{margin-top:8px;color:#f4dfb5;font-size:12px;line-height:1.5}.counsel-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.counsel-actions button{margin-top:0;padding:7px 9px;font-size:11px;background:#ffffff12;color:#f4dfb5;border:1px solid #e7c98a55}.reading-text{padding:13px;border-left:2px solid #e7bd62;color:#f4dfb5!important}.counsel-reading .next-reading{background:#ffffff14;color:#f4dfb5}@media(max-width:700px){.ieum-activities{left:14px;right:14px;bottom:76px;width:auto}.wish-tree{left:12px;top:210px;width:165px;min-height:330px}.wish-tree.collapsed{left:6px;top:auto;bottom:220px;width:90px;min-height:210px;height:210px}.wish-tree.collapsed:before{height:125px}.wish-tree.collapsed:after{width:90px;height:75px}.wish-tree.collapsed .wish-toggle{height:210px}.counsel-panel{left:14px;right:14px;bottom:76px;width:auto}.counsel-tabs button{font-size:10px;padding:7px 6px}}';
  style.textContent += '.ieum-caption{display:none!important}.share-feeling{display:flex;align-items:center;gap:6px;margin-top:9px;color:#c6ccd5;font-size:11px;cursor:pointer}.share-feeling input{accent-color:#e7bd62}.wish-tree.collapsed .wish-toggle:after{content:"소원나무";position:absolute;left:50%;top:258px;transform:translateX(-50%);white-space:nowrap;color:#f4dfb5;font-size:11px;letter-spacing:.08em;text-shadow:0 0 8px #000}.ieum-badge{position:fixed;left:50%;bottom:2px;transform:translateX(-50%);z-index:4;color:#f4dfb5;font-size:11px;letter-spacing:.08em;text-align:center;pointer-events:none}.ieum-badge small{color:#bfc9d7;font-size:9px;letter-spacing:.04em}html,body{overflow-y:auto!important;overflow-x:hidden!important;min-height:100vh}.ui{min-height:100vh}';
  style.textContent += '.activity-close{position:absolute!important;top:5px;right:8px;margin:0!important;padding:0 6px!important;background:transparent!important;border:0!important;color:#c6ccd5!important;font-size:22px!important;line-height:1}';
  style.textContent += '@keyframes saiFloat{0%,100%{transform:translate(-50%,-50%) translateY(0)}50%{transform:translate(-50%,-50%) translateY(-8px)}}@keyframes saiGlow{0%,100%{box-shadow:0 0 28px #e7bd6238}50%{box-shadow:0 0 52px #e7bd6288}}.sai-orb{animation:saiFloat 4s ease-in-out infinite,saiGlow 3s ease-in-out infinite}.corner-lamp{animation:saiGlow 4s ease-in-out infinite}.ring-hit{transition:filter .25s,transform .25s}.ring-hit:hover{filter:drop-shadow(0 0 18px currentColor)}.sai-board,.sai-lounge{transition:transform .25s,background .25s}.sai-board:hover,.sai-lounge:hover{transform:translateY(-4px);background:#1b2942ee}.sai-bench{animation:saiFloat 5s ease-in-out infinite}';
  style.textContent += '@media(min-width:701px){.potato-hit{left:37%}.cecilia-hit{left:63%}.sai-orb{left:78%;top:25%}.wish-tree.collapsed{left:auto;right:7px;bottom:180px}.sai-lounge{left:22px}.sai-board{right:22px}}@media(max-width:700px){.wish-tree.collapsed{left:auto;right:6px;bottom:220px}}';
  style.textContent += '.wish-tree{width:280px;min-height:430px}.wish-tree.collapsed{width:180px;min-height:310px;height:310px}.wish-tree.collapsed:before{width:12px;height:185px;bottom:6px}.wish-tree.collapsed:after{width:180px;height:125px;top:0}.wish-tree.collapsed .wish-toggle{height:310px}.wish-tree.collapsed .wish-toggle:after{top:318px;font-size:16px;font-weight:600;text-shadow:0 0 12px #000,0 0 8px #e7bd62}.wish-tree h2{font-size:24px}.wish-tree p{font-size:13px}.wish-tree input{font-size:13px;padding:10px}.wish-tree button{font-size:13px;padding:9px 13px}@media(max-width:700px){.wish-tree{width:calc(100vw - 28px);min-height:400px}.wish-tree.collapsed{width:130px;min-height:240px;height:240px}.wish-tree.collapsed:before{height:145px}.wish-tree.collapsed:after{width:130px;height:95px}.wish-tree.collapsed .wish-toggle{height:240px}.wish-tree.collapsed .wish-toggle:after{top:248px;font-size:13px}}';
  style.textContent += '.wish-tree.collapsed{width:260px;min-height:430px;height:430px}.wish-tree.collapsed:before{width:20px;height:275px;bottom:6px;box-shadow:0 0 24px #e9b15c88}.wish-tree.collapsed:after{width:260px;height:180px;top:0;filter:drop-shadow(0 0 18px #e7bd6288)}.wish-tree.collapsed .wish-toggle{height:430px}.wish-tree.collapsed .wish-toggle:after{top:438px;font-size:20px}.wish-lights,.wish-flowers{position:absolute;inset:0;pointer-events:none;z-index:3}.wish-lights i{position:absolute;left:calc(50% + (var(--i) - 5) * 18px);top:calc(55px + var(--i) * 12px);color:#fff0a8;font-style:normal;font-size:17px;text-shadow:0 0 12px #ffe68a;animation:saiGlow 2.5s ease-in-out infinite}.wish-flowers i{position:absolute;bottom:2px;left:calc(50% + (var(--i) - 4) * 25px);color:#b58cff;font-style:normal;font-size:20px;text-shadow:0 0 10px #9d6cff;animation:saiFloat 3s ease-in-out infinite}.wish-tree[data-wish-count="0"] .wish-lights,.wish-tree[data-wish-count="0"] .wish-flowers{display:none}@media(max-width:700px){.wish-tree.collapsed{width:190px;min-height:320px;height:320px}.wish-tree.collapsed:before{height:210px}.wish-tree.collapsed:after{width:190px;height:135px}.wish-tree.collapsed .wish-toggle{height:320px}.wish-tree.collapsed .wish-toggle:after{top:328px;font-size:16px}}';
  style.textContent += '.wish-tree.collapsed:before{width:42px;height:275px;bottom:4px;border-radius:48% 48% 22% 22%;background:linear-gradient(90deg,#3d241c,#765038 28%,#ad7744 50%,#68402c 72%,#321d1b);box-shadow:0 0 24px #e9b15c55, -42px 12px 0 -13px #503326, 42px 12px 0 -13px #503326, -72px 38px 0 -18px #432821, 72px 38px 0 -18px #432821}.wish-tree.collapsed:after{width:300px;height:205px;top:-6px;background:radial-gradient(ellipse at 50% 10%,#d7f0c4 0 12%,transparent 13%),radial-gradient(ellipse at 25% 34%,#8dbb70 0 22%,transparent 23%),radial-gradient(ellipse at 75% 34%,#8dbb70 0 22%,transparent 23%),radial-gradient(ellipse at 38% 66%,#6d9d5c 0 24%,transparent 25%),radial-gradient(ellipse at 62% 66%,#6d9d5c 0 24%,transparent 25%);filter:drop-shadow(0 0 18px #8fbe6c88)}.wish-ribbons{position:absolute;inset:0;z-index:4;pointer-events:none}.wish-ribbons i{position:absolute;top:92px;left:calc(50% + (var(--i) - 6) * 22px);width:8px;height:42px;background:hsl(calc(var(--i) * 28) 70% 68%);border-radius:2px;transform:rotate(calc((var(--i) - 6) * 3deg));box-shadow:0 0 8px #fff5}.wish-ribbons i:after{content:"";position:absolute;bottom:-5px;left:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:6px solid currentColor}@media(max-width:700px){.wish-tree.collapsed:before{width:30px;height:205px}.wish-tree.collapsed:after{width:220px;height:150px}.wish-ribbons i{top:70px;height:32px}}';
  style.textContent += '.wish-branches{position:absolute;inset:0;z-index:2;pointer-events:none}.wish-branches i{position:absolute;left:50%;top:190px;width:145px;height:16px;border-radius:100%;background:linear-gradient(90deg,#4a2b22,#9a6540,#4a2b22);transform-origin:left center;box-shadow:0 0 10px #3b211966}.wish-branches i:nth-child(1){transform:rotate(-28deg)}.wish-branches i:nth-child(2){transform:rotate(24deg)}.wish-branches i:nth-child(3){top:245px;width:125px;transform:rotate(-42deg)}.wish-branches i:nth-child(4){top:250px;width:125px;transform:rotate(39deg)}.wish-branches i:nth-child(5){top:145px;width:105px;transform:rotate(6deg)}';
  style.textContent += '.wish-sign{position:absolute;z-index:6;right:4px;bottom:20px;width:72px;min-height:82px;padding:10px 6px 8px;border:2px solid #8b5c36;border-radius:3px;background:linear-gradient(135deg,#bd8751,#80502f);color:#fff0c8;text-align:center;transform:rotate(3deg);box-shadow:3px 5px 0 #3a2118,0 0 14px #e7bd6255}.wish-sign:before,.wish-sign:after{content:"";position:absolute;bottom:-76px;width:8px;height:78px;background:#5a3827;z-index:-1}.wish-sign:before{left:16px}.wish-sign:after{right:16px}.wish-sign b,.wish-sign small{display:block}.wish-sign b{font-size:17px;letter-spacing:.12em;writing-mode:vertical-rl;margin:auto}.wish-sign small{margin-top:5px;font-size:8px;letter-spacing:0}.wish-tree.collapsed .wish-sign{display:block}@media(max-width:700px){.wish-sign{right:-2px;bottom:12px;width:58px;min-height:68px}.wish-sign b{font-size:14px}.wish-sign:before,.wish-sign:after{bottom:-54px;height:56px}}';
  style.textContent += '.wish-tree.collapsed:after{transform:translateX(-50%)!important}.wish-sign{transform:none}.wish-ribbons i{width:18px;height:30px;top:105px;border-radius:2px 2px 4px 4px;transform:rotate(calc((var(--i) - 6) * 2deg));box-shadow:0 2px 5px #0005}.wish-ribbons i:after{display:none}.wish-ribbons i:nth-child(2n){height:38px}.wish-ribbons i:nth-child(3n){width:14px}.wish-tree.collapsed{transform:none!important}';
  style.textContent += '@media(min-width:701px){.wish-tree.collapsed{right:95px;bottom:150px}.wish-tree.collapsed .wish-toggle{height:400px}.wish-tree.collapsed .wish-toggle:after{top:408px}.wish-tree.collapsed:after{top:10px}.wish-sign{right:18px;bottom:28px}}';
  style.textContent += '.wish-sign{width:132px;min-height:76px;padding:10px 7px}.wish-sign b{writing-mode:horizontal-tb;font-size:14px;line-height:1.35;letter-spacing:0;white-space:nowrap}.wish-sign small{display:none}@media(max-width:700px){.wish-sign{width:112px;min-height:68px}.wish-sign b{font-size:12px}}';
  style.textContent += '.wish-nodes{position:absolute;inset:0;z-index:7;pointer-events:auto}.wish-nodes i{position:absolute;padding:6px 10px;border:1px solid #f5d47b;border-radius:999px;background:#171a2cdd;color:#fff0ad;font-style:normal;font-size:11px;box-shadow:0 0 18px #f5c84c99;animation:saiFloat 4s ease-in-out infinite;cursor:pointer}.wish-nodes i:nth-child(1){left:-38px;top:135px}.wish-nodes i:nth-child(2){right:-42px;top:160px}.wish-nodes i:nth-child(3){left:-52px;top:245px}.wish-nodes i:nth-child(4){right:-46px;top:275px}.wish-nodes i:hover{background:#513b68;color:#fff}.wish-tree.collapsed .wish-nodes{display:block}@media(max-width:700px){.wish-nodes i{font-size:9px;padding:5px 7px}.wish-nodes i:nth-child(1){left:-18px}.wish-nodes i:nth-child(2){right:-18px}.wish-nodes i:nth-child(3){left:-20px}.wish-nodes i:nth-child(4){right:-20px}}';
  style.textContent += '.wish-tree-art{position:absolute;left:50%;top:-12px;width:360px;height:430px;object-fit:contain;transform:translateX(-50%);mix-blend-mode:screen;opacity:.92;filter:saturate(1.08) drop-shadow(0 18px 18px #0008);z-index:1;pointer-events:none}.wish-tree.collapsed:before,.wish-tree.collapsed:after,.wish-tree.collapsed .wish-branches{display:none}.wish-tree:not(.collapsed) .wish-tree-art{display:none}@media(max-width:700px){.wish-tree-art{width:270px;height:330px;top:0}}';
  style.textContent += '.wish-tree.collapsed{overflow:visible}.wish-tree.collapsed .wish-tree-art{width:500px;height:560px;top:-70px}.wish-tree.collapsed .wish-nodes,.wish-tree.collapsed .wish-lights,.wish-tree.collapsed .wish-lanterns,.wish-tree.collapsed .wish-ribbons,.wish-tree.collapsed .wish-flowers{display:none}.wish-tree.collapsed .wish-sign{right:-8px;bottom:-8px;z-index:8}@media(max-width:700px){.wish-tree.collapsed .wish-tree-art{width:340px;height:400px;top:-35px}.wish-tree.collapsed .wish-sign{right:-4px;bottom:-4px}}';
  style.textContent += '.wish-tree.collapsed .wish-tree-art{opacity:.72;filter:saturate(.78) hue-rotate(5deg) drop-shadow(0 14px 18px #0009)}.wish-tree.collapsed .wish-sign{right:18px;bottom:174px;width:108px;min-height:58px;padding:8px 6px;border:1px solid #d8b76a;border-radius:4px;background:linear-gradient(135deg,#17233aee,#0e1728ee);color:#f4dfb5;box-shadow:0 5px 16px #0009;transform:none}.wish-tree.collapsed .wish-sign:before{content:"";position:absolute;left:50%;top:-80px;width:2px;height:80px;background:#d8b76a;display:block;z-index:-1}.wish-tree.collapsed .wish-sign:after{display:none}.wish-tree.collapsed .wish-sign b{font-size:12px;line-height:1.35;white-space:normal}.wish-tree.collapsed .wish-sign b:before{content:"✦ ";color:#e7bd62}.wish-tree.collapsed .wish-sign small{display:none}@media(max-width:700px){.wish-tree.collapsed .wish-sign{right:4px;bottom:130px;width:92px;min-height:50px}.wish-tree.collapsed .wish-sign:before{top:-55px;height:55px}}';
  style.textContent += '.sai-lounge,.sai-board{min-width:180px;min-height:52px;overflow:visible}.sai-lounge:before{content:"☕";position:absolute;left:-13px;top:-22px;width:42px;height:42px;display:grid;place-items:center;border:1px solid #e7bd62aa;border-radius:50%;background:#17243bf2;color:#f4dfb5;font-size:21px;box-shadow:0 0 18px #e7bd6255}.sai-lounge:after{content:"﹏﹏﹏";position:absolute;left:12px;bottom:-13px;color:#86c9d9aa;letter-spacing:2px;font-size:16px}.sai-board:before{content:"✦  ✦  ✦";position:absolute;right:10px;top:-18px;color:#f4dfb5;font-size:12px;text-shadow:0 0 10px #e7bd62}.sai-board:after{content:"♥  ♥  ♥";position:absolute;right:14px;bottom:-12px;color:#d9a7c7aa;font-size:11px;letter-spacing:4px}.sai-board b,.sai-board span,.sai-lounge b,.sai-lounge span{position:relative;z-index:1}.sai-lounge:hover:before{animation:saiGlow 1.5s ease-in-out infinite}.sai-board:hover:after{color:#e7bd62;transform:translateY(-3px)}';
  style.textContent += '@media(min-width:701px){.wish-tree.collapsed .wish-sign{right:38px;bottom:150px}.wish-tree.collapsed .wish-sign:before{top:-30px;height:30px}.ieum-badge{bottom:72px}.sai-bench{left:83%;bottom:92px;transform:translateX(-50%)}}@media(max-width:700px){.wish-tree.collapsed .wish-sign{right:10px;bottom:112px}.wish-tree.collapsed .wish-sign:before{top:-24px;height:24px}.ieum-badge{bottom:54px}.sai-bench{left:78%;bottom:92px;transform:translateX(-50%)}}';
  style.textContent += '@media(min-width:701px){.sai-orb{left:66%;top:23%;z-index:6}.sai-lounge{left:34px;bottom:42px;min-width:220px;padding:16px 18px}.sai-board{right:34px;bottom:42px;min-width:220px;padding:16px 18px}.sai-lounge b,.sai-board b{font-size:15px;letter-spacing:.04em}.sai-lounge span,.sai-board span{font-size:11px}}@media(max-width:700px){.sai-orb{left:62%;top:22%;z-index:6}.sai-lounge{left:14px;bottom:30px}.sai-board{right:14px;bottom:30px}}';
  style.textContent += '.card-wall{position:fixed;right:34px;bottom:120px;width:360px;max-height:62vh;overflow:auto;z-index:70;display:none;padding:20px;border:1px solid #e7bd6299;border-radius:22px;background:linear-gradient(145deg,#17243bf5,#0d1526f5);box-shadow:0 20px 60px #000b}.card-wall.show{display:block}.card-wall h2{margin:0;color:#f4dfb5;font-size:24px;font-weight:400}.card-wall>p{margin:5px 0 15px;color:#bfc9d7;font-size:12px}.card-wall-close{position:absolute;right:12px;top:8px;background:transparent!important;color:#f4dfb5!important;border:0!important;font-size:24px!important}.card-wall-list{display:grid;gap:10px}.card-wall article{padding:13px 14px;border:1px solid #e7bd6255;border-radius:14px;background:#111a2ce8}.card-wall article span{color:#e7bd62}.card-wall article p{margin:6px 0;color:#f1eadb;font-size:14px;line-height:1.45}.card-wall article small{color:#9faaba;font-size:10px}@media(max-width:700px){.card-wall{left:14px;right:14px;bottom:92px;width:auto;max-height:58vh}}';
  style.textContent += '.card-wall-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:16px;padding-top:14px;border-top:1px solid #ffffff22}.card-wall-actions button{padding:10px 8px;border:1px solid #e7bd6288;border-radius:999px;background:#1a2b48;color:#f4dfb5;font-size:11px;cursor:pointer}.card-wall-actions button:last-child{grid-column:1/-1}.card-wall-actions button:hover{background:#30486e}@media(max-width:700px){.card-wall{max-height:76vh}.card-wall-actions{position:sticky;bottom:-20px;padding-bottom:4px;background:#101a2bf5}}';
  style.textContent += '.ring-actions.locked .ring-hit{pointer-events:none;opacity:.28;filter:grayscale(1)}.entry-notice{position:fixed;left:28px;top:50%;transform:translateY(-50%);z-index:88;width:min(360px,calc(100vw - 56px));padding:22px;border:1px solid #e7bd62aa;border-radius:20px;background:linear-gradient(145deg,#182640f5,#0d1628f5);box-shadow:0 20px 60px #000b;color:#f4dfb5}.entry-notice.show{display:block}.entry-kicker{color:#e7bd62;font-size:10px;letter-spacing:.18em}.entry-notice h2{margin:8px 0 7px;font-size:23px;font-weight:500}.entry-notice p{margin:0;color:#bfc9d7;font-size:12px;line-height:1.55}.entry-avatars{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}.entry-avatars button{padding:12px 6px;border:1px solid #ffffff33;border-radius:12px;background:#101b30;color:#f4dfb5;font-size:26px;cursor:pointer}.entry-avatars button:hover,.entry-avatars button.selected{border-color:#e7bd62;background:#30486e;box-shadow:0 0 18px #e7bd6244}.entry-avatars small{display:block;margin-top:4px;color:#bfc9d7;font-size:9px}.entry-selected{margin-top:13px;min-height:18px;color:#f4dfb5;font-size:12px}.entry-continue{width:100%;margin-top:10px;padding:11px;border:1px solid #e7bd62aa;border-radius:999px;background:#e7bd62;color:#17243b;font-weight:600;cursor:pointer}.entry-continue:disabled{opacity:.38;cursor:not-allowed}@media(max-width:700px){.entry-notice{left:14px;right:14px;top:auto;bottom:86px;transform:none;width:auto}.entry-notice h2{font-size:20px}}';
  style.textContent += '.entry-notice{max-height:82vh;overflow:auto}.entry-avatars{grid-template-columns:repeat(3,1fr);max-height:44vh;overflow:auto}.entry-avatars button{font-size:22px;padding:9px 4px}.avatar-picker{max-height:70vh;overflow:auto}@media(max-width:700px){.entry-avatars{grid-template-columns:repeat(3,1fr);max-height:34vh}}';
  style.textContent += '.wish-lanterns{position:absolute;inset:0;z-index:5;pointer-events:none}.wish-lanterns i{position:absolute;top:155px;left:calc(50% + (var(--i) - 4) * 30px);color:#ffd978;font-style:normal;font-size:22px;text-shadow:0 0 8px #ffb52e,0 0 20px #ffd978;animation:saiGlow 2.2s ease-in-out infinite}.wish-lanterns i:after{content:"";position:absolute;left:50%;top:-22px;width:1px;height:20px;background:#d9bd80}.wish-tree[data-wish-count="0"] .wish-lanterns{display:none}';
  style.textContent += '.wish-tree.collapsed:after{opacity:.72;background:radial-gradient(ellipse at 50% 20%,#f7e6b5 0 4%,transparent 5%),radial-gradient(ellipse at 28% 40%,#e7bd6288 0 13%,transparent 14%),radial-gradient(ellipse at 72% 40%,#e7bd6288 0 13%,transparent 14%),radial-gradient(ellipse at 42% 68%,#e7bd6277 0 15%,transparent 16%),radial-gradient(ellipse at 63% 72%,#e7bd6277 0 14%,transparent 15%);transform:translateX(-50%) rotate(-3deg)}.wish-tree.collapsed:before{background:linear-gradient(90deg,transparent,#e9b15c,#b9793e,#e9b15c,transparent);box-shadow:0 0 18px #e9b15c55}.wish-tree.collapsed .wish-toggle:after{font-weight:500}';
  style.textContent += '@media(max-width:700px){.wish-tree.collapsed .wish-toggle:after{top:218px;font-size:10px}}';
  style.textContent += '.sai-lounge{width:min(280px,calc(100vw - 36px));height:auto;aspect-ratio:1.78;min-width:0!important;min-height:0!important;padding:0!important;overflow:hidden;border:1px solid #e7bd62aa;border-radius:18px;background:#101a2b url("assets/small-information-lounge.png") center/100% 100% no-repeat;box-shadow:0 12px 34px #0008,0 0 22px #e7bd6233}.sai-lounge:before,.sai-lounge:after{display:none!important}.sai-lounge b,.sai-lounge span{display:none!important}.sai-lounge:hover{background:#101a2b url("assets/small-information-lounge.png") center/100% 100% no-repeat!important;transform:translateY(-4px) scale(1.015);filter:brightness(1.12);box-shadow:0 16px 38px #000a,0 0 30px #e7bd6266}.sai-board{background:linear-gradient(145deg,#243553,#111a2b)!important;box-shadow:0 12px 34px #0008,0 0 22px #86c9d933}.sai-board b{font-size:17px!important;color:#ffe4af}.sai-board span{font-size:11px!important}@media(max-width:700px){.sai-lounge{width:min(230px,calc(100vw - 28px));aspect-ratio:1.78}}';
  style.textContent += '.lounge-panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-46%) scale(.96);width:min(720px,calc(100vw - 32px));max-height:88vh;overflow:auto;z-index:76;display:none;padding:18px;border:1px solid #e7bd62aa;border-radius:24px;background:linear-gradient(145deg,#17243bf8,#0b1323f8);box-shadow:0 24px 80px #000c}.lounge-panel.show{display:block;animation:loungeIn .28s ease forwards}.lounge-panel-close{position:absolute;right:12px;top:10px;z-index:2;width:34px;height:34px;border:1px solid #e7bd62aa!important;border-radius:50%;background:#101a2ddd!important;color:#f4dfb5!important;font-size:24px!important;line-height:1}.lounge-panel-images{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px}.lounge-panel-images img{width:100%;height:220px;object-fit:cover;border-radius:16px;border:1px solid #e7bd6255;box-shadow:0 10px 28px #0006}.lounge-panel-images img:first-child{object-fit:contain;background:#0b1323}.lounge-panel-copy{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 4px 2px;color:#f4dfb5}.lounge-panel-copy b{font-size:20px}.lounge-panel-copy span{color:#bfc9d7;font-size:13px}@keyframes loungeIn{to{transform:translate(-50%,-50%) scale(1)}}.card-wall-hero{position:relative;overflow:hidden;margin:0 0 16px;padding:22px 18px 18px;border:1px solid #e7bd6299;border-radius:18px;background:radial-gradient(circle at 82% 20%,#e7bd6255 0 4%,transparent 5%),linear-gradient(135deg,#243553,#111a2b 65%);box-shadow:inset 0 0 30px #e7bd6217}.card-wall-hero:after{content:"✦   ✦   ✦";position:absolute;right:18px;bottom:14px;color:#f4dfb5aa;letter-spacing:8px}.card-wall-hero span{display:block;color:#e7bd62;font-size:17px}.card-wall-hero b{display:block;margin-top:6px;color:#f8e8bd;font-size:25px;font-weight:500}.card-wall-hero small{display:block;margin-top:6px;color:#bfc9d7;font-size:11px}.card-wall article{position:relative;box-shadow:0 8px 20px #0004}.card-wall article:nth-child(odd){transform:rotate(-.7deg)}.card-wall article:nth-child(even){transform:rotate(.7deg)}@media(max-width:700px){.lounge-panel-images{grid-template-columns:1fr}.lounge-panel-images img{height:auto;max-height:230px}.lounge-panel-copy{display:block}.lounge-panel-copy span{display:block;margin-top:7px}.card-wall-hero b{font-size:21px}}';
  style.textContent += '.lounge-panel{pointer-events:auto}.lounge-next-title{margin-top:16px;color:#f4dfb5;font-size:14px;letter-spacing:.06em}.lounge-choices{display:flex;gap:10px;margin-top:10px}.lounge-choices button{flex:1;padding:12px;border:1px solid #e7bd6299;border-radius:999px;background:#182740;color:#f4dfb5;cursor:pointer;font-size:13px}.lounge-choices button:hover{background:#293d60;box-shadow:0 0 16px #e7bd6244}@media(max-width:700px){.lounge-choices{display:grid;grid-template-columns:1fr 1fr}.lounge-choices button:last-child{grid-column:1/-1}}';
  style.textContent += '.sai-welcome-banner{position:absolute;left:50%;top:13%;transform:translateX(-50%);display:flex;align-items:center;gap:16px;padding:14px 30px;border:2px solid #e7bd62;border-radius:8px;background:linear-gradient(180deg,#9b3f63,#4b244a 58%,#17243b);box-shadow:0 10px 30px #0008,0 0 30px #e7bd6255;color:#fff0c5;white-space:nowrap;pointer-events:none;z-index:8;animation:welcomeDrop .9s cubic-bezier(.2,.8,.2,1) both,welcomeGlow 3.5s ease-in-out infinite}.sai-welcome-banner:before,.sai-welcome-banner:after{content:"";position:absolute;top:100%;width:42px;height:42px;background:linear-gradient(135deg,#e7bd62,#a65a49);clip-path:polygon(0 0,100% 0,72% 100%,50% 78%,25% 100%);transform-origin:top center;animation:welcomeTail 2.4s ease-in-out infinite}.sai-welcome-banner:before{left:12px}.sai-welcome-banner:after{right:12px;animation-delay:.7s}.sai-welcome-banner span{color:#ffe49a;font-size:16px;animation:welcomeSpark 1.8s ease-in-out infinite}.sai-welcome-banner b{font-size:17px;font-weight:600;letter-spacing:.08em;text-shadow:0 2px 8px #0008}.welcome-flags{position:absolute;left:10%;right:10%;top:-25px;display:flex;justify-content:space-around;align-items:flex-start}.welcome-flags i{width:18px;height:25px;background:#e7bd62;clip-path:polygon(0 0,100% 0,100% 78%,50% 100%,0 78%);box-shadow:0 0 8px #e7bd6266;transform-origin:top center;animation:welcomeFlag 2.2s ease-in-out infinite}.welcome-flags i:nth-child(2){background:#9bd4d0;animation-delay:.18s}.welcome-flags i:nth-child(3){background:#d98ca9;animation-delay:.36s}.welcome-flags i:nth-child(4){background:#f2d37b;animation-delay:.54s}.welcome-flags i:nth-child(5){background:#a9c987;animation-delay:.72s}.welcome-flags i:nth-child(6){background:#b5a3dc;animation-delay:.9s}.welcome-flags i:nth-child(7){background:#e48d69;animation-delay:1.08s}@keyframes welcomeDrop{from{opacity:0;transform:translate(-50%,-22px) scale(.9)}to{opacity:1;transform:translate(-50%,0) scale(1)}}@keyframes welcomeGlow{50%{box-shadow:0 14px 38px #0009,0 0 50px #e7bd6288}}@keyframes welcomeTail{50%{transform:rotate(8deg) translateY(3px)}}@keyframes welcomeFlag{50%{transform:rotate(8deg) scaleY(.9)}}@keyframes welcomeSpark{50%{color:#fff8d2;text-shadow:0 0 14px #fff0a8}}@media(max-width:700px){.sai-welcome-banner{top:11%;width:calc(100vw - 48px);justify-content:center;padding:11px 10px;gap:8px}.sai-welcome-banner b{font-size:12px}.sai-welcome-banner span{font-size:11px}.welcome-flags i{width:12px;height:18px}}';
  style.textContent += '.walk-course{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 32px));z-index:78;display:none;padding:26px;border:1px solid #e7bd62aa;border-radius:24px;background:linear-gradient(145deg,#182640f8,#0b1323f8);box-shadow:0 24px 80px #000c;color:#f4dfb5}.walk-course.show{display:block}.walk-course-close{position:absolute;right:14px;top:10px;border:0;background:transparent;color:#f4dfb5;font-size:28px;cursor:pointer}.walk-kicker{color:#e7bd62;font-size:11px;letter-spacing:.18em}.walk-course h2{margin:8px 0 5px;font-size:27px;font-weight:500}.walk-intro{margin:0;color:#bfc9d7;font-size:13px}.walk-route{display:grid;grid-template-columns:1fr 22px 1fr 22px 1fr;align-items:center;margin:28px 0 20px}.walk-stop{display:grid;gap:5px;opacity:.4}.walk-stop.active{opacity:1}.walk-stop i{display:grid;place-items:center;width:38px;height:38px;border:1px solid #e7bd6277;border-radius:50%;color:#e7bd62;font-style:normal;font-size:12px}.walk-stop.active i{background:#e7bd62;color:#17243b;box-shadow:0 0 18px #e7bd6288}.walk-stop b{font-size:13px}.walk-stop span{color:#9faaba;font-size:10px;line-height:1.4}.walk-line{height:1px;background:#e7bd6255}.walk-status{padding:14px;border:1px solid #ffffff22;border-radius:14px;background:#111b2b;color:#d9e3f0;font-size:13px;line-height:1.5}.walk-next{width:100%;margin-top:14px;padding:13px;border:1px solid #e7bd62bb;border-radius:999px;background:#e7bd62;color:#17243b;font-weight:600;cursor:pointer}.walk-next:hover{filter:brightness(1.1)}@media(max-width:700px){.walk-course{padding:22px 18px}.walk-route{grid-template-columns:1fr;gap:10px}.walk-line{width:1px;height:14px;margin-left:18px}.walk-stop{grid-template-columns:38px 1fr;align-items:center}.walk-stop span{grid-column:2}.walk-course h2{font-size:23px}}';
  style.textContent += '.walk-scene{position:relative;height:150px;margin-top:18px;overflow:hidden;border:1px solid #e7bd6255;border-radius:18px;background:radial-gradient(circle at 78% 22%,#e7bd6266 0 3%,transparent 4%),linear-gradient(180deg,#101a31,#182b38 64%,#263b32 65%);box-shadow:inset 0 -35px 0 #304b38aa}.walk-scene small{display:block;color:#d8dfd2;font-size:9px;white-space:nowrap}.walk-lamp{position:absolute;left:13%;top:22%;color:#ffe7a3;font-size:25px;text-shadow:0 0 18px #ffd66b}.walk-lamp:after{content:"";position:absolute;left:12px;top:22px;width:3px;height:87px;background:#d49b4a;box-shadow:0 0 12px #e7bd62}.walk-ieum{position:absolute;left:44%;bottom:34px;color:#fff0bd;font-size:28px;text-shadow:0 0 16px #e7bd62}.walk-walker{position:absolute;left:59%;bottom:38px;color:#c9d5de;font-size:22px}.walk-rock{position:absolute;left:25%;bottom:34px;color:#a7a5a0;font-size:42px}.walk-lawn{position:absolute;right:8%;bottom:24px;color:#bcdf9a;font-size:20px;text-shadow:0 0 8px #9fd77d}.walk-lawn small{color:#d6e2c1}.walk-facilities{position:absolute;right:10px;top:12px;display:grid;gap:5px;color:#d5ddeb;font-size:10px}.walk-facilities span{padding:5px 7px;border:1px solid #ffffff44;border-radius:8px;background:#0e1929cc}@media(max-width:700px){.walk-scene{height:142px}.walk-lamp{left:8%}.walk-ieum{left:40%}.walk-walker{left:58%}.walk-rock{left:19%;font-size:34px}.walk-lawn{right:5%;font-size:15px}.walk-facilities{right:6px;font-size:9px}}';
  style.textContent += '.walk-world{position:fixed;inset:0;z-index:82;display:none;overflow:hidden;background:linear-gradient(180deg,#071126 0%,#101d3a 54%,#1b2930 55%,#213b31 100%);color:#f4dfb5}.walk-world.show{display:block;animation:worldFade .45s ease}.walk-world:after{content:"";position:absolute;inset:55% 0 0;background:repeating-linear-gradient(170deg,transparent 0 24px,#ffffff0b 25px 26px);pointer-events:none}.walk-world-close{position:absolute;right:24px;top:18px;z-index:5;width:42px;height:42px;border:1px solid #e7bd62aa;border-radius:50%;background:#0b1628dd;color:#f4dfb5;font-size:27px;cursor:pointer}.walk-world-hud{position:absolute;left:24px;top:20px;z-index:5;padding:12px 18px;border:1px solid #e7bd6288;border-radius:14px;background:#0b1628dd;box-shadow:0 8px 25px #0006}.walk-world-hud b{display:block;color:#e7bd62;font-size:12px;letter-spacing:.18em}.walk-world-hud span{display:block;margin-top:5px;color:#d9e3f0;font-size:12px}.walk-sky{position:absolute;inset:0;pointer-events:none}.walk-sky i{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff4c7;box-shadow:0 0 12px #fff4c7;animation:worldTwinkle 2.5s ease-in-out infinite}.walk-sky i:nth-child(1){left:14%;top:24%}.walk-sky i:nth-child(2){left:32%;top:15%;animation-delay:.6s}.walk-sky i:nth-child(3){left:67%;top:28%;animation-delay:1s}.walk-sky i:nth-child(4){left:82%;top:17%;animation-delay:1.5s}.walk-sky i:nth-child(5){left:52%;top:37%;animation-delay:1.8s}.walk-world-path{position:absolute;left:50%;bottom:-12%;width:34%;height:72%;transform:translateX(-50%);background:linear-gradient(90deg,#b79a6a,#e1c98e 45%,#a98658);clip-path:polygon(37% 0,63% 0,100% 100%,0 100%);box-shadow:0 0 40px #e7bd6244}.world-lamp{position:absolute;bottom:28%;z-index:2;color:#fff0ad;font-size:36px;text-shadow:0 0 22px #ffd66b;animation:worldFloat 3s ease-in-out infinite}.world-lamp small,.world-rock small,.world-garden small{display:block;color:#dfe7db;font-size:11px;white-space:nowrap;text-shadow:0 2px 5px #000}.world-lamp:after{content:"";position:absolute;left:18px;top:31px;width:4px;height:170px;background:linear-gradient(#e6b966,#745132);box-shadow:0 0 16px #e7bd62}.world-lamp-a{left:17%}.world-lamp-b{right:18%;animation-delay:1.1s}.world-rock{position:absolute;left:28%;bottom:22%;z-index:3;color:#aaa9a0;font-size:80px;text-shadow:0 12px 18px #0008}.world-garden{position:absolute;right:10%;bottom:16%;z-index:3;color:#bce598;font-size:32px;text-shadow:0 0 14px #9fd77d}.world-facility{position:absolute;right:6%;top:42%;z-index:4;display:grid;gap:9px}.world-facility span{padding:9px 12px;border:1px solid #e7bd6277;border-radius:10px;background:#0b1628dd;color:#e9e4d3;font-size:12px}.world-avatar{position:absolute;z-index:4;bottom:23%;display:grid;place-items:center;text-shadow:0 0 18px #e7bd62;animation:worldWalk 5s ease-in-out infinite}.world-avatar b{font-size:12px;color:#f4dfb5}.world-ieum{left:45%;font-size:64px;color:#fff0bd}.world-walker{left:58%;bottom:20%;font-size:45px;color:#d4e0e7;animation-delay:1.4s}.world-caption{position:absolute;left:50%;bottom:9%;z-index:5;transform:translateX(-50%);text-align:center;padding:12px 22px;border:1px solid #e7bd6277;border-radius:16px;background:#0b1628dd;font-size:15px;box-shadow:0 8px 26px #0006}.world-caption small{display:block;margin-top:6px;color:#aebdcd;font-size:10px}.world-route-button{position:absolute;right:24px;bottom:24px;z-index:5;padding:12px 17px;border:1px solid #e7bd62aa;border-radius:999px;background:#e7bd62;color:#17243b;font-weight:600;cursor:pointer}@keyframes worldTwinkle{50%{opacity:.25;transform:scale(.6)}}@keyframes worldFloat{50%{transform:translateY(-8px)}}@keyframes worldWalk{0%,100%{transform:translateX(-8px)}50%{transform:translateX(8px)}}@keyframes worldFade{from{opacity:0}}@media(max-width:700px){.walk-world-hud{left:12px;top:12px}.walk-world-close{right:12px;top:12px}.world-lamp-a{left:7%}.world-lamp-b{right:7%}.world-ieum{left:39%;font-size:48px}.world-walker{left:61%;font-size:35px}.world-rock{left:14%;font-size:56px}.world-garden{right:4%;font-size:20px}.world-facility{right:4%;top:37%}.world-facility span{font-size:10px;padding:7px}.world-caption{width:calc(100% - 30px);bottom:10%;font-size:13px}.world-route-button{right:50%;transform:translateX(50%);bottom:22px}}';
  style.textContent += '.world-guide{position:absolute;left:50%;top:17%;transform:translateX(-50%);z-index:6;width:min(470px,calc(100vw - 32px));padding:16px 18px;border:1px solid #e7bd62aa;border-radius:18px;background:#101b30eF;box-shadow:0 14px 40px #0008}.world-guide:after{content:"";position:absolute;left:50%;bottom:-12px;border:12px solid transparent;border-top-color:#e7bd62aa;border-bottom:0;transform:translateX(-50%)}.world-guide b{color:#e7bd62;font-size:14px}.world-guide p{margin:7px 0 12px;color:#f1eadb;font-size:13px;line-height:1.55}.world-guide div{display:flex;gap:8px}.world-guide button{flex:1;padding:9px;border:1px solid #e7bd6288;border-radius:999px;background:#1a2b48;color:#f4dfb5;cursor:pointer}.world-guide button:hover{background:#30486e}.world-guide-taste{border-color:#d9a7c7aa!important;color:#f1c8dd!important}.world-ieum{animation:ieumPatrol 12s ease-in-out infinite alternate!important}.world-ieum img{display:block;width:104px;height:145px;object-fit:contain;filter:drop-shadow(0 8px 12px #0009)}.world-ieum b{margin-top:-5px}@keyframes ieumPatrol{0%{left:36%;transform:scaleX(1)}48%{left:46%;transform:scaleX(1)}52%{left:47%;transform:scaleX(-1)}100%{left:58%;transform:scaleX(-1)}}@media(max-width:700px){.world-guide{top:18%;padding:13px}.world-guide p{font-size:12px}.world-guide div{display:grid;grid-template-columns:1fr 1fr}.world-ieum img{width:78px;height:112px}}';
  style.textContent += '.world-visitor{left:51%;bottom:17%;font-size:45px;color:#9ed8f1;text-shadow:0 0 18px #65c7ff;transition:left .35s ease}.world-visitor b{color:#bde8fa}.walk-world:focus{outline:none}@media(max-width:700px){.world-visitor{font-size:35px;bottom:16%}}';
  style.textContent += '.walk-world-hud{display:flex;align-items:center;gap:12px}.avatar-open{margin-left:auto;padding:7px 10px;border:1px solid #e7bd6288;border-radius:999px;background:#182740;color:#f4dfb5;font-size:10px;cursor:pointer}.avatar-picker{position:absolute;left:24px;top:92px;z-index:8;display:none;width:270px;padding:14px;border:1px solid #e7bd62aa;border-radius:16px;background:#101b30f5;box-shadow:0 14px 35px #0009}.avatar-picker.show{display:grid;grid-template-columns:1fr 1fr;gap:8px}.avatar-picker>b{grid-column:1/-1;color:#f4dfb5;font-size:12px;line-height:1.4}.avatar-picker button{padding:10px 6px;border:1px solid #ffffff33;border-radius:12px;background:#1a2b48;color:#f4dfb5;font-size:25px;cursor:pointer}.avatar-picker button:hover{border-color:#e7bd62;background:#30486e}.avatar-picker small{display:block;margin-top:4px;font-size:9px;color:#c2cfda}@media(max-width:700px){.walk-world-hud{display:block}.avatar-open{display:block;margin-top:8px}.avatar-picker{left:12px;top:116px}}';
  style.textContent += '.world-shops{position:absolute;left:5%;right:5%;bottom:7%;z-index:5;display:flex;justify-content:center;gap:12px}.world-shops button{width:min(210px,30vw);min-height:92px;padding:11px;border:1px solid #e7bd6299;border-radius:15px;background:linear-gradient(145deg,#233653ee,#101a2bee);color:#f4dfb5;text-align:left;cursor:pointer;box-shadow:0 10px 25px #0007;transition:transform .2s,filter .2s}.world-shops button:hover{transform:translateY(-7px);filter:brightness(1.2)}.world-shops b,.world-shops small,.world-shops em{display:block}.world-shops b{font-size:16px;color:#ffe5a9}.world-shops small{margin-top:4px;color:#bcd0dd;font-size:10px}.world-shops em{margin-top:8px;color:#d7c8af;font-size:9px;line-height:1.35;font-style:normal}.world-shops button:nth-child(2){border-color:#d9a7c7aa;background:linear-gradient(145deg,#49304dee,#182440ee)}.world-shops button:nth-child(3){border-color:#86c9d9aa;background:linear-gradient(145deg,#204653ee,#111d30ee)}@media(max-width:700px){.world-shops{left:10px;right:10px;bottom:3%;gap:5px}.world-shops button{width:33vw;min-height:76px;padding:7px;border-radius:10px}.world-shops b{font-size:12px}.world-shops small{font-size:8px}.world-shops em{font-size:7px;margin-top:4px}.world-caption{bottom:22%}}';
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
