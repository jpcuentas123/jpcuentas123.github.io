import React, { FC } from 'react'
import { IExperience } from '../../../../../data/ProjectAndExperiences'
import i18next, { t } from 'i18next'

type Props = {
  responsibilities: IExperience['responsibilities']
}

const Responsibilities: FC<Props> = ({ responsibilities }) => {
  return (
    <div className="[&_li]:my-[5px] [&_li:first-child]:mt-0 [&_ul]:list-inside [&_ul]:pl-[10px]">
      <div>
        <div>
          <p className="Responsibilities-title underline">{t('Responsibilities')}</p>
        </div>
      </div>
      <div>
        <ul>
          {responsibilities.map(title => (
            <li
              style={{ textAlign: 'left' }}
              key={title[i18next.language.split('-')[0]]}
            >
              {title[i18next.language.split('-')[0]]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Responsibilities
