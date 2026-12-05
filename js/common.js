/* Shared by every layout variation: groups the 24 projects into 5 categories (AI is new),
   and builds the detail markup used by modals / expanded cards. Data itself stays in projects-data.js. */
var CATEGORIES = [
	{ key: 'ai', label: 'AI & Machine Learning', short: 'AI',
	  blurb: 'Local-first AI: image generation, voice, model training and computer vision that run on your own PC.',
	  ids: ['txt2img', 'ai-avatar-studio', 'llm-training-studio', 'generate-3d-face-mesh', 'camera-effects'] },
	{ key: 'windows', label: 'Windows Apps', short: 'Windows',
	  blurb: 'Desktop utilities for Windows.',
	  ids: ['audio-capture', 'germguardian', 'network-scanner', 'x670e-e'] },
	{ key: 'applepc', label: 'Apple on PC', short: 'Apple on PC',
	  blurb: 'Windows tools for running macOS and opening Apple disk images on a PC.',
	  ids: ['install-macos', 'dmg-converter'] },
	{ key: 'retro', label: 'Retro & Games', short: 'Games',
	  blurb: 'Games, emulation front ends and classic-computing fun.',
	  ids: ['mame-ao', 'retro-movies', 'neon-tetris', 'frogs-and-flies'] },
	{ key: 'atari', label: 'Atari Tools', short: 'Atari',
	  blurb: 'Assemblers, disassemblers, unpackers and tokenizers for Atari 2600 and Atari ST.',
	  ids: ['atari-2600-assembler', 'atari-2600-disassembler', 'gfa-tokenizer', 'gfa-detokenizer', 'pfx-unpack', 'fire-unpacker', 'ice-unpacker'] },
	{ key: 'ios', label: 'iOS Apps', short: 'iOS',
	  blurb: 'My original iPhone and iPad apps. They are no longer available on the App Store.',
	  ids: ['lord-of-the-skies', 'timeless'] }
];

var BY_ID = {};
PROJECTS.forEach(function (p) { BY_ID[p.id] = p; });
CATEGORIES.forEach(function (c) {
	c.projects = c.ids.map(function (id) { return BY_ID[id]; }).filter(Boolean);
	c.projects.forEach(function (p) { p.cat = c.key; p.catLabel = c.label; });
});

function catByKey(k) { return CATEGORIES.filter(function (c) { return c.key === k; })[0]; }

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
	return features.map(function (g) {
		return '<div class="d-col"><div class="d-label">' + g.label + '</div><ul>' +
			g.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
	}).join('');
}

function pressHtml(p) {
	if (!p || !p.length) return '';
	return '<div class="d-press">' + p.map(function (q) { return q.source + ' &mdash; ' + q.html; }).join('<br>') + '</div>';
}

/* Full detail markup. Each variant styles these class names its own way. */
/* Resolve the newest release's .zip via the GitHub API on click; falls back to the releases page. */
window.dlLatest = function (a) {
	var repo = a.getAttribute('data-repo');
	fetch('https://api.github.com/repos/' + repo + '/releases/latest').then(function (r) { return r.json(); }).then(function (j) {
		var z = (j.assets || []).filter(function (x) { return /\.zip$/i.test(x.name); })[0];
		window.location.href = z ? z.browser_download_url : a.href;
	}).catch(function () { window.location.href = a.href; });
	return false;
};

function detailHtml(p) {
	return '<h2 class="d-title">' + p.title + '</h2>' +
		'<div class="d-tags">' + tagsHtml(p.tags, 'd-tag') + '</div>' +
		'<div class="d-img"><img src="' + (window.ASSET_BASE || '') + p.image + '" alt="' + p.title + ' screenshot"></div>' +
		'<p class="d-desc">' + p.description + '</p>' +
		'<div class="d-cols">' + featuresHtml(p.features) + '</div>' +
		(p.link ? '<div class="d-btns"><a class="d-link" href="' + p.link + '" target="_blank" rel="noopener">View source on GitHub &rarr;</a><a class="d-link d-dl" href="' + p.link + '/releases/latest" data-repo="' + p.link.replace(/^.*github\.com\//, '') + '" onclick="return dlLatest(this)">Download latest (.zip)</a></div>' : '<span class="d-retired">No longer available</span>') +
		pressHtml(p.pressQuotes);
}

/* Simple modal used by several variants: <div id="modal"><div class="m-box"><button class="m-close">..</button><div id="m-body"></div></div></div> */
function initModal() {
	var modal = document.getElementById('modal'), body = document.getElementById('m-body');
	var lastFocus = null;
	function close() { modal.classList.remove('open'); document.body.classList.remove('noscroll'); if (lastFocus) lastFocus.focus(); }
	window.closeProject = function () { if (modal.classList.contains('open')) close(); };
	window.openProject = function (id) {
		lastFocus = document.activeElement;
		body.innerHTML = detailHtml(BY_ID[id]);
		modal.classList.add('open');
		document.body.classList.add('noscroll');
		modal.querySelector('.m-box').scrollTop = 0;
		modal.querySelector('.m-close').focus();
	};
	modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
	modal.querySelector('.m-close').addEventListener('click', close);
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
}

/* Footer text shared by every variant. */
var FOOTER = {
	about: 'Programmer, Father, Apple Fan. Creator of the NeHe OpenGL tutorials (<a href="http://nehe.gamedev.net">nehe.gamedev.net</a>).',
	links: [['LinkedIn', 'https://www.linkedin.com/in/jmolofee/'], ['GitHub', 'https://github.com/NeHeGL'], ['Twitter', 'https://twitter.com/NeHe']],
	note: 'iOS apps are no longer available. Thank you for visiting my site!'
};
function footerLinksHtml(sep) {
	return FOOTER.links.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join(sep === undefined ? ' &middot; ' : sep);
}
