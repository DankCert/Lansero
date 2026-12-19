import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { LetterGlass } from './LetterGlass.jsx'

export function Post({ cfg, mobile, letters }) {
  return (
    <EffectComposer multisampling={mobile ? 0 : 4}>
      <Bloom mipmapBlur intensity={cfg.glow.strength} luminanceThreshold={cfg.glow.threshold} luminanceSmoothing={0.2} radius={cfg.glow.radius} />
      <Vignette offset={0.3} darkness={cfg.glow.vignette} />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      {letters && <LetterGlass mobile={mobile} />}
    </EffectComposer>
  )
}
