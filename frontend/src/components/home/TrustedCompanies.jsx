const platformsAndStack = [
  'Gujaratmitra',
  'TheUnitySafar',
  'React & Next.js',
  'Node.js & MongoDB',
  'Cloudflare',
]

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden border-y border-[#E4E8E6] bg-white py-10">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
          Live client platforms &amp; production tech stack
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {platformsAndStack.map((item) => (
            <span
              key={item}
              className="text-lg font-bold tracking-tight text-[#6B7280] transition-colors duration-300 hover:text-[#15423B] sm:text-xl"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
