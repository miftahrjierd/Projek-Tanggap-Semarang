// Satu titik untuk semua ikon. Komponen lain memakai <Icon name="banjir" />,
// jadi kalau set ikon diganti, cukup ubah daftar di bawah.
import {
  Activity, Bone, Calculator, Camera, Check, ChevronDown, ChevronLeft, CircleAlert, CircleCheck, Clock,
  CloudFog, Droplet, Flame, HeartPulse, Info, LifeBuoy, LocateFixed, Lock, LogIn, LogOut, Map, MapPin, Megaphone,
  Mountain, MountainSnow, OctagonAlert, Phone, RefreshCw, RotateCcw, Search, SendHorizontal, ShieldCheck,
  Siren, Snowflake, TriangleAlert, Users, Waves, WifiOff, Wind, X, Zap,
  type LucideIcon,
} from 'lucide-react'

const ICONS = {
  // Jenis bencana
  banjir: Waves,
  gempa: Activity,
  longsor: Mountain,
  kebakaran: Flame,
  angin: Wind,
  erupsi: MountainSnow,
  // Status bahaya
  aman: CircleCheck,
  waspada: CircleAlert,
  siaga: TriangleAlert,
  awas: OctagonAlert,
  // Menu
  pantau: Map,
  lapor: Megaphone,
  hitung: Calculator,
  panduan: HeartPulse,
  // Topik pertolongan pertama
  darah: Droplet,
  tulang: Bone,
  pelampung: LifeBuoy,
  listrik: Zap,
  dingin: Snowflake,
  asap: CloudFog,
  // Umum
  kirim: SendHorizontal,
  ulang: RotateCcw,
  phone: Phone,
  pin: MapPin,
  locate: LocateFixed,
  search: Search,
  back: ChevronLeft,
  chevronDown: ChevronDown,
  camera: Camera,
  clock: Clock,
  close: X,
  info: Info,
  offline: WifiOff,
  check: Check,
  refresh: RefreshCw,
  shield: ShieldCheck,
  darurat: Siren,
  users: Users,
  lock: Lock,
  login: LogIn,
  logout: LogOut,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS

type IconProps = { name: IconName; size?: number; className?: string }

/** Ikon dekoratif: disembunyikan dari pembaca layar. Teks label selalu ditulis terpisah. */
export default function Icon({ name, size = 20, className }: IconProps) {
  const Component = ICONS[name]
  return <Component size={size} strokeWidth={2} className={className} aria-hidden focusable={false} />
}
