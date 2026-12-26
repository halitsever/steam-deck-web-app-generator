export interface Game {
  name: string;
  /** Storage in GB from the system requirements on the game's Steam page, read on 2026-12-26. */
  gb: number;
}

export const GAMES: Game[] = [
  { name: "Baldur's Gate 3", gb: 150 },
  { name: "Red Dead Redemption 2", gb: 150 },
  { name: "GTA V Legacy", gb: 125 },
  { name: "Counter-Strike 2", gb: 85 },
  { name: "Cyberpunk 2077", gb: 70 },
  { name: "Elden Ring", gb: 60 },
  { name: "Palworld", gb: 40 },
  { name: "Hades II", gb: 11 },
  { name: "Hollow Knight", gb: 9 },
  { name: "Portal 2", gb: 8 },
  { name: "Stardew Valley", gb: 0.5 },
  { name: "Balatro", gb: 0.15 },
];

export const CARD_SIZES = [128, 256, 512, 1000, 1500, 2000];

/** An empty ext4 card keeps about 1.7% for itself, measured with the options SteamOS uses. */
export const usableGb = (size: number) => Math.floor(size * 0.983);

/** Top speed of the UHS-I slot in MB/s. Real copies are slower. */
export const SLOT_SPEED = 104;

export function copyTime(gb: number): string {
  const minutes = Math.ceil((gb * 1000) / SLOT_SPEED / 60);
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
  const hours = Math.round(minutes / 30) / 2;
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export function smallestCard(gb: number): number | null {
  return CARD_SIZES.find((size) => usableGb(size) >= gb) ?? null;
}

export const cardName = (size: number) => (size >= 1000 ? `${size / 1000} TB` : `${size} GB`);
