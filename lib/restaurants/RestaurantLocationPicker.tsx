"use client"

import {
  GeolocateControl,
  Map as MapLibreMap,
  NavigationControl,
} from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"

import { useEffect, useRef } from "react"

export function RestaurantLocationPicker() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainer.current) return

    const map = new MapLibreMap({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [77.5946, 12.9716],
      zoom: 11,
    })

    map.addControl(new NavigationControl(), "top-right")
    map.addControl(
      new GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true,
        },
        trackUserLocation: true,
      }),
      "top-right"
    )

    return () => map.remove()
  }, [])

  return (
    <section
      aria-label="Restaurant location map"
      className="h-[32rem] w-full overflow-hidden rounded-xl"
      ref={mapContainer}
    />
  )
}
