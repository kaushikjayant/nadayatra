/* Dock player: starts muted (browsers only allow muted autoplay), queues all three songs, loops.
   The queue is our own list of video IDs, so each button always plays exactly the song it names.
   Unmute: the big button, or the M key. */
(function () {
  const L = window.NY;
  const IDS = ['2YXAHXmHIa0', 'F_oEzKsHDZM', 'CIBJUoaF77k']; // hushed Udaan, full throttle, bhajan
  let player, idx = 0, ready = false, muted = true;
  const dock = document.getElementById('dock'), btn = document.getElementById('unmute');
  const ico = btn.querySelector('.ico'), lbl = btn.querySelector('.lbl'), now = document.getElementById('now');

  function paint() {
    dock.classList.toggle('muted', muted);
    ico.textContent = muted ? '\uD83D\uDD07' : '\uD83D\uDD0A';
    lbl.textContent = muted ? L.unmute : L.mute;
    now.textContent = L.tr[idx] || '';
  }
  function apply() { if (!ready) return; if (muted) player.mute(); else { player.unMute(); player.setVolume(80); } }
  function go(i) {
    idx = (i + IDS.length) % IDS.length; lastLine = -1; veil.classList.remove('show');
    if (ready) { player.loadVideoById(IDS[idx]); apply(); }
    paint();
  }
  function toggle() {
    muted = !muted; apply();
    if (ready && !muted) player.playVideo();
    paint();
  }
  window.NYPlay = function (i) { muted = false; go(i); dock.classList.add('open'); };
  window.NYNow = () => ready && player.getVideoData ? player.getVideoData().video_id : null;
  btn.addEventListener('click', toggle);
  document.getElementById('prev').addEventListener('click', () => go(idx - 1));
  document.getElementById('next').addEventListener('click', () => go(idx + 1));
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() !== 'm' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target && e.target.tagName;
    if (t === 'INPUT' && e.target.type !== 'range' || t === 'TEXTAREA') return;
    e.preventDefault(); toggle();
  });


  /* Lyric veil: lines drift in and out over the page while a song plays.
     No timestamps exist, so lines are paced evenly across the song's real length (a gentle drift, not karaoke). */
  const veil = document.getElementById('veil'), vline = document.getElementById('veil-line'), lt = document.getElementById('lyrtoggle');
  const SONGKEY = ['udaan', 'udaan', 'nana'];            // hushed, full throttle, bhajan
  let lyrOn = true, lastLine = -1;
  function linesFor(i) {
    const out = []; (L.LYR[SONGKEY[i]] || []).forEach(st => st.forEach(l => { if (out[out.length - 1] !== l || SONGKEY[i] === 'nana') out.push(l); }));
    return out;
  }
  function tick() {
    if (!ready || !lyrOn || muted && false) return;
    let st = -1; try { st = player.getPlayerState(); } catch (e) {}
    if (st !== 1) { veil.classList.remove('show'); return; }
    const dur = player.getDuration(), cur = player.getCurrentTime(), ls = linesFor(idx);
    if (!dur || !ls.length) return;
    const lead = Math.min(6, dur * .03), span = dur - lead - 6;       // skip the instrumental intro and outro
    const k = Math.floor(((cur - lead) / span) * ls.length);
    if (k < 0 || k >= ls.length) { veil.classList.remove('show'); lastLine = -1; return; }
    if (k !== lastLine) {
      lastLine = k; veil.classList.remove('show');
      setTimeout(() => {
        vline.textContent = '';
        ls[k].split(' ').forEach((w, n) => {
          const s = document.createElement('span'); s.className = 'w'; s.textContent = w; s.style.setProperty('--i', n);
          vline.appendChild(s); vline.appendChild(document.createTextNode(' '));
        });
        veil.classList.add('show');
      }, 700);
    }
  }
  setInterval(tick, 500);
  lt.addEventListener('click', () => {
    lyrOn = !lyrOn; lt.classList.toggle('on', lyrOn); lt.setAttribute('aria-pressed', lyrOn);
    lt.title = lyrOn ? L.lyrOn : L.lyrOff; if (!lyrOn) veil.classList.remove('show'); lastLine = -1;
  });

  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('yt', {
      width: '100%', height: '100%', videoId: IDS[idx],
      playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, controls: 1, modestbranding: 1 },
      events: {
        onReady: e => { ready = true; apply(); e.target.playVideo(); if (idx !== IDS.indexOf(e.target.getVideoData().video_id)) go(idx); paint(); },
        onStateChange: e => {
          if (e.data === YT.PlayerState.PLAYING) { apply(); paint(); }
          if (e.data === YT.PlayerState.ENDED) go(idx + 1);      // queue: next song, loops after the last
        }
      }
    });
  };
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
  paint();
})();
