import Link from 'next/link';

export default function TopBar() {
  return (
    <div className="bg-primary py-3 px-margin-mobile md:px-margin-desktop text-on-primary text-center relative z-[60] overflow-hidden group">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
          <p className="font-label-caps text-label-caps tracking-widest uppercase">
            Весеннее обновление: <span className="font-black">-15%</span> на первый заказ для бизнеса
          </p>
        </div>
        <Link className="bg-on-primary text-primary px-4 py-1.5 font-label-caps text-[11px] uppercase tracking-widest font-bold hover:bg-on-primary/90 smooth-transition" href="#calculator">
          Получить скидку
        </Link>
      </div>
    </div>
  );
}
