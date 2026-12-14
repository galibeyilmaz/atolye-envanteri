// Envanter verisini yöneten custom hook: Ekle, Listele, Güncelle, Sil
import { useEffect, useState } from 'react';
import { createItem } from '../interfaces/InventoryItem';
import { loadItems, saveItems } from './storage';

export function useInventory() {
  const [items, setItems] = useState(loadItems);

  // items her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    saveItems(items);
  }, [items]);

  // EKLE
  const addItem = (values) => {
    const item = createItem(values);
    setItems((prev) => [item, ...prev]);
    return item;
  };

  // GÜNCELLE
  const updateItem = (id, values) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? {
              ...it,
              ...values,
              title: values.title.trim(),
              materials: values.materials.trim(),
              notes: values.notes.trim(),
              hours: Number(values.hours) || 0,
              updatedAt: new Date().toISOString(),
            }
          : it
      )
    );
  };

  // SİL
  const deleteItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  // Durumu bir sonraki aşamaya taşı (fikir -> üretimde -> tamamlandı)
  const advanceStatus = (id) => {
    const next = { fikir: 'uretimde', uretimde: 'tamamlandi', tamamlandi: 'tamamlandi' };
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, status: next[it.status], updatedAt: new Date().toISOString() } : it
      )
    );
  };

  return { items, addItem, updateItem, deleteItem, advanceStatus };
}
