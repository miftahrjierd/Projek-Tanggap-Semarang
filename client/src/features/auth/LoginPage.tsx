import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Notice from '@/components/ui/Notice'
import { Input } from '@/components/ui/Field'
import { Logo } from '@/components/layout/NavBar'
import Icon from '@/components/icons/Icon'
import { useAuth } from './useAuth'

export default function LoginPage() {
  const { admin, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (admin) return <Navigate to="/admin/moderasi" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(username, password)
      navigate('/admin/moderasi', { replace: true })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-line bg-surface">
        <div className="flex h-16 items-center px-5">
          <Logo subtitle=", kembali ke beranda" />
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-10">
        <form onSubmit={submit} className="flex flex-col gap-5 rounded-panel border border-line bg-surface p-6">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-input bg-primary-tint px-2.5 py-1 font-bold text-primary">
              <Icon name="shield" size={18} />
              Khusus moderator
            </span>
            <h1 className="text-3xl">Masuk moderator</h1>
            <p className="text-ink-2">Halaman ini untuk petugas yang memeriksa laporan warga.</p>
          </div>

          {error && (
            <Notice tone="error" title="Gagal masuk">
              {error}
            </Notice>
          )}

          <Input
            label="Nama pengguna"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
            autoFocus
          />
          <Input
            label="Kata sandi"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <Button type="submit" size="lg" icon="login" disabled={busy || !username || !password}>
            {busy ? 'Memeriksa…' : 'Masuk'}
          </Button>
        </form>
        <p className="mt-4 text-ink-2">
          Bukan moderator?{' '}
          <Link to="/" className="font-bold text-primary underline underline-offset-4">
            Kembali ke situs warga
          </Link>
        </p>
      </div>
    </main>
  )
}
