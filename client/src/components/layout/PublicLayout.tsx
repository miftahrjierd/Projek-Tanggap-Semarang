import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

/** Kerangka halaman warga: tautan lewati, navigasi atas, lalu isi halaman. */
export default function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip lg:h-dvh">
      <a
        href="#konten"
        className="sr-only z-[2000] rounded-input bg-surface px-4 py-2 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Lewati ke konten
      </a>
      <NavBar />
      <div id="konten" className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}
