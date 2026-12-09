// All of the site's words live in this one file.
// To change what the site says, edit here; the components only lay it out.
//
// Rules for this file (from Siyuan):
// - No invented links, results, roles, or features.
// - Say who built what (solo, team of N, with AI tools).
// - Keep "live", "not merged yet", and "planned" separate.
//
// An empty string or empty list means "not written yet". In the live site
// that piece is simply left out, so no placeholder text ever ships.
// Lines marked DRAFT were written by Claude from Siyuan's materials and
// are waiting for her to rewrite them in her own words.

// While true, every photo that hasn't been added yet shows as a framed empty slot.
// Set to false before submitting: empty slots then disappear (the rubric says no placeholders).
export const SHOW_PHOTO_SLOTS = false

export const person = {
  name: 'Siyuan Wang',
  role: 'Freshman at UIUC',
  email: 'siyuan34@illinois.edu',
  github: 'https://github.com/chocolatte-tracy',
  // Extra links for the footer, e.g. { label: 'LinkedIn', href: 'https://...' }
  links: [],
}

export const about = {
  // Siyuan's own words, 2026-12-08.
  paragraphs: [
    'I’m Siyuan (Tracy) Wang, and I tend to start with a question I can’t leave alone. At UIUC, trying to make sense of degree requirements led me to build Pathways; in high school, questions about gender and law led me to survey college students in Nanjing. Theater gives me another way to explore what happens when someone else sees the same story differently. I like making things with other people and letting what I learn change my first idea.',
  ],
  // Put a photo in /public and give its path here, e.g. '/me.jpg'
  photo: '/images/portrait.jpg',
  photoAlt: 'Siyuan outdoors on a sunny day, smiling and adjusting her sunglasses',
  honors: [
    'Ethics Olympiad, National Bronze Medal',
    'NFLS Top Ten Character Award',
    'NFLS-BCA Outstanding Student Leader',
  ],
}

export const skills = [
  {
    group: 'Building tools',
    items: ['React', 'TypeScript', 'Vite', 'Vitest', 'Firebase', 'Leaflet', 'three.js', 'GSAP', 'Building with AI coding tools'],
    usedIn: [
      { label: 'Pathways', to: '/work/pathways' },
      { label: 'ScooterTrace', to: '/more#scootertrace' },
      { label: 'Illini Day', to: '/more#illini-day' },
      { label: 'iSense', to: '/work/isense' },
    ],
  },
  {
    group: 'Research',
    items: ['Survey design', 'Adapting attitude scales', 'Scenario-based questions', 'SPSS', 'Literature review'],
    usedIn: [{ label: 'Legal Awareness Study', to: '/work/marital-rape-study' }],
  },
  {
    group: 'Making things with people',
    items: ['Directing', 'Rehearsal workshops', 'Producing shows', 'Event planning', 'Running a student café'],
    usedIn: [
      { label: 'Theater', to: '/work/theater' },
      { label: 'Coffee Station', to: '/more#coffee-station' },
    ],
  },
  {
    group: 'Creating',
    items: ['Acting', 'Writing in Chinese and English', 'Pencil drawing', 'Publicity design', 'Stage lighting cues'],
    usedIn: [
      { label: 'Theater', to: '/work/theater' },
      { label: 'Writing', to: '/story#writing' },
      { label: 'Drawing', to: '/story#drawing' },
    ],
  },
  {
    group: 'Languages',
    items: ['Mandarin (native)', 'English (fluent)', 'French (beginner)', 'Backstage translation'],
    usedIn: [{ label: 'Translation volunteer', to: '/work/theater#translation-volunteer-backstage' }],
  },
]

// The three big cards on the home page. Each one has its own page at /work/<slug>.
export const selectedWork = [
  {
    slug: 'pathways',
    hero: { src: '/images/pathways-plan.jpg', alt: 'Pathways plan page: a Computer Science + Linguistics plan by semester, with a requirements panel marking each course in progress or planned', caption: 'The plan page: each semester’s courses, with requirements tracked on the right', position: '15% top' },
    title: 'Pathways',
    // DRAFT
    summary:
      'A UIUC course-planning site that turns catalog requirements, grade data, and real section times into a four-year plan and a weekly schedule, and shows where each requirement comes from.',
    tags: ['React', 'TypeScript', 'Vite', 'Vitest', 'Firebase'],
    meta: [
      ['Role', 'Solo project, built with Claude Code'],
      ['For', 'CS 124 independent project'],
      ['Year', '2026'],
    ],
    links: [
      { label: 'Open Pathways', href: 'https://pathways-cs124.web.app' },
      // The repo is in the course's GitHub organization and may be private to course staff.
      { label: 'Code (course GitHub)', href: 'https://github.com/cs124-illinois-students/Project-Fall2026-chocolatte-tracy-330718039' },
    ],
    sections: [
      {
        heading: 'Where it started',
        // DRAFT
        paragraphs: [
          'I came to UIUC in Gender & Women’s Studies, hoping to move into Statistics & CS, with philosophy and sociology pulling at me too. Planning four years meant checking course pages, prerequisites, major requirements, past GPAs, syllabi, and section times over and over, across a dozen websites.',
          'My first version was a ChatGPT prototype. It did a lot, but most of its data had never been checked. So I started again from data I could verify.',
        ],
      },
      {
        heading: 'What it does',
        images: [
          { src: '/images/pathways-home.jpg', alt: 'Pathways landing page: Plan your four years at UIUC', caption: 'The landing page', ratio: '1800 / 924' },
          { src: '/images/pathways-courses.jpg', alt: 'Pathways course search with filters by subject, level, Gen Ed, and GPA data', caption: 'Course search across 5,904 courses', ratio: '1800 / 924' },
        ],
        list: [
          'Browse about 5,900 courses with descriptions, credit hours, prerequisites, Gen Ed categories, and past GPAs where data exists.',
          'Exam and grading breakdowns for some courses, taken from public syllabi with a link to the source. Topic tags that were inferred automatically are labeled as inferred.',
          'Build a four-year plan from your major, minor, interests, start term, and credit limits, then check it against prerequisites and degree requirements.',
          'Move, swap, and compare plans; save several; print one to bring to an advisor.',
          'Read a degree audit PDF inside the browser. The file is never uploaded.',
          'Generate conflict-free weekly schedules from real section times and copy the courses and CRNs for registration.',
          'Say so plainly when something can’t be found or can’t fit, instead of making up data or piling courses into the last semester.',
        ],
      },
      {
        heading: 'Every fact needs a source',
        images: [{ src: '/images/pathways-no-gpa.jpg', alt: 'Three course rows; the last one shows No GPA data instead of an average', caption: 'When there is no grade data, the course says so', ratio: '1800 / 327' }],
        // DRAFT
        paragraphs: [
          'Each major requirement is checked line by line against the 2026–27 catalog. Each GPA comes from real grade data. When a course has no GPA data, the page says “No GPA data” rather than showing a guess.',
          'Friends who tried it caught things I had missed. A chemistry major pointed out that the Chemistry BS alone does not guarantee ACS certification without a biochemistry course, so the app now says so. A classmate’s screenshot exposed a bug in the break-time rule for schedules, which is fixed.',
        ],
      },
      {
        heading: 'Status',
        list: [
          'Live: course browser, four-year planner, requirement checks, weekly schedules, degree audit import, saved plans.',
          '104 majors and 52 minors checked by hand so far. Covering every major and minor is still in progress.',
          'Planned: fill remaining graduation hours in one click, more track choices, sharing schedules with friends.',
          '859 automated tests.',
        ],
      },
      {
        heading: 'How it was built',
        // DRAFT
        paragraphs: [
          'I built Pathways with Claude Code. I set the product direction, decided what counted as done and which data was reliable enough to ship, and tested each feature myself before it went live. Claude Code wrote much of the code and explained it as we went.',
        ],
      },
    ],
  },
  {
    slug: 'marital-rape-study',
    hero: { src: '/images/research-title-page.jpg', alt: 'Title page of the paper: Legal Awareness and Rape Myth Acceptance in Marital Rape: A Survey Study among Chinese College Students', caption: 'The paper’s title page' },
    title: 'Legal Awareness and Rape Myth Acceptance in Marital Rape',
    shortTitle: 'Legal Awareness Study',
    // DRAFT
    summary:
      'A survey of 365 college students in Nanjing on how they understood the law around marital rape, and how that related to rape myth acceptance.',
    tags: ['Survey research', 'SPSS', 'Scale adaptation'],
    contentNote: 'This page discusses sexual violence.',
    meta: [
      ['Role', 'Independent research'],
      ['When', 'High school'],
      ['Sample', '365 college students, Nanjing'],
    ],
    links: [],
    bigNumber: { value: 'r = −0.138', caption: 'p = .008 · weak, negative, statistically significant' },
    sections: [
      {
        heading: 'The question',
        // DRAFT
        paragraphs: [
          'Chinese criminal law does not say clearly whether forced sex within marriage counts as rape. I wanted to know how college students understood the law in that gap, and whether knowing more about it went along with rejecting rape myths.',
        ],
      },
      {
        heading: 'Method',
        list: [
          'Informed consent, then demographic questions.',
          'Rape myth acceptance: selected items from the Chinese Rape Myth Acceptance Scale (CRMA).',
          'Legal awareness: scenario-based questions I wrote, drawing on the Public Understanding of Law Survey, scored from fully correct (+2) to fully incorrect (−2).',
          'Systematic random intercept sampling across universities in Nanjing; 365 valid responses.',
          'Analysis in SPSS: Pearson correlation, t-tests, and one-way ANOVA.',
        ],
      },
      {
        heading: 'What I found',
        // DRAFT
        paragraphs: [
          'Legal awareness and rape myth acceptance were weakly and negatively correlated (r = −0.138, p = .008). The relationship is statistically significant but small, and a cross-sectional survey can’t show which way it runs.',
        ],
      },
      {
        heading: 'Limits',
        list: [
          'Cross-sectional design: no causal claims.',
          'College students only, so the results don’t stand for all young people in China.',
          'Self-reported answers may lean toward what seems socially acceptable.',
          'The effect is small, so other factors not measured here likely matter more.',
        ],
      },
      {
        heading: 'What it left me with',
        // Siyuan writes this reflection.
        paragraphs: [],
      },
    ],
  },
  {
    slug: 'theater',
    hero: {
      src: '/images/finding-neverland-1.jpg',
      alt: 'Two actors in a scene from Finding Neverland, in front of a projected autumn forest',
      caption: 'Finding Neverland',
    },
    title: 'Making Theater Together',
    // DRAFT
    summary: 'Directing, acting, and organizing shows, where the final staging comes out of the whole team’s reading of the play.',
    tags: ['Directing', 'Acting', 'Producing'],
    meta: [
      ['Now', 'Sanjinzhi Theater Club, UIUC'],
      ['Before', 'Founder of the NFLS-BCA Musical Club'],
    ],
    links: [],
    sections: [
      {
        heading: 'Secret Love in Peach Blossom Land, Fall 2026',
        images: [
          { src: '/images/peach-blossom-stage-1.jpg', alt: 'Siyuan as Mrs. Jiang in a white cardigan, standing beside an actor in a nurse’s cap', caption: 'On stage as Mrs. Jiang', ratio: '3 / 4' },
          { src: '/images/peach-blossom-stage-2.jpg', alt: 'Siyuan as Mrs. Jiang alone under a spotlight', caption: 'On stage as Mrs. Jiang', ratio: '3 / 4' },
          { src: '/images/peach-blossom-polaroid.jpg', alt: 'A Polaroid of Siyuan in Mrs. Jiang’s costume, making a peace sign', caption: 'A Polaroid in Mrs. Jiang’s costume', ratio: '3 / 4' },
        ],
        // DRAFT
        paragraphs: [
          'With the Sanjinzhi Theater Club at UIUC, we performed excerpts from Secret Love in Peach Blossom Land. I played Mrs. Jiang.',
        ],
      },
      {
        heading: 'Behind the scenes',
        images: [
          { src: '/images/peach-blossom-curtain-call.jpg', alt: 'The cast at curtain call under falling confetti, with 完 projected on the wall', caption: 'Curtain call', ratio: '4 / 3' },
          { src: '/images/peach-blossom-company-1.jpg', alt: 'Cast, crew and audience gathered on the stage floor after the show', caption: 'After the show', ratio: '4 / 3' },
          { src: '/images/peach-blossom-hands-in.jpg', alt: 'The company with hands stacked in a circle', caption: 'Hands in', ratio: '4 / 3' },
          { src: '/images/peach-blossom-backstage.jpg', alt: 'Four cast members waving from behind the set', caption: 'Backstage', ratio: '4 / 3' },
          { src: '/images/peach-blossom-film.jpg', alt: 'A film photo of five cast members sitting together with scripts', caption: 'On film', ratio: '4 / 3' },
          { src: '/images/peach-blossom-circle.jpg', alt: 'The company sitting in a circle in the theater', caption: 'The company in a circle', ratio: '4 / 3' },
        ],
      },
      {
        heading: 'Penelope, in “The Challenge”',
        images: [{ src: '/images/the-challenge.jpg', alt: 'Penelope in a violet gown holding a bow, with the suitors in red sashes behind her', caption: '“The Challenge”: Penelope with the bow, the suitors in red', ratio: '3 / 2' }],
        // DRAFT, condensed from Siyuan's own essay
        paragraphs: [
          'In my high school musical club, I directed “The Challenge” from EPIC: The Musical. At first I pictured Penelope seated on a high platform, looking down at the suitors to show her authority.',
          'The actress playing Penelope pointed out that, despite being queen, she had no power to drive them away. We kept the platform, but had Penelope confront the suitors before slowly climbing the steps. Our lighting designer proposed a spotlight on her against the red-lit suitors.',
          'This was not the Penelope I had first imagined. The actress’s reading reshaped the staging, and the lighting designer’s idea gave it a picture.',
          'The cue sheet for the show set every light and stage move against the lyrics:',
        ],
        list: [
          'A white spotlight follows Penelope from beginning to end.',
          'The left lights go out. Extras clear the table and lay the bow and arrows at center stage.',
          'Blue lights flash across the room for the storm.',
          'Penelope walks to center and picks up the bow. The flashing stops, leaving only her spotlight.',
          'The suitors enter under alternating red lights, while the spotlight stays on Penelope.',
          'Marked words in the lyrics each get one red flash. Between them, the red stays on.',
          'The stairs are pushed on from backstage. The red goes out, and the spotlight follows Penelope alone as she climbs.',
        ],
      },
      {
        heading: 'The Greatest Showman, my graduation show',
        paragraphs: ['My graduation production with the musical club I founded: a full staging of The Greatest Showman, which I directed, with 60+ performers and crew and an audience of 300+.'],
        images: [
          { src: '/images/greatest-showman-cast.jpg', alt: 'The whole Greatest Showman cast and crew posing together', caption: 'Everyone, cast and crew', ratio: '3 / 2' },
          { src: '/images/greatest-showman-curtain-call.jpg', alt: 'Siyuan clapping with the cast at the Greatest Showman curtain call', caption: 'Curtain call', ratio: '3 / 2' },
        ],
      },
      {
        heading: 'Finding Neverland, Jan 2026',
        paragraphs: ['I played J. M. Barrie.'],
        images: [
          { src: '/images/finding-neverland-4.jpg', alt: 'Siyuan as J. M. Barrie in a vest and white shirt, reaching for a microphone stand', caption: 'As J. M. Barrie', ratio: '3 / 2' },
          { src: '/images/finding-neverland-2.jpg', alt: 'Two actors greeting each other on a dark stage', caption: 'On stage', ratio: '3 / 2' },
          { src: '/images/finding-neverland-3.jpg', alt: 'The cast reaching out together on stage', caption: 'The cast', ratio: '3 / 2' },
        ],
      },
      {
        heading: '“We Don’t Talk About Bruno”, May 2026',
        paragraphs: ['I played Pepa.'],
        images: [
          { src: '/images/bruno-1.jpg', alt: 'Siyuan in a yellow dress on stage with other performers', caption: 'As Pepa', ratio: '3 / 2' },
          { src: '/images/bruno-2.jpg', alt: 'Siyuan in a yellow dress pointing upward beside two performers', caption: 'On stage', ratio: '3 / 2' },
          { src: '/images/bruno-rehearsal.jpg', alt: 'The cast rehearsing in a classroom', caption: 'Rehearsal', ratio: '3 / 2' },
        ],
      },
      {
        heading: 'Hamilton, May 30, 2025',
        paragraphs: ['I played Alexander Hamilton.'],
        images: [
          { src: '/images/hamilton-2.jpg', alt: 'Siyuan as Hamilton in a green coat, holding hands with an actor in a cream gown', caption: 'As Alexander Hamilton', ratio: '3 / 2' },
          { src: '/images/hamilton-3.jpg', alt: 'Siyuan as Hamilton, seen from behind, taking the hand of an actor in a blue gown while the ensemble reaches toward them', caption: 'With the ensemble', ratio: '3 / 2' },
          { src: '/images/hamilton.jpg', alt: 'Siyuan as Hamilton in a green coat, pointing a finger at an actor in a white gown', caption: 'On stage', ratio: '3 / 2' },
        ],
      },
      {
        heading: 'Odysseus, in “Dangerous”',
        images: [
          { src: '/images/dangerous.jpg', alt: 'Siyuan as Odysseus on stage beside a performer in a white and gold costume', caption: 'On stage as Odysseus', ratio: '3 / 2' },
          { src: '/images/dangerous-2.jpg', alt: 'Siyuan as Odysseus holding a blade toward a performer in white and gold, against an orange backdrop', caption: 'On stage as Odysseus', ratio: '3 / 2' },
          { src: '/images/odysseus-backstage.jpg', alt: 'Siyuan backstage in a white draped costume, making a peace sign', caption: 'Backstage, in costume', ratio: '3 / 2' },
        ],
        paragraphs: ['I played Odysseus in “Dangerous” from EPIC: The Musical.'],
      },
      {
        heading: 'More from the stage',
        images: [
          { src: '/images/circe-saga.jpg', alt: 'A performer in a flower crown with arms open above two seated performers', caption: 'EPIC: The Musical, Circe Saga, as Circe · Aug 2024', ratio: '3 / 2' },
          { src: '/images/god-games.jpg', alt: 'Two performers in Greek-style costumes facing each other', caption: 'EPIC: The Musical, God Games, as Hera · Christmas show, Dec 2024', ratio: '3 / 2' },
          { src: '/images/red-and-black-julien.jpg', alt: 'Siyuan in a vest and white shirt walking hand in hand with a performer in a pink gown', caption: 'Le Rouge et le Noir, as Julien · Christmas show, Dec 2025', ratio: '3 / 2' },
          { src: '/images/worth-it.jpg', alt: 'Siyuan seated alone at a wooden desk on stage', caption: 'SUFFS, “Worth It” · May 2026', ratio: '3 / 2' },
        ],
      },
      {
        heading: 'Translation volunteer, backstage',
        paragraphs: [
          'I volunteered as a translator for productions of Notre-Dame de Paris and Riverdance, and watched both curtain calls from the wings.',
        ],
        images: [
          { src: '/images/notre-dame-backstage.jpg', alt: 'The cast of Notre-Dame de Paris at curtain call, seen from the wings', caption: 'Notre-Dame de Paris · Oct 19–20, 2024', ratio: '1 / 1' },
          { src: '/images/riverdance-backstage.jpg', alt: 'Riverdance dancers at curtain call, seen through the wings past a stage light', caption: 'Riverdance · Jan 17, 2026', ratio: '1 / 1' },
        ],
      },
      {
        heading: 'Earlier work',
        images: [
          { src: '/images/musical-club-recruitment.jpg', alt: 'Musical Club members waving at their recruitment table', caption: 'Musical Club recruitment day', ratio: '3 / 2' },
          { src: '/images/club-fair.jpg', alt: 'Siyuan and classmates talking with a teacher at the Musical Club table at a club fair', caption: 'Musical Club at the club fair', ratio: '3 / 2' },
        ],
        list: [
          'Founded the NFLS-BCA Musical Club.',
          'Organized a seminar with the Mythology Club on women in The Odyssey, The Penelopiad, and EPIC: The Musical.',
          'Directed or helped coordinate 15+ productions over six years.',
        ],
      },
    ],
  },
]

// Full pages for some More Work items, at /work/<slug>. Same shape as selectedWork,
// but they are not on the homepage or in the Selected Work menu.
export const workPages = [
  {
    slug: 'isense',
    title: 'iSense',
    // DRAFT
    summary:
      'A mobile web app for comparing walking routes across the UIUC campus by noise, crowds, sunlight, and walking time, for students who find some routes harder to walk than others.',
    tags: ['React', 'TypeScript', 'Vite', 'Express', 'Google Maps', 'PWA'],
    meta: [
      ['Team', 'Four people, Code Ada 2026 Tech for Equity hackathon (24 hours)'],
      ['Built with', 'Replit Agent'],
      ['Year', '2026'],
    ],
    links: [{ label: 'Code', href: 'https://github.com/chocolatte-tracy/iSense-uiuc' }],
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'Map apps pick the fastest route. For a student who is sensitive to noise, crowds, or sun, the fastest route is not always the one they can comfortably walk. iSense lets you say what matters to you and then explains which route fits best, and why.',
        ],
      },
      {
        heading: 'What it does',
        images: [
          { src: '/images/isense-preferences.jpg', alt: 'iSense Preferences screen: importance sliders for noise, crowds, sunlight and walking time that add up to 100%, and comfort limits for each', caption: 'How much each factor matters, and how much of it you can take', ratio: '552 / 1200' },
          { src: '/images/isense-routes.jpg', alt: 'iSense Routes screen: Route A recommended as a provisional match, with other eligible routes and one route outside the comfort limits', caption: 'The recommendation, with the other routes and the reason', ratio: '552 / 1200' },
        ],
        list: [
          'Two separate questions: how much each factor matters (four shares that always add up to 100%, each one lockable), and how much of it feels manageable (a comfort limit for noise, crowds, and sunlight).',
          'A limit on extra walking time compared with the fastest route.',
          'A recommended route with the reason it was picked, the other routes that still fit, and the ones outside your limits.',
          'A “Navigate with Google Maps” link for each route, with waypoints.',
          'Sunlight counts only in daytime, from the sunrise and sunset times on campus.',
          'Anonymous community reports of noise and crowds. They are shown as unverified notes and never change the ranking.',
        ],
      },
      // DRAFT: waiting for Siyuan to say which parts she built.
      { heading: 'My part' },
      {
        heading: 'Being honest about the data',
        paragraphs: [
          'iSense does not measure noise, crowds, or sunlight. The demo covers one trip, Main Quad to Grainger Engineering Library, with three routes the team researched. Their noise, crowd, and sun values are made-up demo numbers, and the app says so on every screen. The scoring thresholds are guesses that would need user research.',
        ],
      },
      {
        heading: 'Status',
        list: [
          'Prototype. The screenshots here come from the app running on my computer with demo data.',
          'Live walking routes from the Google Routes API are built but switched off.',
          'Not checked for accessibility, safe crossings, or entrances, and not tested for navigation on a real phone.',
        ],
      },
    ],
  },
]

// The /more page.
export const moreWork = [
  {
    title: 'ScooterTrace',
    // DRAFT
    summary:
      'A campus app for reporting and recovering stolen scooters. I built the sighting report flow, the Explore Map, the visual redesign, and the points system.',
    team: 'Team of 3 · CS 124 Honors · built with Claude Code',
    tags: ['React', 'Leaflet', 'three.js', 'GSAP', 'FastAPI'],
    details: [
      'Five-step sighting report: photos, place and time, scooter details, review, done. Includes a draggable map pin, saved drafts, duplicate warnings, and a safety reminder.',
      'Explore Map with filters, where the reporter’s identity is never sent to the owner.',
      'Match alerts and a scoring rule, tuned with a simulation of 60 stolen scooters and 494 reports. False alerts fell from 15 to 7, but at the default strict threshold it found only 9 of 94 true matches. This feature is in a pull request that has not been merged yet.',
    ],
    // Screenshots taken from the main branch running locally with the repo's demo data.
    images: [
      { src: '/images/scootertrace-landing.jpg', alt: 'ScooterTrace home page: Your Scooter. Your Identity., above a 3D scooter', caption: 'The home page redesign', ratio: '1800 / 1125' },
      { src: '/images/scootertrace-step1.jpg', alt: 'Report a sighting, step 1 of 4: add photos of the scooter from two or more angles', caption: 'Step 1 of the sighting report', ratio: '1800 / 1125' },
      { src: '/images/scootertrace-points.jpg', alt: 'Points page: weekly leaderboard, points for reporting sightings and registering a scooter', caption: 'Points and the weekly leaderboard (demo data)', ratio: '1800 / 1125' },
    ],
    links: [
      { label: 'Open ScooterTrace', href: 'https://scootertrace.northcentralus.cloudapp.azure.com/' },
      { label: 'Code', href: 'https://github.com/Sriramnat100/cs124hprojectfa26' },
      { label: 'Match alerts PR (not merged)', href: 'https://github.com/Sriramnat100/cs124hprojectfa26/pull/8' },
    ],
  },
  {
    title: 'iSense',
    // DRAFT
    summary:
      'A mobile web app, made at a 24-hour hackathon, for comparing campus walking routes by noise, crowds, sunlight, and walking time, instead of speed alone.',
    team: 'Team of 4 · Code Ada 2026 hackathon · built with Replit Agent',
    tags: ['React', 'TypeScript', 'Express', 'Google Maps'],
    details: [],
    images: [
      { src: '/images/isense-preferences.jpg', alt: 'iSense Preferences screen: importance sliders and comfort limits', caption: 'Preferences', ratio: '552 / 1200' },
      { src: '/images/isense-routes.jpg', alt: 'iSense Routes screen: Route A recommended as a provisional match, with other eligible routes below', caption: 'Routes (demo data)', ratio: '552 / 1200' },
    ],
    page: '/work/isense',
    links: [{ label: 'Code', href: 'https://github.com/chocolatte-tracy/iSense-uiuc' }],
  },
  {
    title: 'Illini Day',
    // DRAFT
    summary:
      'A planner I built for my own first semester: courses, assignments, events, and walking time in one calendar, so I can see how much time I actually have.',
    team: 'Solo · built with AI tools',
    tags: ['JavaScript', 'Browser extension', 'Google Maps'],
    details: [
      'Spotting a clash between the CodeAda hackathon and my Statistics discussion a week and a half early let me switch sections with my TA’s help.',
    ],
    images: [{ src: '/images/illini-day.jpg', alt: 'Illini Day week view: classes, meals and campus events laid out by day, with a sidebar for calendars and a home base', caption: 'A week in Illini Day', ratio: '1800 / 926' }],
    links: [
      { label: 'Open Illini Day', href: 'https://illini-day-planner.xdfvvb7ymf.chatgpt.site/' },
      { label: 'Code', href: 'https://github.com/chocolatte-tracy/Illini-day' },
    ],
  },
  {
    title: 'Coffee Station',
    // DRAFT
    summary:
      'A student-run coffee station at my high school that I ran with four friends. During exam season we swapped coffee for self-serve bread and cookies, and later added a microwave so students could heat their own drinks and lunches.',
    team: 'Team of 5 · high school',
    tags: ['Operations', 'Listening to customers'],
    // From Siyuan's HIA essay.
    details: [
      'During winter finals, one friend had only ten minutes between two exams and no time for lunch, and none of us could make coffee every day while studying.',
      'I proposed self-service bread and cookies instead. Students could grab something between exams, and, surprisingly, our profits went up.',
      'When a student asked for hot milk, we bought a microwave so students could heat their own drinks without extra staff. Soon they were warming their lunches there too.',
    ],
    images: [
      { src: '/images/coffee-station-team.jpg', alt: 'Five students around a desk, raising small paper cups of coffee', caption: 'The Coffee Station team', ratio: '1320 / 731', className: 'figure-wide' },
      { src: '/images/coffee-station-menu.jpg', alt: 'Bilingual coffee menu: Americano, Latte, Green Bean Latte, Matcha with Jasmine Tea, and a note on the beans', caption: 'Our menu', ratio: '1 / 1', position: 'top' },
      { src: '/images/coffee-station-setup.jpg', alt: 'An espresso machine, cups and supplies set out on school desks by a window', caption: 'The station by the window', ratio: '1 / 1' },
      { src: '/images/coffee-station-drink.jpg', alt: 'A sparkling drink in a clear cup on a table by the window', caption: 'A drink on the table', ratio: '1 / 1', position: '65% center' },
    ],
    links: [],
  },
]

// Writing pieces, each with its own page at /writing/<slug>.
export const writing = [
  {
    slug: 'mo-yanqing',
    title: 'Mo Yanqing',
    kind: 'Creative writing',
    intro: 'An original character I created: a woman raised as a son who becomes a court official in a fictional dynasty.',
    // Siyuan's own text, verbatim.
    paragraphs: [
      'I have always loved stories about women disguised as men.',
      'Imagine a courteous, composed scholar-official in ancient China, dressed in official robes and debating affairs of state. Her colleagues respect her learning and praise her as a true junzi, a Confucian gentleman, never suspecting that “Official Mo” is a woman. As a reader, I find something delightful in knowing what the other characters do not. I especially love how her female identity and junzi elegance coexist so naturally.',
      'Out of this love, I created Mo Yanqing.',
      'Born in a fictional dynasty, she lost her twin brother at five. To preserve the family’s inheritance, her father changed her entry in the family register from “eldest daughter” to “second son.” She grew up as the Mo family’s young master, received a scholar’s education, placed first in the imperial examination at nineteen, and became a court official.',
      'At first, I simply enjoyed imagining her story: how she would handle court debates and friendships, and how her secret might come out. But as her life grew fuller, one common ending began to trouble me.',
      'Why do so many such stories have the heroine simply “return” to womanhood once she is unmasked?',
      'Yanqing has lived under a male social identity since she was five. Her knowledge, temperament, ambitions, and relationships all took shape within that life. She is no time traveler with modern ideas about gender, nor does she have a female identity waiting to be reclaimed. If she were exposed, what would her past twenty years mean?',
      'To keep her choices true to her upbringing, I began asking how identity forms. Does she need a clear definition of her gender? Or does she care more about why society lets gender alone decide a person’s education, career, and status?',
      'Gradually, I realized the dramatic irony I loved came from society’s differing interpretations of gender. Officials at court can sincerely admire Yanqing’s talent while believing women unfit for office. Their praise is genuine, yet her secret exposes the contradiction in their assumptions.',
      'Writing Yanqing became more than enjoying a favorite trope. Drawing on sociology and gender theory, I began to examine how institutions, education, and social expectations shape a person. I also grew more cautious of any view that explains an entire life through a single label.',
      'Yet Yanqing is more than a question.',
      'She handles government affairs, discusses poetry with friends, and struggles in relationships because of her pride and restraint. She may think about gender, or go a whole day without it crossing her mind. I want her to have a full life, with her secret as only one part.',
      'I still enjoy the knowing smiles these stories bring. But creating Yanqing has taught me that understanding a person means attending to her upbringing, her relationships, and the parts of her that existing concepts may not fully describe.',
      'I created Mo Yanqing, but I am in no hurry to explain her whole life. There are many more stories to write and questions to explore.',
    ],
  },
  {
    slug: 'penelope',
    // DRAFT title; the text below is Siyuan's own essay, verbatim.
    title: 'Looking for Penelope',
    kind: 'Essay',
    intro: 'On Penelope, Boccaccio, Margaret Atwood, and directing “The Challenge” from EPIC: The Musical.',
    paragraphs: [
      'I had always known Penelope as the woman who waited.',
      'She waited for her husband to return, for her son to grow up, weaving by day and unraveling her work by night to delay the suitors. In high school, I found little interest in her story. I preferred strong, independent female protagonists who succeeded without relying on anyone else. Penelope seemed merely a faithful wife.',
      'That changed during Leading by Example, a humanities course I took at Barnard College. Our professor introduced Boccaccio’s Concerning Famous Women, in which he praised Penelope’s intelligence and cunning (astutia), alongside her chastity.',
      'Boccaccio had not changed Penelope’s story, but he had changed where I directed my attention; my professor offered another interpretation without telling us how to judge her. I began searching for Penelope’s agency: what choices could she make within her long years of waiting? Yet I also questioned myself. Why did she have to be intelligent or independent for me to admire her? Was I simply replacing one standard for defining her with another?',
      'Later, while discussing EPIC: The Musical, my professor recommended Margaret Atwood’s The Penelopiad, which retells the story through Penelope’s and her maids’ voices. I began to ask whose perspectives my own reading had left out.',
      'A year later, I directed “The Challenge” from EPIC in my musical club. Through three workshops with everyone involved, I continued exploring Penelope’s agency, this time through performance.',
      'Initially, I envisioned her seated on an elevated platform, looking down upon the suitors to convey her authority. But the actress playing Penelope pointed out that, despite being queen, she lacked the power to drive them away. Perhaps her determination arose precisely from her isolation.',
      'We kept the platform but had Penelope confront the suitors before gradually ascending the steps. Our lighting designer proposed a spotlight on Penelope, contrasting with the red-lit space occupied by the suitors. For her ending pose, she faced the audience, with determination, uncertainty, love, and emotions we could not fully define.',
      'This was not the Penelope I had first imagined. The actress’s interpretation reshaped the staging; the lighting designer’s ideas enriched her portrayal. Together, we created a Penelope that no single interpretation could fully capture. When she looked toward the audience, what Penelope did they see?',
      'Throughout these workshops, we were searching for Penelope’s agency. I had first tried to express it through her authority. Together, we found her agency is in the choices she made within constraints she couldn’t escape. And while searching for her agency, we were also exercising our own.',
      'I had previously understood my club as a team with divided responsibilities, working toward a shared goal. But who gets to define that goal? In our workshops, each member’s interpretation helped shape the production, and our shared vision evolved through our discussions.',
    ],
  },
  {
    slug: 'field-note',
    title: 'Field Note: Mulan Huakai',
    kind: 'Field note',
    intro: 'From a visit to a community organization for migrant women workers in Dongshagezhuang, Beijing.',
    // Siyuan's own text, verbatim. She may expand it from her Chinese notes.
    paragraphs: [
      'On my first visit to Mulan Huakai (木兰花开), a community organization for migrant women workers in Beijing, I watched the Mulan Arts troupe rehearse a dance with two college volunteers. Curious, we asked the volunteers how they taught the women to dance. They smiled and corrected us: in that atmosphere, you simply follow along and dance. Rather than instructors, they had become part of the group, dancing and creating with the women.',
    ],
  },
  {
    slug: 'reading-notes',
    title: 'Reading Notes: Secret Love in Peach Blossom Land',
    kind: 'Reading notes',
    intro: 'On Old Tao’s Peach Blossom Land and Jiang Binliu’s Shanghai of 1948.',
    // Waiting for Siyuan's English version.
    paragraphs: [],
  },
]

// "How I got here" on the Story page, newest first. Facts from Siyuan's resume and notes.
export const timeline = [
  {
    when: 'Fall 2026',
    where: 'University of Illinois Urbana-Champaign',
    items: [
      { text: 'Built Pathways for my CS 124 independent project.', to: '/work/pathways' },
      { text: 'Built ScooterTrace with a team of three in CS 124 Honors.', to: '/more#scootertrace' },
      { text: 'Built iSense, a sensory-friendly campus walking route planner, with a team of four at the Code Ada Tech for Equity hackathon.', to: '/work/isense' },
      { text: 'Played Mrs. Jiang with the Sanjinzhi Theater Club.', to: '/work/theater#secret-love-in-peach-blossom-land-fall-2026' },
    ],
  },
  {
    when: 'Grades 11–12',
    where: 'NFLS-BCA, Nanjing',
    items: [
      { text: 'Ran the student Coffee Station with four friends.', to: '/more#coffee-station' },
      { text: 'Surveyed 365 college students for my research on legal awareness and rape myth acceptance.', to: '/work/marital-rape-study' },
    ],
  },
  {
    when: 'Grades 10–12',
    where: 'NFLS-BCA, Nanjing',
    items: [
      'Student Council: from Grade 10 affairs minister to Prime Minister, representing about 300 students. Set up mutual-aid boxes with free menstrual products.',
      { text: 'Founded the Musical Club and directed The Greatest Showman.', to: '/work/theater#the-greatest-showman-my-graduation-show' },
      { text: 'Brought back the school prom with three classmates, rebuilding it from scratch. The four of us raised ¥12,000+ in sponsorship. I designed and ran publicity on our WeChat account, planned the event program, contacted venues, found sponsors, and made the seating chart.', href: 'https://mp.weixin.qq.com/s/TDl8hvUDY2XLCKXuqefjaA', label: 'Recap (WeChat, in Chinese)' },
    ],
  },
  {
    when: 'Grades 7–12',
    where: 'NFLS and NFLS-BCA, Nanjing',
    items: [{ text: 'Culture & Arts Representative. Directed or helped coordinate 15+ productions.', to: '/work/theater' }],
  },
]

// "More" under Writing on the Story page: short pieces that don't need their own page.
// Each item: { kind: 'Poem', title: '...', date: '2025', text: ['paragraph', ...], href: 'optional link', lang: 'zh' (optional) }
// Only add pieces Siyuan has chosen to publish. Empty list = section hidden on the live site.
export const writingMore = [
  {
    kind: 'Field note · in Chinese',
    title: '东沙各庄的木兰花开',
    lang: 'zh',
    text: [
      '坐落于5环到6环到交界处的东沙各庄，与北京城内风格迥异。小县城式样的电线从人家阳台上穿过，裸露的电线上搭着衣服。',
      '木兰花开的基地就这么着呆在一个转角处的老房子里。放满了绘本的活动房里，塑料桌子椅子还是幼儿园做活动小朋友坐的那种。对着活动房的是一条过道，过道旁一个个房间就是一家家的住所。',
      '木兰的办公室就是租的其中一间采光不足，窗户小小的房间。和学校宿舍差不多的房间里各种功能要一应俱全，厨房，床，书桌，厕所，被挤在一起构成了东沙客庄租房子住的常态。但是就是这样的老房子成为了流动女工们精神世界里的“娘家”。',
      '在这里，她们能被看见，能讲出自己的故事，能被人倾听和理解，能展示自己的才华。我们去的第一天，看到木兰文艺队在排练舞蹈，旁边是两位大学生志愿者。当问及她们是怎样“帮助”姐妹们时，我们最初的设想逐渐被改变：她们否认了“教姐妹们跳舞”的说法，说：“在那个氛围里你就跟着跳呗。”大家是在融入这里的社群，这样开展的活动是扎根于基层的，是“共创”的。',
      '她们在尽可能的缓解问题。基层女性的主体性常常不被看见。尤其是在户籍制度下，孩子无法在父母工作的城市里考试，就只得回老家读书。此时的很多母亲会选择做家庭主妇，来“陪读”。因为传统的家庭中心价值观中，女性是要“顾家”的。而作为家庭主妇的她们，贡献却常常不被看见，被“就应该”三字堆起的高墙阻拦在“做自己”这个选择的外面。于是个人的主体性渐渐丧失，变得完全绕着孩子转的母亲。而通过丰富精神世界，通过讲述她们自己的故事，她们从而能够重构自我，成为她们自己。',
      '于是我在想，我为什么要学社会学？我要学怎样的社会学？很久以前我就知道社会学必须要实地的研究，真切的体会。但是从未有像这次经历一样深刻的让我意识到脚踏实地的重要性。研究流动女工都需要扎根于土壤，融入进这个社群。一个从未真正融入的人仅凭几篇论文，几页书籍，是很难贴近现实中的她们遇到的问题的，也就学不到真正的东西，写不出好的文章。可能我就是因为这个原因喜欢上的社会学。',
    ],
    to: '/writing/field-note',
    linkLabel: 'Read the English field note',
  },
  {
    kind: 'Short essay · in Chinese',
    title: '幸福的秘诀是爱本身',
    lang: 'zh',
    text: [
      '常常被这个世界对我的温柔震撼到。何德何能遇到这么好的你、这么好的老师教授同学学长学弟学妹、这么好的大家。',
      'cc说的没错。我确实是在无时无刻感到幸福着。',
      '我幸福的秘诀是爱本身。',
      '总有人愿意无条件的帮助我🥺怎么能这么好。我时常愧于没有回馈给他们同样分量的爱。这世界对我慷慨而包容，好像世间一切都能在我面前展开，而许诺我更好的明天。我仍在学着去爱别人。我足够爱爱我的这些人吗。',
    ],
  },
  {
    kind: 'Reading notes · in Chinese',
    title: '《暗恋桃花源》：天堂，还是监狱？',
    lang: 'zh',
    text: [
      '桃花源作为一个没有过去和现在，没有时间概念的地方究竟是天堂，还是监狱？',
      '桃花源剧组给的答案是，老陶依然在尝试寻回属于自己的关系（春花），即便这不美好，但是在桃花源里的世界不是他的；',
      '而暗恋的问题就在，第一幕的时候云和江的对话就有“一切好像都停止了”。后来的江滨柳尝试把时间停止，40余年一遍又一遍重温那个记忆中的场景，或许对于江滨柳而说，他认为桃花源是美好的事情，因为他可以进入那样的空间去重温记忆。甚至于，不至于错过她。但是现实不会停止，现实世界会将沉浸于过去的人的回忆打断，会把在理想世界里遨游的人的泡泡戳破。这是两个剧组的交汇点，也是这个剧本的结构之一。',
      '老陶进入桃花源是因为现实世界太痛苦，所以他进入了一个被重新组织过后，理想的世界，我觉得这是老陶对于过去的想象。所以这里出现了一个矛盾所在：当他进入桃花源，他想象中的春花不存在，他回到现实时，他想要的春花也不存在。所以他哪里都回不去。桃花源记里的桃花源是一个真正的理想世界，但是老淘发现，这个所谓的理想世界也是容不下他的，就像春花点出的那句“监狱啊”，这所谓的桃花源我觉得更像一种记忆的牢笼，没有时间概念，好像停滞不动了，就像去台湾的那些人里的大陆。这就和江滨柳联系在了一起。他不断把现实停止。或者说，他的精神世界一直停滞在上海，他一遍遍回想记忆中的场景，一遍遍回想记忆中的云之凡和记忆中的大陆。他对云之凡的情感不只是爱情，更多是一种对过去的怀念，对故土的眷恋，他把这些寄托在了云之凡这个人的身上，所以才会想念她想念40年。而他们二人的相见，是为了点出他们错过的不只是彼此，而是一个已经无法恢复的时代，时间，和人生。他们是被时代浪潮裹挟的，悲剧人物。他们在江滨柳病重时相遇，记忆中的人重新成为了现实中的人，这个时候“暗恋”就结束了，而如果没有这场重逢，江滨柳的“桃花源”就永远不会被戳破，那个有云之凡的1948年的上海就不会被现实闯入。桃花源里的人不断想逃进一个理想世界，而暗恋里的江滨柳已经逃进去了，而两者相同的点就是都被现实世界打开了门，时间是无法回溯的。',
    ],
    to: '/work/theater#secret-love-in-peach-blossom-land-fall-2026',
    linkLabel: 'See the production',
  },
  {
    kind: 'Director’s notes',
    title: 'Lighting “The Challenge”',
    text: [
      'For “The Challenge” from EPIC: The Musical, the cue sheet set every light and stage move against the lyrics. A white spotlight follows Penelope from beginning to end. Blue lights flash for the storm; red lights pulse as the suitors enter, with one red flash on each marked word. At the end the red goes out, the stairs are pushed on, and the spotlight follows Penelope alone as she climbs.',
    ],
    to: '/work/theater#penelope-in-the-challenge',
    linkLabel: 'See the staging and the photo',
  },
]

// "Questions I keep returning to" on the Story page.
// Each one is quoted exactly from Siyuan's own writing, with a link to where it comes from.
export const questions = [
  {
    q: 'Why do so many such stories have the heroine simply “return” to womanhood once she is unmasked?',
    from: { label: 'Mo Yanqing', to: '/writing/mo-yanqing' },
  },
  {
    q: 'Why did she have to be intelligent or independent for me to admire her?',
    from: { label: 'Looking for Penelope', to: '/writing/penelope' },
  },
  {
    q: 'But who gets to define that goal?',
    from: { label: 'Looking for Penelope', to: '/writing/penelope' },
  },
  {
    q: 'Why couldn’t I access everything from my phone?',
    from: { label: 'Illini Day', to: '/more#illini-day' },
  },
]

// A row of photos at the top of the Story page.
export const storyPhotos = [
  { src: '/images/graduation-speech.jpg', alt: 'Siyuan in a graduation gown giving a speech at a podium', caption: 'Graduation speech, Nanjing Foreign Language School', ratio: '3 / 4' },
  { src: '/images/student-council-speech.jpg', alt: 'Siyuan speaking on stage with a microphone', caption: 'Student council election speech', ratio: '3 / 4' },
  { src: '/images/hosting.jpg', alt: 'Siyuan in a black blazer holding a microphone and cue cards in front of a blue curtain', caption: 'Hosting the arts festival', ratio: '3 / 4' },
  { src: '/images/mulan-huakai-door.jpg', alt: 'Siyuan smiling at the door of Mulan Huakai', caption: 'At the door of Mulan Huakai', ratio: '3 / 4' },
  { src: '/images/nougat.jpg', alt: 'Pieces of freshly cut nougat on a wooden board, with wrapped candies nearby', caption: 'Making nougat together', ratio: '3 / 4' },
  { src: '/images/prom-planning-team.jpg', alt: 'Siyuan and two friends in prom dresses taking a mirror selfie', caption: 'With the prom planning team', ratio: '3 / 4' },
]

// "Drawing & design" on the Story page.
export const drawing = [
  {
    title: 'Bronze vessels',
    note: 'Pencil studies of ancient Chinese bronze vessels, mostly drawn on postcards.',
    images: [
      { src: '/images/bronze-jia.jpg', alt: 'Pencil drawing of a jia, a three-legged bronze wine vessel', caption: 'Jia 斝' },
      { src: '/images/bronze-he.jpg', alt: 'Pencil drawing of a he, a bronze wine vessel with a spout and taotie pattern, on an envelope', caption: 'He 盉' },
      { src: '/images/bronze-yi.jpg', alt: 'Pencil drawing of a yi, a bronze pouring vessel with a long spout, a looped handle, and four patterned legs', caption: 'Yi 匜' },
      { src: '/images/bronze-gu.jpg', alt: 'Pencil drawing of a tall bronze gu vessel on a postcard', caption: 'Gu 觚' },
      { src: '/images/bronze-vase.jpg', alt: 'Pencil drawing of a bronze vessel on a postcard' },
      { src: '/images/bronze-bird.jpg', alt: 'Pencil drawing of a bird-shaped bronze vessel on a postcard' },
    ],
  },
  {
    title: 'Wuxian',
    note: 'A copy of Wuxian from The Legend of Hei (罗小黑战记).',
    images: [{ src: '/images/wuxian.jpg', alt: 'Digital drawing of Wuxian, a long-haired character in white and teal robes' }],
  },
  {
    title: 'A poster for Women’s Day',
    note: 'I loved the musical SUFFS, so I designed my school’s Women’s Day poster about Inez Milholland.',
    images: [{ src: '/images/suffs-poster.jpg', alt: 'Purple poster about suffragist Inez Milholland, titled “How long must women wait for liberty?”' }],
  },
]
