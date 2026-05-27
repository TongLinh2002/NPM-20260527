import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 920

function applyScale() {
  const scaleX = window.innerWidth / DESIGN_WIDTH
  const scaleY = window.innerHeight / DESIGN_HEIGHT
  const scale = Math.min(scaleX, scaleY)

  const scaledW = DESIGN_WIDTH * scale
  const scaledH = DESIGN_HEIGHT * scale
  const offsetX = (window.innerWidth - scaledW) / 2
  const offsetY = (window.innerHeight - scaledH) / 2

  const root = document.getElementById('root')!
  root.style.width = `${DESIGN_WIDTH}px`
  root.style.height = `${DESIGN_HEIGHT}px`
  root.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`
  root.style.transformOrigin = '0 0'

  document.body.style.overflow = 'hidden'
  document.body.style.width = '100vw'
  document.body.style.height = '100vh'
}

applyScale()
window.addEventListener('resize', applyScale)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
