import { useCallback, useMemo, useState } from 'react';
import { useInventory } from '../utils/useInventory';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import Modal from '../components/Modal';
import ConfirmDelete from '../components/ConfirmDelete';
import Toast from '../components/Toast';

export default function InventoryPage() {
  const { items, addItem, updateItem, deleteItem, advanceStatus } = useInventory();
  const [filters, setFilters] = useState({ query: '', type: 'hepsi', status: 'hepsi' });
  const [modal, setModal] = useState(null); // { mode: 'add' | 'edit' | 'delete', item? }
  const [toast, setToast] = useState('');

  const closeModal = useCallback(() => setModal(null), []);
  const clearToast = useCallback(() => setToast(''), []);

  // LİSTELEME: arama ve filtrelere göre süzülmüş liste
  const visible = useMemo(() => {
    const q = filters.query.trim().toLocaleLowerCase('tr');
    return items.filter((it) => {
      if (filters.type !== 'hepsi' && it.type !== filters.type) return false;
      if (filters.status !== 'hepsi' && it.status !== filters.status) return false;
      if (!q) return true;
      return `${it.title} ${it.technique} ${it.materials} ${it.notes}`.toLocaleLowerCase('tr').includes(q);
    });
  }, [items, filters]);

  const handleAdd = (values) => {
    addItem(values);
    closeModal();
    setToast('Eser envantere eklendi.');
  };

  const handleUpdate = (values) => {
    updateItem(modal.item.id, values);
    closeModal();
    setToast('Eser güncellendi.');
  };

  const handleDelete = () => {
    deleteItem(modal.item.id);
    closeModal();
    setToast('Eser silindi.');
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="font-display text-3xl text-ink">Eser Envanterim</h1>
        <p className="mt-1 text-sm text-slate-600">
          Geleneksel sanatlardan dijital tasarıma kadar ürettiğim tüm çalışmaları buradan ekleyip takip ediyorum.
        </p>
      </div>

      <StatsBar items={items} />
      <FilterBar filters={filters} onChange={setFilters} onAdd={() => setModal({ mode: 'add' })} />

      {visible.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-sand bg-white/60 py-16 text-center">
          <p className="font-display text-xl text-ink">{items.length === 0 ? 'Envanter henüz boş' : 'Sonuç bulunamadı'}</p>
          <p className="mt-1 text-sm text-slate-500">
            {items.length === 0 ? 'İlk eserini eklemek için “+ Yeni Eser” butonuna tıkla.' : 'Arama veya filtreleri değiştirmeyi dene.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onEdit={(it) => setModal({ mode: 'edit', item: it })}
              onDelete={(it) => setModal({ mode: 'delete', item: it })}
              onAdvance={(id) => {
                advanceStatus(id);
                setToast('Durum bir sonraki aşamaya taşındı.');
              }}
            />
          ))}
        </div>
      )}

      {modal?.mode === 'add' && (
        <Modal title="Yeni Eser Ekle" onClose={closeModal}>
          <ItemForm onSubmit={handleAdd} onCancel={closeModal} />
        </Modal>
      )}
      {modal?.mode === 'edit' && (
        <Modal title="Eseri Düzenle" onClose={closeModal}>
          <ItemForm initial={{ ...modal.item, hours: String(modal.item.hours) }} onSubmit={handleUpdate} onCancel={closeModal} />
        </Modal>
      )}
      {modal?.mode === 'delete' && (
        <Modal title="Eseri Sil" onClose={closeModal}>
          <ConfirmDelete item={modal.item} onConfirm={handleDelete} onCancel={closeModal} />
        </Modal>
      )}

      {toast && <Toast message={toast} onDone={clearToast} />}
    </>
  );
}
