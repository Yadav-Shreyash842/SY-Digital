import { Link } from 'react-router-dom'
import { Globe, Camera, Code2, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../ui/Logo'

const footerLinks = {
  company: [
    { label: 'About Us', href: '#statistics' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Careers', href: '#' },
  ],
  services: [
    { label: 'Web Development', href: '#' },
    { label: 'UI/UX Design', href: '#' },
    { label: 'Brand Strategy', href: '#' },
    { label: 'Digital Marketing', href: '#' },
  ],
  resources: [
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Support', href: '#' },
  ],
}

const socialLinks = [
  { icon: Camera, href: 'https://www.instagram.com/sy_digital.in?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', label: 'Instagram' },
  { icon: Globe, href: 'https://sy-digital.vercel.app/', label: 'Website' },
  { icon: Code2, href: 'https://github.com/Yadav-Shreyash842', label: 'Github' },
  { icon: Mail, href: 'mailto:yadavshreyash842@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#E4E8E6] bg-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-6 rounded-[24px] p-2">
              <Logo />
              <p className="max-w-xs text-base leading-[160%] text-[#4B5563]">
                Modern digital agency crafting clean, scalable experiences for ambitious brands worldwide.
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E8E6] bg-[#F6F7F5] text-[#4B5563] transition-all duration-300 hover:border-[#15423B] hover:bg-[#15423B] hover:text-white hover:scale-105"
                  >
                    <Icon strokeWidth={1.75} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-2">
              <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-[#111827]">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[#4B5563] transition-colors duration-200 hover:text-[#15423B]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-2">
              <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-[#111827]">Services</h4>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[#4B5563] transition-colors duration-200 hover:text-[#15423B]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-2">
              <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-[#111827]">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[#4B5563]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F5EC] shrink-0">
                    <Mail strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
                  </div>
                  <span>yadavshreyash842<br />@gmail.com</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5563]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDECE4] shrink-0">
                    <Phone strokeWidth={1.75} className="h-4 w-4 text-[#EA580C]" />
                  </div>
                  <span>+91 8320813073</span>
                </li>
                <li className="flex items-start gap-3 text-[#4B5563]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F1FE] shrink-0">
                    <MapPin strokeWidth={1.75} className="h-4 w-4 text-[#2563EB]" />
                  </div>
                  <span>104, 105 dk nagar godadara surat, gujrat</span>
                </li>
              </ul>
              <div className="mt-6 space-y-2">
                <Link to="/admin" className="block text-sm font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#15423B]">
                  Admin Dashboard →
                </Link>
                <Link to="/client" className="block text-sm font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#15423B]">
                  Client Dashboard →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#E4E8E6] pt-8 sm:flex-row">
            <p className="text-sm text-[#6B7280]">
              © {new Date().getFullYear()} SY Digital. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#6B7280]">
              <Link to="/privacy" className="transition-colors duration-200 hover:text-[#111827]">Privacy Policy</Link>
              <Link to="/terms" className="transition-colors duration-200 hover:text-[#111827]">Terms of Service</Link>
              <a href="#" className="transition-colors duration-200 hover:text-[#111827]">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
