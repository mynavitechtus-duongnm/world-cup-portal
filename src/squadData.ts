export interface Player {
  name: string;
  number: number;
  position: "GK" | "DF" | "MF" | "FW";
  rating: number;
  x: number; // percentage on pitch
  y: number; // percentage on pitch
  isCaptain?: boolean;
  isStar?: boolean;
}

export interface MatchLineups {
  home: {
    formation: string;
    players: Player[];
    substitutes: Player[];
  };
  away: {
    formation: string;
    players: Player[];
    substitutes: Player[];
  };
}

const SQUADS: Record<string, { name: string; position: "GK" | "DF" | "MF" | "FW"; number: number; isStar?: boolean; isCaptain?: boolean }[]> = {
  Argentina: [
    { name: "Emi Martínez", position: "GK", number: 23, isStar: true },
    { name: "C. Romero", position: "DF", number: 13, isStar: true },
    { name: "N. Otamendi", position: "DF", number: 19, isCaptain: true },
    { name: "N. Tagliafico", position: "DF", number: 3 },
    { name: "N. Molina", position: "DF", number: 26 },
    { name: "L. Martínez", position: "DF", number: 25 },
    { name: "G. Montiel", position: "DF", number: 4 },
    { name: "R. De Paul", position: "MF", number: 7 },
    { name: "Enzo Fernández", position: "MF", number: 24 },
    { name: "A. Mac Allister", position: "MF", number: 20, isStar: true },
    { name: "L. Paredes", position: "MF", number: 5 },
    { name: "Lionel Messi", position: "FW", number: 10, isStar: true },
    { name: "Julián Álvarez", position: "FW", number: 9, isStar: true },
    { name: "Lautaro Martínez", position: "FW", number: 22, isStar: true },
    { name: "Ángel Di María", position: "FW", number: 11 },
    { name: "A. Garnacho", position: "FW", number: 17 }
  ],
  France: [
    { name: "Mike Maignan", position: "GK", number: 16, isStar: true },
    { name: "William Saliba", position: "DF", number: 4, isStar: true },
    { name: "D. Upamecano", position: "DF", number: 15 },
    { name: "J. Koundé", position: "DF", number: 5 },
    { name: "Theo Hernández", position: "DF", number: 22, isStar: true },
    { name: "I. Konaté", position: "DF", number: 24 },
    { name: "B. Pavard", position: "DF", number: 2 },
    { name: "A. Tchouaméni", position: "MF", number: 8 },
    { name: "Eduardo Camavinga", position: "MF", number: 6, isStar: true },
    { name: "Adrien Rabiot", position: "MF", number: 14 },
    { name: "Y. Fofana", position: "MF", number: 19 },
    { name: "K. Mbappé", position: "FW", number: 10, isStar: true, isCaptain: true },
    { name: "A. Griezmann", position: "FW", number: 7, isStar: true },
    { name: "O. Dembélé", position: "FW", number: 11 },
    { name: "Olivier Giroud", position: "FW", number: 9 },
    { name: "Marcus Thuram", position: "FW", number: 15 }
  ],
  Brazil: [
    { name: "Alisson Becker", position: "GK", number: 1, isStar: true },
    { name: "Ederson Moraes", position: "GK", number: 23 },
    { name: "Marquinhos", position: "DF", number: 4, isCaptain: true },
    { name: "Éder Militão", position: "DF", number: 3 },
    { name: "Danilo", position: "DF", number: 2 },
    { name: "G. Magalhães", position: "DF", number: 14, isStar: true },
    { name: "Bremer", position: "DF", number: 25 },
    { name: "Casemiro", position: "MF", number: 5 },
    { name: "Lucas Paquetá", position: "MF", number: 8 },
    { name: "Bruno Guimarães", position: "MF", number: 17, isStar: true },
    { name: "Douglas Luiz", position: "MF", number: 18 },
    { name: "Vinícius Júnior", position: "FW", number: 7, isStar: true },
    { name: "Rodrygo Goes", position: "FW", number: 11, isStar: true },
    { name: "Raphinha", position: "FW", number: 10 },
    { name: "Neymar Jr", position: "FW", number: 10, isStar: true },
    { name: "G. Martinelli", position: "FW", number: 22 }
  ],
  England: [
    { name: "Jordan Pickford", position: "GK", number: 1 },
    { name: "John Stones", position: "DF", number: 5, isStar: true },
    { name: "Kyle Walker", position: "DF", number: 2, isCaptain: true },
    { name: "Harry Maguire", position: "DF", number: 6 },
    { name: "Luke Shaw", position: "DF", number: 3 },
    { name: "K. Trippier", position: "DF", number: 12 },
    { name: "Declan Rice", position: "MF", number: 4, isStar: true },
    { name: "Jude Bellingham", position: "MF", number: 10, isStar: true },
    { name: "Cole Palmer", position: "MF", number: 21, isStar: true },
    { name: "Phil Foden", position: "MF", number: 11, isStar: true },
    { name: "Conor Gallagher", position: "MF", number: 16 },
    { name: "Harry Kane", position: "FW", number: 9, isStar: true, isCaptain: true },
    { name: "Bukayo Saka", position: "FW", number: 7, isStar: true },
    { name: "Ollie Watkins", position: "FW", number: 19 },
    { name: "Marcus Rashford", position: "FW", number: 18 }
  ],
  Portugal: [
    { name: "Diogo Costa", position: "GK", number: 22, isStar: true },
    { name: "Rúben Dias", position: "DF", number: 4, isStar: true },
    { name: "Pepe", position: "DF", number: 3, isCaptain: true },
    { name: "João Cancelo", position: "DF", number: 2 },
    { name: "Nuno Mendes", position: "DF", number: 19, isStar: true },
    { name: "Diogo Dalot", position: "DF", number: 5 },
    { name: "João Palhinha", position: "MF", number: 6 },
    { name: "Bruno Fernandes", position: "MF", number: 8, isStar: true },
    { name: "Bernardo Silva", position: "MF", number: 10, isStar: true },
    { name: "Vitinha", position: "MF", number: 23 },
    { name: "João Neves", position: "MF", number: 15 },
    { name: "C. Ronaldo", position: "FW", number: 7, isStar: true, isCaptain: true },
    { name: "Rafael Leão", position: "FW", number: 17, isStar: true },
    { name: "João Félix", position: "FW", number: 11 },
    { name: "Gonçalo Ramos", position: "FW", number: 9 }
  ],
  Mexico: [
    { name: "Memo Ochoa", position: "GK", number: 13, isCaptain: true },
    { name: "César Montes", position: "DF", number: 3 },
    { name: "Johan Vásquez", position: "DF", number: 5 },
    { name: "Jorge Sánchez", position: "DF", number: 2 },
    { name: "Jesús Gallardo", position: "DF", number: 23 },
    { name: "Edson Álvarez", position: "MF", number: 4, isStar: true },
    { name: "Luis Chávez", position: "MF", number: 18 },
    { name: "Orbelín Pineda", position: "MF", number: 17 },
    { name: "Erick Sánchez", position: "MF", number: 14 },
    { name: "Chucky Lozano", position: "FW", number: 22, isStar: true },
    { name: "Santiago Giménez", position: "FW", number: 11, isStar: true },
    { name: "Henry Martín", position: "FW", number: 9 },
    { name: "Uriel Antuna", position: "FW", number: 15 }
  ],
  Spain: [
    { name: "Unai Simón", position: "GK", number: 23, isStar: true },
    { name: "Aymeric Laporte", position: "DF", number: 14 },
    { name: "Robin Le Normand", position: "DF", number: 3 },
    { name: "Dani Carvajal", position: "DF", number: 2, isCaptain: true },
    { name: "Marc Cucurella", position: "DF", number: 24, isStar: true },
    { name: "Dani Vivian", position: "DF", number: 5 },
    { name: "Alejandro Grimaldo", position: "DF", number: 12 },
    { name: "Rodri Hernández", position: "MF", number: 16, isStar: true },
    { name: "Pedri González", position: "MF", number: 20, isStar: true },
    { name: "Fabián Ruiz", position: "MF", number: 8 },
    { name: "Dani Olmo", position: "MF", number: 10, isStar: true },
    { name: "Mikel Merino", position: "MF", number: 6 },
    { name: "Lamine Yamal", position: "FW", number: 19, isStar: true },
    { name: "Nico Williams", position: "FW", number: 17, isStar: true },
    { name: "Álvaro Morata", position: "FW", number: 7, isCaptain: true },
    { name: "Ferran Torres", position: "FW", number: 11 }
  ],
  Germany: [
    { name: "Manuel Neuer", position: "GK", number: 1, isCaptain: true },
    { name: "Marc-André ter Stegen", position: "GK", number: 22 },
    { name: "Antonio Rüdiger", position: "DF", number: 2, isStar: true },
    { name: "Jonathan Tah", position: "DF", number: 4 },
    { name: "Joshua Kimmich", position: "DF", number: 6, isStar: true },
    { name: "David Raum", position: "DF", number: 3 },
    { name: "Nico Schlotterbeck", position: "DF", number: 15 },
    { name: "Toni Kroos", position: "MF", number: 8, isStar: true },
    { name: "Robert Andrich", position: "MF", number: 23 },
    { name: "İlkay Gündoğan", position: "MF", number: 21 },
    { name: "Jamal Musiala", position: "MF", number: 10, isStar: true },
    { name: "Florian Wirtz", position: "MF", number: 17, isStar: true },
    { name: "Kai Havertz", position: "FW", number: 7, isStar: true },
    { name: "Leroy Sané", position: "FW", number: 19 },
    { name: "Thomas Müller", position: "FW", number: 13 },
    { name: "Niclas Füllkrug", position: "FW", number: 9 }
  ]
};

// Generates a mock squad for teams not registered in SQUADS
function generateGenericSquad(teamName: string) {
  const positions: ("GK" | "DF" | "MF" | "FW")[] = [
    "GK",
    "DF", "DF", "DF", "DF", "DF",
    "MF", "MF", "MF", "MF", "MF",
    "FW", "FW", "FW", "FW", "FW"
  ];
  
  // Choose prefix based on team name hash
  const namePrefixes = ["Al-", "De ", "Van ", "Mac", "O'", "Santos ", "Rodriguez ", "Kim ", "Lee ", "Hwang ", "Ito ", "Suzuki "];
  const hash = teamName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const prefix = namePrefixes[hash % namePrefixes.length];

  return positions.map((pos, idx) => {
    let num = idx + 1;
    if (pos === "GK") num = 1;
    else if (pos === "DF") num = 2 + (idx - 1);
    else if (pos === "MF") num = 7 + (idx - 6);
    else num = 14 + (idx - 11);

    const isStar = num === 10 || num === 7 || num === 9;
    const isCaptain = num === 4;

    return {
      name: `${prefix}${pos}_${num}`,
      position: pos,
      number: num,
      isStar,
      isCaptain
    };
  });
}

// Coordinates builder based on formation (top is away team, bottom is home team)
function getCoordinates(
  position: "GK" | "DF" | "MF" | "FW",
  index: number,
  totalInPos: number,
  isHome: boolean,
  formation: string
): { x: number; y: number } {
  // Center line is y = 50.
  // Home defenders are y=76, mid are y=63, fwd are y=48, GK is y=90
  // Away defenders are y=24, mid are y=37, fwd are y=52, GK is y=10
  
  let y = 50;
  if (isHome) {
    if (position === "GK") y = 88;
    else if (position === "DF") y = 74;
    else if (position === "MF") y = 62;
    else y = 46;
  } else {
    if (position === "GK") y = 12;
    else if (position === "DF") y = 26;
    else if (position === "MF") y = 38;
    else y = 54;
  }

  // Adjust Y slightly for formation depth
  // E.g., for 4-2-3-1, we split midfielders into DM (y adjusted away from center) and AM (y adjusted closer to center)
  if (formation === "4-2-3-1" && position === "MF") {
    if (totalInPos === 5) {
      // 2 DM (index 0,1), 3 AM (index 2,3,4)
      if (index < 2) {
        y = isHome ? 66 : 34;
      } else {
        y = isHome ? 57 : 43;
      }
    }
  }

  // Distribute X symmetrically across the width (10% to 90%)
  let x = 50;
  if (totalInPos > 1) {
    const step = 80 / (totalInPos - 1);
    x = 10 + index * step;
  } else {
    x = 50;
  }

  // Symmetrical tweaking for 4-2-3-1 midfielders
  if (formation === "4-2-3-1" && position === "MF" && totalInPos === 5) {
    if (index < 2) {
      // 2 DM
      const step = 40;
      x = 30 + index * step;
    } else {
      // 3 AM
      const step = 30;
      x = 20 + (index - 2) * step;
    }
  }

  return { x, y };
}

export function generateLineups(homeName: string, awayName: string, isOfficial: boolean): MatchLineups {
  const homeSquadRaw = SQUADS[homeName] || generateGenericSquad(homeName);
  const awaySquadRaw = SQUADS[awayName] || generateGenericSquad(awayName);

  // Pick formations
  const homeFormation = isOfficial ? "4-3-3" : "4-2-3-1";
  const awayFormation = isOfficial ? "4-2-3-1" : "4-3-3";

  const buildTeam = (squad: typeof homeSquadRaw, isHome: boolean, formation: string) => {
    const gks = squad.filter(p => p.position === "GK");
    const dfs = squad.filter(p => p.position === "DF");
    const mfs = squad.filter(p => p.position === "MF");
    const fws = squad.filter(p => p.position === "FW");

    // Lineup breakdown based on formation
    let numDF = 4;
    let numMF = 3;
    let numFW = 3;

    if (formation === "4-2-3-1") {
      numDF = 4;
      numMF = 5; // 2 DM + 3 AM
      numFW = 1;
    }

    const startGK = gks.slice(0, 1);
    const startDF = dfs.slice(0, numDF);
    const startMF = mfs.slice(0, numMF);
    const startFW = fws.slice(0, numFW);

    const matchPlayers = [
      ...startGK.map((p, i) => ({ ...p, rating: parseFloat((7.0 + Math.random() * 2).toFixed(1)), ...getCoordinates("GK", i, startGK.length, isHome, formation) })),
      ...startDF.map((p, i) => ({ ...p, rating: parseFloat((6.2 + Math.random() * 2.5).toFixed(1)), ...getCoordinates("DF", i, startDF.length, isHome, formation) })),
      ...startMF.map((p, i) => ({ ...p, rating: parseFloat((6.5 + Math.random() * 2.8).toFixed(1)), ...getCoordinates("MF", i, startMF.length, isHome, formation) })),
      ...startFW.map((p, i) => ({ ...p, rating: parseFloat((6.0 + Math.random() * 3.5).toFixed(1)), ...getCoordinates("FW", i, startFW.length, isHome, formation) }))
    ];

    const starterNames = new Set(matchPlayers.map(p => p.name));
    const substitutes = squad
      .filter(p => !starterNames.has(p.name))
      .map(p => ({
        ...p,
        rating: 6.0,
        x: 0,
        y: 0
      }));

    return {
      formation,
      players: matchPlayers as Player[],
      substitutes
    };
  };

  return {
    home: buildTeam(homeSquadRaw, true, homeFormation),
    away: buildTeam(awaySquadRaw, false, awayFormation)
  };
}
