window.DEFAULT_QUESTIONS = [
  // TV-serie
  { id: 1, year: 1994, title: "Vänner (Friends) – Intro", category: "TV-serie", deezerQuery: 'artist:"The Rembrandts" track:"I\'ll Be There for You"', fallbackQuery: "Friends Theme Rembrandts", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 2, year: 2011, title: "Game of Thrones – Intro", category: "TV-serie", deezerQuery: 'artist:"Ramin Djawadi" track:"Main Title"', fallbackQuery: "Game of Thrones Main Title Ramin Djawadi", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 3, year: 2005, title: "The Office (US) – Intro", category: "TV-serie", deezerQuery: 'artist:"Jay Ferguson" track:"The Office"', fallbackQuery: "The Office US Theme Song", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 4, year: 1989, title: "The Simpsons – Intro", category: "TV-serie", deezerQuery: 'artist:"Danny Elfman" track:"The Simpsons"', fallbackQuery: "The Simpsons Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 5, year: 2008, title: "Breaking Bad – Intro", category: "TV-serie", deezerQuery: 'artist:"Dave Porter" track:"Breaking Bad"', fallbackQuery: "Breaking Bad Main Title Theme", videoId: "", audio: "", synth: "", start: 0, end: 12 },
  { id: 6, year: 2016, title: "Stranger Things – Intro", category: "TV-serie", deezerQuery: 'artist:"Kyle Dixon" track:"Stranger Things"', fallbackQuery: "Stranger Things Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 7, year: 1999, title: "The Sopranos – Intro", category: "TV-serie", deezerQuery: 'artist:"Alabama 3" track:"Woke Up This Morning"', fallbackQuery: "Woke Up This Morning Sopranos", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 8, year: 1989, title: "Seinfeld – Basslingan & Intro", category: "TV-serie", deezerQuery: 'track:"Seinfeld Theme"', fallbackQuery: "Seinfeld Theme", videoId: "", audio: "", synth: "", start: 0, end: 12 },
  { id: 9, year: 1993, title: "Arkiv X (The X-Files) – Intro", category: "TV-serie", deezerQuery: 'artist:"Mark Snow" track:"Materia Primoris"', fallbackQuery: "The X-Files Theme Mark Snow", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 10, year: 1990, title: "Twin Peaks – Intro", category: "TV-serie", deezerQuery: 'artist:"Angelo Badalamenti" track:"Twin Peaks Theme"', fallbackQuery: "Twin Peaks Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 11, year: 1990, title: "Fresh Prince in Bel-Air – Intro", category: "TV-serie", deezerQuery: 'artist:"DJ Jazzy Jeff" track:"Fresh Prince"', fallbackQuery: "Fresh Prince of Bel Air Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 12, year: 2018, title: "Succession – Intro", category: "TV-serie", deezerQuery: 'artist:"Nicholas Britell" track:"Succession"', fallbackQuery: "Succession Main Title Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },

  // Film
  { id: 13, year: 1977, title: "Star Wars – Huvudtemat", category: "Film", deezerQuery: 'artist:"John Williams" track:"Main Title" "Star Wars"', fallbackQuery: "Star Wars Main Theme John Williams", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 14, year: 1993, title: "Jurassic Park – Huvudtemat", category: "Film", deezerQuery: 'artist:"John Williams" track:"Theme from Jurassic Park"', fallbackQuery: "Jurassic Park Theme John Williams", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 15, year: 2001, title: "Harry Potter – Hedwig's Theme", category: "Film", deezerQuery: 'artist:"John Williams" track:"Hedwig\'s Theme"', fallbackQuery: "Hedwig's Theme Harry Potter", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 16, year: 1975, title: "Hajen (Jaws) – Huvudtemat", category: "Film", deezerQuery: 'artist:"John Williams" track:"Main Title" "Jaws"', fallbackQuery: "Jaws Theme John Williams", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 17, year: 1981, title: "Indiana Jones – Raiders March", category: "Film", deezerQuery: 'artist:"John Williams" track:"The Raiders March"', fallbackQuery: "Raiders March Indiana Jones", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 18, year: 1976, title: "Rocky – Gonna Fly Now", category: "Film", deezerQuery: 'artist:"Bill Conti" track:"Gonna Fly Now"', fallbackQuery: "Gonna Fly Now Rocky", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 19, year: 2003, title: "Pirates of the Caribbean – He's a Pirate", category: "Film", deezerQuery: 'artist:"Klaus Badelt" track:"He\'s a Pirate"', fallbackQuery: "He's a Pirate Pirates of the Caribbean", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 20, year: 1994, title: "Lejonkungen – Circle of Life", category: "Film", deezerQuery: 'artist:"Elton John" track:"Circle of Life"', fallbackQuery: "Circle of Life Lion King", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 21, year: 1984, title: "Ghostbusters – Ledmotivet", category: "Film", deezerQuery: 'artist:"Ray Parker Jr." track:"Ghostbusters"', fallbackQuery: "Ghostbusters Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 22, year: 2001, title: "Sagan om ringen – Concerning Hobbits", category: "Film", deezerQuery: 'artist:"Howard Shore" track:"Concerning Hobbits"', fallbackQuery: "Concerning Hobbits Lord of the Rings", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 23, year: 1962, title: "James Bond – Huvudtemat", category: "Film", deezerQuery: 'artist:"John Barry" track:"James Bond Theme"', fallbackQuery: "James Bond Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 24, year: 1985, title: "Tillbaka till framtiden – Huvudtemat", category: "Film", deezerQuery: 'artist:"Alan Silvestri" track:"Back to the Future"', fallbackQuery: "Back to the Future Main Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },

  // TV-spel (med dina uppladdade original-MP3:or)
  { id: 25, year: 1985, title: "Super Mario Bros (NES)", category: "TV-spel", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/super-mario-bros.mp3", synth: "", start: 0, end: 15 },
  { id: 28, year: 1991, title: "The Legend of Zelda: A Link to the Past", category: "TV-spel", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/1-a-title-link-to-the-past.mp3", synth: "", start: 0, end: 15 },
  { id: 35, year: 1980, title: "Pac-Man", category: "TV-spel", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/pac-man.mp3", synth: "", start: 0, end: 10 },
  { id: 68, year: 1998, title: "Metal Gear Solid – Alert!", category: "TV-spel", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "", synth: "mgs_alert", start: 0, end: 3 },
  { id: 27, year: 2009, title: "Minecraft – Sweden (Piano)", category: "TV-spel", deezerQuery: 'artist:"C418" track:"Sweden"', fallbackQuery: "C418 Sweden Minecraft", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 29, year: 1984, title: "Tetris – Korobeiniki (Type A)", category: "TV-spel", deezerQuery: 'track:"Korobeiniki" "Tetris"', fallbackQuery: "Tetris Theme Korobeiniki", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 30, year: 1991, title: "Sonic the Hedgehog – Green Hill Zone", category: "TV-spel", deezerQuery: 'track:"Green Hill Zone"', fallbackQuery: "Green Hill Zone Sonic", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 31, year: 2001, title: "Halo – Huvudtemat", category: "TV-spel", deezerQuery: 'artist:"Martin O\'Donnell" track:"Halo"', fallbackQuery: "Halo Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 32, year: 2004, title: "GTA: San Andreas – Intro", category: "TV-spel", deezerQuery: 'track:"San Andreas Theme"', fallbackQuery: "GTA San Andreas Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 33, year: 2011, title: "Skyrim – Dragonborn", category: "TV-spel", deezerQuery: 'artist:"Jeremy Soule" track:"Dragonborn"', fallbackQuery: "Skyrim Dragonborn", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 34, year: 2006, title: "Wii Sports – Huvudmenyn", category: "TV-spel", deezerQuery: 'track:"Wii Sports Theme"', fallbackQuery: "Wii Sports Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 36, year: 1996, title: "Pokémon – Theme Song", category: "TV-spel", deezerQuery: 'artist:"Jason Paige" track:"Pokémon Theme"', fallbackQuery: "Pokemon Theme Song", videoId: "", audio: "", synth: "", start: 0, end: 15 },

  // Historia/Viral (med dina uppladdade original-MP3:or)
  { id: 38, year: 2000, title: "Nokia 3310 – Klassiska ringsignalen", category: "Historia/Viral", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/nokia-3310-classic.mp3", synth: "", start: 0, end: 10 },
  { id: 46, year: 2016, title: "Netflix – Ta-dum!", category: "Historia/Viral", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/netflix-thud.mp3", synth: "", start: 0, end: 10 },
  { id: 39, year: 2001, title: "Windows XP – Startljudet", category: "Historia/Viral", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/windows-xp.mp3", synth: "", start: 0, end: 10 },
  { id: 89, year: 1996, title: "56k-modem – Uppkopplingsljudet", category: "Historia/Viral", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/56k-modem.mp3", synth: "", start: 0, end: 15 },
  { id: 90, year: 1999, title: "MSN Messenger – Chattljud", category: "Historia/Viral", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "audio/msn-messenger-chat.mp3", synth: "", start: 0, end: 10 },

  // Svenskt
  { id: 49, year: 1992, title: "Rederiet – Intro", category: "Svenskt", deezerQuery: 'track:"Rederiet"', fallbackQuery: "Rederiet Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 50, year: 2010, title: "Solsidan – Intro", category: "Svenskt", deezerQuery: 'track:"Solsidan"', fallbackQuery: "Solsidan Theme", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 51, year: 1988, title: "På spåret – Intro", category: "Svenskt", deezerQuery: 'track:"På Spåret"', fallbackQuery: "På Spåret", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 53, year: 1969, title: "Pippi Långstrump – Här kommer Pippi", category: "Svenskt", deezerQuery: 'artist:"Jan Johansson" track:"Här kommer Pippi Långstrump"', fallbackQuery: "Här kommer Pippi Långstrump", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 56, year: 2005, title: "Melodifestivalen – Vinjetten", category: "Svenskt", deezerQuery: 'track:"Melodifestivalen"', fallbackQuery: "Melodifestivalen vinjett", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 60, year: 2011, title: "Bron – Intro (Hollow Talk)", category: "Svenskt", deezerQuery: 'artist:"Choir of Young Believers" track:"Hollow Talk"', fallbackQuery: "Hollow Talk", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 88, year: 2007, title: "Edward Blom – När man festar, festar man rejält", category: "Svenskt", deezerQuery: 'artist:"Edward Blom" track:"När man festar"', fallbackQuery: "Edward Blom När man festar", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 86, year: 2010, title: "Bumbibjörnarna – Svenska introt", category: "Svenskt", deezerQuery: 'track:"Bumbibjörnarna"', fallbackQuery: "Bumbibjörnarna", videoId: "", audio: "", synth: "", start: 0, end: 15 },
  { id: 76, year: 2007, title: "Skogsturken – 'Vem var det som kasta?'", category: "Svenskt", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "", synth: "", start: 0, end: 6 },
  { id: 77, year: 2007, title: "Körkortsturken – 'Får jag lov att säga en grej?'", category: "Svenskt", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "", synth: "", start: 0, end: 8 },
  { id: 78, year: 2008, title: "Fågelturken – 'Fiskmås!'", category: "Svenskt", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "", synth: "", start: 0, end: 6 },
  { id: 79, year: 2006, title: "Ansiktsburk – 'Hatten är din'", category: "Svenskt", deezerQuery: "", fallbackQuery: "", videoId: "", audio: "", synth: "", start: 0, end: 10 }
];
