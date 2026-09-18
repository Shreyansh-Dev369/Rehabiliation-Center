'use client';

import { useMemo, useState } from 'react';
import { MapPin, Clock, IndianRupee, RotateCcw } from 'lucide-react';
import {
 Map as MapBase,
 MapMarker,
 MarkerContent,
 MapControls,
 MapPolygon,
} from '@/components/ui/map';
import { HQ, distanceKm, pickupQuote, presetCities, formatEta } from '@/lib/distance';
import { telLink, waLink } from '@/lib/site';

/**
 * Rough coverage polygon — Delhi NCR + UP + Haryana + Rajasthan belt + Uttarakhand + Punjab.
 * Hand-traced envelope, not political boundaries — intentional, marketing-visual.
 */
const COVERAGE_POLYGON: [number, number][][] = [
 [
 [72.5, 27.8], // NW Rajasthan corner
 [73.2, 30.8], // Punjab west
 [74.4, 32.5], // J&K south
 [76.4, 33.0], // Kashmir valley edge
 [79.0, 31.0], // Uttarakhand NE
 [81.2, 29.2], // Kumaon
 [82.4, 27.6], // UP east
 [81.5, 25.5], // MP border
 [78.5, 25.0], // Bundelkhand
 [76.0, 25.2], // Rajasthan SE
 [74.5, 25.8], // Rajasthan south
 [72.8, 26.5], // Rajasthan SW
 [72.5, 27.8], // close
 ],
];

type Pin = { lng: number; lat: number; source: 'map' | 'preset'; label?: string };

export function PickupCalculator() {
 const [pin, setPin] = useState<Pin | null>(null);

 const quote = useMemo(() => {
 if (!pin) return null;
 const km = distanceKm(HQ, pin);
 return pickupQuote(km);
 }, [pin]);

 const handleMapClick = ({ lng, lat }: { lng: number; lat: number }) => {
 setPin({ lng, lat, source: 'map' });
 };

 const handlePreset = (cityName: string) => {
 const c = presetCities.find((p) => p.name === cityName);
 if (c) setPin({ lng: c.lng, lat: c.lat, source: 'preset', label: c.name });
 };

 const reset = () => setPin(null);

 return (
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
 {/* Map — 8 cols on desktop */}
 <div className="lg:col-span-8 relative h-[440px] md:h-[560px] rounded-card overflow-hidden border border-border-light bg-white shadow-[0_6px_24px_rgba(17,17,17,0.05)]">
 <MapBase
 center={[78.5, 28.3]}
 zoom={5.4}
 minZoom={4}
 maxZoom={14}
 dragRotate={false}
 pitchWithRotate={false}
 touchPitch={false}
 onMapClick={handleMapClick}
 >
 {/* Coverage polygon */}
 <MapPolygon coordinates={COVERAGE_POLYGON} />

 {/* Noida HQ pin */}
 <MapMarker longitude={HQ.lng} latitude={HQ.lat}>
 <MarkerContent>
 <div className="relative -translate-y-1">
 <span
 aria-hidden
 className="absolute inset-0 rounded-full bg-teal/40 animate-ping"
 />
 <div className="relative w-5 h-5 rounded-full bg-teal border-2 border-white shadow-[0_4px_12px_rgba(200, 78, 133,0.4)]" />
 </div>
 <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-ink bg-white px-2 py-1 rounded-full shadow-[0_2px_8px_rgba(17,17,17,0.12)]">
 Noida · HQ
 </div>
 </MarkerContent>
 </MapMarker>

 {/* User-selected pickup pin */}
 {pin && (
 <MapMarker longitude={pin.lng} latitude={pin.lat}>
 <MarkerContent>
 <div className="relative -translate-y-[14px]">
 <MapPin
 className="w-7 h-7 text-emergency drop-shadow-[0_3px_6px_rgba(160, 31, 77,0.4)]"
 fill="currentColor"
 strokeWidth={1.5}
 />
 </div>
 </MarkerContent>
 </MapMarker>
 )}

 <MapControls position="bottom-right" showZoom />
 </MapBase>

 {/* Floating helper card */}
 <div className="absolute top-4 left-4 md:top-5 md:left-5 z-20 max-w-[240px] rounded-card bg-white/90 backdrop-blur-xl border border-border-light shadow-[0_6px_24px_rgba(17,17,17,0.08)] p-4">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-1.5">
 Pickup anywhere
 </div>
 <p className="text-[13px] text-body leading-snug">
 Tap anywhere within the teal area to see pickup cost &amp; arrival time.
 </p>
 </div>
 </div>

 {/* Calculator panel — 4 cols on desktop */}
 <div className="lg:col-span-4 flex flex-col">
 <div className="rounded-card bg-white border border-border-light p-6 md:p-8 h-full flex flex-col">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
 Pickup Calculator
 </div>
 <h3 className="font-display text-2xl text-ink leading-tight mb-4">
 What will pickup cost?
 </h3>
 <p className="text-sm text-body leading-relaxed mb-6">
 Our team picks up from anywhere in North India. Tap the map or choose a city to see
 total pickup cost and arrival window.
 </p>

 {/* City dropdown fallback */}
 <label className="block">
 <span className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 Quick pick by city
 </span>
 <select
 value={pin?.source === 'preset' ? pin.label: ''}
 onChange={(e) => handlePreset(e.target.value)}
 className="w-full rounded-full border border-border-light bg-snow px-5 py-3 text-sm text-ink focus:border-teal focus:outline-none transition-colors"
 >
 <option value="">Select a city…</option>
 {presetCities.map((c) => (
 <option key={c.name} value={c.name}>
 {c.name}
 </option>
 ))}
 </select>
 </label>

 {/* Divider */}
 <div className="my-6 flex items-center gap-3 text-muted text-[11px] uppercase tracking-widest font-mono">
 <span className="h-px flex-1 bg-border-light" />
 or drop a pin on the map
 <span className="h-px flex-1 bg-border-light" />
 </div>

 {/* Results panel */}
 <div className="flex-1 flex flex-col">
 {quote ? (
 <>
 <div className="rounded-card bg-gradient-to-br from-teal-band via-teal-dark to-teal text-white p-6 mb-4">
 <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-teal-sage mb-3">
 <IndianRupee className="w-3 h-3" strokeWidth={2} />
 Total pickup cost
 </div>
 <div className="font-display text-5xl leading-none mb-3">
 ₹{quote.total.toLocaleString('en-IN')}
 </div>
 <div className="flex items-center gap-2 text-white/80 text-sm">
 <Clock className="w-4 h-4" strokeWidth={1.8} />
 <span>Arrives in {formatEta(quote.minutes)}</span>
 </div>
 </div>

 <div className="text-xs text-muted space-y-1 mb-4">
 {pin?.source === 'preset' && pin.label ? (
 <div>
 Pickup from <span className="text-ink font-medium">{pin.label}</span>
 </div>
 ): (
 <div>Pickup from selected location</div>
 )}
 <div>Distance: {quote.km} km · Round-trip service</div>
 </div>

 <div className="mt-auto flex flex-col gap-2">
 <a
 href={telLink}
 className="inline-flex items-center justify-center gap-2 bg-teal text-white px-6 py-3 rounded-full text-sm font-medium shadow-[0_4px_14px_rgba(200, 78, 133,0.25)] hover:bg-teal-dark hover:-translate-y-0.5 transition-all"
 >
 Book pickup by call
 </a>
 <a
 href={waLink('Hi, I need to book a SimranShri pickup.')}
 className="inline-flex items-center justify-center gap-2 bg-white border border-border-standard text-ink px-6 py-3 rounded-full text-sm font-medium hover:border-teal hover:text-teal transition-all"
 >
 Book via WhatsApp
 </a>
 <button
 type="button"
 onClick={reset}
 className="inline-flex items-center justify-center gap-1.5 text-xs text-muted hover:text-ink mt-1 transition-colors"
 >
 <RotateCcw className="w-3 h-3" strokeWidth={2} />
 Reset location
 </button>
 </div>
 </>
 ): (
 <div className="flex-1 rounded-card bg-snow border border-dashed border-border-cool p-6 flex flex-col items-center justify-center text-center">
 <MapPin className="w-7 h-7 text-muted mb-3" strokeWidth={1.5} />
 <div className="font-display text-lg text-ink mb-1">No pickup selected</div>
 <p className="text-sm text-muted leading-relaxed max-w-[200px]">
 Drop a pin or pick a city to see total cost and arrival time.
 </p>
 </div>
 )}
 </div>
 </div>
 </div>
 </div>
 );
}
