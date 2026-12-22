import { useId, useRef, useState, type ComponentProps, type ReactNode } from "react"

const mobileLinks = [
  { id: "1:839", label: "Gallery", href: "/gallery" },
  { id: "1:841", label: "Services", href: "/services" },
  { id: "1:843", label: "Get a Quote", href: "https://figma.com/sites", external: true },
]

type MobileNavigationProps = {
  children: ReactNode
  nodeId: string
  offset?: boolean
}

export function MobileNavigation({ children, nodeId, offset }: MobileNavigationProps) {
  const [open, setOpen] = useState(false)
  const menu = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const expanded = open ? "h-[202px]" : "h-[52px] transition-none"

  return (
    <header
      className={`fixed top-0 z-[9999] overflow-clip bg-white transition-[height] duration-300 ease-out ${open || !offset ? "inset-x-0" : "left-[-33px] right-[33px]"} ${expanded}`}
      data-name="Navigation container"
      data-node-id={nodeId}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault()
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="flex flex-col gap-[10px] p-4">
        <div className="relative flex h-[28px] items-center justify-between" data-name="Mobile nav bar" data-node-id={`I${nodeId};1:807`}>
          {children}
          <button
            type="button"
            ref={toggle}
            aria-label={open ? "Close the mobile menu" : "Open the mobile menu"}
            aria-controls={menu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="absolute top-1/2 -right-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center focus-visible:outline-offset-[-2px]"
            data-name="Hamburger"
            data-node-id={open ? "1:834" : `I${nodeId};1:818`}
          >
            <svg aria-hidden="true" className="size-5" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="10" fill="#d2fd9c" />
              <path d={open ? "M13.7237 13.7237 6.2763 6.2763M6.2763 13.7237 13.7237 6.2763" : "M15.2661 10H4.73389M10 15.2661V4.73389"} stroke="#1d231c" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav id={menu} aria-label="Main navigation" hidden={!open} data-node-id="1:838">
          {mobileLinks.map(({ id, label, href, external }) => (
            <a
              key={id}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="relative flex h-11 items-center font-['Geist:Regular',sans-serif] text-[18px] leading-[1.1] tracking-[-0.02em] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:border-t before:border-[#1d231c]"
              data-node-id={id}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function SiteImage({ alt = "", className, src, ...rest }: ComponentProps<"img">) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-[#273026] p-4 text-center text-sm text-white" role={alt ? "img" : undefined} aria-label={alt || undefined}>
        {alt || "Image unavailable"}
      </span>
    )
  }
  return <img {...rest} alt={alt} src={src} className={className} onError={() => setFailed(true)} />
}
