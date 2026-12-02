/* Dock player: starts muted (browsers only allow muted autoplay), queues all three songs, loops.
   Unmute: the big button, or the M key. */
(function () {
  const L = window.NY;
  const IDS = ['2YXAHXmHIa0', 'F_oEzKsHDZM', 'CIBJUoaF77k']; // hushed Udaan, full throttle, bhajan
  let player, idx = 0, ready = false, wantSound = false, muted = true;  // we track mute ourselves: isMuted() lags
  const dock = document.getElementById('dock'), btn = document.getElementById('unmute');
  const ico = btn.querySelector('.ico'), lbl = btn.querySelector('.lbl'), now = document.getElementById('now');

  function paint() {
    dock.classList.toggle('muted', muted);
    ico.textContent = muted ? '\uD83D\uDD07' : '\uD83D\uDD0A';
    lbl.textContent = muted ? L.unmute : L.mute;
    now.textContent = L.tr[idx] || '';
  }
  function apply() { if (muted) player.mute(); else { player.unMute(); player.setVolume(80); } }
  function toggle() {
    if (!ready) { wantSound = !wantSound; muted = !wantSound; paint(); return; }
    muted = !muted; apply(); if (!muted) player.playVideo(); paint();
  }
  window.NYPlay = function (i) {          // used by the "Play here" buttons
    idx = i; muted = false;
    if (!ready) { wantSound = true; paint(); return; }
    player.playVideoAt(i); apply(); paint();
    dock.classList.add('open');
  };
  btn.addEventListener('click', toggle);
  document.getElementById('prev').addEventListener('click', () => ready && player.previousVideo());
  document.getElementById('next').addEventListener('click', () => ready && player.nextVideo());
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() !== 'm' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target && e.target.tagName;
    if (t === 'INPUT' && e.target.type !== 'range' || t === 'TEXTAREA') return;
    e.preventDefault(); toggle();
  });

  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('yt', {
      width: '100%', height: '100%',
      playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, controls: 1, modestbranding: 1,
                    playlist: IDS.slice(1).join(','), loop: 1 },
      videoId: IDS[0],
      events: {
        onReady: e => {
          ready = true; e.target.mute(); e.target.playVideo();
          if (wantSound) muted = false;
          apply();
          paint();
        },
        onStateChange: e => {
          if (e.data === YT.PlayerState.PLAYING) { idx = player.getPlaylistIndex(); apply(); paint(); }
          // browsers can block muted autoplay in background tabs; try again when it stalls
          if (e.data === YT.PlayerState.UNSTARTED || e.data === YT.PlayerState.CUED) setTimeout(() => ready && player.playVideo(), 600);
        }
      }
    });
  };
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
  paint();
})();
