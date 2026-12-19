// Optimized YouTube fade-in loader
(() => {
	'use strict';

	const FADE_SELECTOR = [
		'#home-page-skeleton',
		'ytd-thumbnail.ytd-rich-grid-media',
		'#progress.ytd-thumbnail-overlay-resume-playback-renderer',
		'.yt-core-image--fill-parent-width',
		'#details.ytd-rich-grid-media',
		'.thumbnail-overlay-badge-shape.ytd-thumbnail-overlay-time-status-renderer',
		'ytd-thumbnail-overlay-resume-playback-renderer',
	].join(', ');

	// Respect reduced-motion and browsers without IntersectionObserver:
	// leave the page visible instead of hiding elements that would never fade in.
	const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	if (reduceMotion || !('IntersectionObserver' in window)) return;

	const observed = new WeakSet();

	const observer = new IntersectionObserver(
		(entries, obs) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const el = entry.target;
				observed.delete(el);
				obs.unobserve(el);
				// Add the class next frame so newly inserted elements still transition.
				requestAnimationFrame(() => el.classList.add('yts-visible'));
			}
		},
		{
			root: null,
			rootMargin: '0px 0px 200px 0px',
			threshold: 0.01,
		}
	);

	function observeElement(el) {
		if (observed.has(el) || el.classList.contains('yts-visible')) return;
		observed.add(el);
		observer.observe(el);
	}

	function scan(root = document) {
		if (root.nodeType === Node.ELEMENT_NODE && root.matches(FADE_SELECTOR)) {
			observeElement(root);
		}
		root.querySelectorAll?.(FADE_SELECTOR).forEach(observeElement);
	}

	// Only enable the hiding CSS once the reveal logic is ready.
	document.documentElement.classList.add('yts-enhanced');

	const queued = new Set();
	let flushTimer = 0;

	function flushQueue() {
		flushTimer = 0;
		for (const node of queued) scan(node);
		queued.clear();
	}

	function queueNode(node) {
		if (node.nodeType !== Node.ELEMENT_NODE) return;
		queued.add(node);
		if (flushTimer) return;
		flushTimer = setTimeout(flushQueue, 100);
	}

	function start() {
		scan();

		const mutationObserver = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) queueNode(node);
			}
		});

		mutationObserver.observe(document.body || document.documentElement, {
			childList: true,
			subtree: true,
		});

		document.addEventListener('yt-navigate-finish', () => scan());
		window.addEventListener('popstate', () => scan());
	}

	if (document.body) start();
	else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
