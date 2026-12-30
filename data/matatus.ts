export type MatatuOption = {
  id: string; routeNumber: string; origin: string; destination: string;
  stops: string[]; fareKes: number; durationMinutes: number;
};

export const matatus: MatatuOption[] = [
  { id: "route-23", routeNumber: "Sample 01", origin: "Westlands", destination: "CBD", stops: ["Sarit Centre", "Museum Hill", "University Way", "Kencom"], fareKes: 60, durationMinutes: 25 },
  { id: "route-46", routeNumber: "Sample 02", origin: "Kikuyu", destination: "CBD", stops: ["Kikuyu Town", "Uthiru", "Kangemi", "Westlands", "CBD"], fareKes: 100, durationMinutes: 55 },
  { id: "route-111", routeNumber: "Sample 03", origin: "Ngong", destination: "CBD", stops: ["Ngong Town", "Karen", "Dagoretti Corner", "Prestige", "Railways"], fareKes: 100, durationMinutes: 50 },
  { id: "route-125", routeNumber: "Sample 04", origin: "Ongata Rongai", destination: "CBD", stops: ["Rongai Stage", "Bomas", "T-Mall", "Railways"], fareKes: 80, durationMinutes: 45 },
  { id: "route-33", routeNumber: "Sample 05", origin: "Kayole", destination: "CBD", stops: ["Kayole Junction", "Donholm", "City Stadium", "Ambassador"], fareKes: 80, durationMinutes: 50 },
  { id: "route-kasarani", routeNumber: "Sample 06", origin: "Kasarani", destination: "CBD", stops: ["Kasarani", "Roysambu", "Githurai 45", "Ngara", "CBD"], fareKes: 80, durationMinutes: 40 },
  { id: "route-thika", routeNumber: "Sample 07", origin: "Thika", destination: "CBD", stops: ["Thika Town", "Ruiru", "Kenyatta University", "Muthaiga", "CBD"], fareKes: 150, durationMinutes: 75 },
  { id: "route-kikuyu-westlands", routeNumber: "Sample 08", origin: "Kikuyu", destination: "Westlands", stops: ["Kikuyu Town", "Uthiru", "Kangemi", "Sarit Centre"], fareKes: 80, durationMinutes: 45 }
];

export function searchMatatus(origin: string, destination: string) {
  const from = origin.trim().toLowerCase();
  const to = destination.trim().toLowerCase();
  return matatus.filter((route) => {
    const fromMatch = !from || route.origin.toLowerCase().includes(from) || route.stops.some((stop) => stop.toLowerCase().includes(from));
    const toMatch = !to || route.destination.toLowerCase().includes(to) || route.stops.some((stop) => stop.toLowerCase().includes(to));
    return fromMatch && toMatch;
  });
}
