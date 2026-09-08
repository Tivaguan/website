/**
 * The only module that touches MapLibre. Visit imports it dynamically so the
 * 1 MB map library (plus pmtiles and its stylesheet) lands in its own chunk
 * and never delays the hero.
 */
import maplibregl from 'maplibre-gl'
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

export function createVisitMap(options) {
  ensurePmtilesProtocol()
  return new maplibregl.Map({ style: buildVisitMapStyle(), ...options })
}

export function createMarker(options) {
  return new maplibregl.Marker(options)
}
