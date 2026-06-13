import { Link } from '@inertiajs/react';
import {
    MapPin,
    Mail,
    Phone,
    Instagram,
    Facebook,
    Youtube,
    Twitter,
} from 'lucide-react';

const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Program', href: '#program' },
    { label: 'Berita', href: '#berita' },
    { label: 'Pengurus', href: '#pengurus' },
    { label: 'Galeri', href: '#galeri' },
];

const socialLinks = [
    {
        icon: Instagram,
        href: 'https://instagram.com/pwipnusulsel',
        label: 'Instagram',
    },
    {
        icon: Facebook,
        href: 'https://facebook.com/pwipnusulsel',
        label: 'Facebook',
    },
    {
        icon: Youtube,
        href: 'https://youtube.com/@pwipnusulsel',
        label: 'YouTube',
    },
    {
        icon: Twitter,
        href: 'https://twitter.com/pwipnusulsel',
        label: 'Twitter/X',
    },
];

export default function FooterSection() {
    const year = new Date().getFullYear();

    return (
        <footer id="kontak" className="bg-emerald-950 text-white">
            {/* CTA Banner */}
            <div className="border-b border-emerald-700/50 bg-gradient-to-r from-emerald-800 to-emerald-700">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                        <div>
                            <h3 className="mb-2 text-2xl font-extrabold text-white md:text-3xl">
                                Bergabunglah Bersama{' '}
                                <span className="text-amber-400">
                                    IPNU Sulsel
                                </span>
                            </h3>
                            <p className="text-base text-emerald-200">
                                Jadilah bagian dari gerakan pelajar yang
                                berkhidmat untuk bangsa dan agama.
                            </p>
                        </div>
                        <div className="flex flex-shrink-0 flex-wrap gap-3">
                            <a
                                href="mailto:pwipnusulsel@gmail.com"
                                className="rounded-xl bg-amber-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-600/30 transition-all duration-200 hover:-translate-y-px hover:bg-amber-400"
                            >
                                Hubungi Kami
                            </a>
                            <a
                                href="#tentang"
                                className="rounded-xl border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20"
                            >
                                Pelajari IPNU
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Column 1 — Brand */}
                    <div className="lg:col-span-1">
                        <div className="mb-5 flex items-center gap-3">
                            <img
                                src="/images/logo-ipnu.png"
                                alt="Logo IPNU"
                                className="h-11 w-11 object-contain drop-shadow-lg"
                            />
                            <div>
                                <p className="text-sm font-bold text-white">
                                    PW IPNU
                                </p>
                                <p className="text-xs text-emerald-400">
                                    Sulawesi Selatan
                                </p>
                            </div>
                        </div>
                        <p className="mb-6 text-sm leading-relaxed text-emerald-300">
                            Pimpinan Wilayah Ikatan Pelajar Nahdlatul Ulama
                            Sulawesi Selatan. Bergerak dalam pendidikan, sosial,
                            dan pemberdayaan kader pelajar Muslim.
                        </p>
                        {/* Social Media */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-all duration-200 hover:-translate-y-px hover:bg-amber-500"
                                    >
                                        <Icon className="h-4 w-4 text-white" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Column 2 — Navigasi */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold tracking-wider text-white uppercase">
                            Navigasi
                        </h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-emerald-300 transition-colors duration-200 hover:text-amber-400"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-emerald-600 transition-colors group-hover:bg-amber-400" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 — Kontak */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold tracking-wider text-white uppercase">
                            Kontak
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                                <span className="text-sm leading-relaxed text-emerald-300">
                                    Jl. Perintis Kemerdekaan, Makassar, Sulawesi
                                    Selatan 90234
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                                <a
                                    href="mailto:pwipnusulsel@gmail.com"
                                    className="text-sm text-emerald-300 transition-colors hover:text-amber-400"
                                >
                                    pwipnusulsel@gmail.com
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                                <a
                                    href="tel:+6285242000000"
                                    className="text-sm text-emerald-300 transition-colors hover:text-amber-400"
                                >
                                    +62 852-4200-0000
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4 — Tautan Penting */}
                    <div>
                        <h4 className="mb-5 text-sm font-bold tracking-wider text-white uppercase">
                            Tautan Penting
                        </h4>
                        <ul className="space-y-3">
                            {[
                                {
                                    label: 'PBNU (Pengurus Besar NU)',
                                    href: 'https://nu.or.id',
                                },
                                {
                                    label: 'PP IPNU',
                                    href: 'https://ipnu.or.id/',
                                },
                                { label: 'Portal Unduhan Arsip', href: '#' },
                                { label: 'Kalender Kegiatan', href: '#' },
                                { label: 'Pendaftaran Kader', href: '#' },
                            ].map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        target={
                                            link.href.startsWith('http')
                                                ? '_blank'
                                                : '_self'
                                        }
                                        rel={
                                            link.href.startsWith('http')
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                        className="group flex items-center gap-2 text-sm text-emerald-300 transition-colors duration-200 hover:text-amber-400"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-emerald-600 transition-colors group-hover:bg-amber-400" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-emerald-800/60">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
                    <p className="text-xs text-emerald-400">
                        © {year} PW IPNU Sulawesi Selatan. Hak Cipta Dilindungi.
                    </p>
                    <p className="text-xs text-emerald-500">
                        Dibangun dengan ❤️ untuk kader pelajar NU Sulsel
                    </p>
                </div>
            </div>
        </footer>
    );
}
