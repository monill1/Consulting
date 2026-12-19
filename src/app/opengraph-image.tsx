import { ImageResponse } from 'next/og'
import { site } from '@/data/site'

export const alt = 'AI automation and workforce training from Tandem Process AI'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 82, background: '#125744', color: '#ffffff' }}>
      <div style={{ display: 'flex', fontSize: 30, marginBottom: 42 }}>{site.name}</div>
      <div style={{ display: 'flex', fontSize: 70, maxWidth: 990, lineHeight: 1.13, letterSpacing: '-0.045em' }}>AI automation for finance and operations teams</div>
    </div>,
    size,
  )
}
