import logoImage from '../../assets/Logo.png'

export default function Logo({ className = '', light = false }) {
  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <img
        src={logoImage}
        alt="SY Digital logo"
        className={`h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-xl object-cover border border-[#E4E8E6]/80 ${light ? 'invert' : ''}`}
      />
      <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-tight">
        <span className={light ? 'text-white' : 'text-[#111827]'}>SY</span>{' '}
        <span className={light ? 'text-[#86EFAC]' : 'text-[#15423B]'}>Digital</span>
      </span>
    </div>
  )
}
