const FEATURES = [
  ['Ekle', 'Yeni eseri adı, tekniği, malzemesi, durumu ve harcanan süresiyle envantere ekler.'],
  ['Listele', 'Tüm eserleri kartlar halinde gösterir; arama, tür ve durum filtresi sunar.'],
  ['Güncelle', 'Eser bilgilerini düzenler veya tek tıkla bir sonraki üretim aşamasına taşır.'],
  ['Sil', 'Onay penceresi ile eseri envanterden kaldırır.'],
];

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl rounded-2xl border border-sand bg-white p-8 shadow-sm">
      <h1 className="font-display text-3xl text-ink">Proje Hakkında</h1>
      <p className="mt-4 text-slate-600">
        <b>Atölye Envanteri</b>, mesleki gelişim programında uygulamalı olarak öğrenilen geleneksel (ebru, çini, hat,
        tezhip...) ve dijital (illüstrasyon, 3D modelleme, animasyon...) tekniklerle üretilen eserlerin kişisel
        envanterini tutmak için geliştirilmiş bir web uygulamasıdır. İki dünyayı birleştiren <i>karma</i> çalışmalar
        da ayrı bir tür olarak takip edilir.
      </p>

      <h2 className="mt-8 font-display text-xl text-ink">Temel İşlemler (CRUD)</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {FEATURES.map(([title, text]) => (
          <li key={title} className="rounded-xl bg-paper p-4">
            <b className="text-terra">{title}</b>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 font-display text-xl text-ink">Teknolojiler</h2>
      <p className="mt-2 text-sm text-slate-600">
        React 19 · Vite · Tailwind CSS 4 · LocalStorage · Netlify. Veriler sunucuya gönderilmez, tarayıcınızda saklanır.
      </p>
    </article>
  );
}
