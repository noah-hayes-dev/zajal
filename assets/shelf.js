/* The shelf's own worker, scoped to the library so the tool's cache never fills
   with book pages. Audio is never cached: it is streamed from where it lives. */
(function () {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  navigator.serviceWorker.register('/zajal/library/sw.js', { scope: '/zajal/library/' }).catch(function () {});
})();
