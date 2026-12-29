(() => {
  const COURTS = [
    { id: 'c1', name: 'Корт №1 · Панорама', type: 'Панорамный · PRO', price: 4800 },
    { id: 'c2', name: 'Корт №2 · Юг', type: 'Панорамный · WPT', price: 4800 },
    { id: 'c3', name: 'Корт №3 · Север', type: 'Стандарт · LED', price: 4200 },
    { id: 'c4', name: 'Корт №4 · VIP Лаунж', type: 'Отдельная лаунж-зона', price: 6800 },
  ];
  const SLOTS = ['10:00', '12:00', '15:00', '18:00', '19:00', '20:00', '21:00'];

  const state = { courtId: 'c1', slot: '19:00', players: 4 };
  const rub = (n) => n.toLocaleString('ru-RU') + ' ₽';

  const courtsGrid = document.getElementById('courtsGrid');
  const slotsGrid = document.getElementById('slotsGrid');
  const splitRow = document.getElementById('splitRow');
  const statusMsg = document.getElementById('statusMsg');

  function currentCourt() {
    return COURTS.find((c) => c.id === state.courtId) || COURTS[0];
  }

  function render() {
    courtsGrid.innerHTML = COURTS.map(
      (c) => `
      <button type="button" class="court-btn ${c.id === state.courtId ? 'active' : ''}" data-court="${c.id}">
        <strong>${c.name}</strong>
        <small>${c.type}</small>
        <div class="court-price">${rub(c.price)} / ч</div>
      </button>`
    ).join('');

    slotsGrid.innerHTML = SLOTS.map(
      (s) => `<button type="button" class="pill ${s === state.slot ? 'active' : ''}" data-slot="${s}">${s}</button>`
    ).join('');

    splitRow.querySelectorAll('[data-split]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-split')) === state.players);
    });

    const c = currentCourt();
    const share = Math.round(c.price / state.players);
    document.getElementById('sumCourt').textContent = c.name;
    document.getElementById('sumType').textContent = c.type;
    document.getElementById('sumSlot').textContent = `Завтра, ${state.slot}`;
    document.getElementById('sumTotal').textContent = rub(c.price);
    document.getElementById('sumPlayers').textContent = `${state.players}`;
    document.getElementById('sumShare').textContent = `${rub(share)} / чел`;
  }

  function downloadIcs() {
    const c = currentCourt();
    const tomorrow = new Date(Date.now() + 86400000);
    const ymd = tomorrow.toISOString().slice(0, 10).replace(/-/g, '');
    const hh = state.slot.slice(0, 2);
    const endH = String((Number(hh) + 1) % 24).padStart(2, '0');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//mkonyakov.ru//Padel Booking UI//RU',
      'BEGIN:VEVENT',
      `DTSTART:${ymd}T${hh}0000`,
      `DTEND:${ymd}T${endH}0000`,
      `SUMMARY:Падел · ${c.name}`,
      `DESCRIPTION:Доля к оплате: ${Math.round(c.price / state.players)} RUB (1 из ${state.players})`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `padel-${ymd}-${hh}00.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  courtsGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-court]');
    if (!b) return;
    state.courtId = b.getAttribute('data-court');
    statusMsg.textContent = '';
    render();
  });

  slotsGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-slot]');
    if (!b) return;
    state.slot = b.getAttribute('data-slot');
    statusMsg.textContent = '';
    render();
  });

  splitRow.addEventListener('click', (e) => {
    const b = e.target.closest('[data-split]');
    if (!b) return;
    state.players = Number(b.getAttribute('data-split'));
    statusMsg.textContent = '';
    render();
  });

  document.getElementById('bookBtn').addEventListener('click', () => {
    downloadIcs();
    statusMsg.textContent = 'Бронь подтверждена (демо), файл .ics сохранён в календарь.';
  });

  const themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.textContent = dark ? 'Тёмная тема' : 'Светлая тема';
  });

  render();
})();
