import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import { reduceMotion } from './bounds'

export default function Focus({ target, zoom }: { target?: [number, number]; zoom: number }) {
  const map = useMap()
  useEffect(() => {
    if (!target) return
    if (reduceMotion()) map.setView(target, zoom)
    else map.flyTo(target, zoom, { duration: 0.6 })
  }, [target?.[0], target?.[1]])
  return null
}
