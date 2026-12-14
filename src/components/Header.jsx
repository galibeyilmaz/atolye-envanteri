const LINKS = [
  { id: 'inventory', label: 'Envanter' },
  { id: 'about', label: 'Hakkında' },
];

export default function Header({ page, onNavigate }) {
  return (
    <header className="bg-ink text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <button onClick={() => onNavigate('inventory')} className="flex items-center gap-3 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-saffron text-xl text-ink-dark">✦</span>
          <span>
            <span className="block font-display text-xl leading-tight">Atölye Envanteri</span>
            <span className="block text-xs text-white/60">Geleneksel ve dijital tekniklerle eserlerim</span>
          </span>
        </button>
        <nav className="flex gap-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                page === l.id ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
      {/* Çini bordür hissi veren şerit */}
      <div className="h-1.5 bg-[repeating-linear-gradient(90deg,var(--color-saffron)_0_14px,var(--color-terra)_14px_28px,var(--color-paper)_28px_42px)]" />
    </header>
  );
}
