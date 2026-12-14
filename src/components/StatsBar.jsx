// Envanterin özet istatistikleri
export default function StatsBar({ items }) {
  const done = items.filter((i) => i.status === 'tamamlandi').length;
  const inProgress = items.filter((i) => i.status === 'uretimde').length;
  const hours = items.reduce((sum, i) => sum + (Number(i.hours) || 0), 0);
  const traditional = items.filter((i) => i.type === 'geleneksel').length;
  const digital = items.filter((i) => i.type === 'dijital').length;
  const mixed = items.filter((i) => i.type === 'karma').length;
  const total = items.length || 1;

  const stats = [
    { label: 'Toplam eser', value: items.length },
    { label: 'Tamamlanan', value: done },
    { label: 'Üretimde', value: inProgress },
    { label: 'Toplam emek', value: `${hours} saat` },
  ];

  return (
    <section className="mb-6 grid gap-4 md:grid-cols-[2fr_1fr]">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-sand bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</p>
            <p className="mt-1 font-display text-2xl text-ink">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-sand bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Teknik dağılımı</p>
        <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-sand">
          <div className="bg-terra" style={{ width: `${(traditional / total) * 100}%` }} />
          <div className="bg-ink" style={{ width: `${(digital / total) * 100}%` }} />
          <div className="bg-saffron" style={{ width: `${(mixed / total) * 100}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
          <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-terra" />Geleneksel {traditional}</span>
          <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-ink" />Dijital {digital}</span>
          <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-saffron" />Karma {mixed}</span>
        </div>
      </div>
    </section>
  );
}
