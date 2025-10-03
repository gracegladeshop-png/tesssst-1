"use client";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen p-8 sm:p-20 font-sans">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Оформление заказа</h1>
        <p className="text-sm text-black/70 dark:text-white/70 mb-6">
          Заполните данные для оформления заказа. Это демо-страница, отправка формы не выполняет реальный заказ.
        </p>

        <form
          className="space-y-4 rounded-xl border border-black/10 dark:border-white/15 p-6 bg-white dark:bg-black/20"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Спасибо! Заказ оформлен (демо)");
          }}
        >
          <div>
            <label className="block text-sm mb-1" htmlFor="name">
              Имя
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full h-10 px-3 rounded-lg border border-black/10 dark:border-white/15 bg-transparent outline-none"
              placeholder="Иван Иванов"
            />
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="phone">
              Телефон
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="w-full h-10 px-3 rounded-lg border border-black/10 dark:border-white/15 bg-transparent outline-none"
              placeholder="+7 (999) 123-45-67"
            />
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="address">
              Адрес доставки
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              className="w-full h-10 px-3 rounded-lg border border-black/10 dark:border-white/15 bg-transparent outline-none"
              placeholder="г. Москва, ул. Пушкина, д. 1"
            />
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="comment">
              Комментарий к заказу (необязательно)
            </label>
            <textarea
              id="comment"
              name="comment"
              className="w-full min-h-[90px] p-3 rounded-lg border border-black/10 dark:border-white/15 bg-transparent outline-none"
              placeholder="Удобное время доставки"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex justify-center items-center h-10 px-5 rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              Подтвердить заказ
            </button>
            <Link
              href="/"
              className="inline-flex justify-center items-center h-10 px-5 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              Назад в магазин
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
