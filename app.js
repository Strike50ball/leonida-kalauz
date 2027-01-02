(function () {
  'use strict';

  function init(root) {
    if (!root || root.dataset.lkReady === '1') return;
    root.dataset.lkReady = '1';

    var missions = [];
    try {
      missions = JSON.parse(root.querySelector('#lk-missions-json').textContent || '[]');
    } catch (e) {
      missions = [];
    }

    var storageKey = 'leonida-kalauz-progress-v1';
    var stepsKey = 'leonida-kalauz-steps-v1';
    var done = {};
    var checkedSteps = {};
    try { done = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch (e) { done = {}; }
    try { checkedSteps = JSON.parse(localStorage.getItem(stepsKey) || '{}') || {}; } catch (e) { checkedSteps = {}; }

    var eggsKey = 'leonida-kalauz-easter-eggs-v1';
    var foundEggs = {};
    try { foundEggs = JSON.parse(localStorage.getItem(eggsKey) || '{}') || {}; } catch (e) { foundEggs = {}; }
    var eggCat = 'all';
    var eggQuery = '';

    var collectKey = 'leonida-kalauz-collectibles-v1';
    var foundCollect = {};
    try { foundCollect = JSON.parse(localStorage.getItem(collectKey) || '{}') || {}; } catch (e) { foundCollect = {}; }
    var cardsKey = 'leonida-kalauz-cards-v1';
    var ownedCards = {};
    try { ownedCards = JSON.parse(localStorage.getItem(cardsKey) || '{}') || {}; } catch (e) { ownedCards = {}; }
    var flamingosKey = 'leonida-kalauz-flamingos-v1';
    var foundFlamingos = {};
    try { foundFlamingos = JSON.parse(localStorage.getItem(flamingosKey) || '{}') || {}; } catch (e) { foundFlamingos = {}; }
    var sideKey = 'leonida-kalauz-side-v1';
    var doneSide = {};
    try { doneSide = JSON.parse(localStorage.getItem(sideKey) || '{}') || {}; } catch (e) { doneSide = {}; }
    var hundredKey = 'leonida-kalauz-hundred-v1';
    var doneHundred = {};
    try { doneHundred = JSON.parse(localStorage.getItem(hundredKey) || '{}') || {}; } catch (e) { doneHundred = {}; }
    var cheatsKey = 'leonida-kalauz-cheats-v1';
    var doneCheats = {};
    try { doneCheats = JSON.parse(localStorage.getItem(cheatsKey) || '{}') || {}; } catch (e) { doneCheats = {}; }
    var trophiesKey = 'leonida-kalauz-trophies-v1';
    var doneTrophies = {};
    try { doneTrophies = JSON.parse(localStorage.getItem(trophiesKey) || '{}') || {}; } catch (e) { doneTrophies = {}; }
    var cheatGroup = 'all', cheatStatus = 'all', cheatQuery = '';
    var trophyType = 'all', trophyCat = 'all', trophyStatus = 'all', trophyQuery = '';
    var routeKey = 'leonida-kalauz-route-v1';
    var doneRoute = {};
    try { doneRoute = JSON.parse(localStorage.getItem(routeKey) || '{}') || {}; } catch (e) { doneRoute = {}; }
    var weaponsKey = 'leonida-kalauz-weapons-v1';
    var doneWeapons = {};
    try { doneWeapons = JSON.parse(localStorage.getItem(weaponsKey) || '{}') || {}; } catch (e) { doneWeapons = {}; }
    var weaponCat = 'all', weaponType = 'all', weaponStatus = 'all', weaponQuery = '';
    var vehiclesKey = 'leonida-kalauz-vehicles-v1';
    var doneVehicles = {};
    try { doneVehicles = JSON.parse(localStorage.getItem(vehiclesKey) || '{}') || {}; } catch (e) { doneVehicles = {}; }
    var vehicleCat = 'all', vehicleStatus = 'all', vehicleQuery = '';
    var sideCharacter = 'all';
    var sideStatus = 'all';
    var sideQuery = '';
    var flamingoCounty = 'all';
    var flamingoStatus = 'all';
    var flamingoQuery = '';
    var collectCounty = 'all';
    var collectStatus = 'all';
    var collectQuery = '';

    var character = 'all';
    var status = 'all';
    var query = '';

    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(done));
        localStorage.setItem(stepsKey, JSON.stringify(checkedSteps));
        localStorage.setItem(eggsKey, JSON.stringify(foundEggs));
        localStorage.setItem(collectKey, JSON.stringify(foundCollect));
        localStorage.setItem(cardsKey, JSON.stringify(ownedCards));
        localStorage.setItem(flamingosKey, JSON.stringify(foundFlamingos));
        localStorage.setItem(sideKey, JSON.stringify(doneSide));
        localStorage.setItem(hundredKey, JSON.stringify(doneHundred));
        localStorage.setItem(cheatsKey, JSON.stringify(doneCheats));
        localStorage.setItem(trophiesKey, JSON.stringify(doneTrophies));
        localStorage.setItem(weaponsKey, JSON.stringify(doneWeapons));
        localStorage.setItem(routeKey, JSON.stringify(doneRoute));
        localStorage.setItem(vehiclesKey, JSON.stringify(doneVehicles));
      } catch (e) {}
    }

    function normalize(text) {
      return (text || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function nextMission() {
      for (var i = 0; i < missions.length; i++) {
        if (!done[missions[i].id]) return missions[i];
      }
      return null;
    }

    function refreshProgress() {
      var count = missions.filter(function (m) { return !!done[m.id]; }).length;
      var percent = missions.length ? Math.round((count / missions.length) * 100) : 0;
      var next = nextMission();
      root.querySelector('#lk-progress-bar').style.width = percent + '%';
      root.querySelector('#lk-progress-label').textContent = count + ' / ' + missions.length + ' küldetés kész · ' + percent + '%';
      root.querySelector('#lk-next-title').textContent = next ? (next.num + '. ' + next.title) : 'Mind a ' + missions.length + ' küldetés kész! 🎉';
      var nextBtn = root.querySelector('#lk-next-btn');
      nextBtn.textContent = next ? 'Következő küldetés megnyitása' : 'Első küldetés újra megnyitása';
      nextBtn.dataset.openMission = next ? next.id : (missions[0] && missions[0].id);

      root.querySelectorAll('[data-mission-card]').forEach(function (card) {
        var id = card.dataset.missionCard;
        var isDone = !!done[id];
        card.classList.toggle('is-done', isDone);
        card.classList.toggle('is-next', !!next && next.id === id);
        var badge = card.querySelector('.lk-done-badge');
        if (badge) badge.hidden = !isDone;
      });

      root.querySelectorAll('[data-toggle-done]').forEach(function (btn) {
        var isDone = !!done[btn.dataset.toggleDone];
        btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
        btn.textContent = isDone ? '✓ Kész — visszavonom' : 'Késznek jelölöm';
      });
    }

    function refreshEggs() {
      var cards = root.querySelectorAll('[data-egg-card]');
      var count = 0;
      cards.forEach(function (card) {
        var isFound = !!foundEggs[card.dataset.eggCard];
        if (isFound) count++;
        card.classList.toggle('is-done', isFound);
        var badge = card.querySelector('.lk-done-badge');
        if (badge) badge.hidden = !isFound;
      });
      var percent = cards.length ? Math.round((count / cards.length) * 100) : 0;
      var bar = root.querySelector('#lk-eggs-progress-bar');
      var label = root.querySelector('#lk-eggs-progress-label');
      if (bar) bar.style.width = percent + '%';
      if (label) label.textContent = count + ' / ' + cards.length + ' titok megtalálva · ' + percent + '%';
      root.querySelectorAll('[data-toggle-found]').forEach(function (btn) {
        var isFound = !!foundEggs[btn.dataset.toggleFound];
        btn.setAttribute('aria-pressed', isFound ? 'true' : 'false');
        btn.textContent = isFound ? '✓ Megtalálva — visszavonom' : 'Megtaláltam';
      });
    }

    function applyEggFilters() {
      var visible = 0;
      root.querySelectorAll('[data-egg-card]').forEach(function (card) {
        var cats = (card.dataset.cats || '').split(' ');
        var matchesCat = eggCat === 'all' || cats.indexOf(eggCat) !== -1;
        var matchesQuery = !eggQuery || normalize(card.dataset.search).indexOf(normalize(eggQuery)) !== -1;
        var show = matchesCat && matchesQuery;
        card.hidden = !show;
        if (show) visible++;
      });
      var empty = root.querySelector('#lk-eggs-empty');
      if (empty) empty.hidden = visible !== 0;
    }

    function refreshCollect() {
      var cards = root.querySelectorAll('[data-collect-card]');
      var count = 0;
      cards.forEach(function (card) {
        var isFound = !!foundCollect[card.dataset.collectCard];
        if (isFound) count++;
        card.classList.toggle('is-done', isFound);
        var badge = card.querySelector('.lk-done-badge');
        if (badge) badge.hidden = !isFound;
      });
      var percent = cards.length ? Math.round((count / cards.length) * 100) : 0;
      var bar = root.querySelector('#lk-collect-progress-bar');
      var label = root.querySelector('#lk-collect-progress-label');
      if (bar) bar.style.width = percent + '%';
      if (label) label.textContent = count + ' / ' + cards.length + ' WAiNK megvan · ' + percent + '% (108-ból 100 kell a trófeához)';
      [['curiosities','Különlegességek'],['landmarks','Nevezetességek'],['sculptures','Szobrok'],['noflusher','No Flusher jelek'],['peewees','Peewees óriásplakátok']].forEach(function (pair) {
        var list = root.querySelectorAll('[data-collect-cat="' + pair[0] + '"]');
        var got = 0;
        list.forEach(function (c) { if (foundCollect[c.dataset.collectCard]) got++; });
        var el = root.querySelector('#lk-' + pair[0] + '-progress-label');
        if (el) el.textContent = (pair[0] === 'curiosities' ? pair[1] + ': ' : '') + got + ' / ' + list.length + ' megvan · ' + (list.length ? Math.round(got / list.length * 100) : 0) + '%';
        var b = root.querySelector('#lk-' + pair[0] + '-progress-label-bar');
        if (b) b.style.width = (list.length ? Math.round(got / list.length * 100) : 0) + '%';
      });
      root.querySelectorAll('[data-toggle-collect]').forEach(function (btn) {
        var isFound = !!foundCollect[btn.dataset.toggleCollect];
        btn.setAttribute('aria-pressed', isFound ? 'true' : 'false');
        btn.textContent = isFound ? '✓ Megvan — visszavonom' : 'Megvan';
      });
    }

    function refreshCards() {
      var boxes = root.querySelectorAll('[data-toggle-card]');
      var got = 0;
      boxes.forEach(function (box) {
        box.checked = !!ownedCards[box.dataset.toggleCard];
        if (box.checked) got++;
        var row = box.closest('.lk-card-row');
        if (row) row.classList.toggle('is-done', box.checked);
      });
      var label = root.querySelector('#lk-cards-progress-label');
      var bar = root.querySelector('#lk-cards-progress-bar');
      var pct = boxes.length ? Math.round(got / boxes.length * 100) : 0;
      if (label) label.textContent = got + ' / ' + boxes.length + ' megvan · ' + pct + '%';
      if (bar) bar.style.width = pct + '%';
      root.querySelectorAll('[data-cardset]').forEach(function (set) {
        var list = set.querySelectorAll('[data-toggle-card]');
        var g = 0;
        list.forEach(function (b) { if (ownedCards[b.dataset.toggleCard]) g++; });
        var el = set.querySelector('[data-cardset-count]');
        if (el) el.textContent = g + ' / ' + list.length + (g === list.length && list.length ? ' ✓' : '');
        set.classList.toggle('is-complete', g === list.length && list.length > 0);
      });
    }
    function refreshFlamingos() {
      var cards = root.querySelectorAll('[data-flamingo-card]');
      var count = 0;
      cards.forEach(function (card) {
        var isFound = !!foundFlamingos[card.dataset.flamingoCard];
        if (isFound) count++;
        card.classList.toggle('is-done', isFound);
        var badge = card.querySelector('.lk-done-badge');
        if (badge) badge.hidden = !isFound;
      });
      var pct = cards.length ? Math.round(count / cards.length * 100) : 0;
      var label = root.querySelector('#lk-flamingos-progress-label');
      var bar = root.querySelector('#lk-flamingos-progress-bar');
      if (label) label.textContent = count + ' / ' + cards.length + ' megvan · ' + pct + '% (100 kell a 100%-hoz)';
      if (bar) bar.style.width = pct + '%';
      root.querySelectorAll('[data-toggle-flamingo]').forEach(function (btn) {
        var isFound = !!foundFlamingos[btn.dataset.toggleFlamingo];
        btn.setAttribute('aria-pressed', isFound ? 'true' : 'false');
        btn.textContent = isFound ? '✓ Megvan — visszavonom' : 'Megvan';
      });
    }
    function applyFlamingoFilters() {
      var visible = 0;
      root.querySelectorAll('[data-flamingo-card]').forEach(function (card) {
        var matchesCounty = flamingoCounty === 'all' || card.dataset.county === flamingoCounty;
        var isFound = !!foundFlamingos[card.dataset.flamingoCard];
        var matchesStatus = flamingoStatus === 'all' || (flamingoStatus === 'done' ? isFound : !isFound);
        var matchesQuery = !flamingoQuery || normalize(card.dataset.search).indexOf(normalize(flamingoQuery)) !== -1;
        var show = matchesCounty && matchesStatus && matchesQuery;
        card.hidden = !show;
        if (show) visible++;
      });
      var empty = root.querySelector('#lk-flamingo-empty');
      if (empty) empty.hidden = visible !== 0;
    }
    root.addEventListener('change', function (event) {
      var box = event.target.closest ? event.target.closest('[data-toggle-card]') : null;
      if (!box) return;
      if (box.checked) ownedCards[box.dataset.toggleCard] = true; else delete ownedCards[box.dataset.toggleCard];
      save(); refreshCards();
    });
    root.querySelectorAll('[data-overview-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var map = root.querySelector('#' + btn.dataset.overviewToggle);
        if (!map) return;
        map.hidden = !map.hidden;
        btn.setAttribute('aria-expanded', map.hidden ? 'false' : 'true');
        btn.textContent = map.hidden ? '🗺️ Nagy térkép megnyitása' : '🗺️ Nagy térkép összecsukása';
        if (!map.hidden) { map.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (window.LK_LOAD_IMAGES) window.LK_LOAD_IMAGES(map); }
      });
    });

    function applyCollectFilters() {
      var visible = 0;
      root.querySelectorAll('[data-collect-card]').forEach(function (card) {
        var matchesCounty = collectCounty === 'all' || card.dataset.county === collectCounty;
        var isFound = !!foundCollect[card.dataset.collectCard];
        var matchesStatus = collectStatus === 'all' || (collectStatus === 'done' ? isFound : !isFound);
        var matchesQuery = !collectQuery || normalize(card.dataset.search).indexOf(normalize(collectQuery)) !== -1;
        var show = matchesCounty && matchesStatus && matchesQuery;
        card.hidden = !show;
        if (show) visible++;
      });
      var empty = root.querySelector('#lk-collect-empty');
      if (empty) empty.hidden = visible !== 0;
    }

    function applyFilters() {
      var visible = 0;
      root.querySelectorAll('[data-mission-card]').forEach(function (card) {
        var id = card.dataset.missionCard;
        var matchesCharacter = character === 'all' || card.dataset.character === character || (card.dataset.character === 'Közös' && (character === 'Jason' || character === 'Lucia'));
        var matchesStatus = status === 'all' || (status === 'done' ? !!done[id] : !done[id]);
        var matchesQuery = !query || normalize(card.dataset.search).indexOf(normalize(query)) !== -1;
        var show = matchesCharacter && matchesStatus && matchesQuery;
        card.hidden = !show;
        if (show) visible++;
      });
      root.querySelector('#lk-empty').hidden = visible !== 0;
    }

    function refreshSide() {
      var cards = root.querySelectorAll('[data-side-card]');
      var count = 0;
      cards.forEach(function (card) {
        var isDone = !!doneSide[card.dataset.sideCard];
        if (isDone) count++;
        card.classList.toggle('is-done', isDone);
        var badge = card.querySelector('.lk-done-badge');
        if (badge) badge.hidden = !isDone;
      });
      var percent = cards.length ? Math.round((count / cards.length) * 100) : 0;
      var bar = root.querySelector('#lk-side-progress-bar');
      var label = root.querySelector('#lk-side-progress-label');
      if (bar) bar.style.width = percent + '%';
      if (label) label.textContent = count + ' / ' + cards.length + ' lánc kész · ' + percent + '%';
      root.querySelectorAll('[data-toggle-side]').forEach(function (btn) {
        var isDone = !!doneSide[btn.dataset.toggleSide];
        btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
        btn.textContent = isDone ? '✓ Kész — visszavonom' : 'Késznek jelölöm';
      });
    }
    function applySideFilters() {
      var visible = 0;
      root.querySelectorAll('[data-side-card]').forEach(function (card) {
        var id = card.dataset.sideCard;
        var matchesCharacter = sideCharacter === 'all' || card.dataset.character === sideCharacter || (card.dataset.character === 'Közös' && (sideCharacter === 'Jason' || sideCharacter === 'Lucia'));
        var matchesStatus = sideStatus === 'all' || (sideStatus === 'done' ? !!doneSide[id] : !doneSide[id]);
        var matchesQuery = !sideQuery || normalize(card.dataset.search).indexOf(normalize(sideQuery)) !== -1;
        var show = matchesCharacter && matchesStatus && matchesQuery;
        card.hidden = !show;
        if (show) visible++;
      });
      var empty = root.querySelector('#lk-side-empty');
      if (empty) empty.hidden = visible !== 0;
    }

    function hundredAutoCount(type) {
      if (type === 'story') return missions.filter(function (m) { return !!done[m.id]; }).length;
      if (type === 'waink') return root.querySelectorAll('[data-collect-card]').length ?
        Array.prototype.filter.call(root.querySelectorAll('[data-collect-card]'), function (c) { return !!foundCollect[c.dataset.collectCard]; }).length : 0;
      if (type === 'flamingos') return Array.prototype.filter.call(root.querySelectorAll('[data-flamingo-card]'), function (c) { return !!foundFlamingos[c.dataset.flamingoCard]; }).length;
      if (type === 'cardsets') {
        var complete = 0;
        root.querySelectorAll('[data-cardset]').forEach(function (set) {
          var list = set.querySelectorAll('[data-toggle-card]');
          var g = 0;
          list.forEach(function (b) { if (ownedCards[b.dataset.toggleCard]) g++; });
          if (list.length && g === list.length) complete++;
        });
        return complete;
      }
      if (type === 'bret') return doneSide['bret-vogel-hunting'] ? 15 : 0;
      return 0;
    }
    function refreshRoute() {
      root.querySelectorAll('[data-route-story]').forEach(function (el) {
        var parts = el.dataset.routeStory.split('-');
        var from = parseInt(parts[0], 10), to = parseInt(parts[1], 10);
        var n = 0;
        for (var i = from; i <= to; i++) { if (missions[i - 1] && done[missions[i - 1].id]) n++; }
        el.textContent = 'Főküldetések ebben a szakaszban: ' + n + ' / ' + (to - from + 1);
      });
      root.querySelectorAll('[data-route-check]').forEach(function (box) {
        box.checked = !!doneRoute[box.dataset.routeCheck];
      });
      root.querySelectorAll('[data-route-card]').forEach(function (card) {
        var boxes = card.querySelectorAll('[data-route-check]');
        var all = boxes.length > 0;
        boxes.forEach(function (b) { if (!doneRoute[b.dataset.routeCheck]) all = false; });
        card.classList.toggle('is-done', all);
      });
    }
    function refreshHundred() {
      refreshRoute();
      var cards = root.querySelectorAll('[data-hundred-card]');
      if (!cards.length) return;
      var score = 0, finished = 0;
      cards.forEach(function (card) {
        var id = card.dataset.hundredCard;
        var target = parseFloat(card.dataset.hundredTarget) || 1;
        var weight = parseFloat(card.dataset.hundredWeight) || 0;
        var isDone = false;
        if (card.dataset.hundredAuto) {
          var current = hundredAutoCount(card.dataset.hundredAuto);
          var countEl = card.querySelector('[data-hundred-count]');
          if (countEl) countEl.textContent = Math.min(current, target) + ' / ' + target + (current > target ? ' (összesen ' + current + ')' : '');
          isDone = current >= target;
          score += weight * Math.min(1, current / target);
        } else {
          isDone = !!doneHundred[id];
          var box = card.querySelector('[data-hundred-manual]');
          if (box) box.checked = isDone;
          if (isDone) score += weight;
        }
        if (isDone) finished++;
        card.classList.toggle('is-done', isDone);
      });
      var info = root.querySelector('[data-hundred-info="sidechains"]');
      if (info) {
        var sideCards = root.querySelectorAll('[data-side-card]');
        var sideDone = Array.prototype.filter.call(sideCards, function (c) { return !!doneSide[c.dataset.sideCard]; }).length;
        info.textContent = 'Mellékláncok pipálva: ' + sideDone + ' / ' + sideCards.length;
      }
      var pct = Math.round(score * 10) / 10;
      var label = root.querySelector('#lk-hundred-label');
      var bar = root.querySelector('#lk-hundred-bar');
      if (label) label.textContent = 'Becsült teljesítés: ' + pct.toString().replace('.', ',') + '% · ' + finished + ' / ' + cards.length + ' követelmény kész';
      if (bar) bar.style.width = Math.min(100, score) + '%';
    }
    root.addEventListener('change', function (event) {
      setTimeout(refreshHundred, 0);
      var rbox = event.target.closest ? event.target.closest('[data-route-check]') : null;
      if (rbox) {
        if (rbox.checked) doneRoute[rbox.dataset.routeCheck] = true; else delete doneRoute[rbox.dataset.routeCheck];
        save(); refreshRoute(); return;
      }
      var box = event.target.closest ? event.target.closest('[data-hundred-manual]') : null;
      if (!box) return;
      if (box.checked) doneHundred[box.dataset.hundredManual] = true; else delete doneHundred[box.dataset.hundredManual];
      save(); refreshHundred();
    });
    root.addEventListener('change', function (event) {
      var cbox = event.target.closest ? event.target.closest('[data-cheat-check]') : null;
      if (cbox) {
        if (cbox.checked) doneCheats[cbox.dataset.cheatCheck] = true; else delete doneCheats[cbox.dataset.cheatCheck];
        save(); refreshCheats(); return;
      }
      var tbox = event.target.closest ? event.target.closest('[data-trophy-check]') : null;
      if (tbox) {
        if (tbox.checked) doneTrophies[tbox.dataset.trophyCheck] = true; else delete doneTrophies[tbox.dataset.trophyCheck];
        save(); refreshTrophies(); return;
      }
      var wbox = event.target.closest ? event.target.closest('[data-weapon-check]') : null;
      if (wbox) {
        if (wbox.checked) doneWeapons[wbox.dataset.weaponCheck] = true; else delete doneWeapons[wbox.dataset.weaponCheck];
        save(); refreshWeapons();
      }
      var vbox = event.target.closest ? event.target.closest('[data-vehicle-check]') : null;
      if (vbox) {
        if (vbox.checked) doneVehicles[vbox.dataset.vehicleCheck] = true; else delete doneVehicles[vbox.dataset.vehicleCheck];
        save(); refreshVehicles();
      }
    });

    function refreshCheats() {
      var cards = root.querySelectorAll('[data-cheat-card]');
      var doneCount = 0, visible = 0;
      cards.forEach(function (card) {
        var id = card.dataset.cheatCard;
        var isDone = !!doneCheats[id];
        if (isDone) doneCount++;
        card.classList.toggle('is-done', isDone);
        var box = card.querySelector('[data-cheat-check]');
        if (box) box.checked = isDone;
        var show = (cheatGroup === 'all' || card.dataset.cheatGroup === cheatGroup) &&
          (cheatStatus === 'all' || (cheatStatus === 'unlocked' ? isDone : !isDone)) &&
          (!cheatQuery || normalize(card.dataset.search).indexOf(normalize(cheatQuery)) !== -1);
        card.hidden = !show;
        if (show) visible++;
      });
      root.querySelectorAll('[data-cheat-group-head]').forEach(function (head) {
        head.hidden = cheatGroup !== 'all' && head.dataset.cheatGroupHead !== cheatGroup;
      });
      var label = root.querySelector('#lk-cheats-label');
      var bar = root.querySelector('#lk-cheats-bar');
      if (label) label.textContent = doneCount + ' / ' + cards.length + ' csalás feloldva';
      if (bar) bar.style.width = (cards.length ? doneCount / cards.length * 100 : 0) + '%';
      var empty = root.querySelector('#lk-cheats-empty');
      if (empty) empty.hidden = visible !== 0;
    }
    function refreshTrophies() {
      var cards = root.querySelectorAll('[data-trophy-card]');
      var doneCount = 0, visible = 0;
      cards.forEach(function (card) {
        var id = card.dataset.trophyCard;
        var isDone = !!doneTrophies[id];
        if (isDone) doneCount++;
        card.classList.toggle('is-done', isDone);
        var box = card.querySelector('[data-trophy-check]');
        if (box) box.checked = isDone;
        var show = (trophyType === 'all' || card.dataset.trophyType === trophyType) &&
          (trophyCat === 'all' || card.dataset.trophyCat === trophyCat) &&
          (trophyStatus === 'all' || (trophyStatus === 'done' ? isDone : !isDone)) &&
          (!trophyQuery || normalize(card.dataset.search).indexOf(normalize(trophyQuery)) !== -1);
        card.hidden = !show;
        if (show) visible++;
      });
      var label = root.querySelector('#lk-trophies-label');
      var bar = root.querySelector('#lk-trophies-bar');
      if (label) label.textContent = doneCount + ' / ' + cards.length + ' trófea megvan';
      if (bar) bar.style.width = (cards.length ? doneCount / cards.length * 100 : 0) + '%';
      var empty = root.querySelector('#lk-trophies-empty');
      if (empty) empty.hidden = visible !== 0;
    }

    function refreshWeapons() {
      var cards = root.querySelectorAll('[data-weapon-card]');
      var doneCount = 0, visible = 0;
      cards.forEach(function (card) {
        var id = card.dataset.weaponCard;
        var isDone = !!doneWeapons[id];
        if (isDone) doneCount++;
        card.classList.toggle('is-done', isDone);
        var box = card.querySelector('[data-weapon-check]');
        if (box) box.checked = isDone;
        var show = (weaponCat === 'all' || card.dataset.weaponCat === weaponCat) &&
          (weaponType === 'all' || card.dataset.weaponType === weaponType) &&
          (weaponStatus === 'all' || (weaponStatus === 'done' ? isDone : !isDone)) &&
          (!weaponQuery || normalize(card.dataset.search).indexOf(normalize(weaponQuery)) !== -1);
        card.hidden = !show;
        if (show) visible++;
      });
      root.querySelectorAll('[data-weapon-group-head]').forEach(function (head) {
        head.hidden = weaponCat !== 'all' && head.dataset.weaponGroupHead !== weaponCat;
      });
      var label = root.querySelector('#lk-weapons-label');
      var bar = root.querySelector('#lk-weapons-bar');
      if (label) label.textContent = doneCount + ' / ' + cards.length + ' fegyver megvan';
      if (bar) bar.style.width = (cards.length ? doneCount / cards.length * 100 : 0) + '%';
      var empty = root.querySelector('#lk-weapons-empty');
      if (empty) empty.hidden = visible !== 0;
    }
    function refreshVehicles() {
      var cards = root.querySelectorAll('[data-vehicle-card]');
      var doneCount = 0, visible = 0;
      cards.forEach(function (card) {
        var id = card.dataset.vehicleCard;
        var isDone = !!doneVehicles[id];
        if (isDone) doneCount++;
        card.classList.toggle('is-done', isDone);
        var box = card.querySelector('[data-vehicle-check]');
        if (box) box.checked = isDone;
        var show = (vehicleCat === 'all' || card.dataset.vehicleCat === vehicleCat) &&
          (vehicleStatus === 'all' || (vehicleStatus === 'done' ? isDone : !isDone)) &&
          (!vehicleQuery || normalize(card.dataset.search).indexOf(normalize(vehicleQuery)) !== -1);
        card.hidden = !show;
        if (show) visible++;
      });
      root.querySelectorAll('[data-vehicle-group-head]').forEach(function (head) {
        head.hidden = vehicleCat !== 'all' && head.dataset.vehicleGroupHead !== vehicleCat;
      });
      var label = root.querySelector('#lk-vehicles-label');
      var bar = root.querySelector('#lk-vehicles-bar');
      if (label) label.textContent = doneCount + ' / ' + cards.length + ' jármű beszkennelve · ' +
        Math.min(doneCount, 200) + ' / 200 a 100%-hoz' + (doneCount >= 200 ? ' ✓' : '');
      if (bar) bar.style.width = (cards.length ? doneCount / cards.length * 100 : 0) + '%';
      var empty = root.querySelector('#lk-vehicles-empty');
      if (empty) empty.hidden = visible !== 0;
    }
    function refresh() {
      refreshProgress();
      applyFilters();
      refreshEggs();
      applyEggFilters();
      refreshCollect(); refreshCards(); refreshFlamingos();
      applyCollectFilters();
      refreshSide(); applySideFilters();
      refreshHundred();
      refreshCheats(); refreshTrophies(); refreshWeapons(); refreshVehicles();
    }


    // Képek: base64 data URI-k a window.LK_IMAGES térképből, lusta betöltéssel.
    function hydrateImages(scope) {
      (scope || root).querySelectorAll('img[data-img]:not([src])').forEach(function (img) {
        var uri = window.LK_IMAGES && window.LK_IMAGES[img.dataset.img];
        if (uri) img.src = uri;
      });
    }
    var imgObserver = null;
    if ('IntersectionObserver' in window) {
      imgObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            var uri = window.LK_IMAGES && window.LK_IMAGES[img.dataset.img];
            if (uri && !img.src) img.src = uri;
            imgObserver.unobserve(img);
          }
        });
      }, { rootMargin: '600px 0px' });
      root.querySelectorAll('img[data-img]').forEach(function (img) {
        if (img.closest('template')) return;
        imgObserver.observe(img);
      });
    } else {
      hydrateImages(root);
    }
    // Fejléc + ikonok azonnal.
    hydrateImages(root.querySelector('.lk-hero'));
    var favicon = document.getElementById('lk-favicon');
    if (favicon && window.LK_IMAGES) favicon.href = window.LK_IMAGES['ui/icon-32'] || '';
    var touchIcon = document.getElementById('lk-touch-icon');
    if (touchIcon && window.LK_IMAGES) touchIcon.href = window.LK_IMAGES['ui/icon-180'] || '';
    var ogMeta = document.querySelector('meta[property="og:image"]');
    if (!ogMeta) {
      ogMeta = document.createElement('meta');
      ogMeta.setAttribute('property', 'og:image');
      document.head.appendChild(ogMeta);
    }
    if (window.LK_IMAGES) ogMeta.setAttribute('content', window.LK_IMAGES['ui/og'] || '');

    var backdrop = root.querySelector('#lk-modal-backdrop');
    var modalContent = root.querySelector('#lk-modal-content');
    var lastFocus = null;

    // Lusta képbetöltés: az Easter Egg és a gyűjthető képek csak az adott fül
    // első megnyitásakor töltődnek le, így az első oldalbetöltés ~28 MB-tal
    // könnyebb (a küldetésképek továbbra is azonnal elérhetők).
    var lazyGroups = {
      eggs: ['images-easter.js'],
      weapons: ['images-weapons-1.js', 'images-weapons-2.js', 'images-weapons-3.js', 'images-weapons-4.js'],
      vehicles: ['images-vehicles-1.js', 'images-vehicles-2.js', 'images-vehicles-3.js'],
      side: ['images-side-1.js'],
      collect: [
        'images-collectibles-1.js', 'images-collectibles-2.js',
        'images-collectibles-3.js', 'images-collectibles-4.js',
        'images-collectibles-5.js', 'images-collectibles-6.js',
        'images-collectibles-7.js', 'images-collectibles-8.js',
        'images-collectibles-9.js', 'images-collectibles-10.js',
        'images-collectibles-11.js', 'images-collectibles-12.js',
        'images-collectibles-13.js'
      ]
    };
    var lazyState = {};
    function refreshObservedImages(scope) {
      if (!scope) return;
      if (!imgObserver) { hydrateImages(scope); return; }
      scope.querySelectorAll('img[data-img]:not([src])').forEach(function (img) {
        if (img.closest('template')) return;
        imgObserver.unobserve(img);
        imgObserver.observe(img);
      });
    }
    function ensureLazyImages(group) {
      var files = lazyGroups[group];
      if (!files) return;
      var panel = root.querySelector('[data-panel="' + group + '"]');
      if (lazyState[group] === 'done') { refreshObservedImages(panel); return; }
      if (lazyState[group] === 'loading') return;
      lazyState[group] = 'loading';
      var remaining = files.length;
      files.forEach(function (file) {
        var script = document.createElement('script');
        script.src = file;
        script.onload = script.onerror = function () {
          refreshObservedImages(panel);
          hydrateImages(modalContent);
          if (--remaining === 0) lazyState[group] = 'done';
        };
        document.body.appendChild(script);
      });
    }

    function bindDetail(scope) {
      scope.querySelectorAll('[data-step-check]').forEach(function (box) {
        box.checked = !!checkedSteps[box.dataset.stepCheck];
        box.addEventListener('change', function () {
          checkedSteps[box.dataset.stepCheck] = box.checked;
          save();
        });
      });
      var mapBtn = scope.querySelector('[data-toggle-detail-map]');
      var mapPanel = scope.querySelector('.lk-detail-map');
      if (mapBtn && mapPanel) {
        mapBtn.addEventListener('click', function () {
          var open = mapPanel.hidden;
          mapPanel.hidden = !open;
          mapBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          mapBtn.textContent = open ? '🗺️ Térkép összecsukása' : '🗺️ Térkép megnyitása';
          if (open) mapPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    }

    function openMission(id, openMap) {
      var template = root.querySelector('#lk-template-' + id);
      if (!template) return;
      lastFocus = document.activeElement;
      modalContent.innerHTML = '';
      modalContent.appendChild(template.content.cloneNode(true));
      hydrateImages(modalContent);
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      bindDetail(modalContent);
      refreshProgress();
      var modal = root.querySelector('.lk-modal');
      modal.scrollTop = 0;
      if (openMap) {
        var mapBtn = modalContent.querySelector('[data-toggle-detail-map]');
        if (mapBtn) mapBtn.click();
      }
      root.querySelector('#lk-modal-close').focus();
    }

    function openEgg(id, openMap) {
      ensureLazyImages('eggs');
      var template = root.querySelector('#lk-egg-template-' + id);
      if (!template) return;
      lastFocus = document.activeElement;
      modalContent.innerHTML = '';
      modalContent.appendChild(template.content.cloneNode(true));
      hydrateImages(modalContent);
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      bindDetail(modalContent);
      refreshEggs();
      var modal = root.querySelector('.lk-modal');
      modal.scrollTop = 0;
      if (openMap) {
        var mapBtn = modalContent.querySelector('[data-toggle-detail-map]');
        if (mapBtn) mapBtn.click();
      }
      root.querySelector('#lk-modal-close').focus();
    }

    function openCollect(id, openMap) {
      ensureLazyImages('collect');
      var template = root.querySelector('#lk-collect-template-' + id);
      if (!template) return;
      lastFocus = document.activeElement;
      modalContent.innerHTML = '';
      modalContent.appendChild(template.content.cloneNode(true));
      hydrateImages(modalContent);
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      bindDetail(modalContent);
      refreshCollect(); refreshFlamingos();
      var modal = root.querySelector('.lk-modal');
      modal.scrollTop = 0;
      if (openMap) {
        var mapBtn = modalContent.querySelector('[data-toggle-detail-map]');
        if (mapBtn) mapBtn.click();
      }
      root.querySelector('#lk-modal-close').focus();
    }

    function openSide(id, openMap) {
      ensureLazyImages('side');
      var template = root.querySelector('#lk-side-template-' + id);
      if (!template) return;
      lastFocus = document.activeElement;
      modalContent.innerHTML = '';
      modalContent.appendChild(template.content.cloneNode(true));
      hydrateImages(modalContent);
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      bindDetail(modalContent);
      refreshSide();
      var modal = root.querySelector('.lk-modal');
      modal.scrollTop = 0;
      if (openMap) {
        var mapBtn = modalContent.querySelector('[data-toggle-detail-map]');
        if (mapBtn) mapBtn.click();
      }
      root.querySelector('#lk-modal-close').focus();
    }
    function closeMission() {
      backdrop.hidden = true;
      modalContent.innerHTML = '';
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    root.addEventListener('click', function (event) {
      var gotoBtn = event.target.closest('[data-goto-tab]');
      if (gotoBtn) {
        event.preventDefault();
        var tabBtn = root.querySelector('[data-tab="' + gotoBtn.dataset.gotoTab + '"]');
        if (tabBtn) tabBtn.click();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      var openEggBtn = event.target.closest('[data-open-egg]');
      if (openEggBtn) {
        event.preventDefault();
        openEgg(openEggBtn.dataset.openEgg, false);
        return;
      }
      var eggMapBtn = event.target.closest('[data-open-egg-map]');
      if (eggMapBtn) {
        event.preventDefault();
        openEgg(eggMapBtn.dataset.openEggMap, true);
        return;
      }
      var foundBtn = event.target.closest('[data-toggle-found]');
      if (foundBtn) {
        event.preventDefault();
        var eggId = foundBtn.dataset.toggleFound;
        foundEggs[eggId] = !foundEggs[eggId];
        if (!foundEggs[eggId]) delete foundEggs[eggId];
        save();
        refreshEggs();
        return;
      }
      var openSideBtn = event.target.closest('[data-open-side]');
      if (openSideBtn) { event.preventDefault(); openSide(openSideBtn.dataset.openSide, false); return; }
      var sideMapBtn = event.target.closest('[data-open-side-map]');
      if (sideMapBtn) { event.preventDefault(); openSide(sideMapBtn.dataset.openSideMap, true); return; }
      var sideToggleBtn = event.target.closest('[data-toggle-side]');
      if (sideToggleBtn) {
        event.preventDefault();
        var sideId = sideToggleBtn.dataset.toggleSide;
        doneSide[sideId] = !doneSide[sideId];
        if (!doneSide[sideId]) delete doneSide[sideId];
        save(); refreshSide(); applySideFilters();
        return;
      }
      var openCollectBtn = event.target.closest('[data-open-collect]');
      if (openCollectBtn) {
        event.preventDefault();
        openCollect(openCollectBtn.dataset.openCollect, false);
        return;
      }
      var collectMapBtn = event.target.closest('[data-open-collect-map]');
      if (collectMapBtn) {
        event.preventDefault();
        openCollect(collectMapBtn.dataset.openCollectMap, true);
        return;
      }
      var collectToggleBtn = event.target.closest('[data-toggle-collect]');
      if (collectToggleBtn) {
        event.preventDefault();
        var collectId = collectToggleBtn.dataset.toggleCollect;
        foundCollect[collectId] = !foundCollect[collectId];
        if (!foundCollect[collectId]) delete foundCollect[collectId];
        save();
        refreshCollect();
        applyCollectFilters();
        return;
      }
      var flamingoToggleBtn = event.target.closest('[data-toggle-flamingo]');
      if (flamingoToggleBtn) {
        event.preventDefault();
        var flamingoId = flamingoToggleBtn.dataset.toggleFlamingo;
        foundFlamingos[flamingoId] = !foundFlamingos[flamingoId];
        if (!foundFlamingos[flamingoId]) delete foundFlamingos[flamingoId];
        save();
        refreshFlamingos();
        applyFlamingoFilters();
        return;
      }
      var openBtn = event.target.closest('[data-open-mission]');
      if (openBtn) {
        event.preventDefault();
        openMission(openBtn.dataset.openMission, false);
        return;
      }
      var mapBtn = event.target.closest('[data-open-map]');
      if (mapBtn) {
        event.preventDefault();
        openMission(mapBtn.dataset.openMap, true);
        return;
      }
      var doneBtn = event.target.closest('[data-toggle-done]');
      if (doneBtn) {
        event.preventDefault();
        var id = doneBtn.dataset.toggleDone;
        done[id] = !done[id];
        if (!done[id]) delete done[id];
        save();
        refresh();
      }
    });

    root.querySelector('#lk-modal-close').addEventListener('click', closeMission);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeMission();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !backdrop.hidden) closeMission();
    });

    root.querySelectorAll('[data-character]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        character = btn.dataset.character;
        root.querySelectorAll('[data-character]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFilters();
      });
    });
    root.querySelectorAll('[data-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        status = btn.dataset.status;
        root.querySelectorAll('[data-status]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFilters();
      });
    });
    root.querySelector('#lk-search').addEventListener('input', function (event) {
      query = event.target.value.trim();
      applyFilters();
    });

    var overview = root.querySelector('#lk-overview-map');
    var overviewToggle = root.querySelector('#lk-overview-toggle');
    function setOverview(open) {
      overview.hidden = !open;
      overviewToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      overviewToggle.textContent = open ? '🗺️ Nagy térkép összecsukása' : '🗺️ Nagy térkép megnyitása';
      if (open) overview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    overviewToggle.addEventListener('click', function () { setOverview(overview.hidden); });
    root.querySelector('#lk-overview-close').addEventListener('click', function () { setOverview(false); });

    root.querySelectorAll('[data-egg-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        eggCat = btn.dataset.eggCat;
        root.querySelectorAll('[data-egg-cat]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyEggFilters();
      });
    });
    var eggsSearch = root.querySelector('#lk-eggs-search');
    if (eggsSearch) {
      eggsSearch.addEventListener('input', function (event) {
        eggQuery = event.target.value.trim();
        applyEggFilters();
      });
    }
    var eggsOverview = root.querySelector('#lk-eggs-overview-map');
    var eggsOverviewToggle = root.querySelector('#lk-eggs-overview-toggle');
    if (eggsOverview && eggsOverviewToggle) {
      var setEggsOverview = function (open) {
        eggsOverview.hidden = !open;
        eggsOverviewToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        eggsOverviewToggle.textContent = open ? '🗺️ Nagy térkép összecsukása' : '🗺️ Nagy térkép megnyitása';
        if (open) eggsOverview.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      eggsOverviewToggle.addEventListener('click', function () { setEggsOverview(eggsOverview.hidden); });
      var eggsOverviewClose = root.querySelector('#lk-eggs-overview-close');
      if (eggsOverviewClose) eggsOverviewClose.addEventListener('click', function () { setEggsOverview(false); });
    }

    root.querySelectorAll('[data-collect-county]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        collectCounty = btn.dataset.collectCounty;
        root.querySelectorAll('[data-collect-county]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyCollectFilters();
      });
    });
    root.querySelectorAll('[data-collect-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        collectStatus = btn.dataset.collectStatus;
        root.querySelectorAll('[data-collect-status]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyCollectFilters();
      });
    });
    var collectSearch = root.querySelector('#lk-collect-search');
    if (collectSearch) {
      collectSearch.addEventListener('input', function (event) {
        collectQuery = event.target.value.trim();
        applyCollectFilters();
      });
    }
    root.querySelectorAll('[data-flamingo-county]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        flamingoCounty = btn.dataset.flamingoCounty;
        root.querySelectorAll('[data-flamingo-county]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFlamingoFilters();
      });
    });
    root.querySelectorAll('[data-flamingo-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        flamingoStatus = btn.dataset.flamingoStatus;
        root.querySelectorAll('[data-flamingo-status]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyFlamingoFilters();
      });
    });
    var flamingoSearch = root.querySelector('#lk-flamingo-search');
    if (flamingoSearch) {
      flamingoSearch.addEventListener('input', function (event) {
        flamingoQuery = event.target.value.trim();
        applyFlamingoFilters();
      });
    }
    root.querySelectorAll('[data-side-character]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sideCharacter = btn.dataset.sideCharacter;
        root.querySelectorAll('[data-side-character]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applySideFilters();
      });
    });
    root.querySelectorAll('[data-side-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sideStatus = btn.dataset.sideStatus;
        root.querySelectorAll('[data-side-status]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applySideFilters();
      });
    });
    var sideSearch = root.querySelector('#lk-side-search');
    if (sideSearch) sideSearch.addEventListener('input', function (event) { sideQuery = event.target.value.trim(); applySideFilters(); });
    var sideOverview = root.querySelector('#lk-side-overview-map');
    var sideOverviewToggle = root.querySelector('#lk-side-overview-toggle');
    if (sideOverview && sideOverviewToggle) {
      var setSideOverview = function (open) {
        sideOverview.hidden = !open;
        sideOverviewToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        sideOverviewToggle.textContent = open ? '🗺️ Nagy térkép összecsukása' : '🗺️ Nagy térkép megnyitása';
        if (open) sideOverview.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      sideOverviewToggle.addEventListener('click', function () { setSideOverview(sideOverview.hidden); });
      var sideOverviewClose = root.querySelector('#lk-side-overview-close');
      if (sideOverviewClose) sideOverviewClose.addEventListener('click', function () { setSideOverview(false); });
    }
    var collectOverview = root.querySelector('#lk-collect-overview-map');
    var collectOverviewToggle = root.querySelector('#lk-collect-overview-toggle');
    if (collectOverview && collectOverviewToggle) {
      var setCollectOverview = function (open) {
        collectOverview.hidden = !open;
        collectOverviewToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        collectOverviewToggle.textContent = open ? '🗺️ Nagy térkép összecsukása' : '🗺️ Nagy térkép megnyitása';
        if (open) collectOverview.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      collectOverviewToggle.addEventListener('click', function () { setCollectOverview(collectOverview.hidden); });
      var collectOverviewClose = root.querySelector('#lk-collect-overview-close');
      if (collectOverviewClose) collectOverviewClose.addEventListener('click', function () { setCollectOverview(false); });
    }

    var resetBtn = root.querySelector('#lk-reset-btn');
    var resetArmed = false;
    var resetTimer = null;
    resetBtn.addEventListener('click', function () {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = 'Biztos? Koppints újra a törléshez';
        resetTimer = setTimeout(function () {
          resetArmed = false;
          resetBtn.textContent = 'Haladás törlése';
        }, 4000);
        return;
      }
      clearTimeout(resetTimer);
      resetArmed = false;
      resetBtn.textContent = 'Haladás törlése';
      done = {};
      checkedSteps = {};
      save();
      refresh();
    });

    function wireChips(attr, apply) {
      root.querySelectorAll('[' + attr + ']').forEach(function (btn) {
        btn.addEventListener('click', function () {
          root.querySelectorAll('[' + attr + ']').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          apply(btn.getAttribute(attr));
        });
      });
    }
    wireChips('data-cheat-group', function (v) { cheatGroup = v; refreshCheats(); });
    wireChips('data-cheat-status', function (v) { cheatStatus = v; refreshCheats(); });
    wireChips('data-trophy-type', function (v) { trophyType = v; refreshTrophies(); });
    wireChips('data-trophy-cat', function (v) { trophyCat = v; refreshTrophies(); });
    wireChips('data-trophy-status', function (v) { trophyStatus = v; refreshTrophies(); });
    var cheatsSearch = root.querySelector('#lk-cheats-search');
    if (cheatsSearch) cheatsSearch.addEventListener('input', function (e) { cheatQuery = e.target.value.trim(); refreshCheats(); });
    var trophiesSearch = root.querySelector('#lk-trophies-search');
    if (trophiesSearch) trophiesSearch.addEventListener('input', function (e) { trophyQuery = e.target.value.trim(); refreshTrophies(); });
    wireChips('data-weapon-cat', function (v) { weaponCat = v; refreshWeapons(); });
    wireChips('data-weapon-type', function (v) { weaponType = v; refreshWeapons(); });
    wireChips('data-weapon-status', function (v) { weaponStatus = v; refreshWeapons(); });
    var weaponsSearch = root.querySelector('#lk-weapons-search');
    if (weaponsSearch) weaponsSearch.addEventListener('input', function (e) { weaponQuery = e.target.value.trim(); refreshWeapons(); });
    wireChips('data-vehicle-cat', function (v) { vehicleCat = v; refreshVehicles(); });
    wireChips('data-vehicle-status', function (v) { vehicleStatus = v; refreshVehicles(); });
    var vehiclesSearch = root.querySelector('#lk-vehicles-search');
    if (vehiclesSearch) vehiclesSearch.addEventListener('input', function (e) { vehicleQuery = e.target.value.trim(); refreshVehicles(); });

    root.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        root.querySelectorAll('[data-panel]').forEach(function (panel) {
          panel.hidden = panel.dataset.panel !== btn.dataset.tab;
        });
        ensureLazyImages(btn.dataset.tab);
        try { localStorage.setItem('lk-last-tab', btn.dataset.tab); } catch (e) {}
        updateNextMissingBtn(btn.dataset.tab);
      });
    });

    // Következő hiányzó tételhez ugrás (mellék/gyűjthető/easter egg)
    var nextMissingBtn = document.createElement('button');
    nextMissingBtn.type = 'button';
    nextMissingBtn.className = 'lk-next-missing';
    nextMissingBtn.textContent = '⬇ Következő hiányzó';
    nextMissingBtn.hidden = true;
    document.body.appendChild(nextMissingBtn);
    var nextMissingTab = 'main';
    function updateNextMissingBtn(tab) {
      nextMissingTab = tab;
      nextMissingBtn.hidden = !(tab === 'side' || tab === 'collect' || tab === 'eggs' || tab === 'weapons' || tab === 'vehicles');
    }
    nextMissingBtn.addEventListener('click', function () {
      var sel = nextMissingTab === 'side' ? '[data-side-card]'
        : nextMissingTab === 'eggs' ? '[data-egg-card]'
        : nextMissingTab === 'weapons' ? '[data-weapon-card]'
        : nextMissingTab === 'vehicles' ? '[data-vehicle-card]' : '[data-collect-card]';
      var cards = root.querySelectorAll(sel);
      for (var i = 0; i < cards.length; i++) {
        if (!cards[i].classList.contains('is-done') && !cards[i].hidden && cards[i].offsetParent !== null) {
          cards[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
          cards[i].classList.add('lk-flash');
          (function (card) { setTimeout(function () { card.classList.remove('lk-flash'); }, 1800); })(cards[i]);
          return;
        }
      }
      nextMissingBtn.textContent = '🎉 Minden megvan itt!';
      setTimeout(function () { nextMissingBtn.textContent = '⬇ Következő hiányzó'; }, 2000);
    });

    // Utoljára nézett fül visszaállítása
    try {
      var lastTab = localStorage.getItem('lk-last-tab');
      if (lastTab && lastTab !== 'main') {
        var lastBtn = root.querySelector('[data-tab="' + lastTab + '"]');
        if (lastBtn) lastBtn.click();
      }
    } catch (e) {}

    // Appként mentés (PWA): manifest + service worker + telepítő gomb.
    var installBtn = root.querySelector('#lk-install-btn');
    var installHelp = root.querySelector('#lk-install-help');
    var deferredPrompt = null;
    var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }

    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      deferredPrompt = event;
    });
    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      if (installBtn) installBtn.textContent = '✓ Appként elmentve';
      if (installHelp) {
        installHelp.hidden = false;
        installHelp.textContent = 'Kész! A Leonida Kalauz mostantól a kezdőképernyődről, appként nyílik. 🎉';
      }
    });

    if (installBtn) {
      if (isStandalone) installBtn.textContent = '✓ Appként fut';
      installBtn.addEventListener('click', function () {
        if (isStandalone) {
          installHelp.hidden = false;
          installHelp.textContent = 'Már appként használod a Leonida Kalauzt. 🎉';
          return;
        }
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
          return;
        }
        var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
        installHelp.hidden = false;
        installHelp.textContent = isIos
          ? 'iPhone-on: koppints a Megosztás gombra, majd válaszd a „Főképernyőhöz adás” lehetőséget.'
          : 'Androidon: nyisd meg a böngésző ⋮ menüjét, és válaszd az „Alkalmazás telepítése” lehetőséget. Ha nem látod, frissítsd egyszer az oldalt, majd koppints újra erre a gombra.';
        installHelp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }


    // Haladás export/import: base64 JSON kód a négy tárolókulccsal,
    // kompatibilis a WordPress változat localStorage kulcsaival.
    var progressBackdrop = root.querySelector('#lk-progress-backdrop');
    var progressCode = root.querySelector('#lk-progress-code');
    var progressText = root.querySelector('#lk-progress-text');
    var progressStatus = root.querySelector('#lk-progress-status');
    var progressCopy = root.querySelector('#lk-progress-copy');
    var progressApply = root.querySelector('#lk-progress-apply');
    var progressMode = 'export';
    var pendingImport = null;

    function countTrue(obj) {
      return Object.keys(obj || {}).filter(function (k) { return !!obj[k]; }).length;
    }
    function progressSummary(data) {
      return countTrue(data[storageKey]) + ' küldetés, ' +
        countTrue(data[stepsKey]) + ' lépés, ' +
        countTrue(data[eggsKey]) + ' Easter Egg, ' +
        countTrue(data[collectKey]) + ' gyűjthető, ' + countTrue(data[cardsKey]) + ' kártya, ' + countTrue(data[flamingosKey]) + ' flamingó, ' + countTrue(data[sideKey]) + ' melléklánc, ' + countTrue(data[hundredKey]) + ' 100%-os követelmény, ' + countTrue(data[cheatsKey]) + ' csalás, ' + countTrue(data[trophiesKey]) + ' trófea, ' + countTrue(data[weaponsKey]) + ' fegyver, ' + countTrue(data[routeKey]) + ' útvonal-teendő, ' + countTrue(data[vehiclesKey]) + ' jármű';
    }
    function encodeProgress() {
      var payload = { app: 'leonida-kalauz', version: 1, data: {} };
      payload.data[storageKey] = done;
      payload.data[stepsKey] = checkedSteps;
      payload.data[eggsKey] = foundEggs;
      payload.data[collectKey] = foundCollect;
      payload.data[cardsKey] = ownedCards;
      payload.data[flamingosKey] = foundFlamingos;
      payload.data[sideKey] = doneSide;
      payload.data[hundredKey] = doneHundred;
      payload.data[cheatsKey] = doneCheats;
      payload.data[trophiesKey] = doneTrophies;
      payload.data[weaponsKey] = doneWeapons;
      payload.data[routeKey] = doneRoute;
      payload.data[vehiclesKey] = doneVehicles;
      return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    }
    function decodeProgress(code) {
      var payload = JSON.parse(decodeURIComponent(escape(atob(code.replace(/\s+/g, '')))));
      if (!payload || payload.app !== 'leonida-kalauz' || !payload.data) throw new Error('bad');
      [storageKey, stepsKey, eggsKey, collectKey, cardsKey, flamingosKey, sideKey, hundredKey, cheatsKey, trophiesKey, weaponsKey, routeKey, vehiclesKey].forEach(function (k) {
        if (!payload.data[k] || typeof payload.data[k] !== 'object' || Array.isArray(payload.data[k])) payload.data[k] = {};
      });
      return payload.data;
    }
    function openProgress(mode) {
      progressMode = mode;
      pendingImport = null;
      progressStatus.textContent = '';
      progressApply.hidden = true;
      if (mode === 'export') {
        root.querySelector('#lk-progress-title').textContent = 'Haladás exportálása';
        progressText.textContent = 'Másold ki ezt a kódot, és illeszd be az importálásnál a másik eszközön vagy böngészőben. A kód tartalmazza: ' +
          progressSummary((function () { var d = {}; d[storageKey] = done; d[stepsKey] = checkedSteps; d[eggsKey] = foundEggs; d[collectKey] = foundCollect; d[cardsKey] = ownedCards; d[flamingosKey] = foundFlamingos; d[sideKey] = doneSide; d[hundredKey] = doneHundred; d[cheatsKey] = doneCheats; d[trophiesKey] = doneTrophies; d[weaponsKey] = doneWeapons; d[routeKey] = doneRoute; d[vehiclesKey] = doneVehicles; return d; })()) + '.';
        progressCode.value = encodeProgress();
        progressCode.readOnly = true;
        progressCopy.hidden = false;
      } else {
        root.querySelector('#lk-progress-title').textContent = 'Haladás importálása';
        progressText.textContent = 'Illeszd be a korábban exportált haladáskódot. Az átvétel előtt megmutatom, mit tartalmaz; a jelenlegi haladásod csak a megerősítés után íródik felül.';
        progressCode.value = '';
        progressCode.readOnly = false;
        progressCopy.hidden = true;
      }
      progressBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      progressCode.focus();
      if (mode === 'export') progressCode.select();
    }
    function closeProgress() {
      progressBackdrop.hidden = true;
      document.body.style.overflow = '';
    }
    var exportBtn = root.querySelector('#lk-export-btn');
    var importBtn = root.querySelector('#lk-import-btn');
    if (exportBtn) exportBtn.addEventListener('click', function () { openProgress('export'); });
    if (importBtn) importBtn.addEventListener('click', function () { openProgress('import'); });
    root.querySelector('#lk-progress-close').addEventListener('click', closeProgress);
    root.querySelector('#lk-progress-cancel').addEventListener('click', closeProgress);
    progressBackdrop.addEventListener('click', function (event) {
      if (event.target === progressBackdrop) closeProgress();
    });
    progressCopy.addEventListener('click', function () {
      progressCode.select();
      function doneCopy() { progressStatus.textContent = '✓ Kód kimásolva a vágólapra.'; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(progressCode.value).then(doneCopy, function () {
          document.execCommand('copy'); doneCopy();
        });
      } else {
        document.execCommand('copy'); doneCopy();
      }
    });
    progressCode.addEventListener('input', function () {
      if (progressMode !== 'import') return;
      pendingImport = null;
      progressApply.hidden = true;
      if (!progressCode.value.trim()) { progressStatus.textContent = ''; return; }
      try {
        pendingImport = decodeProgress(progressCode.value);
        progressStatus.textContent = 'A kód érvényes, tartalma: ' + progressSummary(pendingImport) + '. Az átvétel felülírja a jelenlegi haladásodat.';
        progressApply.hidden = false;
      } catch (e) {
        progressStatus.textContent = '⚠️ Ez nem érvényes Leonida Kalauz haladáskód. Ellenőrizd, hogy a teljes kódot illesztetted-e be.';
      }
    });
    progressApply.addEventListener('click', function () {
      if (!pendingImport) return;
      done = pendingImport[storageKey];
      checkedSteps = pendingImport[stepsKey];
      foundEggs = pendingImport[eggsKey];
      foundCollect = pendingImport[collectKey];
      ownedCards = pendingImport[cardsKey] || {};
      foundFlamingos = pendingImport[flamingosKey] || {};
      doneSide = pendingImport[sideKey] || {};
      doneHundred = pendingImport[hundredKey] || {};
      doneCheats = pendingImport[cheatsKey] || {};
      doneTrophies = pendingImport[trophiesKey] || {};
      doneWeapons = pendingImport[weaponsKey] || {};
      doneRoute = pendingImport[routeKey] || {};
      doneVehicles = pendingImport[vehiclesKey] || {};
      save();
      refresh();
      progressStatus.textContent = '✓ Haladás átvéve: ' + progressSummary(pendingImport) + '.';
      progressApply.hidden = true;
      pendingImport = null;
      setTimeout(closeProgress, 1200);
    });

    root.addEventListener('click', function () { setTimeout(refreshHundred, 0); });
    refresh();
  }

  function boot() {
    document.querySelectorAll('.lk-root').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

// Újdonságok panel + ÚJ jelvény
(function(){
  var btn=document.getElementById('lk-news-btn');
  var panel=document.getElementById('lk-news-panel');
  var dot=document.getElementById('lk-news-dot');
  if(!btn||!panel)return;
  var LATEST='2027-01-02-flamingo-images-clean';
  try{
    if(localStorage.getItem('lk-news-seen')!==LATEST&&dot)dot.hidden=false;
  }catch(e){}
  btn.addEventListener('click',function(){
    var open=panel.hidden;
    panel.hidden=!open;
    btn.setAttribute('aria-expanded',open?'true':'false');
    if(open){
      if(dot)dot.hidden=true;
      try{localStorage.setItem('lk-news-seen',LATEST);}catch(e){}
    }
  });
})();

// Nagy térkép (2027-01-01): zoom/pan, szűrők, keresés, pipálás-szinkron
(function(){
  var viewport=document.getElementById('lk-bm-viewport');
  if(!viewport)return;
  var canvas=document.getElementById('lk-bm-canvas');
  var popup=document.getElementById('lk-bm-popup');
  var markers=Array.prototype.slice.call(canvas.querySelectorAll('.lk-bm-marker'));
  var CATS={main:{label:'Főküldetés',tab:'main',key:'leonida-kalauz-progress-v1',done:'✅ Kész',todo:'⏳ Még nincs kész'},
    side:{label:'Mellékküldetés',tab:'side',key:'leonida-kalauz-side-v1',done:'✅ Kész',todo:'⏳ Még nincs kész'},
    eggs:{label:'Easter Egg',tab:'eggs',key:'leonida-kalauz-easter-eggs-v1',done:'✅ Megvan',todo:'⏳ Még nincs meg'},
    waink:{label:'WAiNK-helyszín',tab:'collect',key:'leonida-kalauz-collectibles-v1',done:'✅ Megvan',todo:'⏳ Még nincs meg'},
    flamingo:{label:'Kokainflamingó',tab:'collect',key:'leonida-kalauz-flamingos-v1',done:'✅ Megvan',todo:'⏳ Még nincs meg'}};
  var scale=1,tx=0,ty=0,baseW=0,baseH=0,inited=false,current=null,selCat='main';
  function showCat(cat){selCat=cat;markers.forEach(function(m){m.classList.toggle('is-hidden',cat!=='all'&&m.dataset.bmCat!==cat);});document.querySelectorAll('.lk-bm-toggle').forEach(function(t){var on=t.dataset.bmCat===cat;t.classList.toggle('is-on',on);t.setAttribute('aria-pressed',on?'true':'false');});}
  function readDone(){
    var out={};
    Object.keys(CATS).forEach(function(c){try{out[c]=JSON.parse(localStorage.getItem(CATS[c].key)||'{}')||{};}catch(e){out[c]={};}});
    return out;
  }
  function refreshDone(){
    var done=readDone(),per={},tot=0,totDone=0;
    markers.forEach(function(m){
      var c=m.dataset.bmCat,is=!!done[c][m.dataset.bmId];
      m.classList.toggle('is-done',is);
      per[c]=per[c]||[0,0];per[c][1]++;if(is)per[c][0]++;
      tot++;if(is)totDone++;
    });
    var el=document.getElementById('lk-bm-count');
    if(el)el.textContent='Összesen '+totDone+' / '+tot+' kész · Főküldetés '+per.main[0]+'/'+per.main[1]+' · Mellék '+per.side[0]+'/'+per.side[1]+' · Easter Egg '+per.eggs[0]+'/'+per.eggs[1]+' · WAiNK '+per.waink[0]+'/'+per.waink[1]+' · Flamingó '+per.flamingo[0]+'/'+per.flamingo[1];
  }
  function apply(){
    var vw=viewport.clientWidth,vh=viewport.clientHeight;
    var mw=baseW*scale,mh=baseH*scale;
    tx=mw<=vw?(vw-mw)/2:Math.min(0,Math.max(vw-mw,tx));
    ty=mh<=vh?(vh-mh)/2:Math.min(0,Math.max(vh-mh,ty));
    canvas.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';
    var ms=Math.max(7,Math.min(13,11/Math.sqrt(scale)))/scale;
    markers.forEach(function(m){m.style.width=ms+'px';m.style.height=ms+'px';m.style.margin=(-ms/2)+'px 0 0 '+(-ms/2)+'px';});
  }
  function fit(){
    var vw=viewport.clientWidth,vh=viewport.clientHeight;
    baseH=vh;baseW=vh/1.345;
    if(baseW>vw){baseW=vw;baseH=vw*1.345;}
    canvas.style.width=baseW+'px';canvas.style.height=baseH+'px';
    scale=1;tx=(vw-baseW)/2;ty=(vh-baseH)/2;apply();
  }
  function zoomAt(cx,cy,factor){
    var ns=Math.min(5,Math.max(1,scale*factor));
    var r=ns/scale;tx=cx-(cx-tx)*r;ty=cy-(cy-ty)*r;scale=ns;apply();
  }
  function init(){
    if(inited){refreshDone();return;}
    inited=true;showCat(selCat);fit();refreshDone();
  }
  document.querySelectorAll('[data-tab="bigmap"]').forEach(function(b){b.addEventListener('click',function(){setTimeout(init,30);});});
  if(!document.querySelector('[data-panel="bigmap"]').hidden)setTimeout(init,30);
  window.addEventListener('resize',function(){if(inited&&!document.querySelector('[data-panel="bigmap"]').hidden)fit();});
  document.getElementById('lk-bm-zoom-in').addEventListener('click',function(){zoomAt(viewport.clientWidth/2,viewport.clientHeight/2,1.5);});
  document.getElementById('lk-bm-zoom-out').addEventListener('click',function(){zoomAt(viewport.clientWidth/2,viewport.clientHeight/2,1/1.5);});
  document.getElementById('lk-bm-zoom-reset').addEventListener('click',fit);
  viewport.addEventListener('wheel',function(e){e.preventDefault();var r=viewport.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,e.deltaY<0?1.2:1/1.2);},{passive:false});
  var pointers={},lastDist=0,dragged=false;
  viewport.addEventListener('pointerdown',function(e){pointers[e.pointerId]={x:e.clientX,y:e.clientY};dragged=false;viewport.setPointerCapture(e.pointerId);});
  viewport.addEventListener('pointermove',function(e){
    if(!pointers[e.pointerId])return;
    var prev=pointers[e.pointerId];pointers[e.pointerId]={x:e.clientX,y:e.clientY};
    var ids=Object.keys(pointers);
    if(ids.length===1){var dx=e.clientX-prev.x,dy=e.clientY-prev.y;if(Math.abs(dx)+Math.abs(dy)>2)dragged=true;tx+=dx;ty+=dy;apply();}
    else if(ids.length===2){
      var a=pointers[ids[0]],b=pointers[ids[1]];
      var d=Math.hypot(a.x-b.x,a.y-b.y),r=viewport.getBoundingClientRect();
      if(lastDist)zoomAt((a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,d/lastDist);
      lastDist=d;dragged=true;
    }
  });
  function endPointer(e){delete pointers[e.pointerId];if(Object.keys(pointers).length<2)lastDist=0;}
  viewport.addEventListener('pointerup',endPointer);
  viewport.addEventListener('pointercancel',endPointer);
  markers.forEach(function(m){
    m.addEventListener('click',function(e){
      e.stopPropagation();if(dragged)return;
      current=m;var c=CATS[m.dataset.bmCat],done=readDone();
      document.getElementById('lk-bm-popup-cat').textContent=c.label;
      document.getElementById('lk-bm-popup-name').textContent=m.dataset.bmName;
      document.getElementById('lk-bm-popup-state').textContent=done[m.dataset.bmCat][m.dataset.bmId]?c.done:c.todo;
      popup.hidden=false;
    });
  });
  document.getElementById('lk-bm-popup-close').addEventListener('click',function(){popup.hidden=true;});
  document.getElementById('lk-bm-popup-goto').addEventListener('click',function(){
    if(!current)return;
    var btn=document.querySelector('[data-tab="'+CATS[current.dataset.bmCat].tab+'"]');
    if(btn)btn.click();
    window.scrollTo({top:0,behavior:'smooth'});
  });
  document.querySelectorAll('.lk-bm-toggle').forEach(function(t){t.addEventListener('click',function(){showCat(t.dataset.bmCat);popup.hidden=true;});});
  var search=document.getElementById('lk-bm-search');
  search.addEventListener('input',function(){
    var q=search.value.trim().toLowerCase(),first=null;
    markers.forEach(function(m){
      var hit=q&&m.dataset.bmName.toLowerCase().indexOf(q)>-1;
      m.classList.toggle('is-hit',!!hit);
      if(hit&&!first)first=m;
    });
    if(first&&q.length>1){
      if(selCat!=='all'&&first.dataset.bmCat!==selCat)showCat(first.dataset.bmCat);
      if(scale<2.5)zoomAt(viewport.clientWidth/2,viewport.clientHeight/2,2.5/scale);
      tx=viewport.clientWidth/2-parseFloat(first.style.left)/100*baseW*scale;
      ty=viewport.clientHeight/2-parseFloat(first.style.top)/100*baseH*scale;
      apply();
    }
  });
})();
