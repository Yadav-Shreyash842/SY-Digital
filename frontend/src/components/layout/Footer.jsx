import { Link } from 'react-router-dom'
import { Globe, Camera, Code2, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../ui/Logo'

const footerLinks = {
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Projects', to: '/portfolio' },
    { label: 'Blog', to: '/blog' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'FAQ', to: '/faq' },
  ],
  services: [
    { label: 'Web Development', to: '/services/web-development' },
    { label: 'UI/UX Design', to: '/services/ui-ux-design' },
    { label: 'Digital Marketing', to: '/services/digital-marketing' },
    { label: 'Contact Us', to: '/contact' },
  ],
}

const socialLinks = [
  {
    icon: Camera,
    href: 'https://www.instagram.com/sy_digital.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    label: 'Instagram',
  },
  { icon: Globe, href: 'https://sy-digital.vercel.app/', label: 'Website' },
  { icon: Code2, href: 'https://github.com/Yadav-Shreyash842', label: 'GitHub' },
  { icon: Mail, href: 'mailto:yadavshreyash842@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#E4E8E6] bg-white">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-10 lg:grid-cols-[1.25fr_0.75fr_0.85fr_1.15fr] lg:gap-12">
          <div className="col-span-2 space-y-4 lg:col-span-1 lg:space-y-5">
            <Link to="/" className="inline-block">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm leading-[165%] text-[#4B5563] sm:text-[15px]">
              Modern digital agency crafting clean, scalable websites and web applications for ambitious brands worldwide.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E8E6] bg-[#F8FAF9] text-[#4B5563] transition-all duration-200 hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white hover:scale-105 sm:h-10 sm:w-10"
                >
                  <Icon strokeWidth={1.75} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-[#111827] sm:mb-5">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm sm:space-y-3.5 sm:text-[15px]">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#4B5563] transition-colors duration-200 hover:text-[#0F766E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-[#111827] sm:mb-5">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm sm:space-y-3.5 sm:text-[15px]">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#4B5563] transition-colors duration-200 hover:text-[#0F766E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-[#111827] sm:mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm sm:space-y-4 sm:text-[15px]">
              <li className="flex items-center gap-3 text-[#4B5563]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#BBE5D0] bg-[#E3F5EC] sm:h-9 sm:w-9">
                  <Mail strokeWidth={1.75} className="h-4 w-4 text-[#0F766E]" />
                </div>
                <a
                  href="mailto:yadavshreyash842@gmail.com"
                  className="break-words font-medium text-[#374151] transition-colors hover:text-[#0F766E]"
                >
                  yadavshreyash842@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#4B5563]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FCD5C2] bg-[#FDECE4] sm:h-9 sm:w-9">
                  <Phone strokeWidth={1.75} className="h-4 w-4 text-[#EA580C]" />
                </div>
                <a
                  href="tel:+918320813073"
                  className="font-medium text-[#374151] transition-colors hover:text-[#0F766E]"
                >
                  +91 8320813073
                </a>
              </li>
              <li className="flex items-start gap-3 text-[#4B5563]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] sm:h-9 sm:w-9">
                  <MapPin strokeWidth={1.75} className="h-4 w-4 text-[#2563EB]" />
                </div>
                <span className="leading-relaxed text-[#4B5563]">
                  104, 105 DK Nagar, Godadara, Surat, Gujarat
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2.5 border-t border-[#E4E8E6] pt-6 pr-14 sm:mt-12 sm:flex-row sm:items-center sm:gap-4 sm:pt-7 sm:pr-0">
          <p className="text-xs text-[#6B7280] sm:text-sm">
            © {new Date().getFullYear()} SY Digital. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#6B7280] sm:justify-center sm:gap-6 sm:text-sm">
            <Link to="/privacy" className="transition-colors duration-200 hover:text-[#0F766E]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors duration-200 hover:text-[#0F766E]">
              Terms of Service
            </Link>
            <Link to="/contact" className="transition-colors duration-200 hover:text-[#0F766E]">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
