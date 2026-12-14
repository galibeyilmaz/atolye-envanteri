import { useState } from 'react';
import { EMPTY_FORM, STATUSES, TECHNIQUES, TYPES } from '../interfaces/InventoryItem';

// Ekleme ve Güncelleme için ortak form
export default function ItemForm({ initial, onSubmit, onCancel }) {
  const [values, setValues] = useState(initial ?? EMPTY_FORM);
  const [error, setError] = useState('');

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  // Tür değişince teknik listesini o türün ilk tekniğine ayarla
  const changeType = (e) => {
    const type = e.target.value;
    setValues((v) => ({ ...v, type, technique: TECHNIQUES[type][0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.title.trim().length < 3) return setError('Eser adı en az 3 karakter olmalıdır.');
    if (Number(values.hours) < 0) return setError('Süre negatif olamaz.');
    onSubmit(values);
  };

  const input = 'w-full rounded-xl border border-sand px-3 py-2 text-sm focus:border-ink focus:outline-none';
  const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={label} htmlFor="title">Eser adı *</label>
        <input id="title" value={values.title} onChange={set('title')} className={input} placeholder="ör. Lale Desenli Ebru Panosu" autoFocus />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={label} htmlFor="type">Teknik türü</label>
          <select id="type" value={values.type} onChange={changeType} className={input}>
            {Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="technique">Teknik</label>
          <select id="technique" value={values.technique} onChange={set('technique')} className={input}>
            {TECHNIQUES[values.type].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="materials">Malzeme / araçlar</label>
        <input id="materials" value={values.materials} onChange={set('materials')} className={input} placeholder="ör. Kitre, toprak boya, at kılı fırça" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={label} htmlFor="status">Durum</label>
          <select id="status" value={values.status} onChange={set('status')} className={input}>
            {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="hours">Harcanan süre (saat)</label>
          <input id="hours" type="number" min="0" value={values.hours} onChange={set('hours')} className={input} placeholder="0" />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="notes">Notlar</label>
        <textarea id="notes" rows="3" value={values.notes} onChange={set('notes')} className={input} placeholder="Üretim süreci, fikir, sergi bilgisi..." />
      </div>

      {error && <p className="rounded-lg bg-terra/10 px-3 py-2 text-sm text-terra">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Vazgeç</button>
        <button type="submit" className="rounded-xl bg-ink px-5 py-2 text-sm font-semibold text-white hover:bg-ink-dark">
          {initial ? 'Güncelle' : 'Ekle'}
        </button>
      </div>
    </form>
  );
}
