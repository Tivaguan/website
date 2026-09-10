/**
 * The only module that touches MapLibre. Visit imports it dynamically so the
 * 1 MB map library (plus pmtiles and its stylesheet) lands in its own chunk
 * and never delays the hero.
 */
// maplibre-gl 6 is ESM-only and no longer ships a default export.
import * as maplibregl from 'maplibre-gl'
// v6 resolves its worker at runtime as a sibling of its own module, which no
// bundler can follow, so the worker never ships and the map hangs on a 404.
// Have Vite bundle it and hand MapLibre the real URL.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { Protocol } from 'pmtiles'
import 'maplibre-gl/dist/maplibre-gl.css'
import { buildVisitMapStyle } from './visitMapStyle'

// Register the pmtiles protocol once for the whole app.
let pmtilesRegistered = false
function ensurePmtilesProtocol() {
  if (pmtilesRegistered) return
  const protocol = new Protocol()
  maplibregl.addProtocol('pmtiles', protocol.tile)
  pmtilesRegistered = true
}

maplibregl.setWorkerUrl(workerUrl)

export function createVisitMap(options) {
  ensurePmtilesProtocol()
  return new maplibregl.Map({ style: buildVisitMapStyle(), ...options })
}

export function createMarker(options) {
  return new maplibregl.Marker(options)
}
