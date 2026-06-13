import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Beranda', href: '/', isAnchor: false },
    { label: 'Tentang', href: '/#tentang', isAnchor: true },
    { label: 'Program', href: '/#program', isAnchor: true },
    { label: 'Berita', href: '/#berita', isAnchor: true },
    { label: 'Pengurus', href: '/#pengurus', isAnchor: true },
    { label: 'Peta Teritorial', href: '/peta', isAnchor: false },
    { label: 'Arsip', href: '/arsip', isAnchor: false },
];

export default function Navbar() {
    const { component } = usePage();
    const isHomePage = component === 'home';

    // On non-home pages (no dark hero), always start white
    const [isScrolled, setIsScrolled] = useState(!isHomePage);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!isHomePage) {
            setIsScrolled(true);
            return;
        }
        const handleScroll = () => setIsScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage]);

    const closeMobile = () => setMobileOpen(false);

    const navBg = isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5'
        : 'bg-transparent';

    const linkClass = `relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
        isScrolled
            ? 'text-gray-700 hover:text-emerald-700 hover:bg-emerald-50'
            : 'text-white/90 hover:text-white hover:bg-white/10'
    }`;

    return (
        /* z-[1000] stays above Leaflet panes (z-index: 200–700) */
        <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${navBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <img
                            src="/images/logo-ipnu.png"
                            alt="Logo IPNU"
                            className="w-11 h-11 object-contain drop-shadow-lg transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="leading-tight">
                            <p className={`font-bold text-sm transition-colors duration-300 ${
                                isScrolled ? 'text-emerald-800' : 'text-white'
                            }`}>PW IPNU</p>
                            <p className={`text-xs font-medium transition-colors duration-300 ${
                                isScrolled ? 'text-gray-500' : 'text-emerald-200'
                            }`}>Sulawesi Selatan</p>
                        </div>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) =>
                            link.isAnchor ? (
                                <a key={link.href} href={link.href} className={linkClass}>
                                    {link.label}
                                </a>
                            ) : (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`${linkClass} ${
                                        link.href === '/peta' && component === 'peta'
                                            ? isScrolled
                                                ? 'bg-emerald-50 text-emerald-700 font-semibold'
                                                : 'bg-white/20 text-white font-semibold'
                                            : ''
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ),
                        )}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link
                            href="/login"
                            className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                                isScrolled 
                                    ? 'text-emerald-700 hover:bg-emerald-50'
                                    : 'text-white hover:bg-white/20'
                            }`}
                        >
                            Login Admin
                        </Link>
                        <a
                            href="/#kontak"
                            className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-lg shadow-amber-500/30 hover:shadow-amber-600/40 hover:-translate-y-px"
                        >
                            Hubungi Kami
                        </a>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        id="mobile-menu-toggle"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                        className={`md:hidden p-2.5 rounded-xl transition-all duration-200 ${
                            isScrolled
                                ? 'text-gray-700 hover:bg-gray-100'
                                : 'text-white hover:bg-white/10'
                        }`}
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            <div className={`md:hidden transition-all duration-300 overflow-hidden ${
                mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
            }`}>
                <div className="bg-white border-t border-gray-100 shadow-xl px-4 pt-3 pb-5 space-y-1">
                    {navLinks.map((link) =>
                        link.isAnchor ? (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={closeMobile}
                                className="flex items-center px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-emerald-50 hover:text-emerald-700 transition-colors duration-150"
                            >
                                {link.label}
                            </a>
                        ) : (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMobile}
                                className="flex items-center px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-emerald-50 hover:text-emerald-700 transition-colors duration-150"
                            >
                                {link.label}
                            </Link>
                        ),
                    )}
                    <div className="pt-2 flex flex-col gap-2">
                        <Link
                            href="/login"
                            onClick={closeMobile}
                            className="block w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-center py-3 rounded-xl font-semibold transition-colors duration-200"
                        >
                            Login Admin
                        </Link>
                        <a
                            href="/#kontak"
                            onClick={closeMobile}
                            className="block w-full bg-amber-500 hover:bg-amber-600 text-white text-center py-3 rounded-xl font-semibold transition-colors duration-200"
                        >
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
