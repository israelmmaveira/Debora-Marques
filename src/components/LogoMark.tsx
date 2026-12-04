import { asset } from '../lib/assets'

export function LogoMark() {
  return (
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[1.1rem] bg-brandBlue shadow-icon-blue ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-6">
      <span className="absolute -bottom-4 -right-3 h-8 w-8 rounded-full bg-brandGreen/60 blur-[2px]" />
      <img
        src={asset('/brand/eye-cream.png')}
        alt=""
        aria-hidden="true"
        className="relative z-10 h-8 w-8 object-contain"
      />
      <span className="absolute right-1.5 top-1.5 z-20 h-2.5 w-2.5 rounded-full bg-brandYellow ring-2 ring-brandBlue" />
    </span>
  )
}
