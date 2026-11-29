import { Outlet, Link, useLocation } from 'react-router-dom'
import useSEO from '../hooks/useSEO'
import Logo from '../components/ui/Logo'

export default function AuthLayout() {
  const { pathname } = useLocation()
  useSEO({
    title: 'Account Access',
    path: pathname,
    noindex: true,
  })

  return (
    <div className="relative flex min-h-screen bg-primary-bg text-text-primary">
      <div className="hidden w-1/2 bg-[#143D36] text-white lg:block">
        <div className="flex h-full flex-col justify-between p-12">
          <Logo light />
          <div>
            <h2 className="text-3xl font-bold leading-tight text-white">
              Build Digital Excellence<br />
              <span className="text-[#86EFAC]">With SY Digital</span>
            </h2>
            <p className="mt-4 max-w-md text-white/75">
              Premium digital agency platform for brands that demand excellence.
            </p>
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} SY Digital</p>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center bg-primary-bg px-4 py-12 lg:w-1/2">
        <div className="mb-8 lg:hidden">
          <Link to="/"><Logo /></Link>
        </div>
        <div className="w-full max-w-md rounded-card border border-border bg-white p-8 shadow-sm">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
