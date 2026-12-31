/* Shared project data for index.html.
   Add a new project here once and it appears on the site automatically. */
var PROJECTS = [

	{
		id: "moon-at-the-west-window",
		section: "Music & More",
		title: "\u6708\u843d\u897f\u7a97 &middot; Moon at the West Window",
		tags: ["AI Music", "Song"],
		image: "moon-at-the-west-window.svg",
		description: "A song I created with AI, using tools I built and a local model. It\u2019s in the style of \u201cGrain in Ear\u201d, one of my favorite songs.",
		features: [],
		audio: [
			{ label: "\u6708\u843d\u897f\u7a97", lang: "Mandarin", src: "moon-at-the-west-window.m4a", lrc: [
				[0.0, ""],
				[20.3, "青石桥边雨初停"],
				[24.0, "纸伞还留着你的影"],
				[29.7, "风过竹林轻轻应"],
				[33.9, "一盏灯火照到天明"],
				[39.3, "燕子归来又一春"],
				[43.7, "我数着花开等一个人"],
				[49.0, "月落西窗 茶已凉"],
				[52.8, "思念比那流水长"],
				[58.0, "若你踏着晚风归故乡"],
				[61.5, "我把星光缝进衣裳"],
				[68.0, "月落西窗 夜未央"],
				[70.1, "一曲唱到鬓成霜"],
				[72.3, "山高路远不曾忘"],
				[75.4, "你是我心头那缕香"],
				[79.0, ""],
				[87.0, "月落西窗 夜未央"],
				[89.3, "一曲唱到鬓成霜"],
				[91.6, "山高路远不曾忘"],
				[94.6, "你是我心头那缕香"],
				[98.5, ""],
				[100.2, "渡口杨柳又青青"],
				[103.8, "船家说不见旧帆影"],
				[108.0, "写好的信无人寄"],
				[110.5, "墨色淡了还是舍不得停"],
				[118.2, "月落西窗 茶已凉"],
				[120.8, "思念比那流水长"],
				[127.8, "若你踏着晚风归故乡"],
				[131.8, "我把星光缝进衣裳"],
				[136.6, "你是我心头那缕香"]
			] }
		]
	},

	{
		id: "the-oldest-song-we-know",
		section: "Music & More",
		title: "The Oldest Song We Know",
		tags: ["AI Music", "Song", "Christmas"],
		image: "the-oldest-song-we-know.svg",
		description: "An original Christmas song with the feel of an old Christmas record, made with AI using tools I built and a local model. The lyrics are my own, written with Claude.",
		features: [],
		audio: [
			{ label: "The Oldest Song We Know", lang: "English", src: "the-oldest-song-we-know.m4a", lrc: [
				[0.0, "Grandpa... had a stack... of records..."],
				[5.1, "...and one of them... was magical!"],
				[9.0, "I dropped the needle gently on a dusty Christmas Eve,"],
				[14.1, "The fire gave a crackle and the pine began to breathe,"],
				[18.8, "A baritone like butter came a-rolling down the hall,"],
				[23.6, "And that's when all the legends started climbing off the wall!"],
				[30.8, "Oh, the bells are jingle-jangling and the snowman's got the beat,"],
				[35.7, "There's a red-nosed little hero lighting up the whole darn street,"],
				[40.5, "So grab the ones you love and sing it like you've never sung,"],
				[45.1, "It's the oldest song we know, and it still makes us feel young!"],
				[51.6, "Old Frosty did a shimmy in a puddle by the door,"],
				[59.3, "He said, \"I'm melting, baby, but I've got one dance in store!\""],
				[64.6, "Then Rudolph blew a fuse and every bulb on Maple Lane"],
				[68.4, "Went blinking out the rhythm like a signal for a train!"],
				[73.2, "The drummer boy was keeping time on Mama's mixing bowl,"],
				[77.8, "The chestnuts started popping like they had some rock and roll,"],
				[82.6, "And Mama, by the mistletoe, was kissing you-know-who,"],
				[87.7, "While Daddy in the red suit winked and said, \"I thought you knew!\""],
				[94.0, "Oh, the bells are jingle-jangling and the snowman's got the beat,"],
				[99.4, "There's a red-nosed little hero lighting up the whole darn street,"],
				[104.0, "So grab the ones you love and sing it like you've never sung,"],
				[109.0, "It's the oldest song we know, and it still makes us feel young!"],
				[118.3, "But somewhere in the second side, the music got so slow,"],
				[123.3, "I saw the chairs where certain people sat not long ago,"],
				[128.0, "And I swear I heard them humming, soft and sweet and out of key,"],
				[132.4, "The snow was white, the night was bright... and they came home to me."],
				[139.0, "So here's to silver city bells and sleighs across the sky,"],
				[146.7, "To cocoa in the kitchen and a slice of pumpkin pie,"],
				[151.4, "To every corny chorus that we know we know by heart,"],
				[156.3, "The ones that pull us back together when we've drifted apart!"],
				[161.5, "Oh, the bells are jingle-jangling and the snowman's got the beat,"],
				[165.9, "There's a red-nosed little hero lighting up the whole darn street,"],
				[170.7, "So grab the ones you love and sing it like you've never sung,"],
				[175.4, "It's the oldest song we know, and it still makes us feel young!"],
				[181.0, ""],
				[185.8, "Sing it one more time..."],
				[191.3, ""]
			] }
		]
	},

	{
		id: "network-scanner",
		section: "Windows Apps",
		title: "Network Scanner",
		tags: ["C#", "Windows + Mac + Linux", "Avalonia", ".NET 10", "Portable"],
		image: "network-scanner.jpg",
		description: "See every device on your home network and finally know what it is. Scans your subnet, works out each device&rsquo;s maker, name and open ports, and lets you label it with an owner, a location and a name you&rsquo;ll recognise. Labels follow the device by MAC address even when its IP changes, and you&rsquo;re warned when a known device turns up with a different MAC.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Discover", items: [
				"Fast ping + ARP sweep of your subnet or any range",
				"Host name, NetBIOS, vendor, ping, TTL &amp; open ports",
				"Bonjour / UPnP announcements, deep scan for sleeping devices"
			]},
			{ label: "Organise", items: [
				"Custom labels (owner, location, name) saved by MAC",
				"MAC change alerts and search across every column",
				"CSV export, dark &amp; light themes, single portable program"
			]}
		],
		link: "https://github.com/NeHeGL/Network-Scanner"
	},

	{
		id: "ai-avatar-studio",
		section: "Windows Apps",
		title: "AI Avatar Studio",
		tags: ["Python", "Windows + Linux", "FastAPI", "Gemma 4", "Qwen3-TTS", "FlashHead"],
		image: "ai-avatar-studio.jpg",
		description: "Talk to someone you miss. Give it a photo, a voice recording and what you can tell it about a person, then have a spoken conversation with them: it hears you, can see you, answers in a cloned voice (Qwen3-TTS) and animates the face with a lip-synced video (SoulX-FlashHead). New in 2.1: 3x the chat model on 32 GB cards, with Google&#39;s Gemma 4 26B answering in under a second, and it recognises who is talking by face or voice. Everything runs on your own PC &mdash; nothing you say or show is sent anywhere. Made for an NVIDIA card with 32 GB of graphics memory; 16 and 24 GB cards use a smaller model. One download, and the first run fetches the models. A public-domain demo person, an AI imitation of Franklin D. Roosevelt, is included to try.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux",
				"Tested mostly on Windows"
			]},
			{ label: "The person", items: [
				"Face from your photo: webcam or upload, with plain-language photo checks",
				"Voice cloned from your recordings, in any language",
				"Facts: what you know about them, always treated as true",
				"AI Learned: notes the avatar picks up in conversation, which you can read and edit"
			]},
			{ label: "The conversation", items: [
				"Hands-free spoken chat, with mic and camera on/off buttons",
				"Gemma 4 26B on 32 GB cards, with one button to switch to a smaller model",
				"Starts answering while the reply is still being written",
				"The face plays while it is still being rendered, with idle animation in between",
				"Recognises people by face or voice and keeps a memory of each, which you can read and delete"
			]}
		],
		link: "https://github.com/NeHeGL/AI-Avatar-Studio"
	},

	{
		id: "llm-training-studio",
		section: "Windows Apps",
		title: "LLM Training Studio",
		tags: ["Python", "Windows + Linux", "Flask", "LoRA · QLoRA", "GGUF"],
		image: "llm-training-studio.jpg",
		description: "A local LLM fine-tuning studio built with Python and Flask. Train a custom AI model on your own Q&amp;A data using LoRA / QLoRA — entirely on your machine, no cloud, no account required. Works on NVIDIA GPUs from 8 GB up to 96 GB, with safe settings chosen for you. Runs in your browser at <strong>http://localhost:5001</strong>.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux",
				"Tested mostly on Windows"
			]},
			{ label: "Core", items: [
				"Web-based Training Studio UI",
				"LoRA and 4-bit QLoRA fine-tuning, answer-only loss",
				"Verified, ungated model catalog (Qwen3.5, Phi-4-mini, OLMo 3, Gemma 4 and more)",
				"Automatic epoch &amp; batch schedule, VRAM-aware",
				"GGUF export (q4_k_m, q5_k_m, q6_k, q8_0, iq4_xs, f16) with imatrix option",
				"Auto-registers with Ollama"
			]},
			{ label: "Tools", items: [
				"Pre-flight checks for GPU memory, disk space &amp; model size",
				"Chat tester on llama.cpp, optional GPU build (about 3x faster)",
				"Live CPU, RAM, GPU &amp; VRAM monitor",
				"Custom models &amp; optional Hugging Face token",
				"No HuggingFace account required"
			]}
		],
		link: "https://github.com/NeHeGL/llm-training-studio"
	},

	{
		id: "generate-3d-face-mesh",
		section: "Windows Apps",
		title: "Generate 3D Face Mesh",
		tags: ["Python", "Windows + Mac + Linux", "FastAPI", "MediaPipe", "OBJ Export"],
		image: "generate-3d-face-mesh.jpg",
		description: "A small local app that builds a 3D mesh of your face from your webcam. Move your head slowly around and it keeps the best photo for each angle, then blends them into one seamless skin texture. Face tracking runs in the browser with MediaPipe, bundled, so no internet is needed. Runs at <strong>http://localhost:8780</strong>.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Scan", items: [
				"Live face tracking and pose-coverage grid",
				"Best photo kept for each head angle",
				"Live mesh preview with scan accuracy and skin-mapped stats",
				"Per-person profiles"
			]},
			{ label: "Output", items: [
				"Seamless blended skin texture",
				"OBJ model with MTL and skin.png",
				"In-app 3D viewer",
				"Runs fully offline"
			]}
		],
		link: "https://github.com/NeHeGL/Generate-3D-Face-Mesh"
	},

	{
		id: "camera-effects",
		section: "Windows Apps",
		title: "Camera Effects Playground",
		tags: ["Python", "Windows + Mac + Linux", "PyQt6", "OpenCV", "MediaPipe"],
		image: "camera-effects.jpg",
		description: "A real-time webcam effects application. All processing runs locally — no browser, no cloud, no external services. Built alongside my kids, who contributed ideas and tested effects live.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Effects", items: [
				"31 real-time special effects",
				"Face-tracked effects: Zombie, Skeleton, Mummy, Vampire, Sid Eyes, Hamster Eyes &amp; more",
				"Background replacement via MediaPipe",
				"Blur, Solid Color, Custom Image modes"
			]},
			{ label: "Output", items: [
				"Snapshot output to PNG",
				"Video recording to AVI",
				"Multi-camera device support"
			]}
		],
		link: "https://github.com/NeHeGL/camera-effects"
	},

	{
		id: "audio-capture",
		section: "Windows Apps",
		title: "Audio Capture",
		tags: ["Python", "Windows + Mac + Linux", "WASAPI", "Portable"],
		image: "audio-capture.jpg",
		description: "Record what your PC is playing through speakers or headphones — not what a microphone picks up in the room. Uses WASAPI loopback on Windows (PulseAudio or PipeWire on Linux) for a clean digital capture of browser audio, games, calls, and music, without room noise or Stereo Mix workarounds.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Capture", items: [
				"WASAPI loopback from the active playback device",
				"Live level meter while recording",
				"Gain control with peak readout"
			]},
			{ label: "Edit &amp; export", items: [
				"Interactive trim timeline with preview",
				"Export WAV, OGG, FLAC, MP3, AIFF, AU &amp; more",
				"Single portable .exe on Windows — no installer"
			]}
		],
		link: "https://github.com/NeHeGL/Audio-Capture"
	},

	{
		id: "gguf-to-ollama",
		section: "AI & Machine Learning",
		title: "GGUF to Ollama",
		tags: ["Python", "Windows + Mac + Linux", "Ollama", "Hugging Face", "Portable"],
		image: "gguf-to-ollama.jpg",
		description: "Convert any GGUF model into an Ollama model, and re-quantize it to a smaller size if you like. Drop a model folder on the window, check the details, and click Convert. Split models are merged for you, models can be pulled straight from Hugging Face, and the bit depth can be shrunk with a clear before-and-after comparison.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Import", items: [
				"Merges split GGUF files, which ollama pull can&rsquo;t do",
				"Pull from Hugging Face with user/repo:quant",
				"Copies the chat template from a matching installed model"
			]},
			{ label: "Shrink &amp; name", items: [
				"Reads the real quant from the file header, not the file name",
				"Optionally go smaller: Q8_0 down to Q3_K_M, never up",
				"Single portable program &mdash; shows the destination before it starts"
			]}
		],
		link: "https://github.com/NeHeGL/GGUF-to-Ollama"
	},

	{
		id: "dmg-converter",
		section: "Apple",
		title: "Dmg Converter",
		tags: ["C++", "Windows + Mac + Linux", "Portable", "Zero deps"],
		image: "dmg-converter.jpg",
		description: "Convert Apple Disk Images (.dmg) to raw .img — with zero dependencies and no installer required. Dual-mode: drag &amp; drop GUI or CLI.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Formats", items: [
				"Outputs a raw .img that virtual machines can boot",
				"zlib, bzip2, LZMA, LZFSE, ADC and raw block types"
			]},
			{ label: "Distribution", items: [
				"No VC++ Redistributable needed",
				"Written in C++ — nothing to install",
				"Single portable .exe on Windows"
			]}
		],
		link: "https://github.com/NeHeGL/Dmg-Converter"
	},

	{
		id: "mame-ao",
		section: "Retro & Games",
		title: "MAME-AO (fork)",
		tags: ["C#", "Web UI", "MAME"],
		image: "mame-ao.jpg",
		description: "A fork of the original mame-ao project, revamped with a completely redesigned web-based UI. Run MAME easily — automatic download and setup of all required files on the fly. The redesigned UI here went on to inspire changes now adopted in the original mame-ao project.",
		features: [
			{ label: "Features", items: [
				"Completely redesigned web-based UI",
				"Auto-downloads MAME &amp; support files",
				"Fetches ROMs from archive.org &amp; BitTorrent",
				"Simple launcher — just run and play"
			]}
		],
		link: "https://github.com/NeHeGL/mame-ao"
	},

	{
		id: "frogs-and-flies",
		section: "Atari 2600",
		title: "Frogs and Flies",
		tags: ["Python", "Windows + Mac + Linux", "Pygame", "Atari 2600", "2-Player"],
		image: "frogs-and-flies.jpg",
		description: "A faithful Python/pygame reimplementation of the classic Frogs and Flies (Mattel Electronics, M Network label, 1982) for the Atari 2600. Two frogs compete to catch the most flies using their tongues. Jump between lily pads, avoid the pond, and out-eat your opponent!",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Gameplay", items: [
				"2-player local versus",
				"Pixel-art Atari 2600 aesthetic",
				"Tongue mechanic to catch flies",
				"Lily pad platforming",
				"First to 10 flies wins"
			]},
			{ label: "Controls", items: [
				"P1: Arrow Keys + Space",
				"P2: WASD + F"
			]}
		],
		link: "https://github.com/NeHeGL/Frogs-and-Flies"
	},

	{
		id: "st-unpacker",
		section: "Packers",
		title: "ST Unpacker",
		tags: ["Python", "Windows + Mac + Linux", "Portable", "Atari ST"],
		image: "st-unpacker.jpg",
		description: "Unpack Atari ST programs and data files packed with the common crunchers — UPX, PFX, Pack-Fire, Pack-Ice, Atomik, Speed Packer, LSD and more — in one window. Drop files or whole folders on it, check what was detected, and press Unpack. Also works from the command line.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Supported", items: [
				"Over 20 packer formats, detected automatically",
				"Drag and drop files or whole folders",
				"Shows the packer and the unpacked size before you unpack",
				"Originals are never changed or overwritten"
			]},
			{ label: "Distribution", items: [
				"Single portable program, no installer",
				"Same program is the window and the command line"
			]}
		],
		link: "https://github.com/NeHeGL/ST-Unpacker"
	},

	{
		id: "gfa-detokenizer",
		section: "Atari ST",
		title: "GFA Detokenizer",
		tags: ["Python", "Windows + Mac + Linux", "Portable", "Atari ST"],
		image: "gfa-detokenizer.jpg",
		description: "Convert GFA-BASIC tokenized .gfa source files back into readable .lst listings, with no dependencies and no installer required. Browse for a .gfa file and convert it in one click.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Supported", items: [
				"GFA-BASIC 3.5x / 3.60TT E and GBE 3.78 .gfa files",
				"Listings match the real editors&rsquo; own exports, line for line",
				"Reconstructs indentation, comments &amp; control flow"
			]},
			{ label: "Distribution", items: [
				"Single portable .exe on Windows",
				"No installer required",
				"The Windows release runs out of the box"
			]}
		],
		link: "https://github.com/NeHeGL/GFA-Detokenizer"
	},

	{
		id: "gfa-tokenizer",
		section: "Atari ST",
		title: "GFA Tokenizer",
		tags: ["Python", "Windows + Mac + Linux", "Portable", "Atari ST"],
		image: "gfa-tokenizer.jpg",
		description: "Convert readable GFA-BASIC .lst source listings into tokenized .gfa files the Atari ST GFA-BASIC editor can load and compile, with no dependencies and no installer required. Browse for a .lst file and convert it in one click.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Supported", items: [
				"GFA-BASIC 3.5x / 3.60TT E and GBE 3.78, chosen per file",
				"Every statement keyword tokenized exactly as the real editors do",
				"Output matches the 3.60TT E editor&rsquo;s own saves for 1,258 real programs",
				"Lines the editor can&rsquo;t tokenize can be kept as comments"
			]},
			{ label: "Distribution", items: [
				"Single portable .exe on Windows",
				"No installer required",
				"The Windows release runs out of the box"
			]}
		],
		link: "https://github.com/NeHeGL/GFA-Tokenizer"
	},

	{
		id: "retro-movies",
		section: "Retro & Games",
		title: "Retro Movies",
		tags: ["C#", "Windows + Mac + Linux", "Avalonia", "Family"],
		image: "retro-movies.jpg",
		description: "A desktop app for families who love classic films and want a simple way to keep track of what they have watched, what they want to revisit, and what they want to recommend next.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Features", items: [
				"Curated collection of classic movies",
				"Mark titles watched, rate &amp; comment",
				"Poster previews and metadata"
			]},
			{ label: "Sorting", items: [
				"By genre, title, year, box office revenue",
				"The same program on every system, built with C# and Avalonia"
			]}
		],
		link: "https://github.com/NeHeGL/Retro-Movies"
	},

	{
		id: "txt2img",
		section: "Windows Apps",
		title: "TXT2IMG",
		tags: ["C#", "Windows + Mac + Linux", "Avalonia", "FLUX.2 Klein", "SDXL", "100% Local"],
		image: "txt2img.jpg",
		description: "Generate images from text entirely on your own PC, with two AI models in one simple app: FLUX.2 Klein and SDXL. No account, no API keys, no cloud, no setup. Download, extract, run.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Linux not yet tested with a graphics card; macOS untested"
			]},
			{ label: "Features", items: [
				"76 hand-tuned styles &mdash; Oil Painting, Anime, Cyberpunk, Wax Sculpture, X-Ray &amp; more",
				"Real display sizes from 240p to 2K, plus AI upscale to 4K or 8K",
				"\"New Variation\" on a selected result",
				"5 variations generated per prompt"
			]},
			{ label: "Models", items: [
				"FLUX.2 Klein 4B and SDXL (DreamShaper XL Lightning), switch in one click",
				"Runs on 8 GB to 32 GB graphics cards (NVIDIA, AMD, Intel)",
				"Models auto-download on first use (resumable)",
				"Copy to clipboard or save as PNG"
			]}
		],
		link: "https://github.com/NeHeGL/TXT2IMG"
	},

	{
		id: "neon-tetris",
		section: "Retro & Games",
		title: "Neon Tetris",
		tags: ["Python", "Windows + Mac + Linux", "Pygame", "AI-Generated"],
		image: "neon-tetris.jpg",
		description: "A single-file Python/pygame Tetris clone with a neon cyberpunk visual theme. This one is an example of what can be created with good AI prompting rather than hand-written code — it's not presented as original human-authored work.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Gameplay", items: [
				"Standard 7-piece set with SRS-style rotation",
				"Soft drop and hard drop",
				"Hold piece",
				"High score tracking"
			]},
			{ label: "Controls", items: [
				"Move / Soft Drop: Arrow Keys or WASD",
				"Rotate: Up/W or Z",
				"Hard Drop: Space — Hold: C / Left Shift"
			]}
		],
		link: "https://github.com/NeHeGL/Neon-Tetris"
	},

	{
		id: "install-macos",
		section: "Apple",
		title: "Install macOS",
		tags: ["PowerShell", "WSL2", "QEMU/KVM"],
		image: "install-macos.jpg",
		description: "Downloads, builds, and boots a working macOS install on Windows in a couple of clicks — straight from Apple's own servers, running under WSL2 + KVM for real hardware-accelerated virtualization instead of slow software emulation.",
		features: [
			{ label: "Automation", items: [
				"Downloads Apple's install media itself",
				"Creates a pre-formatted macOS disk per version",
				"Applies per-version OpenCore/SMBIOS settings"
			]},
			{ label: "Supported", items: [
				"High Sierra through Tahoe (10.13 – 26)",
				"No sudo prompts past first-time setup",
				"Boots straight to desktop — no OpenCore picker"
			]}
		],
		link: "https://github.com/NeHeGL/Install-macOS"
	},

	{
		id: "atari-2600-disassembler",
		section: "Atari 2600",
		title: "Atari 2600 Smart Disassembler",
		tags: ["Python", "Windows + Mac + Linux", "6502", "Atari 2600", "Reverse Engineering"],
		image: "atari-2600-disassembler.jpg",
		description: "An intelligent 6502 disassembler for Atari 2600 ROMs. Uses code flow analysis, CPU simulation, and pattern recognition to produce clean, reassemblable assembly — built to pair with the companion Assembler for a full disassemble &rarr; tweak &rarr; reassemble round trip.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Analysis", items: [
				"Code flow analysis from the RESET vector",
				"CPU simulation for near-100% code coverage",
				"Code/data separation &amp; variable tracking",
				"Pattern recognition — VBLANK, sprite kernels, timers"
			]},
			{ label: "Output", items: [
				"Full 6502/6507 opcode support, incl. illegal opcodes",
				"Bank switching support (F8, F6, F4, FA, FE, 3F)",
				"Reassemblable output with symbol resolution",
				"ASCII art visualization of graphics data"
			]}
		],
		link: "https://github.com/NeHeGL/Atari-2600-Disassembler"
	},

	{
		id: "atari-2600-assembler",
		section: "Atari 2600",
		title: "Atari 2600 Assembler",
		tags: ["Python", "Windows + Mac + Linux", "6502", "Atari 2600", "Assembler"],
		image: "atari-2600-assembler.jpg",
		description: "A complete two-pass 6502 assembler for Atari 2600 ROMs, built to reassemble output from the companion Smart Disassembler — but fully capable of assembling any standard 6502/6507 source file.",
		features: [
			{ label: "Platforms", items: [
				"Release download for Windows",
				"One setup script (setup.sh) for Linux and macOS",
				"Tested on Windows and Ubuntu; macOS untested"
			]},
			{ label: "Core", items: [
				"Full 6502/6507 instruction set, incl. illegal opcodes",
				"Two-pass assembly with automatic label resolution",
				"Multiple addressing modes — zeropage, absolute, indexed, indirect",
				"Smart zeropage vs. absolute mode detection"
			]},
			{ label: "Tooling", items: [
				"Bank switching support (F8, F6, F4, FA, FE, 3F)",
				"Hardware register symbol definitions",
				"ORG / .byte / .word directives",
				"Clear error reporting with line numbers"
			]}
		],
		link: "https://github.com/NeHeGL/Atari-2600-Assembler"
	},

	{
		id: "nehes-scam-shield",
		section: "Thunderbird Add-ons",
		title: "NeHe's Scam Shield",
		tags: ["Thunderbird", "Email Security", "Runs Locally"],
		image: "nehes-scam-shield.jpg",
		description: "A free Thunderbird add-on that looks for scams and malicious mail. Every message you open gets a risk rating from 0 to 10, shown as a green-to-red banner with the reasons behind it. A built-in model learned from thousands of real scam emails helps it catch what simple rules miss. Everything runs on your computer, with no internet access.",
		features: [
			{ label: "Detection", items: [
				"Failed sender checks (SPF/DKIM/DMARC)",
				"Senders pretending to be a known brand",
				"Links that don't go where they say",
				"A model learned from real scams",
				"Shows where links really go"
			]},
			{ label: "Actions", items: [
				"Moves verified scams to Spam",
				"Checks folders you already have",
				"Tags probable scams as Suspicious",
				"Daily, weekly or monthly reports",
				"One click to report a scam"
			]}
		],
		addon: "https://addons.thunderbird.net/en-US/thunderbird/addon/nehes-scam-shield/",
		page: "nehes-scam-shield.html"
	},

	{
		id: "nehe-easy-icloud-calendar",
		section: "Thunderbird Add-ons",
		title: "NeHe Easy iCloud Calendar",
		tags: ["Thunderbird", "iCloud", "Calendar"],
		image: "nehe-easy-icloud-calendar.png",
		description: "A free Thunderbird add-on that connects your Apple iCloud calendars with a guided setup. It finds your calendars, creates the app-specific password Apple requires, and adds everything for you. Changes sync both ways.",
		features: [
			{ label: "Setup", items: [
				"Finds all your iCloud calendars",
				"Creates the Apple app password for you",
				"Or paste one in yourself",
				"More than one Apple account"
			]},
			{ label: "Privacy", items: [
				"Never sees your Apple password",
				"Talks only to Apple",
				"Password stored encrypted",
				"Hide a calendar without deleting it"
			]}
		],
		addon: "https://addons.thunderbird.net/en-US/thunderbird/addon/nehe-easy-icloud-calendar/",
		page: "nehe-easy-icloud-calendar.html"
	},

	{
		id: "germguardian",
		section: "Windows Apps",
		title: "GermGuardian Tray",
		tags: ["C#", "Bluetooth LE", "WinForms", "No Sideloading"],
		image: "germguardian.jpg",
		description: "A native Windows system tray app to control GermGuardian's BLE-connected air purifiers — no need to sideload an app onto your phone. The command encryption and pairing scheme were reverse engineered from scratch via BLE traffic capture, HTTPS interception, and static binary analysis.",
		features: [
			{ label: "Core", items: [
				"Live air quality, filter %, and UV bulb % dashboard",
				"Power, UV, Timer, and Speed controls",
				"Runs quietly in the system tray"
			]},
			{ label: "Pairing", items: [
				"Recovers or pairs a device's BLE key automatically",
				"Multi-device support with saved profiles",
				"Single self-contained .exe — no installer required"
			]}
		],
		link: "https://github.com/NeHeGL/GermGuardian"
	},

	{
		id: "x670e-e",
		section: "Windows Apps",
		title: "X670E-E Board Map",
		tags: ["C#", "WinForms", "SMBIOS", "PCIe"],
		image: "x670e-e.jpg",
		description: "A Windows desktop tool that overlays live hardware info onto a diagram of the ASUS ROG STRIX X670E-E Gaming WiFi — so you can see at a glance which M.2 slots, DIMMs, and PCIe devices are populated, how lanes are shared, and whether your memory layout looks healthy. Board-specific; other X670E variants are refused at launch.",
		features: [
			{ label: "Live Overlay", items: [
				"M.2_1–M.2_4: model, size, PCIe link width/speed",
				"DIMM A1/A2/B1/B2 mapping with size, speed &amp; EXPO",
				"GPU lane status — flags when M.2 cuts x16 to x8",
				"CPU badge on the socket"
			]},
			{ label: "Distribution", items: [
				"Self-contained single-file .exe",
				"No .NET install or admin rights required",
				"ROG STRIX X670E-E only"
			]}
		],
		link: "https://github.com/NeHeGL/X670E-E"
	},

	{
		id: "lord-of-the-skies",
		section: "iOS Apps",
		title: "Lord of the Skies",
		tags: ["iOS", "OpenGL", "GameCenter"],
		image: "lord-of-the-skies.jpg",
		description: "Experience pixel graphics at their finest in this never-ending battle against the birds. Travel from grasslands to barren volcanic wastelands. Mount your Pegasus, grab your lance — fulfill your destiny!",
		features: [
			{ label: "Gameplay", items: [
				"Birds have 31 different skills",
				"7 unique areas, 5 levels per area",
				"Hidden holiday themes",
				"No hidden fees / No Ads"
			]},
			{ label: "Platform", items: [
				"Leaderboards for points &amp; kills",
				"Saves personal best on device",
				"Touch screen &amp; MFi Gamepad"
			]}
		],
		pressQuotes: [
			{ source: "iOSAppSpy", html: '<a href="http://iosappspy.com/lord-skies-game-app-iphone-ipad-review/">4.5 out of 5 Stars</a>' },
			{ source: "AppAdvice", html: '<a href="http://appadvice.com/appnn/2014/10/appadvice-daily-tetris-like-action-and-80s-racing-with-our-best-new-games">A Glowing Podcast Review by Robin Rhys</a>' },
			{ source: "TouchArcade", html: '<a href="http://toucharcade.com/2014/10/08/lord-of-the-skies/"><i>"I\'m really surprised with just how much I am enjoying playing Lord of the Skies"</i></a>' }
		]
	},

	{
		id: "timeless",
		section: "iOS Apps",
		title: "Timeless Demo",
		tags: ["iOS", "OpenGL", "1994 Demo"],
		image: "timeless.jpg",
		description: "Re-live the past — watch Tran's legendary 1994 Timeless Demo on your iPhone, iPad or iPod Touch. A constantly warping background, original soundtrack, and animated sprites.",
		features: [
			{ label: "Features", items: [
				"Pause and fast-forward support",
				"Behind-the-scenes breakdown",
				"Interactive tint control",
				"OpenGL — smooth on all devices"
			]}
		]
	}

];
