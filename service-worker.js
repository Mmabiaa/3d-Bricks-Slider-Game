const CACHE_NAME = 'moo-breaker-v1';
const APP_ASSETS = [
	'./',
	'./index.html',
	'./manifest.json',
	'./src/css/style.css',
	'./src/js/globalConfig.js',
	'./src/js/state.js',
	'./src/js/PERF.js',
	'./src/js/utils.js',
	'./src/js/3dModels.js',
	'./src/js/fruits.js',
	'./src/js/Entity.js',
	'./src/js/getTarget.js',
	'./src/js/createBurst.js',
	'./src/js/sparks.js',
	'./src/js/fx.js',
	'./src/js/hud.js',
	'./src/js/menus.js',
	'./src/js/audioManager.js',
	'./src/js/actions.js',
	'./src/assets/img/logo.png',
	'./src/assets/img/icons/icon-192.png',
	'./src/assets/img/icons/icon-512.png',
	'./src/assets/img/backgrounds/orchard.jpg',
	'./src/assets/img/backgrounds/beach.jpg',
	'./src/assets/img/backgrounds/dojo.jpg',
	'./src/assets/img/backgrounds/bg1.jpg',
	'./src/assets/img/backgrounds/bg1-mobile.jpg',
	'./src/assets/sounds/dynamic-background.mp3',
	'./src/assets/sounds/game-over.mp3',
	'./src/assets/sounds/game-start.mp3',
	'./src/assets/sounds/splash.mp3'
];

self.addEventListener('install', event => {
	event.waitUntil(
		caches.open(CACHE_NAME)
			.then(cache => cache.addAll(APP_ASSETS))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener('activate', event => {
	event.waitUntil(
		caches.keys()
			.then(keys => Promise.all(
				keys
					.filter(key => key.startsWith('moo-breaker-') && key !== CACHE_NAME)
					.map(key => caches.delete(key))
			))
			.then(() => self.clients.claim())
	);
});

self.addEventListener('fetch', event => {
	const request = event.request;
	if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

	if (request.mode === 'navigate') {
		event.respondWith(
			fetch(request).catch(() => caches.match('./index.html'))
		);
		return;
	}

	event.respondWith(
		caches.match(request).then(cached => cached || fetch(request))
	);
});
