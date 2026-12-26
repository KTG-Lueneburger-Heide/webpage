"use client"

import Link from 'next/link';
import GlobalConfig from "@/app/app.config.js"
import { Suspense, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faClose, faSpinner } from '@fortawesome/free-solid-svg-icons'
import { LogoDynamic } from '../icons/logo';
import { useIsVisible } from '../utils/visibility';

type MenuProps = {
  items: {
    name: string,
    link: string
  }[]
}

const Menu = ({ items }: MenuProps) => {
  const [isExpanded, setExpanded] = useState(false)

  return (
    <nav id="nav" className="text-white">
      {/* Menü-Button */}
      {!isExpanded && (
        <div 
          className="cursor-pointer p-4 text-lg flex items-center hover:opacity-80 transition-opacity" 
          onClick={() => setExpanded(true)}
        >
          <span className="p-2 uppercase font-sans tracking-widest">Menü</span>
          <span className="p-0">
            <FontAwesomeIcon className="inline align-[-2px]" icon={faBars} height="1em" />
          </span>
        </div>
      )}

      {/* Geöffnetes Menü (Overlay) */}
      {isExpanded && (
        <div 
          className="fixed top-0 left-0 w-screen h-screen z-50 bg-black/60" 
          onClick={() => setExpanded(false)}
        >
          <div 
            className="relative bg-lipstick-800 w-full sm:w-72 h-screen ml-auto text-white shadow-2xl flex flex-col justify-between" 
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="p-4 text-right text-lg cursor-pointer">
                <FontAwesomeIcon icon={faClose} onClick={() => setExpanded(false)} />
              </div>
              <div>
                {items.map((m, i) => (
                  <div 
                    key={i} 
                    className='mx-5 text-2xl py-4 last:after:hidden after:content-[""] after:bg-lipstick-200 after:h-[1px] after:w-full after:block after:translate-y-4'
                  >
                    <Link href={m.link} onClick={() => setExpanded(false)} className="block">
                      {m.name}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-[7em] mx-auto mb-10">
              <LogoDynamic />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default function Header({ transparent = false }) {
  const menuItems = [
    { name: "Home", link: "/" },
    { name: "Trainingszeiten", link: "/zeiten" },
    { name: "Mitmachen", link: "/join" },
    { name: "Trainer", link: "/newteam/trainer" },
    { name: "Vorstand", link: "/newteam/vorstand" }
  ];

  return (
    <header 
      id="header" 
      className="fixed top-0 left-0 w-screen z-50 flex items-center justify-between bg-lipstick-950 shadow-md"
    >
      {/* Seitentitel links (dauerhaft sichtbar) */}
      <h1 className="font-serif text-lg md:text-xl p-4 text-white">
        <Link href="/" className="transition-opacity duration-200 hover:opacity-80">
          {GlobalConfig.title}
        </Link>
      </h1>

      {/* Menü rechts */}
      <Suspense fallback={<FontAwesomeIcon icon={faSpinner} width={20} className="text-white m-4" />}>
        <Menu items={menuItems} />
      </Suspense>
    </header>
  )
}

export function HeaderTransparencyBorder() {
  const ref = useRef<HTMLDivElement>(null)
  const isVisible = useIsVisible(ref)

  return (
    <div id="HTB" className={`h-0 w-0 ${isVisible ? "onScreen" : "offScreen"}`} ref={ref} />
  )
}
