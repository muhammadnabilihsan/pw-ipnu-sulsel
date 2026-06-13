import {
    BookOpen,
    FlaskConical,
    Heart,
    TrendingUp,
    Monitor,
    Trophy,
    ArrowRight,
} from 'lucide-react';

const programs = [
    {
        id: 'pendidikan',
        icon: BookOpen,
        title: 'Pendidikan & Pelatihan Kader',
        description:
            'Menyelenggarakan PKD, PKL, dan berbagai pelatihan untuk meningkatkan kapasitas intelektual dan kepemimpinan kader IPNU.',
        color: 'bg-emerald-50 border-emerald-100 hover:border-emerald-300',
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-700',
        badge: 'Unggulan',
        badgeColor: 'bg-emerald-100 text-emerald-700',
    },
    {
        id: 'rihlah',
        icon: FlaskConical,
        title: 'Penelitian & Karya Ilmiah',
        description:
            'Mendorong kader untuk aktif dalam penelitian, penulisan karya ilmiah, dan pengembangan inovasi akademik berbasis nilai-nilai NU.',
        color: 'bg-blue-50 border-blue-100 hover:border-blue-300',
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-700',
        badge: null,
        badgeColor: '',
    },
    {
        id: 'sosial',
        icon: Heart,
        title: 'Gerakan Sosial Kemanusiaan',
        description:
            'Aksi nyata peduli sesama melalui bakti sosial, posko bencana, dan gerakan kemanusiaan yang mencerminkan nilai Islam Rahmatan lil Alamin.',
        color: 'bg-rose-50 border-rose-100 hover:border-rose-300',
        iconBg: 'bg-rose-100',
        iconColor: 'text-rose-600',
        badge: null,
        badgeColor: '',
    },
    {
        id: 'ekonomi',
        icon: TrendingUp,
        title: 'Pengembangan Ekonomi Kreatif',
        description:
            'Memberdayakan kader menjadi wirausahawan muda yang mandiri melalui pelatihan bisnis, UMKM, dan ekosistem ekonomi NU.',
        color: 'bg-amber-50 border-amber-100 hover:border-amber-300',
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        badge: 'Baru',
        badgeColor: 'bg-amber-100 text-amber-700',
    },
    {
        id: 'digital',
        icon: Monitor,
        title: 'Media & Digitalisasi IPNU',
        description:
            'Mengelola media sosial, website, dan konten kreatif IPNU untuk menyebarkan narasi Islam moderat dan citra positif organisasi.',
        color: 'bg-purple-50 border-purple-100 hover:border-purple-300',
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-700',
        badge: null,
        badgeColor: '',
    },
    {
        id: 'seni',
        icon: Trophy,
        title: 'Olahraga & Seni Budaya',
        description:
            'Mewadahi bakat dan minat kader di bidang olahraga, seni, dan kebudayaan sebagai ekspresi identitas pelajar NU yang dinamis.',
        color: 'bg-orange-50 border-orange-100 hover:border-orange-300',
        iconBg: 'bg-orange-100',
        iconColor: 'text-orange-600',
        badge: null,
        badgeColor: '',
    },
];

export default function ProgramSection() {
    return (
        <section id="program" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-6">
                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                        <span className="text-emerald-700 text-sm font-semibold tracking-wide">
                            Program Unggulan
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                        Bergerak di Berbagai{' '}
                        <span className="text-emerald-700">Bidang Strategis</span>
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        PW IPNU Sulsel hadir dengan program-program konkret yang dirancang untuk
                        membentuk kader yang cerdas, berkarakter, dan berdaya guna bagi masyarakat.
                    </p>
                </div>

                {/* Programs Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((program) => {
                        const Icon = program.icon;
                        return (
                            <div
                                key={program.id}
                                className={`${program.color} border-2 rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group cursor-pointer`}
                            >
                                {/* Icon + Badge Row */}
                                <div className="flex items-start justify-between mb-5">
                                    <div
                                        className={`${program.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110`}
                                    >
                                        <Icon className={`${program.iconColor} w-7 h-7`} />
                                    </div>
                                    {program.badge && (
                                        <span
                                            className={`${program.badgeColor} text-xs font-bold px-3 py-1 rounded-full`}
                                        >
                                            {program.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Title */}
                                <h3 className="text-gray-900 font-bold text-lg leading-snug mb-3">
                                    {program.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                    {program.description}
                                </p>

                                {/* Read more link */}
                                <div
                                    className={`flex items-center gap-1.5 ${program.iconColor} text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200`}
                                >
                                    Selengkapnya <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
