import React from 'react'
import { useTranslation } from 'react-i18next'

const HomeAbout = ({ sectionId }) => {
  const { t } = useTranslation()
  return (
    <section className="Home-about Home-row" id={sectionId}>
      <article className="Home-about-content Home-content pt-[10vh] min-[600px]:pt-[20vh] min-[700px]:max-w-[80%] min-[1000px]:max-w-[70%] min-[1200px]:max-w-[60%] min-[1500px]:max-w-[50%]">
        <div>
          <div>
            <h2 className="pl-5 min-[600px]:pl-[30px] min-[1000px]:pl-[60px]">{t('ABOUT ME')}</h2>
          </div>
          <div>
            <p className="Home-about-content-description px-5 min-[600px]:px-10 min-[1000px]:px-[127px]">
              {t('My name is')} <b lang="es-CO">Jorge Pérez Cuentas</b>.{' '}
              {t(
                "Experienced Senior Software Engineer with 5 years of expertise. Proficient in React.js, I've successfully led end-to-end creation of diverse projects, including e-commerce platforms, machine maintenance software, and SaaS."
              )}
            </p>
          </div>
          <div className="Home-about-content-skills mt-[37px] flex w-full flex-col items-center justify-center min-[500px]:w-[60%] min-[500px]:flex-row min-[500px]:items-start min-[500px]:justify-between" translate="no">
            <div>
              <p>
                <b>Skills</b> - Frontend
              </p>
              <ul>
                <li>JavaScript</li>
                <li>React.js</li>
                <li>Next.js</li>
                <li>Typescript</li>
                <li>HTML & CSS3</li>
                <li>SASS</li>
              </ul>
            </div>
            <div>
              <p>
                <b>Skills</b> - Backend
              </p>
              <ul>
                <li>Node.js</li>
                <li>Express</li>
                <li>AWS</li>
                <li>Firebase</li>
                <li>PostgreSql</li>
                <li>PHP</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
      <div className="Home-divider"></div>
    </section>
  )
}

export default HomeAbout
