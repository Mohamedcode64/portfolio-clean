export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-6 md:mb-8">
      <header className="flex items-baseline gap-3 mb-1">
        <span className="w-1 h-6 bg-accent flex-shrink-0 rounded" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </header>
      {subtitle && <p className="text-accent text-[0.95rem] pl-4">{subtitle}</p>}
    </div>
  );
}
