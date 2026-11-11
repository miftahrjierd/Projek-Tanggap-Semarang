import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import { SEMARANG } from './bounds'

/** Mengunci peta ke Kota Semarang: tidak bisa di-zoom out melebihi batas. */
export default function SemarangLock({ fit }: { fit: boolean }) {
  const map = useMap()
  useEffect(() => {
    const apply = () => {
      const z = map.getBoundsZoom(SEMARANG, false)
      map.setMinZoom(z)
      if (map.getZoom() < z) map.setZoom(z)
    }
    if (fit) map.fitBounds(SEMARANG, { animate: false })
    apply()
    map.on('resize', apply)
    return () => {
      map.off('resize', apply)
    }
  }, [map, fit])
  return null
}
