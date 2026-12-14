// Silme onayı
export default function ConfirmDelete({ item, onConfirm, onCancel }) {
  return (
    <div>
      <p className="text-sm text-slate-600">
        <b className="text-ink">{item.title}</b> envanterden kalıcı olarak silinecek. Emin misiniz?
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button onClick={onCancel} className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Vazgeç</button>
        <button onClick={onConfirm} className="rounded-xl bg-terra px-5 py-2 text-sm font-semibold text-white hover:bg-terra/90">Evet, sil</button>
      </div>
    </div>
  );
}
