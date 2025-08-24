(function () {
	'use strict';

	const confettiButton = document.getElementById('confettiButton');
	const daysEl = document.getElementById('days');
	const hoursEl = document.getElementById('hours');
	const minutesEl = document.getElementById('minutes');
	const secondsEl = document.getElementById('seconds');
	const messageEl = document.getElementById('countdownMessage');

	// Target: 25 Aug 2025 00:00 IST (+05:30)
	const targetDate = new Date('2025-08-25T00:00:00+05:30');
	let countdownInterval = null;
	let hasCelebrated = false;

	function formatTimePart(value) {
		return String(Math.max(0, value)).padStart(2, '0');
	}

	function updateCountdown() {
		const now = new Date();
		const diffMs = targetDate.getTime() - now.getTime();

		if (diffMs <= 0) {
			daysEl.textContent = '00';
			hoursEl.textContent = '00';
			minutesEl.textContent = '00';
			secondsEl.textContent = '00';

			messageEl.textContent = 'Happy 50th Birthday! 🎂✨';
			if (!hasCelebrated) {
				hasCelebrated = true;
				celebrate();
			}

			if (countdownInterval) {
				clearInterval(countdownInterval);
				countdownInterval = null;
			}
			return;
		}

		const totalSeconds = Math.floor(diffMs / 1000);
		const days = Math.floor(totalSeconds / (3600 * 24));
		const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;

		daysEl.textContent = formatTimePart(days);
		hoursEl.textContent = formatTimePart(hours);
		minutesEl.textContent = formatTimePart(minutes);
		secondsEl.textContent = formatTimePart(seconds);

		if (days === 0 && hours < 6) {
			messageEl.textContent = 'Almost there… 🎈';
		} else {
			messageEl.textContent = '';
		}
	}

	function celebrate() {
		if (typeof window.confetti !== 'function') return;

		const durationMs = 2000;
		const end = Date.now() + durationMs;

		window.confetti({
			particleCount: 120,
			spread: 70,
			origin: { x: 0.2, y: 0.3 },
			colors: ['#e5b80b', '#ffdd66', '#ffffff', '#ffd1dc']
		});
		window.confetti({
			particleCount: 120,
			spread: 70,
			origin: { x: 0.8, y: 0.3 },
			colors: ['#e5b80b', '#ffdd66', '#ffffff', '#ffd1dc']
		});

		(function frame() {
			window.confetti({
				particleCount: 16,
				startVelocity: 40,
				gravity: 0.8,
				spread: 90,
				origin: { x: Math.random() * 0.6 + 0.2, y: -0.1 },
				colors: ['#e5b80b', '#ffdd66', '#fff']
			});
			if (Date.now() < end) {
				requestAnimationFrame(frame);
			}
		})();
	}

	confettiButton?.addEventListener('click', celebrate);

	updateCountdown();
	countdownInterval = setInterval(updateCountdown, 1000);

	if (targetDate.getTime() - Date.now() <= 0) {
		messageEl.textContent = 'Happy 50th Birthday! 🎂✨';
		celebrate();
	}

	// Scroll reveal
	const observer = new IntersectionObserver((entries, obs) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				obs.unobserve(entry.target);
			}
		});
	}, { threshold: 0.15 });

	document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();