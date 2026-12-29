import { t } from 'i18next'
import { CV_PDF_PATH } from '../../../constants'

function HeaderMenu() {
  // const [initialLink, changeInitialLink] = useState(pathname)

  // const redirectionHandler = link => {
  //   changeInitialLink(link)
  // }

  // const downloadCV = () => {}

  return (
    <aside className="flex justify-between gap-[10px] bg-[hsla(0,0%,94%,0.98)]!">
      <div>
        <p id="Header-logo">JPC</p>
      </div>
      <nav aria-label="Page sections links" role="menu" className="flex items-center justify-start gap-5 pr-5 text-sm font-semibold text-[#455a64]">
        <a
          className="border-b border-transparent text-[#455a64] no-underline uppercase transition-all duration-300 visited:text-inherit hover:border-black hover:text-black"
          href="#about"
          title="About"
          aria-label="Go to About section"
          tabIndex={0}
          role="menuitem"
        >
          {t('About')}
        </a>
        <a
          className="border-b border-transparent text-[#455a64] no-underline uppercase transition-all duration-300 visited:text-inherit hover:border-black hover:text-black"
          href="#experiences"
          title="Experiences"
          aria-label="Go to Experiences section"
          tabIndex={0}
          role="menuitem"
        >
          {t('Experiences')}
        </a>
        <a
          className="border-b border-transparent text-[#455a64] no-underline uppercase transition-all duration-300 visited:text-inherit hover:border-black hover:text-black"
          href={CV_PDF_PATH}
          title="Download CV"
          aria-label="Download CV"
          tabIndex={0}
          target="_blanck"
          role="menuitem"
        >
          {t('Download CV')}
        </a>
        {/* <Button
          startIcon={<ArrowCircleDownIcon />}
          color="primary"
          onClick={downloadCV}
        >
          {t('Download cv')}
        </Button> */}
      </nav>
    </aside>
  )
}

export default HeaderMenu
