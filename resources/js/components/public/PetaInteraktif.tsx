import { useEffect, useRef, useState } from 'react';
import {
    MapContainer,
    TileLayer,
    GeoJSON as GeoJSONLayer,
    ZoomControl,
} from 'react-leaflet';
import type { FeatureCollection, Feature, Geometry } from 'geojson';
import type { Layer, PathOptions, LeafletMouseEvent } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    MapPin,
    Users,
    Building2,
    TrendingUp,
    Info,
    ChevronRight,
    X,
    Search,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface KabupatenData {
    kode: string;
    nama: string;
    tipe: 'kabupaten' | 'kota';
    komisariat: number;
    kader: number;
    ketua_pc: string;
    status: 'aktif' | 'berkembang' | 'perlu perhatian';
    keterangan: string;
}

interface Props {
    kabupaten: KabupatenData[];
    statistik: {
        total_kabupaten: number;
        total_komisariat: number;
        total_kader: number;
        kabupaten_aktif: number;
    };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getBorderColor(komisariat: number): string {
    if (komisariat >= 25) return '#064e3b';
    if (komisariat >= 18) return '#065f46';
    if (komisariat >= 13) return '#047857';
    if (komisariat >= 9)  return '#10b981';
    if (komisariat >= 5)  return '#34d399';
    return '#6ee7b7';
}

function getStatusBadge(status: string) {
    switch (status) {
        case 'aktif':           return 'bg-emerald-100 text-emerald-700';
        case 'berkembang':      return 'bg-amber-100 text-amber-700';
        case 'perlu perhatian': return 'bg-rose-100 text-rose-700';
        default:                return 'bg-gray-100 text-gray-700';
    }
}

const SULSEL_BOUNDS: [[number, number], [number, number]] = [
    [-7.5, 119.0],
    [-2.0, 122.2],
];

const LEGEND_ITEMS = [
    { label: '25+ komisariat',  color: '#064e3b' },
    { label: '18–24 komisariat', color: '#065f46' },
    { label: '13–17 komisariat', color: '#047857' },
    { label: '9–12 komisariat',  color: '#10b981' },
    { label: '5–8 komisariat',   color: '#34d399' },
    { label: '1–4 komisariat',   color: '#6ee7b7' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function MapLegend() {
    return (
        <div className="absolute bottom-6 right-3 z-[999] bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl p-3 shadow-xl">
            <p className="text-gray-700 font-bold text-[10px] mb-2 uppercase tracking-wider">
                Kepadatan Komisariat
            </p>
            <div className="space-y-1">
                {LEGEND_ITEMS.map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                        <span
                            className="w-8 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="text-gray-600 text-[10px]">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function StatCard({ icon, value, label, cls }: { icon: React.ReactNode; value: string | number; label: string; cls: string }) {
    return (
        <div className={`${cls} rounded-xl p-3 border flex items-center gap-2`}>
            <div className="flex-shrink-0">{icon}</div>
            <div>
                <p className="text-lg font-extrabold text-gray-900 leading-tight">{typeof value === 'number' ? value.toLocaleString('id-ID') : value}</p>
                <p className="text-gray-500 text-[10px] leading-tight">{label}</p>
            </div>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PetaInteraktif({ kabupaten, statistik }: Props) {
    const [geojson,   setGeojson]   = useState<FeatureCollection | null>(null);
    const [selected,  setSelected]  = useState<KabupatenData | null>(null);
    const [hovered,   setHovered]   = useState<string | null>(null);
    const [search,    setSearch]    = useState('');
    const [loadError, setLoadError] = useState(false);
    const geoJsonLayerRef           = useRef<any>(null);

    // Fetch GeoJSON (already client-side since parent does dynamic import)
    useEffect(() => {
        fetch('/data/sulsel-kab.geojson')
            .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
            .then(setGeojson)
            .catch(() => setLoadError(true));
    }, []);

    const kabMap = kabupaten.reduce<Record<string, KabupatenData>>((acc, k) => {
        acc[k.kode] = k;
        return acc;
    }, {});

    // ── Border-only styling — no fill by default ──────────────────────────
    function styleFeature(feature?: Feature<Geometry>): PathOptions {
        const kode = (feature?.properties?.kode as string | undefined) ?? '';
        const data = kabMap[kode];
        const isHov = kode === hovered;
        const isSel = kode === selected?.kode;

        return {
            // Fill: transparent normally, slight tint on hover/select
            fillColor:   isSel ? '#fef3c7' : isHov ? '#ecfdf5' : '#ffffff',
            fillOpacity: isSel ? 0.45 : isHov ? 0.30 : 0.05,
            // Border
            weight:   isSel ? 3.5 : isHov ? 2.5 : 1.5,
            color:    isSel ? '#f59e0b' : isHov ? '#059669' : (data ? getBorderColor(data.komisariat) : '#94a3b8'),
            opacity:  1,
        };
    }

    function onEachFeature(feature: Feature<Geometry>, layer: Layer) {
        const kode = (feature.properties?.kode as string | undefined) ?? '';
        const data = kabMap[kode];

        layer.on({
            mouseover(e: LeafletMouseEvent) {
                setHovered(kode);
                (e.target as any).setStyle({
                    weight: 2.5, color: '#059669', fillOpacity: 0.30,
                });
                (e.target as any).bringToFront();
            },
            mouseout(e: LeafletMouseEvent) {
                setHovered(null);
                geoJsonLayerRef.current?.resetStyle(e.target);
            },
            click() { if (data) setSelected(data); },
        });
    }

    const filteredKab = kabupaten.filter((k) =>
        k.nama.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        // h-full fills the parent container set in peta.tsx
        <div className="flex flex-col lg:flex-row h-full">

            {/* ═══════════ SIDEBAR ════════════════════════════════════════ */}
            <aside className="
                w-full lg:w-[320px] xl:w-[360px] flex-shrink-0
                flex flex-col
                h-[280px] sm:h-[320px] lg:h-full
                border-b lg:border-b-0 lg:border-r border-gray-100
                bg-white overflow-hidden
            ">
                {/* Header */}
                <div className="px-4 pt-4 pb-2 border-b border-gray-100 flex-shrink-0">
                    <h2 className="text-sm font-bold text-gray-900">Sebaran IPNU Sulsel</h2>
                    <p className="text-gray-400 text-xs mt-0.5">Klik wilayah pada peta untuk detail</p>
                </div>

                {/* Stats */}
                <div className="px-3 py-3 grid grid-cols-2 gap-2 border-b border-gray-100 flex-shrink-0">
                    <StatCard icon={<Building2 className="w-4 h-4 text-emerald-600" />} value={statistik.total_komisariat} label="Komisariat" cls="bg-emerald-50 border-emerald-100" />
                    <StatCard icon={<Users className="w-4 h-4 text-amber-600" />} value={`${(statistik.total_kader / 1000).toFixed(1)}K`} label="Kader" cls="bg-amber-50 border-amber-100" />
                    <StatCard icon={<MapPin className="w-4 h-4 text-emerald-600" />} value={`${statistik.kabupaten_aktif}/${statistik.total_kabupaten}`} label="Wilayah Aktif" cls="bg-emerald-50 border-emerald-100" />
                    <StatCard icon={<TrendingUp className="w-4 h-4 text-amber-600" />} value={statistik.total_kabupaten - statistik.kabupaten_aktif} label="Berkembang" cls="bg-amber-50 border-amber-100" />
                </div>

                {/* Selected detail */}
                {selected && (
                    <div className="mx-3 my-2.5 bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 relative flex-shrink-0">
                        <button onClick={() => setSelected(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                            <X className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-7 h-7 bg-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-3.5 h-3.5 text-white" />
                            </div>
                            <div>
                                <h3 className="text-gray-900 font-bold text-xs leading-tight">{selected.nama}</h3>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="text-gray-400 text-[10px] capitalize">{selected.tipe}</span>
                                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${getStatusBadge(selected.status)}`}>{selected.status}</span>
                                </div>
                            </div>
                        </div>
                        {/* Komisariat bar */}
                        <div className="mb-1.5">
                            <div className="flex justify-between mb-0.5">
                                <span className="text-[10px] text-gray-500">Komisariat</span>
                                <span className="text-xs font-bold text-emerald-700">{selected.komisariat}</span>
                            </div>
                            <div className="w-full bg-emerald-100 rounded-full h-1.5">
                                <div className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${Math.min((selected.komisariat / 30) * 100, 100)}%` }} />
                            </div>
                        </div>
                        {/* Kader bar */}
                        <div className="mb-2">
                            <div className="flex justify-between mb-0.5">
                                <span className="text-[10px] text-gray-500">Kader</span>
                                <span className="text-xs font-bold text-amber-600">{selected.kader.toLocaleString('id-ID')}</span>
                            </div>
                            <div className="w-full bg-amber-100 rounded-full h-1.5">
                                <div className="bg-amber-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${Math.min((selected.kader / 3500) * 100, 100)}%` }} />
                            </div>
                        </div>
                        <div className="text-[10px] text-gray-600">
                            <span className="font-medium text-gray-700">Ketua PC: </span>{selected.ketua_pc}
                        </div>
                    </div>
                )}

                {/* Search + List */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="px-3 pt-2 pb-1.5 flex-shrink-0">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Cari wilayah…"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-0.5">
                        {filteredKab.map((kab) => (
                            <button
                                key={kab.kode}
                                onClick={() => setSelected(kab)}
                                className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-150 group ${
                                    selected?.kode === kab.kode
                                        ? 'bg-emerald-700 text-white'
                                        : 'hover:bg-gray-50 text-gray-700'
                                }`}
                            >
                                <span
                                    className="w-2.5 h-2.5 rounded-sm flex-shrink-0 border"
                                    style={{
                                        borderColor: getBorderColor(kab.komisariat),
                                        backgroundColor: selected?.kode === kab.kode ? '#fff' : 'transparent',
                                    }}
                                />
                                <span className="flex-1 text-xs font-medium truncate">{kab.nama}</span>
                                <span className={`text-xs font-bold flex-shrink-0 ${selected?.kode === kab.kode ? 'text-emerald-200' : 'text-emerald-600'}`}>
                                    {kab.komisariat}
                                </span>
                                <ChevronRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ${selected?.kode === kab.kode ? 'opacity-100 text-white' : 'text-gray-400'}`} />
                            </button>
                        ))}
                    </div>
                </div>
            </aside>

            {/* ═══════════ MAP AREA ═══════════════════════════════════════ */}
            <div className="flex-1 relative min-h-[350px] sm:min-h-[450px] lg:min-h-0 bg-gray-100">
                {loadError && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 bg-gray-50">
                        <div className="text-center">
                            <Info className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                            <p className="text-gray-500 text-sm">Gagal memuat data GeoJSON</p>
                        </div>
                    </div>
                )}

                {/* Hover tooltip — top center of map */}
                {hovered && kabMap[hovered] && (
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[998] bg-white/95 backdrop-blur-sm border border-emerald-200 rounded-xl px-4 py-2 shadow-lg pointer-events-none">
                        <p className="text-emerald-800 font-bold text-sm">{kabMap[hovered].nama}</p>
                        <p className="text-gray-500 text-xs">
                            {kabMap[hovered].komisariat} komisariat · {kabMap[hovered].kader.toLocaleString('id-ID')} kader
                        </p>
                    </div>
                )}

                {/* Leaflet MapContainer — absolute fill parent */}
                <MapContainer
                    bounds={SULSEL_BOUNDS}
                    zoomControl={false}
                    scrollWheelZoom={true}
                    style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                        subdomains="abcd"
                        maxZoom={18}
                    />

                    {geojson && (
                        <GeoJSONLayer
                            key={`${selected?.kode ?? 'none'}-${hovered ?? 'none'}`}
                            data={geojson}
                            style={styleFeature}
                            onEachFeature={onEachFeature}
                            ref={geoJsonLayerRef}
                        />
                    )}

                    <ZoomControl position="topright" />
                </MapContainer>

                {/* Legend overlay */}
                <MapLegend />
            </div>
        </div>
    );
}
