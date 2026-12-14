import { useEffect } from 'react';

// İşlem sonrası kısa bilgi mesajı
export default function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [message, onDone]);

  return (
    <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-ink-dark px-5 py-3 text-sm text-white shadow-xl">
      {message}
    </div>
  );
}
