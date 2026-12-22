import type { Plugin } from 'vite'
import generatedPixelsJson from './pixel-icons-generated.json'

const generatedPixels: Record<string, string> = generatedPixelsJson

const pixels: Record<string, string> = {
  'panel-left':
    'M0 1h10v1H0zM0 2h1v1H0zM3 2h1v1H3zM9 2h1v1H9zM0 3h1v1H0zM3 3h1v1H3zM9 3h1v1H9zM0 4h1v1H0zM3 4h1v1H3zM9 4h1v1H9zM0 5h1v1H0zM3 5h1v1H3zM9 5h1v1H9zM0 6h1v1H0zM3 6h1v1H3zM9 6h1v1H9zM0 7h1v1H0zM3 7h1v1H3zM9 7h1v1H9zM0 8h10v1H0z',
  search:
    'M2 0h4v1H2zM1 1h1v1H1zM6 1h1v1H6zM0 2h1v1H0zM7 2h1v1H7zM0 3h1v1H0zM7 3h1v1H7zM0 4h1v1H0zM7 4h1v1H7zM0 5h1v1H0zM7 5h1v1H7zM1 6h1v1H1zM6 6h1v1H6zM2 7h4v1H2zM7 7h1v1H7zM8 8h1v1H8zM9 9h1v1H9z',
  house:
    'M4 0h2v1H4zM3 1h1v1H3zM6 1h1v1H6zM2 2h1v1H2zM7 2h1v1H7zM1 3h1v1H1zM8 3h1v1H8zM0 4h1v1H0zM9 4h1v1H9zM0 5h1v1H0zM9 5h1v1H9zM0 6h1v1H0zM3 6h4v1H3zM9 6h1v1H9zM0 7h1v1H0zM3 7h1v1H3zM6 7h1v1H6zM9 7h1v1H9zM0 8h1v1H0zM3 8h1v1H3zM6 8h1v1H6zM9 8h1v1H9zM0 9h4v1H0zM6 9h4v1H6z',
  inbox:
    'M2 1h6v1H2zM1 2h1v1H1zM8 2h1v1H8zM1 3h1v1H1zM8 3h1v1H8zM0 4h1v1H0zM9 4h1v1H9zM0 5h4v1H0zM6 5h4v1H6zM0 6h1v1H0zM3 6h4v1H3zM9 6h1v1H9zM0 7h1v1H0zM9 7h1v1H9zM0 8h10v1H0z',
  'git-branch':
    'M1.5 0.5h1v1H1.5zM1.5 1.5h1v1H1.5zM6.5 1.5h3v1H6.5zM1.5 2.5h1v1H1.5zM6.5 2.5h1v1H6.5zM8.5 2.5h1v1H8.5zM1.5 3.5h1v1H1.5zM6.5 3.5h3v1H6.5zM1.5 4.5h5v1H1.5zM1.5 5.5h1v1H1.5zM0.5 6.5h3v1H0.5zM0.5 7.5h1v1H0.5zM2.5 7.5h1v1H2.5zM0.5 8.5h3v1H0.5z',
  bell: 'M4.5 0h1v1H4.5zM2.5 1h5v1H2.5zM1.5 2h1v1H1.5zM7.5 2h1v1H7.5zM1.5 3h1v1H1.5zM7.5 3h1v1H7.5zM1.5 4h1v1H1.5zM7.5 4h1v1H7.5zM1.5 5h1v1H1.5zM7.5 5h1v1H7.5zM0.5 6h1v1H0.5zM8.5 6h1v1H8.5zM0.5 7h9v1H0.5zM3.5 9h3v1H3.5z',
  settings:
    'M3 0h4v1H3zM1 1h1v1H1zM3 1h1v1H3zM6 1h1v1H6zM8 1h1v1H8zM0 2h1v1H0zM2 2h1v1H2zM7 2h1v1H7zM9 2h1v1H9zM1 3h1v1H1zM4 3h2v1H4zM8 3h1v1H8zM1 4h1v1H1zM3 4h1v1H3zM6 4h1v1H6zM8 4h1v1H8zM1 5h1v1H1zM3 5h1v1H3zM6 5h1v1H6zM8 5h1v1H8zM1 6h1v1H1zM4 6h2v1H4zM8 6h1v1H8zM0 7h1v1H0zM2 7h1v1H2zM7 7h1v1H7zM9 7h1v1H9zM1 8h1v1H1zM3 8h1v1H3zM6 8h1v1H6zM8 8h1v1H8zM3 9h4v1H3z',
  'circle-question-mark':
    'M3 0h4v1H3zM2 1h1v1H2zM7 1h1v1H7zM1 2h1v1H1zM4 2h2v1H4zM8 2h1v1H8zM0 3h1v1H0zM3 3h1v1H3zM6 3h1v1H6zM9 3h1v1H9zM0 4h1v1H0zM5 4h1v1H5zM9 4h1v1H9zM0 5h1v1H0zM4 5h1v1H4zM9 5h1v1H9zM0 6h1v1H0zM9 6h1v1H9zM1 7h1v1H1zM4 7h1v1H4zM8 7h1v1H8zM2 8h1v1H2zM7 8h1v1H7zM3 9h4v1H3z',
  plus: 'M4.5 0.5h1v1H4.5zM4.5 1.5h1v1H4.5zM4.5 2.5h1v1H4.5zM4.5 3.5h1v1H4.5zM0.5 4.5h9v1H0.5zM4.5 5.5h1v1H4.5zM4.5 6.5h1v1H4.5zM4.5 7.5h1v1H4.5zM4.5 8.5h1v1H4.5z',
  'chevron-down': 'M1 3h1v1H1zM8 3h1v1H8zM2 4h1v1H2zM7 4h1v1H7zM3 5h1v1H3zM6 5h1v1H6zM4 6h2v1H4z',
  'panels-top-left':
    'M0 1h10v1H0zM0 2h1v1H0zM9 2h1v1H9zM0 3h1v1H0zM9 3h1v1H9zM0 4h10v1H0zM0 5h1v1H0zM3 5h1v1H3zM9 5h1v1H9zM0 6h1v1H0zM3 6h1v1H3zM9 6h1v1H9zM0 7h1v1H0zM3 7h1v1H3zM9 7h1v1H9zM0 8h10v1H0z',
  globe:
    'M3.5 0.5h3v1H3.5zM2.5 1.5h1v1H2.5zM6.5 1.5h1v1H6.5zM1.5 2.5h1v1H1.5zM3.5 2.5h1v1H3.5zM5.5 2.5h1v1H5.5zM7.5 2.5h1v1H7.5zM0.5 3.5h1v1H0.5zM3.5 3.5h1v1H3.5zM5.5 3.5h1v1H5.5zM8.5 3.5h1v1H8.5zM0.5 4.5h9v1H0.5zM0.5 5.5h1v1H0.5zM3.5 5.5h1v1H3.5zM5.5 5.5h1v1H5.5zM8.5 5.5h1v1H8.5zM1.5 6.5h1v1H1.5zM3.5 6.5h1v1H3.5zM5.5 6.5h1v1H5.5zM7.5 6.5h1v1H7.5zM2.5 7.5h1v1H2.5zM6.5 7.5h1v1H6.5zM3.5 8.5h3v1H3.5z',
  terminal:
    'M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM3 5h1v1H3zM2 6h1v1H2zM1 7h1v1H1zM0 8h1v1H0zM5 9h5v1H5z',
  'columns-2':
    'M0.5 1h9v1H0.5zM0.5 2h1v1H0.5zM4.5 2h1v1H4.5zM8.5 2h1v1H8.5zM0.5 3h1v1H0.5zM4.5 3h1v1H4.5zM8.5 3h1v1H8.5zM0.5 4h1v1H0.5zM4.5 4h1v1H4.5zM8.5 4h1v1H8.5zM0.5 5h1v1H0.5zM4.5 5h1v1H4.5zM8.5 5h1v1H8.5zM0.5 6h1v1H0.5zM4.5 6h1v1H4.5zM8.5 6h1v1H8.5zM0.5 7h1v1H0.5zM4.5 7h1v1H4.5zM8.5 7h1v1H8.5zM0.5 8h9v1H0.5z',
  'maximize-2':
    'M5 0h4v1H5zM8 1h2v1H8zM7 2h1v1H7zM9 2h1v1H9zM6 3h1v1H6zM9 3h1v1H9zM9 4h1v1H9zM0 5h1v1H0zM0 6h1v1H0zM3 6h1v1H3zM0 7h1v1H0zM2 7h1v1H2zM0 8h2v1H0zM1 9h4v1H1z',
  x: 'M0.5 0.5h1v1H0.5zM8.5 0.5h1v1H8.5zM1.5 1.5h1v1H1.5zM7.5 1.5h1v1H7.5zM2.5 2.5h1v1H2.5zM6.5 2.5h1v1H6.5zM3.5 3.5h1v1H3.5zM5.5 3.5h1v1H5.5zM4.5 4.5h1v1H4.5zM3.5 5.5h1v1H3.5zM5.5 5.5h1v1H5.5zM2.5 6.5h1v1H2.5zM6.5 6.5h1v1H6.5zM1.5 7.5h1v1H1.5zM7.5 7.5h1v1H7.5zM0.5 8.5h1v1H0.5zM8.5 8.5h1v1H8.5z',
  paperclip:
    'M5 0h3v1H5zM4 1h1v1H4zM8 1h1v1H8zM3 2h1v1H3zM6 2h1v1H6zM9 2h1v1H9zM2 3h1v1H2zM5 3h1v1H5zM8 3h1v1H8zM1 4h1v1H1zM4 4h1v1H4zM7 4h1v1H7zM0 5h1v1H0zM3 5h1v1H3zM6 5h1v1H6zM9 5h1v1H9zM0 6h1v1H0zM3 6h1v1H3zM5 6h1v1H5zM8 6h1v1H8zM0 7h1v1H0zM4 7h1v1H4zM7 7h1v1H7zM1 8h1v1H1zM6 8h1v1H6zM2 9h4v1H2z',
  mic: 'M3.5 0h3v1H3.5zM2.5 1h1v1H2.5zM6.5 1h1v1H6.5zM2.5 2h1v1H2.5zM6.5 2h1v1H6.5zM0.5 3h1v1H0.5zM2.5 3h1v1H2.5zM6.5 3h1v1H6.5zM8.5 3h1v1H8.5zM0.5 4h1v1H0.5zM2.5 4h1v1H2.5zM6.5 4h1v1H6.5zM8.5 4h1v1H8.5zM0.5 5h1v1H0.5zM3.5 5h3v1H3.5zM8.5 5h1v1H8.5zM1.5 6h1v1H1.5zM7.5 6h1v1H7.5zM2.5 7h5v1H2.5zM4.5 8h1v1H4.5zM4.5 9h1v1H4.5z',
  'arrow-up':
    'M4.5 0.5h1v1H4.5zM3.5 1.5h3v1H3.5zM2.5 2.5h1v1H2.5zM4.5 2.5h1v1H4.5zM6.5 2.5h1v1H6.5zM1.5 3.5h1v1H1.5zM4.5 3.5h1v1H4.5zM7.5 3.5h1v1H7.5zM0.5 4.5h1v1H0.5zM4.5 4.5h1v1H4.5zM8.5 4.5h1v1H8.5zM4.5 5.5h1v1H4.5zM4.5 6.5h1v1H4.5zM4.5 7.5h1v1H4.5zM4.5 8.5h1v1H4.5z',
  square:
    'M1 1h8v1H1zM1 2h1v1H1zM8 2h1v1H8zM1 3h1v1H1zM8 3h1v1H8zM1 4h1v1H1zM8 4h1v1H8zM1 5h1v1H1zM8 5h1v1H8zM1 6h1v1H1zM8 6h1v1H8zM1 7h1v1H1zM8 7h1v1H8zM1 8h8v1H1z',
  copy: 'M0 0h7v1H0zM0 1h1v1H0zM6 1h1v1H6zM0 2h1v1H0zM0 3h1v1H0zM3 3h7v1H3zM0 4h1v1H0zM3 4h1v1H3zM9 4h1v1H9zM0 5h1v1H0zM3 5h1v1H3zM9 5h1v1H9zM0 6h2v1H0zM3 6h1v1H3zM9 6h1v1H9zM3 7h1v1H3zM9 7h1v1H9zM3 8h1v1H3zM9 8h1v1H9zM3 9h7v1H3z',
  reply:
    'M4 0.5h1v1H4zM3 1.5h1v1H3zM2 2.5h1v1H2zM1 3.5h1v1H1zM0 4.5h8v1H0zM1 5.5h1v1H1zM8 5.5h1v1H8zM2 6.5h1v1H2zM9 6.5h1v1H9zM3 7.5h1v1H3zM9 7.5h1v1H9zM4 8.5h1v1H4z',
  'refresh-cw':
    'M8 0h1v1H8zM2 1h4v1H2zM8 1h1v1H8zM1 2h1v1H1zM6 2h1v1H6zM8 2h1v1H8zM0 3h1v1H0zM4 3h4v1H4zM2 6h4v1H2zM9 6h1v1H9zM1 7h1v1H1zM3 7h1v1H3zM8 7h1v1H8zM1 8h1v1H1zM4 8h4v1H4zM1 9h1v1H1z',
  'ellipsis-vertical':
    'M4.5 0h1v1H4.5zM4.5 1h1v1H4.5zM4.5 4h1v1H4.5zM4.5 5h1v1H4.5zM4.5 8h1v1H4.5zM4.5 9h1v1H4.5z',
  check:
    'M9 1.5h1v1H9zM8 2.5h1v1H8zM7 3.5h1v1H7zM0 4.5h1v1H0zM6 4.5h1v1H6zM1 5.5h1v1H1zM5 5.5h1v1H5zM2 6.5h1v1H2zM4 6.5h1v1H4zM3 7.5h1v1H3z',
  pencil:
    'M7 0h1v1H7zM6 1h1v1H6zM8 1h1v1H8zM5 2h1v1H5zM9 2h1v1H9zM4 3h1v1H4zM6 3h1v1H6zM8 3h1v1H8zM3 4h1v1H3zM7 4h1v1H7zM2 5h1v1H2zM6 5h1v1H6zM1 6h1v1H1zM5 6h1v1H5zM0 7h1v1H0zM4 7h1v1H4zM0 8h1v1H0zM3 8h1v1H3zM0 9h3v1H0z',
  'trash-2':
    'M3 0h4v1H3zM0 2h10v1H0zM1 3h1v1H1zM8 3h1v1H8zM1 4h1v1H1zM3 4h1v1H3zM6 4h1v1H6zM8 4h1v1H8zM1 5h1v1H1zM3 5h1v1H3zM6 5h1v1H6zM8 5h1v1H8zM1 6h1v1H1zM3 6h1v1H3zM6 6h1v1H6zM8 6h1v1H8zM1 7h1v1H1zM3 7h1v1H3zM6 7h1v1H6zM8 7h1v1H8zM1 8h1v1H1zM8 8h1v1H8zM1 9h8v1H1z',
  download:
    'M4.5 0h1v1H4.5zM4.5 1h1v1H4.5zM4.5 2h1v1H4.5zM1.5 3h1v1H1.5zM4.5 3h1v1H4.5zM7.5 3h1v1H7.5zM2.5 4h1v1H2.5zM4.5 4h1v1H4.5zM6.5 4h1v1H6.5zM3.5 5h3v1H3.5zM4.5 6h1v1H4.5zM0.5 7h1v1H0.5zM8.5 7h1v1H8.5zM0.5 8h1v1H0.5zM8.5 8h1v1H8.5zM0.5 9h9v1H0.5z',
  'external-link':
    'M5 0h4v1H5zM0 1h4v1H0zM8 1h2v1H8zM0 2h1v1H0zM7 2h1v1H7zM9 2h1v1H9zM0 3h1v1H0zM6 3h1v1H6zM9 3h1v1H9zM0 4h1v1H0zM5 4h1v1H5zM9 4h1v1H9zM0 5h1v1H0zM4 5h1v1H4zM0 6h1v1H0zM8 6h1v1H8zM0 7h1v1H0zM8 7h1v1H8zM0 8h1v1H0zM8 8h1v1H8zM0 9h9v1H0z',
  pin: 'M1.5 0h7v1H1.5zM2.5 1h1v1H2.5zM6.5 1h1v1H6.5zM2.5 2h1v1H2.5zM6.5 2h1v1H6.5zM2.5 3h1v1H2.5zM6.5 3h1v1H6.5zM2.5 4h1v1H2.5zM6.5 4h1v1H6.5zM1.5 5h1v1H1.5zM7.5 5h1v1H7.5zM0.5 6h9v1H0.5zM4.5 7h1v1H4.5zM4.5 8h1v1H4.5zM4.5 9h1v1H4.5z',
  'undo-2':
    'M3 0h1v1H3zM2 1h1v1H2zM1 2h1v1H1zM0 3h8v1H0zM1 4h1v1H1zM8 4h1v1H8zM2 5h1v1H2zM9 5h1v1H9zM3 6h1v1H3zM9 6h1v1H9zM9 7h1v1H9zM8 8h1v1H8zM3 9h5v1H3z',
  ellipsis: 'M0 4.5h2v1H0zM4 4.5h2v1H4zM8 4.5h2v1H8z'
}

const rotations: Record<string, [string, number]> = {
  'chevron-up': ['chevron-down', 180],
  'chevron-left': ['chevron-down', 90],
  'chevron-right': ['chevron-down', 270],
  'arrow-left': ['arrow-up', 270],
  'arrow-right': ['arrow-up', 90],
  'arrow-down': ['arrow-up', 180],
  'panel-right': ['panel-left', 180]
}

export function createPixelIconsPlugin(): Plugin {
  return {
    name: 'orca-pixel-icons',
    enforce: 'pre',
    config: () => ({ optimizeDeps: { exclude: ['lucide-react'] } }),
    transform(code, id) {
      if (!id.includes('/lucide-react/dist/esm/icons/')) {
        return
      }
      const match = /createLucideIcon\(\s*["']([a-z0-9-]+)["']\s*,\s*__iconNode\s*\)/.exec(code)
      if (!match) {
        return
      }
      const name = match[1]
      const [base, angle] = rotations[name] ?? [name, 0]
      const d = pixels[base] ?? generatedPixels[base]
      if (!d) {
        return
      }
      const transform = angle
        ? `translate(0.75 0.75) scale(2.25) rotate(${angle} 5 5)`
        : 'translate(0.75 0.75) scale(2.25)'
      const node = [
        'path',
        {
          d,
          transform,
          fill: 'currentColor',
          stroke: 'none',
          shapeRendering: 'crispEdges',
          key: 'pixel'
        }
      ]
      return code.replace(match[0], `createLucideIcon("${name}", ${JSON.stringify([node])})`)
    }
  }
}
