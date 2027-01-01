export interface Screen {
  id: string;
  label: string;
  /** What GeForce NOW streams at most on this screen, as NVIDIA groups it. */
  stream: string;
  /** Internet speed in Mbps from NVIDIA's system requirements, handheld section, read 2027-01-01. */
  mbps: number;
  ultimate: boolean;
}

export const SCREENS: Screen[] = [
  { id: "lcd", label: "Deck LCD", stream: "HD at 60 FPS", mbps: 15, ultimate: false },
  { id: "oled", label: "Deck OLED, 90 Hz", stream: "90 FPS", mbps: 35, ultimate: true },
  { id: "tv", label: "1080p TV", stream: "1080p at 60 FPS", mbps: 25, ultimate: false },
  { id: "monitor", label: "1440p monitor, 120 Hz", stream: "1440p at 120 FPS", mbps: 35, ultimate: true },
];

/** Performance and Ultimate include this many hours a month. */
export const MONTHLY_HOURS = 100;

/** GB per hour when the stream uses the full speed the whole time. */
export const gbPerHour = (mbps: number) => (mbps * 3600) / 8 / 1000;

/** The best stream the connection can carry on this screen, or null below NVIDIA's lowest figure. */
export function pickStream(screen: Screen, speed: number): { stream: string; mbps: number; ultimate: boolean } | null {
  if (speed >= screen.mbps) return screen;
  const docked = screen.id === "tv" || screen.id === "monitor";
  if (docked && speed >= 25) return SCREENS[2]!;
  return speed >= 15 ? SCREENS[0]! : null;
}
