import CountUp from '../CountUp.jsx';
import Reveal from '../menu/Reveal.jsx';

const stats = [
  { value: 45, label: 'días de maduración de la carne' },
  { value: 7, label: 'mesas en el salón' },
  { value: 3, label: 'reservados tras cortinas' },
  { value: 90, label: 'minutos de mesa, sin prisas' },
];

export default function HomeStats() {
  return (
    <section aria-label="La casa en cifras" className="border-b border-outline bg-lowest">
      <dl className="wrap grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 120} className="flex flex-col-reverse items-center gap-1 text-center">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="font-display text-5xl text-accent">
              <CountUp value={stat.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
