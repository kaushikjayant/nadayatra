// Real platform links, taken from each YouTube video description.
// Where a description had a "[LINK]" placeholder, a search link is used instead.
const enc = encodeURIComponent;
const SONGS = {
  CIBJUoaF77k: {
    spotify: 'https://social.tunecore.com/linkShare?linkid=kPsGdILI0BuJH1zllgNofA',
    apple: 'https://music.apple.com/us/album/kaise-mile-shanti-van-mein/6833503866',
    ytm: 'https://music.youtube.com/watch?v=3BHEMmHBTVQ',
    amazon: 'https://music.amazon.com/albums/B0HR9K9X6Q',
    more: 'https://social.tunecore.com/linkShare?linkid=kPsGdILI0BuJH1zllgNofA'
  },
  F_oEzKsHDZM: {
    spotify: 'https://open.spotify.com/track/66Pxz2jC8FMEX3iOt36QcA',
    apple: 'https://music.apple.com/us/album/udaan-full-throttle/6836322901?i=6836322907',
    ytm: 'https://music.youtube.com/watch?v=_PxtMRIJAqo',
    amazon: 'https://music.amazon.com/albums/B0HRTHQ4S2?trackAsin=B0HS3MSY6F&do=play'
  },
  '2YXAHXmHIa0': {
    spotify: 'https://open.spotify.com/track/3tBfOMcPcjL8ZWbbV54MiB',
    apple: 'https://music.apple.com/search?term=' + enc('Udaan Nadayatra'),
    ytm: 'https://music.youtube.com/watch?v=P2mB4uzcIAQ',
    amazon: 'https://music.amazon.co.uk/artists/B0HR9XR29D/n%C4%81day%C4%81tr%C4%81'
  }
};

function play(id, auto) {
  // Rebuild the iframe: reliable video switching, and it keeps the click gesture for autoplay.
  const f = document.createElement('iframe');
  f.id = 'player';
  f.title = 'Nādayātrā player';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  f.src = 'https://www.youtube.com/embed/' + id + '?rel=0&playsinline=1' + (auto ? '&autoplay=1' : '');
  document.querySelector('.frame').replaceChildren(f);
}
play('CIBJUoaF77k', false);

document.querySelectorAll('.song').forEach(s => {
  const id = s.dataset.yt, d = SONGS[id], box = s.querySelector('.links');
  const add = (label, url, cls) => {
    const a = document.createElement('a');
    a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
    if (cls) a.className = cls;
    box.appendChild(a);
  };
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'playbtn';
  btn.dataset.en = '▶ Play here'; btn.dataset.hi = '▶ यहीं सुनें'; btn.textContent = btn.dataset.en;
  btn.addEventListener('click', () => {
    play(id, true);
    document.getElementById('listen').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  box.appendChild(btn);
  add('YouTube', 'https://www.youtube.com/watch?v=' + id, 'yt');
  add('YouTube Music', d.ytm);
  add('Spotify', d.spotify);
  add('Amazon Music', d.amazon);
  add('Apple Music', d.apple);
  if (d.more) add('JioSaavn & more', d.more);
});

// Language toggle: English <-> Hindi
let hi = false;
document.getElementById('lang').addEventListener('click', () => {
  hi = !hi;
  document.documentElement.lang = hi ? 'hi' : 'en';
  document.querySelectorAll('[data-en]').forEach(e => e.textContent = hi ? e.dataset.hi : e.dataset.en);
});

// Floating notes / stars
const c = document.getElementById('sky'), x = c.getContext('2d');
let W, H, P = [];
function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
addEventListener('resize', size); size();
const glyphs = ['♪', '♫', '♩', '✦', '·', 'ॐ'];
for (let i = 0; i < 40; i++) P.push({ x: Math.random() * W, y: Math.random() * H, s: 10 + Math.random() * 22, v: .2 + Math.random() * .6, g: glyphs[i % glyphs.length], a: .1 + Math.random() * .3 });
(function draw() {
  x.clearRect(0, 0, W, H);
  P.forEach(p => {
    x.globalAlpha = p.a; x.fillStyle = '#f2b84b'; x.font = p.s + 'px serif';
    x.fillText(p.g, p.x + Math.sin(p.y / 60) * 12, p.y);
    p.y -= p.v; if (p.y < -30) { p.y = H + 30; p.x = Math.random() * W; }
  });
  requestAnimationFrame(draw);
})();

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .1 });
document.querySelectorAll('.song,.card,.shot,.frame').forEach(e => { e.classList.add('rv'); io.observe(e); });
