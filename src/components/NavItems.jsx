'use client'


import { usePathname } from 'next/navigation'

import Link from 'next/link';
import Image from 'next/image';
import { navLinks } from '../config/navlinks';
import LogoutButton from './LogOut';




export function NavItems({ mobile = false, collapsed = false }) {

  const pathname = usePathname();

  return (
    <div className={mobile? 'rounded-full [background:var(--primary-gradient)] w-fit py-1 px-2 mb-2 mx-2' : 'w-full h-full'}>
      <ul       
      className={
        mobile
          ? 'flex w-full gap-3 px-2 items-center'
          : 'flex flex-col gap-5 py-4 px-1'
      }
      >
        {navLinks.map((link) => {

          const isActive = pathname === link.href;

          return (            
            <li key={link.href}>
              <Link
                href={link.href}
                className={`
                  relative
                  flex flex-row
                  items-center
                  px-2.5 py-1.5 md:p-2
                  transition ease-in-out
                  text-sm font-semibold uppercase
                  ${mobile
                    ? 'flex-1 justify-center items-center'
                    : 'w-full'}
                  ${collapsed
                    ? 'justify-center'
                    : 'justify-start'}
                  ${
                    isActive
                      ? mobile
                        ? 'text-(--primaryColor) bg-(--background) rounded-full gap-1'
                        : 'text-(--primaryColor) bg-white rounded-sm gap-3'
                      : 'text-white hover:text-white hover:bg-white/20 gap-3'
                  }`}
              >
                <Image
                  src={isActive? link.icon2 : link.icon1}
                  alt={link.label}
                  width={24}
                  height={24}
                />
                {(mobile ? isActive : !collapsed) && (
                  <span className='text-xs mt-1'>{link.label}</span>
                )}
              </Link>

            </li>);

        })}
        {mobile ? <LogoutButton mobile/> : ''}
      </ul>
    </div>
  )
}

