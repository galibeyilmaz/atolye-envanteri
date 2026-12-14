// Envanter kaydının veri yapısı (interface) ve sabit seçenekler.

/**
 * @typedef {Object} InventoryItem
 * @property {string} id            Benzersiz kimlik
 * @property {string} title         Eser / ürün adı
 * @property {'geleneksel'|'dijital'|'karma'} type  Teknik türü
 * @property {string} technique     Kullanılan teknik (ör. Ebru, 3D Modelleme)
 * @property {string} materials     Malzemeler / araçlar
 * @property {'fikir'|'uretimde'|'tamamlandi'} status  Üretim durumu
 * @property {number} hours         Harcanan süre (saat)
 * @property {string} notes         Notlar
 * @property {string} createdAt     Oluşturulma tarihi (ISO)
 * @property {string} updatedAt     Güncellenme tarihi (ISO)
 */

export const TYPES = {
  geleneksel: { label: 'Geleneksel', color: 'bg-terra/10 text-terra ring-terra/30' },
  dijital: { label: 'Dijital', color: 'bg-ink/10 text-ink ring-ink/30' },
  karma: { label: 'Karma', color: 'bg-saffron/15 text-amber-700 ring-saffron/40' },
};

export const STATUSES = {
  fikir: { label: 'Fikir', dot: 'bg-slate-400' },
  uretimde: { label: 'Üretimde', dot: 'bg-saffron' },
  tamamlandi: { label: 'Tamamlandı', dot: 'bg-emerald-500' },
};

export const TECHNIQUES = {
  geleneksel: ['Ebru', 'Çini', 'Hat Sanatı', 'Minyatür', 'Tezhip', 'Kilim Dokuma', 'Seramik', 'Ahşap Oyma'],
  dijital: ['Dijital İllüstrasyon', '3D Modelleme', 'Piksel Sanat', 'Vektör Tasarım', 'Fotoğraf Düzenleme', 'Animasyon'],
  karma: ['Dijital Ebru', '3D Baskı Seramik', 'Lazer Kesim Ahşap', 'Dijital Tezhip', 'Karma Teknik'],
};

/** Formdan gelen verilerle yeni bir kayıt nesnesi oluşturur. */
export function createItem(values) {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: values.title.trim(),
    type: values.type,
    technique: values.technique,
    materials: values.materials.trim(),
    status: values.status,
    hours: Number(values.hours) || 0,
    notes: values.notes.trim(),
    createdAt: now,
    updatedAt: now,
  };
}

export const EMPTY_FORM = {
  title: '',
  type: 'geleneksel',
  technique: TECHNIQUES.geleneksel[0],
  materials: '',
  status: 'fikir',
  hours: '',
  notes: '',
};
