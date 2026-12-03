'use strict';

(() => {
  const CHAINS = [
    { id: 'campfire', words: ['CAMP', 'FIRE', 'WORK', 'SHOP', 'LIFT', 'OFF', 'SIDE', 'SHOW', 'DOWN', 'FALL', 'BACK', 'PACK', 'AGE'] },
    { id: 'daydream', words: ['DAY', 'DREAM', 'BOAT', 'HOUSE', 'WORK', 'SHOP', 'LIFT', 'OFF', 'SIDE', 'SHOW', 'DOWN', 'FALL', 'BACK'] },
    { id: 'handbag', words: ['HAND', 'BAG', 'PIPE', 'DREAM', 'BOAT', 'HOUSE', 'WORK', 'SHOP', 'LIFT', 'OFF', 'SIDE', 'SHOW', 'DOWN'] },
    { id: 'butterfly', words: ['BUTTER', 'FLY', 'TRAP', 'DOOR', 'BELL', 'BOY', 'FRIEND', 'SHIP', 'YARD', 'STICK', 'SHIFT', 'KEY', 'BOARD'] },
    { id: 'cheesecake', words: ['CHEESE', 'CAKE', 'WALK', 'OVER', 'LOOK', 'OUT', 'BREAK', 'FAST', 'FOOD', 'CHAIN', 'SAW', 'DUST', 'PAN'] },
    { id: 'fingerprint', words: ['FINGER', 'PRINT', 'OUT', 'BREAK', 'FAST', 'FOOD', 'CHAIN', 'SAW', 'DUST', 'PAN', 'CAKE', 'WALK', 'OVER'] },
    { id: 'honeymoon', words: ['HONEY', 'MOON', 'LIGHT', 'YEAR', 'BOOK', 'WORM', 'HOLE', 'PUNCH', 'BOWL', 'CUT', 'BACK', 'BONE', 'HEAD'] },
    { id: 'starlight', words: ['STAR', 'FISH', 'BOWL', 'CUT', 'BACK', 'FIRE', 'MAN', 'HOLE', 'PUNCH', 'LINE', 'DANCE', 'HALL', 'MARK'] },
    { id: 'keynotebook', words: ['KEY', 'NOTE', 'BOOK', 'SHELF', 'LIFE', 'BOAT', 'HOUSE', 'WORK', 'SHOP', 'LIFT', 'OFF', 'SIDE', 'SHOW'] },
    { id: 'moonlight', words: ['MOON', 'STONE', 'WALL', 'PAPER', 'CUT', 'BACK', 'BONE', 'HEAD', 'LIGHT', 'YEAR', 'BOOK', 'WORM', 'WOOD'] },
    { id: 'seahorse', words: ['SEA', 'SHELL', 'FISH', 'BOWL', 'CUT', 'BACK', 'BONE', 'HEAD', 'LIGHT', 'HOUSE', 'WORK', 'SHOP', 'LIFT'] },
    { id: 'goldfish', words: ['GOLD', 'FISH', 'TAIL', 'BACK', 'FIRE', 'FLY', 'TRAP', 'DOOR', 'BELL', 'BOY', 'FRIEND', 'SHIP', 'YARD'] },
    { id: 'catfish', words: ['CAT', 'FISH', 'TAIL', 'LIGHT', 'YEAR', 'BOOK', 'WORM', 'HOLE', 'PUNCH', 'BOWL', 'CUT', 'BACK', 'BONE'] },
    { id: 'paperweight', words: ['PAPER', 'WEIGHT', 'LIFT', 'OFF', 'SIDE', 'SHOW', 'DOWN', 'FALL', 'BACK', 'BONE', 'HEAD', 'LIGHT', 'HOUSE'] },
    { id: 'blackbird', words: ['BLACK', 'BIRD', 'HOUSE', 'FLY', 'TRAP', 'DOOR', 'BELL', 'BOY', 'FRIEND', 'SHIP', 'YARD', 'STICK', 'SHIFT'] }
  ];

  const ALTERNATIVES = {
    'camp|work': ['GROUND'],
    'back|age': ['YARD'],
    'boat|work': ['YARD'],
    'yard|shift': ['WORK'],
    'cheese|walk': ['BOARD'],
    'walk|look': ['OUT'],
    'star|bowl': ['DUST'],
    'key|book': ['BOARD'],
    'life|house': ['GUARD'],
    'off|show': ['STAGE'],
    'head|house': ['STONE']
  };

  const BEST_KEY = 'chainword.best';
  const PLAYED_KEY = 'chainword.played';
  const SOUND_KEY = 'chainword.sound';
  const ROUND_COUNT = 6;
  const numberFormat = new Intl.NumberFormat('en-US');

  const byId = (id) => document.getElementById(id);

  const el = {
    screenHome: byId('screenHome'),
    screenGame: byId('screenGame'),
    screenResult: byId('screenResult'),
    playBtn: byId('playBtn'),
    homeHelpBtn: byId('homeHelpBtn'),
    bestMeta: byId('bestMeta'),
    helpBtn: byId('helpBtn'),
    soundBtn: byId('soundBtn'),
    brandBtn: byId('brandBtn'),
    headerNote: byId('headerNote'),
    roundLabel: byId('roundLabel'),
    progressTrack: byId('progressTrack'),
    multiplierChip: byId('multiplierChip'),
    multiplierValue: byId('multiplierValue'),
    scoreValue: byId('scoreValue'),
    puzzleCard: byId('puzzleCard'),
    cardIndex: byId('cardIndex'),
    guessForm: byId('guessForm'),
    leftWord: byId('leftWord'),
    rightWord: byId('rightWord'),
    bridgeWrap: byId('bridgeWrap'),
    guessInput: byId('guessInput'),
    instruction: byId('instruction'),
    hintLine: byId('hintLine'),
    feedback: byId('feedback'),
    phrases: byId('phrases'),
    leftPhrase: byId('leftPhrase'),
    rightPhrase: byId('rightPhrase'),
    playActions: byId('playActions'),
    submitBtn: byId('submitBtn'),
    hintBtn: byId('hintBtn'),
    nextActions: byId('nextActions'),
    nextBtn: byId('nextBtn'),
    nextLabel: byId('nextLabel'),
    revealWrap: byId('revealWrap'),
    revealBtn: byId('revealBtn'),
    quitBtn: byId('quitBtn'),
    rulesDialog: byId('rulesDialog'),
    closeRulesBtn: byId('closeRulesBtn'),
    dialogPlayBtn: byId('dialogPlayBtn'),
    quitDialog: byId('quitDialog'),
    keepPlayingBtn: byId('keepPlayingBtn'),
    leaveChainBtn: byId('leaveChainBtn'),
    resultTitle: byId('resultTitle'),
    resultSubtitle: byId('resultSubtitle'),
    finalScore: byId('finalScore'),
    resultBadge: byId('resultBadge'),
    cleanStat: byId('cleanStat'),
    hintStat: byId('hintStat'),
    bestStat: byId('bestStat'),
    finalChain: byId('finalChain'),
    chainCount: byId('chainCount'),
    againBtn: byId('againBtn'),
    copyBtn: byId('copyBtn'),
    homeBtn: byId('homeBtn'),
    toast: byId('toast')
  };

  const screens = {
    home: el.screenHome,
    game: el.screenGame,
    result: el.screenResult
  };

  const store = {
    get: function (key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : raw;
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {}
    }
  };

  let soundMuted = store.get(SOUND_KEY, 'on') === 'off';
  let state = freshState();
  let currentScreen = 'home';
  let scoreFrame = 0;
  let finalFrame = 0;
  let multiplierTimer = 0;
  let toastTimer = 0;

  function freshState() {
    return {
      chain: null,
      roundIndex: 0,
      score: 0,
      streak: 0,
      phase: 'idle',
      hints: 0,
      reveals: 0,
      misses: 0,
      cleanLinks: 0,
      roundHintUsed: false,
      roundWrongs: 0,
      chainWords: [],
      answers: []
    };
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function formatPoints(value) {
    return numberFormat.format(value);
  }

  function normalize(value) {
    return String(value).toLowerCase().replace(/[^a-z]/g, '');
  }

  function readBest() {
    const value = Number(store.get(BEST_KEY, '0'));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }

  function refreshBest() {
    const best = readBest();
    el.bestMeta.textContent = best > 0 ? 'BEST ' + formatPoints(best) + ' PTS' : 'NO SCORE YET';
  }

  function clearConfetti() {
    document.querySelectorAll('.confetti-piece').forEach(function (piece) {
      piece.remove();
    });
  }

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      const target = screens[key];
      const active = key === name;
      target.hidden = !active;
      target.classList.toggle('is-active', active);
    });

    currentScreen = name;
    document.body.dataset.screen = name;

    if (name === 'home') {
      el.headerNote.textContent = 'A WORD CHAIN GAME';
      document.title = 'CHAINWORD — Two words. One missing link.';
      refreshBest();
    } else if (name === 'game') {
      el.headerNote.textContent = 'CHAIN IN PROGRESS';
      document.title = 'CHAINWORD — Link ' + (state.roundIndex + 1) + ' / 6';
    } else {
      el.headerNote.textContent = 'CHAIN COMPLETE';
      document.title = 'CHAINWORD — ' + formatPoints(state.score) + ' pts';
    }

    if (name !== 'result') clearConfetti();
    window.scrollTo(0, 0);
  }

  function chooseChain() {
    let played = [];
    try {
      const parsed = JSON.parse(store.get(PLAYED_KEY, '[]'));
      if (Array.isArray(parsed)) {
        played = parsed.filter(function (id) { return typeof id === 'string'; });
      }
    } catch (error) {
      played = [];
    }

    let available = CHAINS.filter(function (chain) {
      return played.indexOf(chain.id) === -1;
    });

    if (available.length === 0) {
      played = [];
      available = CHAINS.slice();
    }

    const chain = available[Math.floor(Math.random() * available.length)];
    played.push(chain.id);
    store.set(PLAYED_KEY, JSON.stringify(played.slice(-CHAINS.length)));
    return chain;
  }

  function startGame() {
    closeDialogs();
    clearConfetti();
    if (finalFrame) cancelAnimationFrame(finalFrame);
    finalFrame = 0;
    if (scoreFrame) cancelAnimationFrame(scoreFrame);
    scoreFrame = 0;
    el.toast.classList.remove('is-visible');

    state = freshState();
    state.chain = chooseChain();
    el.guessInput.value = '';
    el.guessInput.placeholder = '?';
    el.scoreValue.textContent = '0000';
    el.finalScore.textContent = '0';
    showScreen('game');
    renderRound();
    focusInputSoon();
  }

  function showHome() {
    closeDialogs();
    clearConfetti();
    if (finalFrame) cancelAnimationFrame(finalFrame);
    finalFrame = 0;
    if (scoreFrame) cancelAnimationFrame(scoreFrame);
    scoreFrame = 0;
    el.toast.classList.remove('is-visible');
    state = freshState();
    showScreen('home');
    window.setTimeout(function () {
      if (currentScreen === 'home') el.playBtn.focus({ preventScroll: true });
    }, 140);
  }

  function renderRound() {
    const puzzle = getPuzzle();
    state.phase = 'playing';
    state.roundHintUsed = false;
    state.roundWrongs = 0;

    el.roundLabel.textContent = `LINK ${String(state.roundIndex + 1).padStart(2, '0')} / 06`;
    el.cardIndex.textContent = `LINK ${String(state.roundIndex + 1).padStart(2, '0')}`;
    el.leftWord.textContent = puzzle.left;
    el.rightWord.textContent = puzzle.right;
    el.guessInput.value = '';
    el.guessInput.placeholder = '?';
    el.guessInput.readOnly = false;
    el.guessInput.disabled = false;
    el.guessInput.removeAttribute('aria-invalid');
    el.bridgeWrap.classList.remove('is-shaking');
    el.instruction.textContent = 'One word that pairs with both.';
    el.hintLine.textContent = '';
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    el.phrases.hidden = true;
    el.leftPhrase.textContent = '';
    el.rightPhrase.textContent = '';
    el.playActions.hidden = false;
    el.nextActions.hidden = true;
    el.revealWrap.hidden = false;
    el.submitBtn.disabled = false;
    el.hintBtn.disabled = false;
    el.hintBtn.innerHTML = `Hint <span class='hint-price'>−50</span>`;
    el.nextLabel.textContent = state.roundIndex === ROUND_COUNT - 1 ? 'See the chain' : 'Next link';
    el.puzzleCard.classList.remove('is-solved');
    el.puzzleCard.classList.remove('is-round-in');
    void el.puzzleCard.offsetWidth;
    el.puzzleCard.classList.add('is-round-in');

    const oldFloat = el.bridgeWrap.querySelector('.points-float');
    if (oldFloat) oldFloat.remove();

    document.title = 'CHAINWORD — Link ' + (state.roundIndex + 1) + ' / 6';
    updateScoreDisplay(state.score, true);
    updateMultiplier(false);
    renderProgress();
  }

  function getPuzzle() {
    const base = state.roundIndex * 2;
    const words = state.chain.words;
    return {
      left: words[base],
      answer: words[base + 1],
      right: words[base + 2]
    };
  }

  function focusInputSoon() {
    window.setTimeout(function () {
      if (currentScreen !== 'game' || state.phase !== 'playing') return;
      if (document.querySelector('dialog[open]')) return;
      el.guessInput.focus({ preventScroll: true });
    }, 90);
  }

  function updateMultiplier(shouldAnimate) {
    el.multiplierValue.textContent = '×' + (state.streak + 1);
    el.multiplierChip.classList.toggle('is-hot', state.streak > 0);
    if (!shouldAnimate) return;

    el.multiplierChip.classList.remove('is-bumping');
    void el.multiplierChip.offsetWidth;
    el.multiplierChip.classList.add('is-bumping');
    window.clearTimeout(multiplierTimer);
    multiplierTimer = window.setTimeout(function () {
      el.multiplierChip.classList.remove('is-bumping');
    }, 460);
  }

  function updateScoreDisplay(target, instant) {
    if (scoreFrame) {
      cancelAnimationFrame(scoreFrame);
      scoreFrame = 0;
    }

    const rendered = Number(el.scoreValue.textContent.replace(/[^0-9]/g, ''));
    const from = Number.isFinite(rendered) ? rendered : 0;

    if (instant || prefersReducedMotion()) {
      el.scoreValue.textContent = String(target).padStart(4, '0');
      return;
    }

    const started = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - started) / 520);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(from + (target - from) * eased);
      el.scoreValue.textContent = String(value).padStart(4, '0');
      if (progress < 1) {
        scoreFrame = window.requestAnimationFrame(tick);
      } else {
        scoreFrame = 0;
      }
    }
    scoreFrame = window.requestAnimationFrame(tick);
  }

  function renderProgress() {
    const fragment = document.createDocumentFragment();
    const completed = state.phase === 'solved' ? state.roundIndex + 1 : state.roundIndex;

    for (let i = 0; i < ROUND_COUNT; i += 1) {
      const node = document.createElement('span');
      node.className = 'progress-node';
      if (i < completed) node.classList.add('is-done');
      if (state.phase === 'playing' && i === state.roundIndex) node.classList.add('is-active');
      node.textContent = i < completed ? '✓' : String(i + 1);
      fragment.appendChild(node);

      if (i < ROUND_COUNT - 1) {
        const rod = document.createElement('span');
        rod.className = 'progress-rod';
        if (i < completed) rod.classList.add('is-done');
        fragment.appendChild(rod);
      }
    }

    el.progressTrack.replaceChildren(fragment);
  }

  function shakeInput() {
    el.bridgeWrap.classList.remove('is-shaking');
    void el.bridgeWrap.offsetWidth;
    el.bridgeWrap.classList.add('is-shaking');
    window.setTimeout(function () {
      el.bridgeWrap.classList.remove('is-shaking');
    }, 450);
  }

  function handleGuessInput() {
    if (el.feedback.classList.contains('is-wrong')) {
      el.feedback.textContent = '';
      el.feedback.className = 'feedback';
    }
    el.guessInput.removeAttribute('aria-invalid');
    el.bridgeWrap.classList.remove('is-shaking');
  }

  function submitGuess(event) {
    event.preventDefault();
    if (!state.chain || state.phase !== 'playing') return;

    const raw = el.guessInput.value;
    const guess = normalize(raw);

    if (!guess) {
      el.feedback.className = 'feedback is-wrong';
      el.feedback.textContent = 'Give the chain a word first.';
      el.guessInput.setAttribute('aria-invalid', 'true');
      shakeInput();
      el.guessInput.focus({ preventScroll: true });
      return;
    }

    const puzzle = getPuzzle();
    const key = puzzle.left.toLowerCase() + '|' + puzzle.right.toLowerCase();
    const alternatives = ALTERNATIVES[key] || [];
    const candidates = [puzzle.answer].concat(alternatives);
    const matched = candidates.find(function (candidate) {
      return normalize(candidate) === guess;
    });

    if (matched) {
      solveRound(matched.toUpperCase(), false);
    } else {
      wrongGuess();
    }
  }

  function wrongGuess() {
    const lostStreak = state.streak > 0;
    state.misses += 1;
    state.roundWrongs += 1;
    state.streak = 0;

    const messages = [
      'That link does not hold. Try another word.',
      'Not the missing link. Give it another go.',
      'The chain disagrees. Try a different word.',
      'Almost a chain. Not quite this one.'
    ];

    el.feedback.className = 'feedback is-wrong';
    el.feedback.textContent = lostStreak
      ? 'The multiplier is back to ×1. Try another link.'
      : messages[state.misses % messages.length];
    el.guessInput.setAttribute('aria-invalid', 'true');
    shakeInput();
    updateMultiplier(lostStreak);
    sound.play('wrong');

    window.setTimeout(function () {
      if (state.phase === 'playing') el.guessInput.focus({ preventScroll: true });
    }, 170);
  }

  function useHint() {
    if (!state.chain || state.phase !== 'playing' || state.roundHintUsed) return;

    state.roundHintUsed = true;
    state.hints += 1;
    const lostStreak = state.streak > 0;
    state.streak = 0;

    const puzzle = getPuzzle();
    el.hintLine.textContent = 'Starts with ' + puzzle.answer.charAt(0) + ' · ' + puzzle.answer.length + ' letters. A hinted link scores 50.';
    el.guessInput.placeholder = puzzle.answer.charAt(0) + '·'.repeat(puzzle.answer.length - 1);
    el.hintBtn.disabled = true;
    el.hintBtn.textContent = 'Hint used';
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    updateMultiplier(lostStreak);
    sound.play('hint');
    el.guessInput.focus({ preventScroll: true });
  }

  function revealAnswer() {
    if (!state.chain || state.phase !== 'playing') return;
    solveRound(getPuzzle().answer, true);
  }

  function solveRound(word, revealed) {
    if (!state.chain || state.phase !== 'playing') return;

    const puzzle = getPuzzle();
    const hinted = state.roundHintUsed;
    const tainted = state.roundWrongs > 0;
    const usedMultiplier = state.streak + 1;
    let points = 0;

    state.phase = 'solved';

    if (revealed) {
      state.reveals += 1;
      state.streak = 0;
    } else if (hinted) {
      points = 50;
      state.streak = 0;
    } else {
      points = 100 * usedMultiplier;
      if (tainted) {
        state.streak = 0;
      } else {
        state.streak += 1;
      }
    }

    if (!revealed && !hinted && !tainted) state.cleanLinks += 1;
    state.score += points;
    state.answers.push(word);

    if (state.chainWords.length === 0) state.chainWords.push(puzzle.left);
    state.chainWords.push(word);
    state.chainWords.push(puzzle.right);

    el.guessInput.value = word;
    el.guessInput.readOnly = true;
    el.guessInput.removeAttribute('aria-invalid');
    el.guessInput.blur();
    el.puzzleCard.classList.add('is-solved');
    el.phrases.hidden = false;
    el.leftPhrase.textContent = (puzzle.left + ' + ' + word).toLowerCase();
    el.rightPhrase.textContent = (word + ' + ' + puzzle.right).toLowerCase();
    el.hintLine.textContent = '';
    el.playActions.hidden = true;
    el.nextActions.hidden = false;
    el.revealWrap.hidden = true;
    el.feedback.className = 'feedback is-good';

    if (revealed) {
      el.feedback.textContent = 'The link was ' + word + '. No points this time.';
    } else if (hinted) {
      el.feedback.textContent = 'Hinted link. +' + points + ' points.';
    } else if (tainted) {
      el.feedback.textContent = 'The chain holds. +' + points + ' points.';
    } else if (word !== puzzle.answer) {
      el.feedback.textContent = 'A different link, but it holds. +' + points + ' points.';
    } else {
      el.feedback.textContent = 'Clean link. +' + points + ' points.';
    }

    updateScoreDisplay(state.score, false);
    updateMultiplier(true);
    renderProgress();
    if (points > 0) showPointsFloat('+' + points);
    sound.play(revealed ? 'reveal' : 'correct', state.streak);

    window.setTimeout(function () {
      if (state.phase === 'solved') el.nextBtn.focus({ preventScroll: true });
    }, 420);
  }

  function showPointsFloat(text) {
    const oldFloat = el.bridgeWrap.querySelector('.points-float');
    if (oldFloat) oldFloat.remove();
    const float = document.createElement('span');
    float.className = 'points-float';
    float.setAttribute('aria-hidden', 'true');
    float.textContent = text;
    el.bridgeWrap.appendChild(float);
    window.setTimeout(function () { float.remove(); }, 1150);
  }

  function goNext() {
    if (!state.chain || state.phase !== 'solved') return;
    if (state.roundIndex < ROUND_COUNT - 1) {
      state.roundIndex += 1;
      renderRound();
      focusInputSoon();
    } else {
      finishGame();
    }
  }

  function fillFinalChain() {
    el.finalChain.replaceChildren();
    const fragment = document.createDocumentFragment();

    state.chainWords.forEach(function (word, index) {
      if (index > 0) {
        const connector = document.createElement('span');
        connector.className = 'chain-connector';
        connector.setAttribute('aria-hidden', 'true');
        fragment.appendChild(connector);
      }
      const node = document.createElement('span');
      node.className = 'chain-word' + (index % 2 === 1 ? ' is-bridge' : '');
      node.textContent = word;
      fragment.appendChild(node);
    });

    el.finalChain.appendChild(fragment);
    el.chainCount.textContent = state.chainWords.length + ' WORDS';
  }

  function finishGame() {
    state.phase = 'result';
    const previousBest = readBest();
    const isNewBest = state.score > previousBest;
    const best = Math.max(previousBest, state.score);
    const assists = state.hints + state.reveals;
    const perfect = state.cleanLinks === 6;

    if (isNewBest) store.set(BEST_KEY, String(state.score));

    let title;
    let subtitle;
    let badge;

    if (perfect) {
      title = 'A <em>perfect</em> chain.';
      subtitle = 'Six clean links. Not a wobble in sight.';
      badge = 'PERFECT CHAIN';
    } else if (isNewBest && state.score > 0) {
      title = 'A chain worth <em>keeping</em>.';
      subtitle = 'Every link held, and that is a new personal best.';
      badge = 'NEW PERSONAL BEST';
    } else if (state.score >= 1000) {
      title = 'That chain <em>held</em>.';
      subtitle = 'A few helping hands, but every link landed.';
      badge = 'CHAIN COMPLETE';
    } else if (state.score > 0) {
      title = 'The chain is <em>complete</em>.';
      subtitle = 'Some links needed a nudge. The chain still holds.';
      badge = 'CHAIN COMPLETE';
    } else {
      title = 'A chain, <em>nonetheless</em>.';
      subtitle = 'No points this time, but every link is in place.';
      badge = 'CHAIN COMPLETE';
    }

    el.resultTitle.innerHTML = title;
    el.resultSubtitle.textContent = subtitle;
    el.resultBadge.textContent = badge;
    el.cleanStat.textContent = state.cleanLinks + '/6';
    el.hintStat.textContent = String(assists);
    el.bestStat.textContent = formatPoints(best);
    el.finalScore.textContent = '0';
    fillFinalChain();
    showScreen('result');
    animateFinalScore(state.score);
    sound.play('complete');

    window.setTimeout(function () {
      launchConfetti(perfect || state.score >= 1500);
    }, 280);

    window.setTimeout(function () {
      if (currentScreen === 'result') el.againBtn.focus({ preventScroll: true });
    }, 760);
  }

  function animateFinalScore(target) {
    if (finalFrame) cancelAnimationFrame(finalFrame);
    finalFrame = 0;

    if (prefersReducedMotion() || target === 0) {
      el.finalScore.textContent = formatPoints(target);
      return;
    }

    const started = performance.now();
    const duration = 1050;

    function tick(now) {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.finalScore.textContent = formatPoints(Math.round(target * eased));
      if (progress < 1) {
        finalFrame = window.requestAnimationFrame(tick);
      } else {
        finalFrame = 0;
        el.finalScore.textContent = formatPoints(target);
      }
    }

    finalFrame = window.requestAnimationFrame(tick);
  }

  function launchConfetti(strong) {
    if (prefersReducedMotion()) return;

    const colors = ['#f1542a', '#17140f', '#2f674f', '#d9ae62', '#fbf7ee'];
    const count = strong ? 68 : 44;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      piece.style.setProperty('--size', (5 + Math.random() * 7).toFixed(1) + 'px');
      piece.style.setProperty('--color', colors[i % colors.length]);
      piece.style.setProperty('--drift', ((Math.random() * 2 - 1) * 160).toFixed(0) + 'px');
      piece.style.setProperty('--spin', (360 + Math.random() * 1080).toFixed(0) + 'deg');
      piece.style.setProperty('--duration', (2.4 + Math.random() * 1.9).toFixed(2) + 's');
      piece.style.setProperty('--delay', (Math.random() * 0.5).toFixed(2) + 's');
      piece.style.borderRadius = Math.random() > 0.62 ? '50%' : '1px';
      fragment.appendChild(piece);
    }

    document.body.appendChild(fragment);
    window.setTimeout(clearConfetti, 5200);
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.classList.remove('is-visible');
    }, 2600);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {}
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-1200px';
      helper.style.left = '-1200px';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      helper.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function copyResult() {
    if (!state.chain || state.phase !== 'result') return;

    const assists = state.hints + state.reveals;
    const lines = [];
    lines.push('CHAINWORD — ' + formatPoints(state.score) + ' pts');
    lines.push(state.cleanLinks + '/6 clean links · ' + assists + (assists === 1 ? ' assist' : ' assists'));
    lines.push(state.chainWords.join(' · '));
    const text = lines.join(String.fromCharCode(10));

    copyText(text).then(function (ok) {
      showToast(ok ? 'Result copied to the clipboard.' : 'Copy failed. Your chain is still above.');
    });
  }

  const sound = (() => {
    let context = null;

    function ensure() {
      if (soundMuted) return null;
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        if (!context) context = new AudioCtor();
        if (context.state === 'suspended') {
          context.resume().catch(function () {});
        }
        return context;
      } catch (error) {
        return null;
      }
    }

    function tone(ctx, frequency, delay, duration, volume, type, endFrequency) {
      try {
        const start = ctx.currentTime + delay;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = type || 'sine';
        oscillator.frequency.setValueAtTime(frequency, start);
        if (endFrequency) {
          oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
        }
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume || 0.03, start + 0.016);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.04);
      } catch (error) {}
    }

    return {
      play: function (name, level) {
        const ctx = ensure();
        if (!ctx) return;

        if (name === 'correct') {
          const energy = Math.min(level || 1, 3);
          tone(ctx, 523.25, 0, 0.13, 0.026);
          tone(ctx, 659.25, 0.075, 0.14, 0.024);
          tone(ctx, 783.99, 0.15, 0.2, 0.023);
          if (energy >= 2) tone(ctx, 1046.5, 0.24, 0.2, 0.016);
        } else if (name === 'wrong') {
          tone(ctx, 155.56, 0, 0.16, 0.022, 'triangle', 116.54);
          tone(ctx, 103.83, 0.075, 0.2, 0.018, 'triangle', 82.41);
        } else if (name === 'hint') {
          tone(ctx, 587.33, 0, 0.12, 0.018);
          tone(ctx, 880, 0.1, 0.18, 0.014);
        } else if (name === 'reveal') {
          tone(ctx, 392, 0, 0.16, 0.018);
          tone(ctx, 329.63, 0.12, 0.22, 0.016);
          tone(ctx, 261.63, 0.25, 0.3, 0.013);
        } else if (name === 'complete') {
          tone(ctx, 523.25, 0, 0.24, 0.026);
          tone(ctx, 659.25, 0.11, 0.26, 0.023);
          tone(ctx, 783.99, 0.22, 0.28, 0.021);
          tone(ctx, 1046.5, 0.33, 0.55, 0.022);
          tone(ctx, 1318.51, 0.45, 0.48, 0.012);
        } else if (name === 'on') {
          tone(ctx, 659.25, 0, 0.1, 0.018);
          tone(ctx, 987.77, 0.08, 0.16, 0.014);
        }
      }
    };
  })();

  function applySoundState() {
    el.soundBtn.classList.toggle('is-muted', soundMuted);
    el.soundBtn.setAttribute('aria-pressed', soundMuted ? 'false' : 'true');
    el.soundBtn.setAttribute('aria-label', soundMuted ? 'Unmute sound' : 'Mute sound');
  }

  function toggleSound() {
    soundMuted = !soundMuted;
    store.set(SOUND_KEY, soundMuted ? 'off' : 'on');
    applySoundState();
    if (!soundMuted) sound.play('on');
  }

  function openRules() {
    if (el.rulesDialog.open) return;
    if (currentScreen === 'home') {
      el.dialogPlayBtn.innerHTML = `Start linking <span class='button-arrow' aria-hidden='true'>→</span>`;
    } else if (currentScreen === 'game') {
      el.dialogPlayBtn.textContent = 'Back to the chain';
    } else {
      el.dialogPlayBtn.textContent = 'Close';
    }
    el.rulesDialog.showModal();
  }

  function openQuit() {
    if (currentScreen !== 'game' || el.quitDialog.open) return;
    el.quitDialog.showModal();
  }

  function closeDialogs() {
    [el.rulesDialog, el.quitDialog].forEach(function (dialog) {
      if (dialog.open) dialog.close();
    });
  }

  function focusGameAfterDialog() {
    window.setTimeout(function () {
      if (currentScreen !== 'game' || document.querySelector('dialog[open]')) return;
      if (state.phase === 'playing') {
        el.guessInput.focus({ preventScroll: true });
      } else if (state.phase === 'solved') {
        el.nextBtn.focus({ preventScroll: true });
      }
    }, 80);
  }

  function handleDialogPlay() {
    const startNow = currentScreen === 'home';
    if (el.rulesDialog.open) el.rulesDialog.close();
    if (startNow) {
      startGame();
    } else {
      focusGameAfterDialog();
    }
  }

  function handleBrandClick() {
    if (currentScreen === 'game') {
      openQuit();
    } else if (currentScreen === 'result') {
      showHome();
    }
  }

  function handleGlobalKeydown(event) {
    if (event.key !== 'Escape') return;
    if (currentScreen !== 'game') return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    openRules();
  }

  function bindDialogBackdrop(dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function bindEvents() {
    el.playBtn.addEventListener('click', startGame);
    el.againBtn.addEventListener('click', startGame);
    el.homeBtn.addEventListener('click', showHome);
    el.homeHelpBtn.addEventListener('click', openRules);
    el.helpBtn.addEventListener('click', openRules);
    el.soundBtn.addEventListener('click', toggleSound);
    el.brandBtn.addEventListener('click', handleBrandClick);
    el.guessForm.addEventListener('submit', submitGuess);
    el.guessInput.addEventListener('input', handleGuessInput);
    el.hintBtn.addEventListener('click', useHint);
    el.revealBtn.addEventListener('click', revealAnswer);
    el.nextBtn.addEventListener('click', goNext);
    el.copyBtn.addEventListener('click', copyResult);
    el.quitBtn.addEventListener('click', openQuit);
    el.keepPlayingBtn.addEventListener('click', function () {
      if (el.quitDialog.open) el.quitDialog.close();
      focusGameAfterDialog();
    });
    el.leaveChainBtn.addEventListener('click', function () {
      if (el.quitDialog.open) el.quitDialog.close();
      showHome();
    });
    el.closeRulesBtn.addEventListener('click', function () {
      if (el.rulesDialog.open) el.rulesDialog.close();
      focusGameAfterDialog();
    });
    el.dialogPlayBtn.addEventListener('click', handleDialogPlay);
    bindDialogBackdrop(el.rulesDialog);
    bindDialogBackdrop(el.quitDialog);
    document.addEventListener('keydown', handleGlobalKeydown);
  }

  function init() {
    refreshBest();
    applySoundState();
    el.phrases.removeAttribute('aria-live');
    el.scoreValue.textContent = '0000';
    document.body.dataset.screen = 'home';
    bindEvents();
  }

  init();
})();
