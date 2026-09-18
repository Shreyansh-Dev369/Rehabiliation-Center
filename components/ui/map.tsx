'use client';

import MapLibreGL, { type PopupOptions, type MarkerOptions } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
 createContext,
 useCallback,
 useContext,
 useEffect,
 useMemo,
 useRef,
 useState,
 type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { X, Minus, Plus, Locate, Maximize, Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';

type MapContextValue = {
 map: MapLibreGL.Map | null;
 isLoaded: boolean;
};

const MapContext = createContext<MapContextValue | null>(null);

function useMap() {
 const context = useContext(MapContext);
 if (!context) {
 throw new Error('useMap must be used within a Map component');
 }
 return context;
}

// Always use the light Carto Positron style — the SimranShri site is light-themed
const defaultLightStyle =
 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';

type MapStyleOption = string | MapLibreGL.StyleSpecification;

type MapProps = {
 children?: ReactNode;
 /** Override the default light map style */
 style?: MapStyleOption;
 /** Fires when user clicks anywhere on the map */
 onMapClick?: (lngLat: { lng: number; lat: number }) => void;
} & Omit<MapLibreGL.MapOptions, 'container' | 'style'>;

const DefaultLoader = () => (
 <div className="absolute inset-0 flex items-center justify-center bg-snow">
 <div className="flex gap-1">
 <span className="size-1.5 rounded-full bg-muted animate-pulse" />
 <span className="size-1.5 rounded-full bg-muted animate-pulse [animation-delay:150ms]" />
 <span className="size-1.5 rounded-full bg-muted animate-pulse [animation-delay:300ms]" />
 </div>
 </div>
);

function Map({ children, style, onMapClick,...props }: MapProps) {
 const containerRef = useRef<HTMLDivElement>(null);
 const mapRef = useRef<MapLibreGL.Map | null>(null);
 const [isMounted, setIsMounted] = useState(false);
 const [isLoaded, setIsLoaded] = useState(false);
 const [isStyleLoaded, setIsStyleLoaded] = useState(false);
 const onMapClickRef = useRef(onMapClick);
 onMapClickRef.current = onMapClick;

 const mapStyle = useMemo(() => style ?? defaultLightStyle, [style]);

 useEffect(() => {
 setIsMounted(true);
 }, []);

 useEffect(() => {
 if (!isMounted || !containerRef.current) return;

 const mapInstance = new MapLibreGL.Map({
 container: containerRef.current,
 style: mapStyle,
 renderWorldCopies: false,
 attributionControl: { compact: true },...props,
 });

 const styleDataHandler = () => setIsStyleLoaded(true);
 const loadHandler = () => setIsLoaded(true);
 const clickHandler = (e: MapLibreGL.MapMouseEvent) => {
 onMapClickRef.current?.({ lng: e.lngLat.lng, lat: e.lngLat.lat });
 };

 mapInstance.on('load', loadHandler);
 mapInstance.on('styledata', styleDataHandler);
 mapInstance.on('click', clickHandler);
 mapRef.current = mapInstance;

 return () => {
 mapInstance.off('load', loadHandler);
 mapInstance.off('styledata', styleDataHandler);
 mapInstance.off('click', clickHandler);
 mapInstance.remove();
 mapRef.current = null;
 };
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [isMounted]);

 const isLoading = !isMounted || !isLoaded || !isStyleLoaded;

 return (
 <MapContext.Provider
 value={{
 map: mapRef.current,
 isLoaded: isMounted && isLoaded && isStyleLoaded,
 }}
 >
 <div ref={containerRef} className="relative w-full h-full">
 {isLoading && <DefaultLoader />}
 {isMounted && children}
 </div>
 </MapContext.Provider>
 );
}

type MarkerContextValue = {
 markerRef: React.RefObject<MapLibreGL.Marker | null>;
 markerElementRef: React.RefObject<HTMLDivElement | null>;
 map: MapLibreGL.Map | null;
 isReady: boolean;
};

const MarkerContext = createContext<MarkerContextValue | null>(null);

function useMarkerContext() {
 const context = useContext(MarkerContext);
 if (!context) {
 throw new Error('Marker components must be used within MapMarker');
 }
 return context;
}

type MapMarkerProps = {
 longitude: number;
 latitude: number;
 children: ReactNode;
 onClick?: (e: MouseEvent) => void;
} & Omit<MarkerOptions, 'element'>;

function MapMarker({
 longitude,
 latitude,
 children,
 onClick,...markerOptions
}: MapMarkerProps) {
 const { map, isLoaded } = useMap();
 const markerRef = useRef<MapLibreGL.Marker | null>(null);
 const markerElementRef = useRef<HTMLDivElement | null>(null);
 const [isReady, setIsReady] = useState(false);

 useEffect(() => {
 if (!isLoaded || !map) return;

 const container = document.createElement('div');
 markerElementRef.current = container;

 const marker = new MapLibreGL.Marker({...markerOptions,
 element: container,
 }).setLngLat([longitude, latitude]).addTo(map);

 markerRef.current = marker;

 const handleClick = (e: MouseEvent) => onClick?.(e);
 container.addEventListener('click', handleClick);

 setIsReady(true);

 return () => {
 container.removeEventListener('click', handleClick);
 marker.remove();
 markerRef.current = null;
 markerElementRef.current = null;
 setIsReady(false);
 };
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [map, isLoaded]);

 useEffect(() => {
 markerRef.current?.setLngLat([longitude, latitude]);
 }, [longitude, latitude]);

 return (
 <MarkerContext.Provider
 value={{ markerRef, markerElementRef, map, isReady }}
 >
 {children}
 </MarkerContext.Provider>
 );
}

type MarkerContentProps = {
 children?: ReactNode;
 className?: string;
};

function MarkerContent({ children, className }: MarkerContentProps) {
 const { markerElementRef, isReady } = useMarkerContext();

 if (!isReady || !markerElementRef.current) return null;

 return createPortal(
 <div className={cn('relative cursor-pointer', className)}>{children}</div>,
 markerElementRef.current
 );
}

type MarkerPopupProps = {
 children: ReactNode;
 className?: string;
 closeButton?: boolean;
} & Omit<PopupOptions, 'className'>;

function MarkerPopup({
 children,
 className,
 closeButton = false,...popupOptions
}: MarkerPopupProps) {
 const { markerRef, isReady } = useMarkerContext();
 const containerRef = useRef<HTMLDivElement | null>(null);
 const popupRef = useRef<MapLibreGL.Popup | null>(null);
 const [mounted, setMounted] = useState(false);

 useEffect(() => {
 if (!isReady || !markerRef.current) return;

 const container = document.createElement('div');
 containerRef.current = container;

 const popup = new MapLibreGL.Popup({
 offset: 16,...popupOptions,
 closeButton: false,
 }).setMaxWidth('none').setDOMContent(container);

 popupRef.current = popup;
 markerRef.current.setPopup(popup);
 setMounted(true);

 return () => {
 popup.remove();
 popupRef.current = null;
 containerRef.current = null;
 setMounted(false);
 };
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [isReady]);

 const handleClose = () => popupRef.current?.remove();

 if (!mounted || !containerRef.current) return null;

 return createPortal(
 <div
 className={cn(
 'relative rounded-card border border-border-light bg-white p-4 shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)]',
 className
 )}
 >
 {closeButton && (
 <button
 type="button"
 onClick={handleClose}
 className="absolute top-2 right-2 z-10 rounded-full p-1 opacity-60 hover:opacity-100 transition-opacity"
 aria-label="Close popup"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 )}
 {children}
 </div>,
 containerRef.current
 );
}

type MarkerLabelProps = {
 children: ReactNode;
 className?: string;
 position?: 'top' | 'bottom';
};

function MarkerLabel({ children, className, position = 'bottom' }: MarkerLabelProps) {
 const positionClasses = {
 top: 'bottom-full mb-2',
 bottom: 'top-full mt-2',
 };

 return (
 <div
 className={cn(
 'absolute left-1/2 -translate-x-1/2 whitespace-nowrap',
 'text-[11px] font-medium font-mono uppercase tracking-wider text-ink',
 'bg-white px-2 py-1 rounded-full shadow-[0_2px_8px_rgba(17,17,17,0.12)]',
 positionClasses[position],
 className
 )}
 >
 {children}
 </div>
 );
}

type MapControlsProps = {
 position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
 showZoom?: boolean;
 showLocate?: boolean;
 showFullscreen?: boolean;
 className?: string;
};

const positionClasses = {
 'top-left': 'top-3 left-3',
 'top-right': 'top-3 right-3',
 'bottom-left': 'bottom-3 left-3',
 'bottom-right': 'bottom-10 right-3',
};

function ControlGroup({ children }: { children: ReactNode }) {
 return (
 <div className="flex flex-col rounded-full border border-border-light bg-white shadow-[0_2px_10px_rgba(17,17,17,0.06)] overflow-hidden">
 {children}
 </div>
 );
}

function ControlButton({
 onClick,
 label,
 children,
 disabled = false,
}: {
 onClick: () => void;
 label: string;
 children: ReactNode;
 disabled?: boolean;
}) {
 return (
 <button
 onClick={onClick}
 aria-label={label}
 type="button"
 className={cn(
 'flex items-center justify-center size-9 text-ink hover:text-teal transition-colors',
 disabled && 'opacity-50 pointer-events-none cursor-not-allowed'
 )}
 disabled={disabled}
 >
 {children}
 </button>
 );
}

function MapControls({
 position = 'bottom-right',
 showZoom = true,
 showLocate = false,
 showFullscreen = false,
 className,
}: MapControlsProps) {
 const { map, isLoaded } = useMap();
 const [waitingForLocation, setWaitingForLocation] = useState(false);

 const handleZoomIn = useCallback(() => {
 map?.zoomTo(map.getZoom() + 1, { duration: 300 });
 }, [map]);

 const handleZoomOut = useCallback(() => {
 map?.zoomTo(map.getZoom() - 1, { duration: 300 });
 }, [map]);

 const handleLocate = useCallback(() => {
 setWaitingForLocation(true);
 if ('geolocation' in navigator) {
 navigator.geolocation.getCurrentPosition(
 (pos) => {
 map?.flyTo({
 center: [pos.coords.longitude, pos.coords.latitude],
 zoom: 14,
 duration: 1500,
 });
 setWaitingForLocation(false);
 },
 () => setWaitingForLocation(false)
 );
 }
 }, [map]);

 const handleFullscreen = useCallback(() => {
 const container = map?.getContainer();
 if (!container) return;
 if (document.fullscreenElement) {
 document.exitFullscreen();
 } else {
 container.requestFullscreen();
 }
 }, [map]);

 if (!isLoaded) return null;

 return (
 <div
 className={cn(
 'absolute z-10 flex flex-col gap-2',
 positionClasses[position],
 className
 )}
 >
 {showZoom && (
 <ControlGroup>
 <ControlButton onClick={handleZoomIn} label="Zoom in">
 <Plus className="size-4" />
 </ControlButton>
 <div className="h-px w-full bg-border-light" />
 <ControlButton onClick={handleZoomOut} label="Zoom out">
 <Minus className="size-4" />
 </ControlButton>
 </ControlGroup>
 )}
 {showLocate && (
 <ControlGroup>
 <ControlButton
 onClick={handleLocate}
 label="Find my location"
 disabled={waitingForLocation}
 >
 {waitingForLocation ? (
 <Loader2 className="size-4 animate-spin" />
 ): (
 <Locate className="size-4" />
 )}
 </ControlButton>
 </ControlGroup>
 )}
 {showFullscreen && (
 <ControlGroup>
 <ControlButton onClick={handleFullscreen} label="Toggle fullscreen">
 <Maximize className="size-4" />
 </ControlButton>
 </ControlGroup>
 )}
 </div>
 );
}

type MapPolygonProps = {
 /** Closed polygon ring(s). Each ring is an array of [lng, lat] pairs. */
 coordinates: [number, number][][];
 fillColor?: string;
 fillOpacity?: number;
 lineColor?: string;
 lineWidth?: number;
 lineOpacity?: number;
};

function MapPolygon({
 coordinates,
 fillColor = '#c84e85',
 fillOpacity = 0.12,
 lineColor = '#8a2f5b',
 lineWidth = 1.5,
 lineOpacity = 0.5,
}: MapPolygonProps) {
 const { map, isLoaded } = useMap();
 const idRef = useRef(`polygon-${Math.random().toString(36).slice(2, 9)}`);
 const sourceId = `${idRef.current}-src`;
 const fillLayerId = `${idRef.current}-fill`;
 const lineLayerId = `${idRef.current}-line`;

 useEffect(() => {
 if (!isLoaded || !map) return;

 if (!map.getSource(sourceId)) {
 map.addSource(sourceId, {
 type: 'geojson',
 data: {
 type: 'Feature',
 properties: {},
 geometry: { type: 'Polygon', coordinates },
 },
 });
 }

 if (!map.getLayer(fillLayerId)) {
 map.addLayer({
 id: fillLayerId,
 type: 'fill',
 source: sourceId,
 paint: {
 'fill-color': fillColor,
 'fill-opacity': fillOpacity,
 },
 });
 }

 if (!map.getLayer(lineLayerId)) {
 map.addLayer({
 id: lineLayerId,
 type: 'line',
 source: sourceId,
 paint: {
 'line-color': lineColor,
 'line-width': lineWidth,
 'line-opacity': lineOpacity,
 },
 });
 }

 return () => {
 try {
 if (map.getLayer(fillLayerId)) map.removeLayer(fillLayerId);
 if (map.getLayer(lineLayerId)) map.removeLayer(lineLayerId);
 if (map.getSource(sourceId)) map.removeSource(sourceId);
 } catch {
 // ignore during hot-reload
 }
 };
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [isLoaded, map]);

 return null;
}

export {
 Map,
 useMap,
 MapMarker,
 MarkerContent,
 MarkerPopup,
 MarkerLabel,
 MapControls,
 MapPolygon,
};
