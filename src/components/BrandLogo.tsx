interface BrandLogoProps {
    className?: string;
}

export default function BrandLogo({ className = '' }: BrandLogoProps) {
    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-[#d9b46b] to-[#9b4f2d] text-sm font-extrabold text-[#1f1308] shadow-lg shadow-black/30">
                WB
            </span>
            <span className="text-base font-semibold tracking-wide text-[#f6ead6]">
                WeBuild
            </span>
        </div>
    );
}
