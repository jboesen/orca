import { Icon } from 'lucide-react'

const paths = {
  handOff:
    'M3 0h2v1H3zM2 1h1v3H1v5h7v1H0V3h2zM5 1h1v2H5zM6 3h3v1H6zM9 4h1v1H9zM4 5h5v1H4zM9 6h1v1H9zM5 7h4v1H5zM8 8h1v1H8z',
  terminal:
    'M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM3 5h1v1H3zM2 6h1v1H2zM1 7h1v1H1zM0 8h1v1H0zM5 9h5v1H5z',
  splitRight: 'M4.5 0h1v4h-1zM4.5 6h1v4h-1z'
}

export function PaneTitleIcon({ name }: { name: keyof typeof paths }): React.JSX.Element {
  return (
    <Icon
      className="size-2.5"
      viewBox="0 0 10 10"
      fill="currentColor"
      stroke="none"
      shapeRendering="crispEdges"
      iconNode={[['path', { d: paths[name], key: name }]]}
    />
  )
}
