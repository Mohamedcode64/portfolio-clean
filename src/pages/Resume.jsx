import SectionHeader from '../components/SectionHeader';
import {
  YEARS_OF_EXPERIENCE,
  EDUCATION,
  EXPERIENCE,
  DESIGN_SKILLS,
  CODING_SKILLS,
  CV_URL,
} from '../config/resume';

export default function Resume() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 flex flex-col gap-12 md:gap-14 lg:gap-16">
      {/* Page Header */}
      <div className="relative mb-4">
        <h1 className="text-8xl lg:text-9xl font-bold text-gray-100 leading-none mb-2">
          Resume
        </h1>
        <div className="inline-block bg-accent text-white text-sm font-semibold px-3 py-1 rounded">
          {YEARS_OF_EXPERIENCE}
        </div>
      </div>

      {/* Main Grid: Education, Experience, Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {/* Education Column */}
        <section>
          <SectionHeader title="Education" />
          <div className="space-y-6 relative">
            {/* Vertical timeline line (visual element) */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent to-transparent ml-2" style={{ height: '100%' }} aria-hidden="true" />

            {EDUCATION.map((item, idx) => (
              <div key={item.id} className="relative pl-8">
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-5 h-5 bg-accent rounded-full border-4 border-white" aria-hidden="true" />

                {/* Content */}
                <div className="bg-accent text-white text-xs font-bold px-2 py-0.5 rounded inline-block mb-2">
                  {item.year}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.university}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>

                {/* Dot separator between items */}
                {idx < EDUCATION.length - 1 && (
                  <div className="absolute left-2 bottom-0 w-1 h-1 bg-accent rounded-full" style={{ transform: 'translateY(24px)' }} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Experience Column */}
        <section>
          <SectionHeader title="Experience" />
          <div className="space-y-6 relative">
            {/* Vertical timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent to-transparent ml-2" style={{ height: '100%' }} aria-hidden="true" />

            {EXPERIENCE.map((item, idx) => (
              <div key={item.id} className="relative pl-8">
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-5 h-5 bg-accent rounded-full border-4 border-white" aria-hidden="true" />

                {/* Content */}
                <div className="bg-accent text-white text-xs font-bold px-2 py-0.5 rounded inline-block mb-2">
                  {item.dateRange}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.company}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>

                {/* Dot separator between items */}
                {idx < EXPERIENCE.length - 1 && (
                  <div className="absolute left-2 bottom-0 w-1 h-1 bg-accent rounded-full" style={{ transform: 'translateY(24px)' }} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills Column */}
        <section className="md:col-span-2 lg:col-span-1">
          {/* Design Skills */}
          <div className="mb-10">
            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-baseline gap-2">
              <span className="w-1 h-5 bg-accent rounded" aria-hidden="true" />
              Design Skills
            </h3>
            <div className="space-y-4">
              {DESIGN_SKILLS.map((skill) => (
                <div key={skill.id}>
                  <p className="text-sm font-medium text-gray-900 mb-1.5">{skill.name}</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${skill.percentage}%` }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coding Skills */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-baseline gap-2">
              <span className="w-1 h-5 bg-accent rounded" aria-hidden="true" />
              Coding Skills
            </h3>
            <div className="space-y-4">
              {CODING_SKILLS.map((skill) => (
                <div key={skill.id}>
                  <p className="text-sm font-medium text-gray-900 mb-1.5">{skill.name}</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${skill.percentage}%` }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Download CV Button */}
      <div className="mt-4">
        <a
          href={CV_URL}
          className="inline-block px-6 py-2.5 border-2 border-accent text-accent font-semibold rounded hover:bg-accent hover:text-white transition-colors"
        >
          Download CV
        </a>
      </div>
    </div>
  );
}
