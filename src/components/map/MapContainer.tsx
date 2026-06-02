interface MapContainerProps {
  mapRef: React.RefObject<HTMLDivElement | null>;
}

export function MapContainer({ mapRef }: MapContainerProps) {
  return <div ref={mapRef} className="h-full w-full" />;
}
