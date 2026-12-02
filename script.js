/* Links come from each YouTube video description.
   Amazon Music for the hushed Udaan is the artist page: its description still had a placeholder. */
const SONGS = {
  nana: {
    yt: 'CIBJUoaF77k',
    ytm: 'https://music.youtube.com/watch?v=3BHEMmHBTVQ',
    spotify: 'https://social.tunecore.com/linkShare?linkid=kPsGdILI0BuJH1zllgNofA',
    amazon: 'https://music.amazon.com/albums/B0HR9K9X6Q',
    apple: 'https://music.apple.com/us/album/kaise-mile-shanti-van-mein/6833503866'
  },
  hush: {
    yt: '2YXAHXmHIa0',
    ytm: 'https://music.youtube.com/watch?v=P2mB4uzcIAQ',
    spotify: 'https://open.spotify.com/track/3tBfOMcPcjL8ZWbbV54MiB',
    amazon: 'https://music.amazon.co.uk/artists/B0HR9XR29D/n%C4%81day%C4%81tr%C4%81',
    apple: 'https://music.apple.com/us/album/udaan/6835326348?i=6835326349'
  },
  loud: {
    yt: 'F_oEzKsHDZM',
    ytm: 'https://music.youtube.com/watch?v=_PxtMRIJAqo',
    spotify: 'https://open.spotify.com/track/66Pxz2jC8FMEX3iOt36QcA',
    amazon: 'https://music.amazon.com/albums/B0HRTHQ4S2?trackAsin=B0HS3MSY6F&do=play',
    apple: 'https://music.apple.com/us/album/udaan-full-throttle/6836322901?i=6836322907'
  }
};
const L = window.NY;

function buildActions(box, key, host) {
  const d = SONGS[key];
  box.textContent = '';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'playbtn'; b.textContent = L.play;
  b.addEventListener('click', () => play(host, d.yt));
  box.appendChild(b);
  [['YouTube', 'https://www.youtube.com/watch?v=' + d.yt], ['YouTube Music', d.ytm],
   ['Spotify', d.spotify], ['Amazon Music', d.amazon], ['Apple Music', d.apple]].forEach(([n, u]) => {
    const a = document.createElement('a');
    a.href = u; a.textContent = n; a.target = '_blank'; a.rel = 'noopener';
    box.appendChild(a);
  });
}

/* Inline player: built fresh inside the click, so autoplay is permitted and the video can switch. */
function play(host, id) {
  document.querySelectorAll('.player').forEach(p => p.remove());
  const wrap = document.createElement('div');
  wrap.className = 'player';
  const f = document.createElement('iframe');
  f.title = 'Nādayātrā';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
  wrap.appendChild(f);
  host.querySelector('.actions').after(wrap);
}

const nana = document.querySelector('.nana'), ud = document.querySelector('.udaan');
buildActions(nana.querySelector('.actions'), 'nana', nana);

/* Udaan dial */
const slider = document.getElementById('slider'), poles = ud.querySelectorAll('.pole');
const vt = document.getElementById('vt'), vp = document.getElementById('vp');
const bgA = ud.querySelector('.bleed.a'), bgB = ud.querySelector('.bleed.b');
function setVersion(v) {
  const loud = v === 'loud';
  slider.value = loud ? 1 : 0;
  poles.forEach(p => p.classList.toggle('on', p.dataset.v === v));
  bgA.classList.toggle('on', !loud); bgB.classList.toggle('on', loud);
  vt.classList.add('fade'); vp.classList.add('fade');
  setTimeout(() => { vt.textContent = L[v].t; vp.textContent = L[v].p; vt.classList.remove('fade'); vp.classList.remove('fade'); }, 400);
  ud.querySelectorAll('.player').forEach(p => p.remove());
  buildActions(ud.querySelector('.actions'), v, ud);
}
slider.addEventListener('input', () => setVersion(slider.value === '1' ? 'loud' : 'hush'));
poles.forEach(p => p.addEventListener('click', () => setVersion(p.dataset.v)));
buildActions(ud.querySelector('.actions'), 'hush', ud);

/* Reveal on scroll; the questions arrive one by one, out of the blur */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .25 });
document.querySelectorAll('.rv,.q').forEach(e => io.observe(e));
