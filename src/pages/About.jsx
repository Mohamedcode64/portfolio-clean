import SectionHeader from '../components/SectionHeader';
import TestimonialsSlider from '../components/TestimonialsSlider';
import { aboutImageSrc } from '../config/site';
import {
  aboutRole,
  aboutDescription,
  INFO_ITEMS,
  SERVICES,
  CLIENTS,
  TESTIMONIALS,
  FUN_FACTS,
} from '../config/about';

export default function About() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 flex flex-col gap-12 md:gap-14 lg:gap-16">
      {/* About Me: image left (sticky), content right */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,320px)_1fr] gap-8 lg:gap-12 items-start">
          <div className={`w-full max-w-[280px] mx-auto lg:mx-0 lg:max-w-[320px] aspect-[3/4] lg:sticky lg:top-24 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center ${aboutImageSrc ? 'bg-gray-100' : 'bg-gray-100 border-2 border-dashed border-gray-300'}`}>
            {aboutImageSrc ? (
              <img src={aboutImageSrc} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-400 text-sm font-medium select-none">Photo</span>
            )}
          </div>
          <div className="min-w-0">
            <SectionHeader title="About Me" subtitle="Artist, Thinker, Creative Doer" />
            <p className="text-lg font-bold text-gray-900 mb-3">{aboutRole}</p>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-6">{aboutDescription}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
              {INFO_ITEMS.map(({ label, value, href }) => (
                <div key={label} className="flex justify-between items-baseline gap-4">
                  <span className="font-bold text-gray-900 text-sm shrink-0">{label}</span>
                  <span className="text-gray-600 text-sm text-right">
                    {href ? (
                      <a href={href} className="text-accent hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeader title="Services" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-start">
              <div className="mb-4" aria-hidden="true">
                <Icon />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Clients" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CLIENTS.map(({ name, logo }) => (
            <div
              key={name}
              className="aspect-[4/3] flex items-center justify-center p-4 border border-gray-200 rounded-lg bg-white"
            >
              {logo ? (
                <img
                  src={logo}
                  alt={name}
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              ) : (
                <div className="w-full h-full min-h-[56px] rounded-lg bg-gray-100 flex items-center justify-center" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Testimonials" />
        <TestimonialsSlider items={TESTIMONIALS} />
      </section>

      <section>
        <SectionHeader title="Fun Facts" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {FUN_FACTS.map(({ Icon, title, value }) => (
            <div key={title} className="flex flex-col items-center text-center py-4">
              <div className="mb-2" aria-hidden="true">
                <Icon className="text-accent" />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
              <p className="text-2xl font-bold text-accent">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
