/* Groups the projects (js/projects-data.js) into categories and builds the detail drawer. */
var CATEGORIES = [
	{ key: 'ai', label: 'AI & Machine Learning',
	  blurb: 'Local-first AI: image generation, voice, model training and computer vision that run on your own PC.',
	  ids: ['txt2img', 'ai-avatar-studio', 'llm-training-studio', 'generate-3d-face-mesh', 'camera-effects', 'gguf-to-ollama'] },
	{ key: 'windows', label: 'Windows Apps',
	  blurb: 'Desktop utilities with Windows releases; many also build on Linux and macOS.',
	  ids: ['audio-capture', 'germguardian', 'network-scanner', 'x670e-e'] },
	{ key: 'thunderbird', label: 'Thunderbird Add-ons',
	  blurb: 'Free add-ons for the Mozilla Thunderbird mail app.',
	  ids: ['nehes-scam-shield', 'nehe-easy-icloud-calendar'] },
	{ key: 'applepc', label: 'Apple on PC',
	  blurb: 'Windows tools for running macOS and opening Apple disk images on a PC.',
	  ids: ['install-macos', 'dmg-converter'] },
	{ key: 'retro', label: 'Retro & Games',
	  blurb: 'Games, emulation front ends and classic-computing fun.',
	  ids: ['mame-ao', 'retro-movies', 'neon-tetris', 'frogs-and-flies'] },
	{ key: 'atari', label: 'Atari Tools',
	  blurb: 'Assemblers, disassemblers, unpackers and tokenizers for Atari 2600 and Atari ST.',
	  ids: ['atari-2600-assembler', 'atari-2600-disassembler', 'gfa-tokenizer', 'gfa-detokenizer', 'st-unpacker'] },
	{ key: 'more', label: 'Music & More', unit: 'item',
	  blurb: 'Other things I\u2019ve made that aren\u2019t code.',
	  ids: ['moon-at-the-west-window', 'the-oldest-song-we-know'] },
	{ key: 'ios', label: 'iOS Apps',
	  blurb: 'My original iPhone and iPad apps. They are no longer available on the App Store.',
	  ids: ['lord-of-the-skies', 'timeless'] }
];

var BY_ID = {};
PROJECTS.forEach(function (p) { BY_ID[p.id] = p; });
CATEGORIES.forEach(function (c) {
	c.projects = c.ids.map(function (id) { return BY_ID[id]; }).filter(Boolean);
});

/* First sentence of the description, for compact cards. */
var SHORT = { txt2img: 'Generate images from text on your own PC with two AI models, FLUX.2 Klein and SDXL. No setup.' };
function oneLiner(p, max) {
	if (SHORT[p.id]) return SHORT[p.id];
	var t = p.description.replace(/<[^>]+>/g, '');
	var m = t.match(/^.*?[.!?](\s|$)/);
	var s = m ? m[0].trim() : t;
	max = max || 140;
	if (s.length > max) s = s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
	return s;
}

function tagsHtml(tags, cls) {
	return tags.map(function (t) { return '<span class="' + (cls || 'tag') + '">' + t + '</span>'; }).join('');
}

function featuresHtml(features) {
	// Platforms goes last, so the feature lists sit side by side at the top
	return features.filter(function (g) { return g.label !== 'Platforms'; }).concat(features.filter(function (g) { return g.label === 'Platforms'; })).map(function (g) {
		return '<div class="d-col"><div class="d-label">' + g.label + '</div><ul>' +
			g.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
	}).join('');
}

function pressHtml(p) {
	if (!p || !p.length) return '';
	return '<div class="d-press">' + p.map(function (q) { return q.source + ' &mdash; ' + q.html; }).join('<br>') + '</div>';
}

/* One download button, for the visitor's system; the others are in an outlined box under it. */
var OS_NAMES = { windows: 'Windows', mac: 'Mac', linux: 'Linux' };
var OS_FILES = { windows: /windows.*\.zip$/i, mac: /macos.*\.tar\.gz$/i, linux: /linux.*\.tar\.gz$/i };

/* What the browser says it runs on; anything unclear (phones, hidden details) counts as Windows. */
function visitorOs() {
	var u = navigator.userAgent || '';
	if (/iPhone|iPad|Android/.test(u)) return 'windows';
	if (/Macintosh|Mac OS X/.test(u)) return 'mac';
	return /Linux|X11/.test(u) ? 'linux' : 'windows';
}

/* The systems a project has downloads for, from its Platforms list; null when it is Windows only. */
function systemsOf(p) {
	var g = (p.features || []).filter(function (f) { return f.label === 'Platforms'; })[0];
	if (!g) return null;
	return /macOS/.test(g.items.join(' ')) ? ['windows', 'mac', 'linux'] : ['windows', 'linux'];
}

function downloadHtml(p) {
	var repo = p.link.replace(/^.*github\.com\//, '');
	function link(os, cls, text) {
		return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + p.link + '/releases/latest" data-repo="' + repo + '"' +
			(os ? ' data-os="' + os + '"' : '') + ' onclick="return dlLatest(this)">' + text + '</a>';
	}
	var all = systemsOf(p);
	if (!all) return link('', 'd-link d-dl', 'Download latest (.zip)');
	var mine = all.indexOf(visitorOs()) >= 0 ? visitorOs() : 'windows';
	return link(mine, 'd-link d-dl', 'Download for ' + OS_NAMES[mine]) +
		'<div class="d-also">Also for ' + all.filter(function (o) { return o !== mine; }).map(function (o) { return link(o, '', OS_NAMES[o]); }).join(' &middot; ') + '</div>';
}

/* Resolve the file in the newest release via the GitHub API on click; falls back to the releases page. */
window.dlLatest = function (a) {
	var repo = a.getAttribute('data-repo'), want = OS_FILES[a.getAttribute('data-os') || visitorOs()];
	fetch('https://api.github.com/repos/' + repo + '/releases/latest').then(function (r) { return r.json(); }).then(function (j) {
		var files = j.assets || [];
		var z = files.filter(function (x) { return want.test(x.name); })[0] ||
			(a.getAttribute('data-os') ? null : files.filter(function (x) { return /\.zip$/i.test(x.name); })[0]);
		window.location.href = z ? z.browser_download_url : a.href;
	}).catch(function () { window.location.href = a.href; });
	return false;
};

/* Timed lyrics ([seconds, line] pairs); an empty line marks an instrumental break. */
function lyricsHtml(lrc) {
	if (!lrc) return '';
	return '<div class="d-lyrics">' + lrc.map(function (l) { return '<button type="button" data-t="' + l[0] + '">' + (l[1] || '&#9834;') + '</button>'; }).join('') + '</div>';
}

/* Desktop: the stylesheet stretches the song card to the picture's height; this spreads the five lines to fill it. */
function fitCard() {
	var box = document.querySelector('#m-body .d-track.open .d-lyrics'); if (!box) return;
	box.style.paddingTop = box.style.paddingBottom = '';
	box.style.removeProperty('--gap');
	if (window.innerWidth <= 860) return;
	var h = box.clientHeight;
	box.style.paddingTop = box.style.paddingBottom = h / 2 + 'px';
	box.style.setProperty('--gap', (h - 120) / 10 + 'px');
	syncLyrics(box.parentNode.querySelector('audio'));
}
window.addEventListener('resize', fitCard);

/* Highlights the line being sung and scrolls it to the middle of the lyrics box only. */
function syncLyrics(audio) {
	var box = audio.parentNode.querySelector('.d-lyrics'); if (!box) return;
	var lines = box.children, on = null;
	for (var i = 0; i < lines.length && +lines[i].getAttribute('data-t') <= audio.currentTime + 0.2; i++) on = lines[i];
	/* Only the current line and two on either side are visible. */
	var at = Array.prototype.indexOf.call(lines, on);
	for (var j = 0; j < lines.length; j++) {
		lines[j].classList.toggle('on', lines[j] === on);
		lines[j].classList.toggle('near', at >= 0 && j !== at && Math.abs(j - at) <= 2);
		lines[j].classList.toggle('far', at >= 0 && Math.abs(j - at) === 2);
	}
	box.scrollTo({ top: on ? on.offsetTop - (box.clientHeight - on.offsetHeight) / 2 : 0, behavior: 'smooth' });
}

function detailHtml(p) {
	// two columns: the first list with the buttons right under it, everything else beside them
	var lists = (p.features || []).filter(function (g) { return g.label !== 'Platforms'; });
	var first = lists.length ? [lists[0]] : [];
	var rest = lists.slice(1);
	var buttons = (p.addon ? '<div class="d-btns"><a class="d-link d-dl" href="' + p.addon + '" target="_blank" rel="noopener">Get it on Thunderbird Add-ons &rarr;</a>' + (p.page ? '<a class="d-link" href="' + p.page + '">More about it</a>' : '') + '</div>' : p.link ? '<div class="d-btns">' + downloadHtml(p) + '<a class="d-link" href="' + p.link + '" target="_blank" rel="noopener">View source on GitHub &rarr;</a></div>' : p.audio ? '' : '<span class="d-retired">No longer available</span>');
	return '<h2 class="d-title">' + p.title + '</h2>' +
		'<div class="d-tags">' + tagsHtml(p.tags, 'd-tag') + '</div>' +
		'<div class="d-img"><img src="' + p.image + '" alt="' + p.title + ' screenshot"></div>' +
		'<p class="d-desc">' + p.description + '</p>' +
		(p.audio ? '<div class="d-audio">' + p.audio.map(function (a) { return '<div class="d-track open"><div class="d-track-name">' + a.label + ' - ' + a.lang + '</div><audio controls preload="metadata" src="' + a.src + '"></audio>' + lyricsHtml(a.lrc) + '</div>'; }).join('') + '</div>' : '') +
		'<div class="d-cols"><div class="d-side">' + featuresHtml(first) + buttons + '</div><div class="d-side">' + featuresHtml(rest) + '</div></div>' +
		pressHtml(p.pressQuotes);
}

/* Slide-in detail drawer: #modal > .m-box > (.m-close, #m-body). */
function initModal() {
	var modal = document.getElementById('modal'), body = document.getElementById('m-body');
	var lastFocus = null;
	/* Only one version plays at a time (play events don't bubble, so capture). */
	body.addEventListener('play', function (e) { body.querySelectorAll('audio').forEach(function (a) { if (a !== e.target) a.pause(); }); body.querySelectorAll('.d-track').forEach(function (t) { t.classList.toggle('open', t === e.target.parentNode); }); e.target.parentNode.classList.add('playing'); fitCard(); syncLyrics(e.target); }, true);
	body.addEventListener('timeupdate', function (e) { syncLyrics(e.target); }, true);
	body.addEventListener('click', function (e) {
		var line = e.target.closest('.d-lyrics button'); if (!line) return;
		var a = line.closest('.d-track').querySelector('audio'); a.currentTime = +line.getAttribute('data-t'); a.play();
	});
	body.addEventListener('pause', function (e) { e.target.parentNode.classList.remove('playing'); }, true);
	function close() { body.querySelectorAll('audio').forEach(function (a) { a.pause(); }); modal.classList.remove('open'); document.body.classList.remove('noscroll'); if (lastFocus) lastFocus.focus(); }
	window.closeProject = function () { if (modal.classList.contains('open')) close(); };
	window.openProject = function (id) {
		lastFocus = document.activeElement;
		body.innerHTML = detailHtml(BY_ID[id]);
		modal.classList.add('open');
		document.body.classList.add('noscroll');
		modal.querySelector('.m-box').scrollTop = 0;
		modal.querySelector('.m-close').focus();
		/* Songs: lyrics are open from the start, sized once the picture has loaded. */
		body.classList.toggle('song', !!BY_ID[id].audio);
		if (BY_ID[id].audio) { body.querySelector('.d-img img').onload = fitCard; fitCard(); syncLyrics(body.querySelector('audio')); }
	};
	modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
	modal.querySelector('.m-close').addEventListener('click', close);
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
}

/* Sidebar links and the iOS note. */
var FOOTER = {
	links: [['LinkedIn', 'https://www.linkedin.com/in/jmolofee/'], ['GitHub', 'https://github.com/NeHeGL'], ['Twitter', 'https://twitter.com/NeHe'], ['Ko-fi', 'https://ko-fi.com/nehegl']],
	note: 'iOS apps are no longer available. Thank you for visiting my site!'
};
function footerLinksHtml(sep) {
	return FOOTER.links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener noreferrer">' + l[0] + '</a>'; }).join(sep === undefined ? ' &middot; ' : sep);
}

// Phone menu: collapses the sidebar nav behind a button (CSS only shows it on narrow screens)
(function () {
	var side = document.querySelector('.side');
	if (!side) return;
	var btn = document.createElement('button');
	btn.className = 'menu-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Menu'); btn.innerHTML = '<i></i>Menu';
	side.insertBefore(btn, side.querySelector('nav'));
	btn.addEventListener('click', function () {
		var nav = side.querySelector('nav'), foot = side.querySelector('.foot');
		if (nav && foot && !nav.querySelector('.mfoot')) { var m = document.createElement('div'); m.className = 'mfoot'; m.innerHTML = foot.innerHTML; nav.appendChild(m); }
		side.classList.toggle('open');
	});
	side.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('nav a')) side.classList.remove('open'); });
})();
