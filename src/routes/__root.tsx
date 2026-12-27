import { createRootRoute } from '@tanstack/react-router'
import { NotFoundState } from '../presentation/components/NotFoundState'
import { RootLayout } from '../presentation/layouts/RootLayout'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <NotFoundState
      title="Halaman tidak ditemukan"
      description="Rute yang Anda tuju tidak tersedia."
      ctaLabel="Kembali ke Profil"
      ctaTo="/"
    />
  ),
})
