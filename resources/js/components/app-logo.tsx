import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-transparent">
                <img src="/images/logo-ipnu.png" alt="Logo IPNU" className="size-8 object-contain drop-shadow-sm" />
            </div>
            <div className="ml-2 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-bold text-emerald-900 dark:text-emerald-400">
                    PW IPNU
                </span>
                <span className="truncate text-xs font-medium text-emerald-600/80 dark:text-emerald-300/80">
                    Sulawesi Selatan
                </span>
            </div>
        </>
    );
}
