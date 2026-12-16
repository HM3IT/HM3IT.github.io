export type JourneyNode = {
	id: string;
	year: string;
	title: string;
	summary: string;
	side: 'left' | 'right';
	tone: 'achievement' | 'turning-point' | 'difficult' | 'experiment' | 'reflection';
	expandable?: boolean;
};

export const journey: JourneyNode[] = [
	{
		id: 'strong-finish',
		year: '2019',
		title: 'A Strong Finish',
		summary:
			'Four distinctions. One subject I was terrified of failing. And a result that took me outside Myanmar for the first time.',
		side: 'left',
		tone: 'achievement',
		expandable: true
	},
	{
		id: 'the-beginning',
		year: '2019',
		title: 'The Beginning',
		summary: 'TUM, football, Java, and the point where programming became more than a subject.',
		side: 'right',
		tone: 'turning-point',
		expandable: true
	},
	{
		id: 'everything-stopped',
		year: '2020',
		title: 'Everything Stopped',
		summary: 'COVID interrupted university, changed home life, and gave me a very different kind of education.',
		side: 'left',
		tone: 'difficult',
		expandable: true
	},
	{
		id: 'starting-again',
		year: '2021',
		title: 'Starting Again',
		summary: 'I stopped waiting, changed university, moved to Yangon, and started building a life on my own.',
		side: 'right',
		tone: 'turning-point',
		expandable: true
	},
	{
		id: 'first-real-work',
		year: '2023',
		title: 'First Real Work',
		summary: 'I wanted Marketing, landed in Operations, built AI software in Yangon, and bought a keyboard with my first salary.',
		side: 'left',
		tone: 'turning-point',
		expandable: true
	},
	{
		id: 'moving-not-growing',
		year: '2023–24',
		title: 'Moving, But Not Growing',
		summary: 'Back to Taunggyi, then away to Bangkok. Family, university, noisy roommates, and an unexpected trip to Hanoi.',
		side: 'right',
		tone: 'difficult',
		expandable: true
	},
	{
		id: 'build-fail-repeat',
		year: '2024–25',
		title: 'Build. Fail. Repeat.',
		summary: 'JavaScript, a pile of projects, disappearing product plans, and Gundam painting at 2 AM.',
		side: 'left',
		tone: 'experiment',
		expandable: true
	},
	{
		id: 'creator-detour',
		year: '2025',
		title: 'The Creator Detour',
		summary: 'From twenty views to millions, Fake Moon lore theories, 4 AM uploads, and a creator life I still miss.',
		side: 'right',
		tone: 'experiment',
		expandable: true
	},
	{
		id: 'crossroad',
		year: '2025',
		title: 'The Crossroad',
		summary: 'Content creator or engineer? I could not keep doing both without something breaking.',
		side: 'left',
		tone: 'reflection',
		expandable: true
	},
	{
		id: 'technical-lead',
		year: '2025–26',
		title: 'Technical Lead',
		summary: 'AI, insurance, a hackathon, production systems, and suddenly being responsible for more than my own code.',
		side: 'right',
		tone: 'achievement',
		expandable: true
	},
	{
		id: 'why-this-exists',
		year: '2026',
		title: 'Why This Exists',
		summary: 'Loss changed the way I think about memory, unfinished conversations, and leaving a record of a life.',
		side: 'left',
		tone: 'reflection'
	}
];
