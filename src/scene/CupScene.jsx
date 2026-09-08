import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { ACESFilmicToneMapping } from 'three'
import { Cup } from './Cup'

// Phones and tablets: skip the shadow-map pass (it renders the whole scene a
// second time every frame) and ask for the high-performance GPU.
const LOW_POWER_QUERY = '(max-width: 767px), (pointer: coarse)'

export function CupScene({ modelUrl, onCupReady, active = true }) {
  const lowPower =
    typeof window !== 'undefined' && window.matchMedia(LOW_POWER_QUERY).matches

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 38 }}
      dpr={[1, 1.5]}
      shadows={!lowPower}
      // Once the cup has faded out for the lower sections there is nothing to
      // draw, so stop the loop instead of rendering an invisible scene while
      // the page (and later the map) scrolls.
      frameloop={active ? 'always' : 'never'}
      style={{ pointerEvents: 'none' }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        performance.mark?.('canvas-created')
        gl.toneMapping = ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={0.9}
        castShadow={!lowPower}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-4, 1, -2]} intensity={0.3} />

      <Suspense fallback={null}>
        <Cup modelUrl={modelUrl} onReady={onCupReady} />
        {/* Self-hosted 512px studio HDR: the drei preset pulls a 1.7 MB file
            from a third-party CDN on every visit. */}
        <Environment files="/hdr/studio-256.hdr" />
      </Suspense>
    </Canvas>
  )
}
