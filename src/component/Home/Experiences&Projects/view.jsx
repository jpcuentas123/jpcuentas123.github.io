import ExperienceContent from './Items'
import ExperiencesHeader from './header'
import ProjectAndExperiences from '../../../data/ProjectAndExperiences'

const ExperiencesView = ({
  experiencesClickHandler,
  experiencesOnPressHandler,
  section,
  sectionId,
  t,
}) => (
  <section className="Home-experiences Home-row" id={sectionId}>
    <article className="Home-content Experiences-section">
      <header className="Home-experiences-header">
        <div>
          <h2>{t('Experiences and Projects')}</h2>
        </div>
      </header>
      <section className="Experiences-content flex flex-col items-start justify-center gap-[5vh]">
        <ExperiencesHeader
          t={t}
          experiencesClickHandler={experiencesClickHandler}
          experiencesOnPressHandler={experiencesOnPressHandler}
        />
        <section>
          {ProjectAndExperiences[`${section}`].map((item, index) => (
            <ExperienceContent
              item={item}
              section={section}
              key={item.company}
            />
          ))}
        </section>
      </section>
    </article>

    <div className="Home-divider"></div>
  </section>
)

export default ExperiencesView
