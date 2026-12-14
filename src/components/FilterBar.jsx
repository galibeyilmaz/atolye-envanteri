import { STATUSES, TYPES } from '../interfaces/InventoryItem';

// Arama, tür ve durum filtreleri + "Yeni Eser" butonu
export default function FilterBar({ filters, onChange, onAdd }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  const select = 'rounded-xl border border-sand bg-white px-3 py-2 text-sm focus:border-ink focus:outline-none';

  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
      <input
        type="search"
        value={filters.query}
        onChange={set('query')}
        placeholder="Eser, teknik veya malzeme ara..."
        className="flex-1 rounded-xl border border-sand bg-white px-4 py-2 text-sm focus:border-ink focus:outline-none"
      />
      <div className="flex gap-2">
        <select value={filters.type} onChange={set('type')} className={select} aria-label="Teknik türü">
          <option value="hepsi">Tüm türler</option>
          {Object.entries(TYPES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <select value={filters.status} onChange={set('status')} className={select} aria-label="Durum">
          <option value="hepsi">Tüm durumlar</option>
          {Object.entries(STATUSES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <button
          onClick={onAdd}
          className="whitespace-nowrap rounded-xl bg-terra px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-terra/90"
        >
          + Yeni Eser
        </button>
      </div>
    </div>
  );
}
