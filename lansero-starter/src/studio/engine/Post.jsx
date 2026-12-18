import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'

export function Post({ cfg, mobile }) {
  return (
    <EffectComposer multisampling={mobile ? 0 : 4}>
      <Bloom mipmapBlur intensity={cfg.glow.strength} luminanceThreshold={cfg.glow.threshold} luminanceSmoothing={0.2} radius={cfg.glow.radius} />
      <Vignette offset={0.3} darkness={cfg.glow.vignette} />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
    </EffectComposer>
  )
}
