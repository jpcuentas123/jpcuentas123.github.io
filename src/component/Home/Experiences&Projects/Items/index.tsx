import i18next from 'i18next'
import { IExperience, IProject } from '../../../../data/ProjectAndExperiences'
import { FC } from 'react'
import Responsibilities from './responsibilities'
import { t } from 'i18next'
import { MdOpenInNew } from 'react-icons/md'
type Props = {
  item: IExperience | IProject
  section: string
}

const CompanyName = ({ name }: { name: string }) => (
  <>
    <h4>{name}</h4>
  </>
)

const ExperienceContent: FC<Props> = ({ item, section }) => {
  return (
    <div className="Home-experiences-item grid w-full grid-cols-[30%_70%] px-5 min-[600px]:w-[70vw] min-[600px]:px-0 min-[800px]:w-[60vw] min-[1200px]:w-[50vw]">
      <div className="Home-experiences-contentTitle" translate="no">
        <h3>{item.title}</h3>
      </div>
      <div className="Home-experiences-content">
        <div>
          <div className="company-name [&_a]:flex [&_a]:w-fit [&_a]:items-center [&_a]:gap-1 [&_a]:text-[#1c1c1c] [&_a]:transition-all [&_a]:duration-400 [&_a:hover]:text-[#5f5f5f] [&_h4]:text-lg">
            {item.link ? (
              <a href={item.link} title="" target="__blanck">
                <CompanyName name={item.company} /> <MdOpenInNew />
              </a>
            ) : (
              <CompanyName name={item.company} />
            )}
          </div>
          <div className="Experiences-content-date_info">
            <p>
              {item.initial_date} - {item.end_date}
            </p>
          </div>
          <div className="Experiences-content-description">
            <p
              dangerouslySetInnerHTML={{
                __html: item.description[i18next.language.split('-')[0]],
              }}
            />
          </div>
        </div>
        <Responsibilities responsibilities={item.responsibilities} />
        {item.technologies.length > 0 && (
          <>
            <div>
              <div>
                <p>
                  <b>{t('Tools')}</b>
                </p>
              </div>
            </div>
            <div className="Experiences-content-tools flex flex-wrap gap-[10px]">
              {item.technologies.map(({ title }) => (
                <span
                  className="Experiences-content-tools-technology cursor-pointer select-none rounded-[5px] bg-[linear-gradient(0.2turn,#455a64,#455a64b8)] px-2 py-[2px] text-white transition-all duration-400 hover:bg-[linear-gradient(0.2turn,#455a64,#455a64b8_50%)]"
                  style={{ textAlign: 'left' }}
                  key={title}
                >
                  {title}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ExperienceContent
