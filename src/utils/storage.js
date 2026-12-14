// LocalStorage yardımcıları: veriler tarayıcıda saklanır, sayfa yenilense de kaybolmaz.
import { SAMPLE_ITEMS } from './sampleData';

const KEY = 'atolye-envanteri:v1';

export function loadItems() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return SAMPLE_ITEMS; // ilk açılışta örnek veriler
    return JSON.parse(raw);
  } catch {
    return SAMPLE_ITEMS;
  }
}

export function saveItems(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}
