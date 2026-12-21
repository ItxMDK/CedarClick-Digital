import Image from 'next/image'

export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      
      {/* Brand Name and Tagline */}
      <span className="flex min-w-0 flex-col items-start justify-center gap-1">
        <Image
          src="/images/CedarClick.webp"
          alt="CedarClick Digital"
          width={180}
          height={48}
          priority
          className="h-7 w-auto max-w-[150px] object-contain object-left sm:h-8 sm:max-w-[180px]"
        />

        <span
          className={`pl-[1px] text-[8px] font-semibold uppercase leading-none tracking-[0.22em] sm:text-[9px] ${
            light ? 'text-brand-200' : 'text-brand-600'
          }`}
        >
          Digital Marketing Agency
        </span>
      </span>
    </span>
  )
}