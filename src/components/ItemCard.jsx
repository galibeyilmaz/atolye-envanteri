import { STATUSES, TYPES } from '../interfaces/InventoryItem';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });

// Tek bir envanter kaydını gösteren kart (Listeleme)
export default function ItemCard({ item, onEdit, onDelete, onAdvance }) {
  const type = TYPES[item.type];
  const status = STATUSES[item.status];

  return (
    <article className="group flex flex-col rounded-2xl border border-sand bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${type.color}`}>{type.label}</span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <i className={`h-2 w-2 rounded-full ${status.dot}`} />
          {status.label}
        </span>
      </div>

      <h3 className="font-display text-lg leading-snug text-ink">{item.title}</h3>
      <p className="mt-0.5 text-sm font-medium text-terra">{item.technique}</p>

      {item.materials && <p className="mt-3 text-sm text-slate-600"><b className="font-medium text-slate-700">Malzeme:</b> {item.materials}</p>}
      {item.notes && <p className="mb-4 mt-2 line-clamp-3 text-sm text-slate-500">{item.notes}</p>}

      <div className="mt-auto flex items-center justify-between border-t border-sand pt-3 text-xs text-slate-500">
        <span>⏱ {item.hours} saat · {formatDate(item.updatedAt)}</span>
        <div className="flex gap-1">
          {item.status !== 'tamamlandi' && (
            <button onClick={() => onAdvance(item.id)} title="Sonraki aşamaya taşı" className="rounded-lg px-2 py-1 font-medium text-emerald-700 hover:bg-emerald-50">
              İlerlet →
            </button>
          )}
          <button onClick={() => onEdit(item)} className="rounded-lg px-2 py-1 font-medium text-ink hover:bg-ink/10">
            Düzenle
          </button>
          <button onClick={() => onDelete(item)} className="rounded-lg px-2 py-1 font-medium text-terra hover:bg-terra/10">
            Sil
          </button>
        </div>
      </div>
    </article>
  );
}
