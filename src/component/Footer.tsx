import { t } from 'i18next'
import React from 'react'
import { MdOpenInNew } from 'react-icons/md'

export default function Footer() {
  return (
    <section className="h-[40vh] bg-[hsla(0,0%,38%,0.85)] max-[768px]:h-auto">
      <section className="flex gap-[5vw] pt-[10vh] pl-[5vw] text-white max-[768px]:flex-col max-[768px]:pb-[10vh] [&_a]:m-[15px_0] [&_a]:block [&_a]:p-[2px] [&_a]:text-white [&_a]:transition-all [&_a]:duration-300 [&_a:hover]:text-[#fdfdfd2d] [&_a:focus]:text-[#fdfdfd2d] [&_a:focus]:underline [&_li]:cursor-pointer [&_li]:text-sm [&_li]:transition-all [&_li]:duration-400 [&_li:hover]:text-[#cecece] [&_p]:mb-[7px] [&_p]:text-base [&_p]:font-medium [&_ul]:list-none [&_.Footer-contact_a]:no-underline [&_.Footer-socials_a]:flex [&_.Footer-socials_a]:w-fit [&_.Footer-socials_a]:items-center [&_.Footer-socials_a]:gap-1">
        <section className="Footer-socials">
          <p>{t('Social Networks')}</p>
          <div className="mb-[1vh] ml-[2vw] h-[2px] w-[90px] bg-[#ffffff3d]"></div>
          <ul>
            <li>
              <a
                href="https://www.linkedin.com/in/jorge-perez-cuentas-a26917157/"
                target="_blanck"
                title="LinkedIn Profile"
                tabIndex={0}
              >
                LinkedIn <MdOpenInNew />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/jpcuentas123"
                target="_blanck"
                title="Github repository"
              >
                Github <MdOpenInNew />
              </a>
            </li>
          </ul>
        </section>
        <section className="Footer-contact">
          <p>{t('Contact')}</p>
          <div className="mb-[1vh] ml-[2vw] h-[2px] w-[90px] bg-[#ffffff3d]"></div>
          <ul>
            <li>
              <a href="mailto:jpcuentas123@gmail.com" title="Contact Email">
                Email: <u>jpcuentas123@gmail.com</u>
              </a>
            </li>
            <li>
              <a href="tel:+573024112312" title="My phone number">
                Tel: <u>+57 323 991 2702</u>
              </a>
            </li>
          </ul>
        </section>
      </section>
    </section>
  )
}
