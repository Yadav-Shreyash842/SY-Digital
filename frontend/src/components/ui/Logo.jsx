import logoImage from '../../assets/Logo.png'

export default function Logo({ className = '', light = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={logoImage}
        alt="SY Digital logo"
        className={`h-8 w-auto object-contain ${light ? 'invert' : ''}`}
      />
      <span className="hidden text-lg font-extrabold tracking-tight sm:block">
        <span className={light ? 'text-white' : 'text-[#111827]'}>SY</span>{' '}
        <span className={light ? 'text-[#86EFAC]' : 'text-[#15423B]'}>Digital</span>
      </span>
    </div>
  )
}
