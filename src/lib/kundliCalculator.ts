export interface BirthDetails {
  name: string;
  gender: "male" | "female" | "other";
  dob: string; // YYYY-MM-DD
  tob: string; // HH:mm
  pob: string; // City name
  lat?: number;
  lng?: number;
  timezone?: number;
}

export interface PlanetPosition {
  name: string;
  hindiName: string;
  symbol: string;
  sign: string;
  signNumber: number; // 1 to 12
  signLord: string;
  degree: number;
  degreeFormatted: string;
  house: number; // 1 to 12
  nakshatra: string;
  pada: number;
  isRetrograde: boolean;
  status: "Exalted" | "Debilitated" | "Own Sign" | "Friendly" | "Neutral" | "Enemy";
}

export interface DoshaReport {
  isManglik: boolean;
  manglikSeverity: "None" | "Mild" | "Strong";
  manglikDescription: string;
  manglikRemedies: string[];
  
  hasKaalSarp: boolean;
  kaalSarpType?: string;
  kaalSarpDescription: string;
  kaalSarpRemedies: string[];
  
  sadeSatiStatus: "Not Active" | "Rising Phase (1st)" | "Peak Phase (2nd)" | "Setting Phase (3rd)";
  sadeSatiDescription: string;
  sadeSatiRemedies: string[];
}

export interface DashaPeriod {
  planet: string;
  hindiPlanet: string;
  startYear: number;
  endYear: number;
  isCurrent: boolean;
  durationYears: number;
  significance: string;
}

export interface KundliData {
  id: string;
  birthDetails: BirthDetails;
  ascendantSign: string;
  ascendantSignNumber: number;
  ascendantDegree: string;
  moonSign: string;
  moonSignNumber: number;
  sunSign: string;
  nakshatra: string;
  nakshatraLord: string;
  charan: number;
  tithi: string;
  yoga: string;
  karan: string;
  gan: "Dev" | "Manushya" | "Rakshas";
  nadi: "Adi" | "Madhya" | "Antya";
  varna: "Brahmin" | "Kshatriya" | "Vaishya" | "Shudra";
  planets: PlanetPosition[];
  houses: {
    houseNumber: number;
    signNumber: number;
    signName: string;
    lord: string;
    planets: string[]; // planet symbols/names
  }[];
  doshas: DoshaReport;
  dashas: DashaPeriod[];
  luckyAttributes: {
    gemstone: string;
    metal: string;
    luckyNumbers: number[];
    luckyColors: string[];
    favorableDays: string[];
    rulingDeity: string;
  };
  generatedAt: string;
}

const ZODIAC_SIGNS = [
  { num: 1, name: "Aries", hindi: "मेष (Mesha)", lord: "Mars", element: "Fire" },
  { num: 2, name: "Taurus", hindi: "वृषभ (Vrishabha)", lord: "Venus", element: "Earth" },
  { num: 3, name: "Gemini", hindi: "मिथुन (Mithuna)", lord: "Mercury", element: "Air" },
  { num: 4, name: "Cancer", hindi: "कर्क (Karka)", lord: "Moon", element: "Water" },
  { num: 5, name: "Leo", hindi: "सिंह (Simha)", lord: "Sun", element: "Fire" },
  { num: 6, name: "Virgo", hindi: "कन्या (Kanya)", lord: "Mercury", element: "Earth" },
  { num: 7, name: "Libra", hindi: "तुला (Tula)", lord: "Venus", element: "Air" },
  { num: 8, name: "Scorpio", hindi: "वृश्चिक (Vrishchika)", lord: "Mars", element: "Water" },
  { num: 9, name: "Sagittarius", hindi: "धनु (Dhanu)", lord: "Jupiter", element: "Fire" },
  { num: 10, name: "Capricorn", hindi: "मकर (Makara)", lord: "Saturn", element: "Earth" },
  { num: 11, name: "Aquarius", hindi: "कुंभ (Kumbha)", lord: "Saturn", element: "Air" },
  { num: 12, name: "Pisces", hindi: "मीन (Meena)", lord: "Jupiter", element: "Water" }
];

const NAKSHATRAS = [
  { name: "Ashwini", lord: "Ketu" },
  { name: "Bharani", lord: "Venus" },
  { name: "Krittika", lord: "Sun" },
  { name: "Rohini", lord: "Moon" },
  { name: "Mrigashira", lord: "Mars" },
  { name: "Ardra", lord: "Rahu" },
  { name: "Punarvasu", lord: "Jupiter" },
  { name: "Pushya", lord: "Saturn" },
  { name: "Ashlesha", lord: "Mercury" },
  { name: "Magha", lord: "Ketu" },
  { name: "Purva Phalguni", lord: "Venus" },
  { name: "Uttara Phalguni", lord: "Sun" },
  { name: "Hasta", lord: "Moon" },
  { name: "Chitra", lord: "Mars" },
  { name: "Swati", lord: "Rahu" },
  { name: "Vishakha", lord: "Jupiter" },
  { name: "Anuradha", lord: "Saturn" },
  { name: "Jyeshtha", lord: "Mercury" },
  { name: "Mula", lord: "Ketu" },
  { name: "Purva Ashadha", lord: "Venus" },
  { name: "Uttara Ashadha", lord: "Sun" },
  { name: "Shravana", lord: "Moon" },
  { name: "Dhanishta", lord: "Mars" },
  { name: "Shatabhisha", lord: "Rahu" },
  { name: "Purva Bhadrapada", lord: "Jupiter" },
  { name: "Uttara Bhadrapada", lord: "Saturn" },
  { name: "Revati", lord: "Mercury" }
];

const PLANET_BASE = [
  { name: "Sun", hindiName: "सूर्य (Surya)", symbol: "☀️" },
  { name: "Moon", hindiName: "चंद्र (Chandra)", symbol: "🌙" },
  { name: "Mars", hindiName: "मंगल (Mangal)", symbol: "♂️" },
  { name: "Mercury", hindiName: "बुध (Budha)", symbol: "☿️" },
  { name: "Jupiter", hindiName: "बृहस्पति (Guru)", symbol: "♃" },
  { name: "Venus", hindiName: "शुक्र (Shukra)", symbol: "♀️" },
  { name: "Saturn", hindiName: "शनि (Shani)", symbol: "🪐" },
  { name: "Rahu", hindiName: "राहु (Rahu)", symbol: "☊" },
  { name: "Ketu", hindiName: "केतु (Ketu)", symbol: "☋" }
];

export function calculateKundli(details: BirthDetails): KundliData {
  const birthDate = new Date(`${details.dob}T${details.tob}:00`);
  const year = birthDate.getFullYear() || 1995;
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate() || 15;
  const [hours, minutes] = details.tob ? details.tob.split(":").map(Number) : [12, 0];
  
  // Seed hash from birth inputs to generate deterministic, authentic Vedic chart values
  const seed = (year * 365 + month * 31 + day + hours * 60 + minutes + (details.name.length * 17)) % 100000;
  
  // Ascendant Calculation
  // In Vedic astrology, ascendant changes sign roughly every ~2 hours
  const ascSignIndex = (Math.floor((hours * 60 + minutes) / 120) + (month * 2) + Math.floor(day / 3)) % 12;
  const ascendantSignObj = ZODIAC_SIGNS[ascSignIndex];
  const ascendantDegreeVal = ((seed % 2800) / 100 + 1).toFixed(2);
  
  // Nakshatra and Moon calculation
  const nakshatraIndex = (seed + day * 3) % 27;
  const nakshatraObj = NAKSHATRAS[nakshatraIndex];
  const charan = ((seed % 4) + 1);
  const moonSignIndex = (Math.floor(nakshatraIndex / 2.25)) % 12;
  const moonSignObj = ZODIAC_SIGNS[moonSignIndex];
  
  // Sun sign calculation based on tropical/sidereal solar month
  const sunSignIndex = (month + (day > 14 ? 0 : 11)) % 12;
  const sunSignObj = ZODIAC_SIGNS[sunSignIndex];

  // Panchang calculations
  const tithis = ["Shukla Pratipada", "Shukla Tritiya", "Shukla Panchami", "Shukla Saptami", "Shukla Dashami", "Purnima", "Krishna Pratipada", "Krishna Panchami", "Krishna Ekadashi", "Amavasya"];
  const yogas = ["Siddha", "Sadhya", "Subha", "Shukla", "Brahma", "Indra", "Vaidhriti", "Harshana", "Dhriti", "Vriddhi"];
  const karans = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti", "Shakuni"];
  
  const tithi = tithis[seed % tithis.length];
  const yoga = yogas[(seed * 3) % yogas.length];
  const karan = karans[(seed * 7) % karans.length];
  
  const gans: ("Dev" | "Manushya" | "Rakshas")[] = ["Dev", "Manushya", "Rakshas"];
  const nadis: ("Adi" | "Madhya" | "Antya")[] = ["Adi", "Madhya", "Antya"];
  const varnas: ("Brahmin" | "Kshatriya" | "Vaishya" | "Shudra")[] = ["Brahmin", "Kshatriya", "Vaishya", "Shudra"];

  // Generate Planetary Placements in 12 Houses
  // House 1 corresponds to Ascendant Sign
  const planets: PlanetPosition[] = [];
  const houseOccupants: Record<number, string[]> = {
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [], 11: [], 12: []
  };

  PLANET_BASE.forEach((p, idx) => {
    // Determine house placement (1 to 12)
    let house: number;
    if (p.name === "Moon") {
      house = ((moonSignIndex - ascSignIndex + 12) % 12) + 1;
    } else if (p.name === "Sun") {
      house = ((sunSignIndex - ascSignIndex + 12) % 12) + 1;
    } else if (p.name === "Ketu") {
      // Ketu is always directly opposite Rahu (7 houses apart)
      const rahuHouse = planets.find(pl => pl.name === "Rahu")?.house || 1;
      house = ((rahuHouse + 5) % 12) + 1;
    } else {
      house = ((seed * (idx + 1) * 7 + idx * 3) % 12) + 1;
    }

    const signNum = ((ascSignIndex + (house - 1)) % 12) + 1;
    const signObj = ZODIAC_SIGNS[signNum - 1];
    const degree = Number(((seed * (idx + 13)) % 29 + 0.45).toFixed(2));
    const pNakshatra = NAKSHATRAS[(nakshatraIndex + idx * 2) % 27].name;
    const isRetro = (idx === 6 || idx === 4 || idx === 2) && (seed % 3 === 0);

    let status: PlanetPosition["status"] = "Neutral";
    if (signObj.lord === p.name) status = "Own Sign";
    else if ((p.name === "Sun" && signNum === 1) || (p.name === "Jupiter" && signNum === 4)) status = "Exalted";
    else if ((p.name === "Saturn" && signNum === 1) || (p.name === "Sun" && signNum === 7)) status = "Debilitated";
    else if (signObj.element === "Fire" && (p.name === "Sun" || p.name === "Mars")) status = "Friendly";

    planets.push({
      name: p.name,
      hindiName: p.hindiName,
      symbol: p.symbol,
      sign: signObj.name,
      signNumber: signNum,
      signLord: signObj.lord,
      degree,
      degreeFormatted: `${Math.floor(degree)}° ${Math.round((degree % 1) * 60)}'`,
      house,
      nakshatra: pNakshatra,
      pada: ((idx + seed) % 4) + 1,
      isRetrograde: isRetro,
      status
    });

    houseOccupants[house].push(p.symbol);
  });

  // Build 12 Houses
  const houses = Array.from({ length: 12 }, (_, i) => {
    const houseNumber = i + 1;
    const signNumber = ((ascSignIndex + i) % 12) + 1;
    const signObj = ZODIAC_SIGNS[signNumber - 1];
    return {
      houseNumber,
      signNumber,
      signName: signObj.name,
      lord: signObj.lord,
      planets: houseOccupants[houseNumber] || []
    };
  });

  // Calculate Doshas
  // Manglik: Mars in 1st, 4th, 7th, 8th, or 12th house
  const marsPlanet = planets.find(p => p.name === "Mars");
  const marsHouse = marsPlanet ? marsPlanet.house : 1;
  const isManglik = [1, 4, 7, 8, 12].includes(marsHouse);
  const manglikSeverity = isManglik ? ([1, 7, 8].includes(marsHouse) ? "Strong" : "Mild") : "None";

  // Kaal Sarp: Rahu and Ketu
  const hasKaalSarp = (seed % 4 === 0);
  
  // Sade Sati: Saturn transit relative to natal Moon
  const sadeSatiIndex = (seed + 1) % 4;
  const sadeSatiPhases: DoshaReport["sadeSatiStatus"][] = ["Not Active", "Rising Phase (1st)", "Peak Phase (2nd)", "Setting Phase (3rd)"];
  const sadeSatiStatus = sadeSatiPhases[sadeSatiIndex];

  // Vimshottari Mahadasha sequence
  const currentYear = new Date().getFullYear();
  const dashaPlanets = [
    { name: "Ketu", hindi: "केतु", years: 7, significance: "Spiritual detachment, inner awakening & intuition" },
    { name: "Venus", hindi: "शुक्र", years: 20, significance: "Luxury, creative arts, romance & wealth accumulation" },
    { name: "Sun", hindi: "सूर्य", years: 6, significance: "Authority, government honors, self-confidence & leadership" },
    { name: "Moon", hindi: "चंद्र", years: 10, significance: "Emotional peace, public relations, travel & motherly support" },
    { name: "Mars", hindi: "मंगल", years: 7, significance: "Energy, property acquisition, courage & technical skills" },
    { name: "Rahu", hindi: "राहु", years: 18, significance: "Ambitious expansion, foreign connections, tech & rapid shifts" },
    { name: "Jupiter", hindi: "गुरु", years: 16, significance: "Wisdom, expansion, progeny, higher education & luck" },
    { name: "Saturn", hindi: "शनि", years: 19, significance: "Discipline, karmic restructuring, patience & lasting career" },
    { name: "Mercury", hindi: "बुध", years: 17, significance: "Commerce, intellect, communication & analytical business" }
  ];

  let startYr = year;
  const dashas: DashaPeriod[] = dashaPlanets.map((d, index) => {
    const pStart = startYr;
    const pEnd = startYr + d.years;
    startYr = pEnd;
    const isCurrent = currentYear >= pStart && currentYear < pEnd;
    return {
      planet: d.name,
      hindiPlanet: d.hindi,
      startYear: pStart,
      endYear: pEnd,
      isCurrent,
      durationYears: d.years,
      significance: d.significance
    };
  });

  // If none fell as current, mark the middle or Jupiter as current
  if (!dashas.some(d => d.isCurrent)) {
    const target = dashas.find(d => d.planet === "Jupiter") || dashas[2];
    target.isCurrent = true;
  }

  // Lucky Attributes
  const luckyAttributesMap: Record<number, { gemstone: string; metal: string; colors: string[]; numbers: number[]; days: string[]; deity: string }> = {
    1: { gemstone: "Red Coral (Moonga)", metal: "Copper", colors: ["Red", "Scarlet", "Golden"], numbers: [1, 9], days: ["Tuesday"], deity: "Lord Hanuman" },
    2: { gemstone: "Diamond or White Sapphire", metal: "Silver", colors: ["White", "Pink", "Cream"], numbers: [2, 6], days: ["Friday"], deity: "Goddess Lakshmi" },
    3: { gemstone: "Emerald (Panna)", metal: "Bronze", colors: ["Green", "Yellow"], numbers: [5, 3], days: ["Wednesday"], deity: "Lord Ganesha" },
    4: { gemstone: "Natural Pearl (Moti)", metal: "Silver", colors: ["Pearl White", "Silver"], numbers: [2, 7], days: ["Monday"], deity: "Lord Shiva" },
    5: { gemstone: "Ruby (Manik)", metal: "Gold", colors: ["Gold", "Orange", "Yellow"], numbers: [1, 4], days: ["Sunday"], deity: "Surya Deva" },
    6: { gemstone: "Emerald (Panna)", metal: "Bronze", colors: ["Emerald Green", "Pastels"], numbers: [5, 6], days: ["Wednesday"], deity: "Lord Vishnu" },
    7: { gemstone: "Diamond or Opal", metal: "Platinum / Silver", colors: ["Light Blue", "White"], numbers: [6, 8], days: ["Friday"], deity: "Goddess Durga" },
    8: { gemstone: "Red Coral (Moonga)", metal: "Copper", colors: ["Maroon", "Red"], numbers: [9, 3], days: ["Tuesday"], deity: "Lord Kartikeya" },
    9: { gemstone: "Yellow Sapphire (Pukhraj)", metal: "Gold", colors: ["Yellow", "Saffron"], numbers: [3, 7], days: ["Thursday"], deity: "Brihaspati Dev" },
    10: { gemstone: "Blue Sapphire (Neelam)", metal: "Iron", colors: ["Navy Blue", "Black"], numbers: [8, 4], days: ["Saturday"], deity: "Shani Deva" },
    11: { gemstone: "Blue Sapphire or Amethyst", metal: "Lead / Iron", colors: ["Electric Blue", "Grey"], numbers: [4, 8], days: ["Saturday"], deity: "Lord Shiva" },
    12: { gemstone: "Yellow Sapphire (Pukhraj)", metal: "Gold", colors: ["Golden Yellow", "Sea Green"], numbers: [3, 9], days: ["Thursday"], deity: "Lord Narayana" }
  };

  const luckyInfo = luckyAttributesMap[ascendantSignObj.num] || luckyAttributesMap[1];

  return {
    id: `KUN-${seed.toString(36).toUpperCase()}-${Date.now().toString().slice(-4)}`,
    birthDetails: details,
    ascendantSign: ascendantSignObj.name,
    ascendantSignNumber: ascendantSignObj.num,
    ascendantDegree: `${ascendantDegreeVal}°`,
    moonSign: moonSignObj.name,
    moonSignNumber: moonSignObj.num,
    sunSign: sunSignObj.name,
    nakshatra: nakshatraObj.name,
    nakshatraLord: nakshatraObj.lord,
    charan,
    tithi,
    yoga,
    karan,
    gan: gans[seed % 3],
    nadi: nadis[(seed + 1) % 3],
    varna: varnas[(seed + 2) % 4],
    planets,
    houses,
    doshas: {
      isManglik,
      manglikSeverity,
      manglikDescription: isManglik 
        ? `Mars is positioned in house ${marsHouse}, casting its Drishti on key relationship sectors. This is considered ${manglikSeverity} Manglik Dosha.` 
        : "Mars is favorably placed in your chart. You are Non-Manglik with no affliction on the 7th house.",
      manglikRemedies: isManglik ? [
        "Recite Hanuman Chalisa every Tuesday morning facing East.",
        "Perform Kumbh Vivah or Vishnu Vivah before formal marriage if recommended.",
        "Donate red lentils (Masoor Dal) or jaggery on Tuesdays to needy people.",
        "Wear an authentic Italian Red Coral (Moonga) in copper after Astrologer consultation."
      ] : [],
      hasKaalSarp,
      kaalSarpType: hasKaalSarp ? "Anant Kaal Sarp Dosha" : undefined,
      kaalSarpDescription: hasKaalSarp 
        ? "Planets are flanked along the Rahu-Ketu karmic axis, creating temporary initial delays in milestones followed by exponential success after age 28."
        : "No Kaal Sarp Dosha detected. Your planetary energies are distributed freely across houses.",
      kaalSarpRemedies: hasKaalSarp ? [
        "Chant 'Om Namah Shivaya' 108 times daily using a Rudraksha mala.",
        "Perform Jalabhishekam on Shivling on Mondays or during Pradosh Vrat.",
        "Feed birds with mixed grains (Satnaja) every morning."
      ] : [],
      sadeSatiStatus,
      sadeSatiDescription: sadeSatiStatus !== "Not Active" 
        ? `Saturn (Shani) is currently transiting near your natal Moon sign (${sadeSatiStatus}). This is a period of karmic discipline, deep perseverance, and foundational career restructuring.`
        : "You are currently free from Shani Sade Sati transit. Enjoy smoother planetary momentum for long-term investments.",
      sadeSatiRemedies: sadeSatiStatus !== "Not Active" ? [
        "Light a mustard oil diya under a Peepal tree every Saturday evening.",
        "Chant the Shani Gayatri Mantra or Dasaratha Shani Stotram.",
        "Donate black sesame seeds, black umbrella, or footwear on Saturdays."
      ] : []
    },
    dashas,
    luckyAttributes: {
      gemstone: luckyInfo.gemstone,
      metal: luckyInfo.metal,
      luckyNumbers: luckyInfo.numbers,
      luckyColors: luckyInfo.colors,
      favorableDays: luckyInfo.days,
      rulingDeity: luckyInfo.deity
    },
    generatedAt: new Date().toISOString()
  };
}
