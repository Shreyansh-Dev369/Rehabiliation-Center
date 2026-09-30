// SimranShri HQ — A-46, Sector 92, Noida (matches the Google Business Profile pin)
export const HQ = { lng: 77.394621, lat: 28.520886, name: 'Noida' } as const;

/** Great-circle distance between two coords in kilometres (Haversine). */
export function distanceKm(
 a: { lng: number; lat: number },
 b: { lng: number; lat: number },
): number {
 const R = 6371; // Earth radius, km
 const toRad = (deg: number) => (deg * Math.PI) / 180;
 const dLat = toRad(b.lat - a.lat);
 const dLng = toRad(b.lng - a.lng);
 const lat1 = toRad(a.lat);
 const lat2 = toRad(b.lat);
 const sinDLat = Math.sin(dLat / 2);
 const sinDLng = Math.sin(dLng / 2);
 const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
 return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Pickup cost + arrival ETA from the HQ.
 *
 * Math (hidden from user):
 * - Base fee ₹2,500 covers any pickup within 15 km of HQ (Noida local).
 * - Distance surcharge: ₹25/km for each km beyond 15 km, applied round-trip.
 * - Total rounded up to nearest ₹50 for clean presentation.
 *
 * Arrival time: distance / 50 km/h + 15-min dispatch buffer.
 * Rounded up to nearest 5 minutes (minimum 25 mins).
 */
export function pickupQuote(km: number) {
 const BASE_FEE = 2500;
 const LOCAL_RADIUS_KM = 15;
 const PER_KM_BEYOND = 25;

 const extraKm = Math.max(0, km - LOCAL_RADIUS_KM);
 const raw = BASE_FEE + extraKm * PER_KM_BEYOND * 2;
 const total = Math.ceil(raw / 50) * 50;

 const travelMins = (km / 50) * 60;
 const totalMins = travelMins + 15;
 const minutes = Math.max(25, Math.ceil(totalMins / 5) * 5);

 return {
 km: Math.round(km),
 total,
 minutes,
 };
}

/** Human-readable ETA: "~45 min" or "~4h 30m" for longer pickups. */
export function formatEta(minutes: number): string {
 if (minutes < 90) return `~${minutes} min`;
 const h = Math.floor(minutes / 60);
 const m = minutes % 60;
 if (m === 0) return `~${h}h`;
 return `~${h}h ${m}m`;
}

/** Preset NCR + North India city fallbacks for users who don't want to drop a pin. */
export const presetCities = [
 { name: 'Noida', lng: 77.394621, lat: 28.520886 },
 { name: 'Delhi', lng: 77.1025, lat: 28.7041 },
 { name: 'Ghaziabad', lng: 77.4538, lat: 28.6692 },
 { name: 'Faridabad', lng: 77.3178, lat: 28.4089 },
 { name: 'Gurugram', lng: 77.0266, lat: 28.4595 },
 { name: 'Greater Noida', lng: 77.504, lat: 28.4744 },
 { name: 'Meerut', lng: 77.7064, lat: 28.9845 },
 { name: 'Sonipat', lng: 77.022, lat: 28.9931 },
 { name: 'Panipat', lng: 76.9635, lat: 29.3909 },
 { name: 'Rohtak', lng: 76.6066, lat: 28.8955 },
 { name: 'Aligarh', lng: 78.088, lat: 27.8974 },
 { name: 'Mathura', lng: 77.6737, lat: 27.4924 },
 { name: 'Agra', lng: 78.0081, lat: 27.1767 },
 { name: 'Moradabad', lng: 78.7733, lat: 28.8386 },
 { name: 'Lucknow', lng: 80.9462, lat: 26.8467 },
 { name: 'Kanpur', lng: 80.3319, lat: 26.4499 },
 { name: 'Jaipur', lng: 75.7873, lat: 26.9124 },
 { name: 'Chandigarh', lng: 76.7794, lat: 30.7333 },
 { name: 'Mohali', lng: 76.7179, lat: 30.7046 },
 { name: 'Dehradun', lng: 78.0322, lat: 30.3165 },
];
