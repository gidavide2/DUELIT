// Pont entre DUELIT et le téléphone. Chargé avant le jeu, seulement dans l'application.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';

if (Capacitor.isNativePlatform()) {
  const redirectUrl = 'lu.duelit.app://auth';
  let pending = null;
  const settle = (fn, value) => { const p = pending; pending = null; if (p) p[fn](value); };

  App.addListener('appUrlOpen', ({ url }) => {
    if (!url.startsWith(redirectUrl)) return;
    const u = new URL(url.replace(redirectUrl, 'https://duelit.invalid/'));
    const q = new URLSearchParams(u.search + '&' + u.hash.slice(1));
    const error = q.get('error_description') || q.get('error');
    if (error) settle('reject', new Error(error)); else settle('resolve', q.get('code'));
    Browser.close().catch(() => {});
  });
  // Fenêtre fermée sans se connecter : on laisse le temps au retour vers l'app d'arriver.
  Browser.addListener('browserFinished', () => { const p = pending; setTimeout(() => { if (pending === p) settle('resolve', null); }, 1500); });

  window.DuelitNative = {
    redirectUrl,
    openLogin(url) {
      settle('resolve', null);
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
        Browser.open({ url }).catch(e => settle('reject', e));
      });
    },
  };

  // Téléphone : tout reste à la verticale, sauf les jeux qui se jouent couchés.
  const phone = Math.min(screen.width, screen.height) < 600;
  let locked = null;
  const wideGame = () => {
    const doc = id => { const f = document.getElementById(id); return f && f.getClientRects().length ? f.contentDocument : null; };
    try {
      const duno = doc('dunoFrame'); if (duno && duno.querySelector('#game.on')) return true;
      for (const id of ['poolFrame', 'headFrame']) { const d = doc(id); if (d && (d.body.classList.contains('play') || d.documentElement.classList.contains('play'))) return true; }
    } catch (e) {}
    return false;
  };
  if (phone) setInterval(() => {
    const lock = !wideGame(); if (lock === locked) return; locked = lock;
    (lock ? ScreenOrientation.lock({ orientation: 'portrait' }) : ScreenOrientation.unlock()).catch(() => {});
  }, 400);

  // Bouton retour d'Android.
  App.addListener('backButton', () => {
    const active = document.querySelector('.screen.active');
    if (!active || active.id === 'home') { App.minimizeApp(); return; }
    const back = [...active.querySelectorAll('.back')].find(b => b.getClientRects().length && /retour|back|zurück|volver|zréck/i.test(b.textContent));
    if (back) back.click();
    else if (['discover', 'ideas', 'profile'].includes(active.id)) window.navigateTo('home');
    else if (window.confirm('Quitter la partie ?')) window.navigateTo('discover');
  });

  // Android ne sait pas partager depuis une page web : on passe par le partage du téléphone.
  if (Capacitor.getPlatform() === 'android') {
    const base64 = file => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(file); });
    const share = async (d = {}) => {
      try {
        const files = [];
        for (const f of d.files || []) files.push((await Filesystem.writeFile({ path: f.name, data: await base64(f), directory: Directory.Cache })).uri);
        await Share.share({ title: d.title, text: d.text, url: d.url, ...(files.length ? { files } : {}) });
      } catch (e) {
        if (/cancel/i.test((e && e.message) || '')) throw new DOMException('Partage annulé', 'AbortError');
        throw e;
      }
    };
    const equip = w => { try { for (const [k, v] of [['share', share], ['canShare', () => true]]) Object.defineProperty(w.navigator, k, { value: v, configurable: true }); } catch (e) {} };
    equip(window);
    document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') equip(e.target.contentWindow); }, true);
  }
}
