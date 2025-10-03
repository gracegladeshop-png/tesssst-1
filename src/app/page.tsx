import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full max-w-5xl">
        <div className="flex items-center gap-3">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={28} 
            priority
          />
          <h1 className="text-2xl font-semibold">Магазин</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {[
            { id: 1, title: "Товар 1", price: 990, img: "/globe.svg" },
            { id: 2, title: "Товар 2", price: 1490, img: "/file.svg" },
            { id: 3, title: "Товар 3", price: 1990, img: "/window.svg" },
            { id: 4, title: "Товар 4", price: 2490, img: "/globe.svg" },
            { id: 5, title: "Товар 5", price: 2990, img: "/file.svg" },
            { id: 6, title: "Товар 6", price: 3490, img: "/window.svg" },
          ].map((p) => (
            <div key={p.id} className="rounded-xl border border-black/10 dark:border-white/15 p-4 flex flex-col bg-white dark:bg-black/20">
              <div className="flex-1 flex flex-col items-center text-center">
                <Image src={p.img} alt={p.title} width={64} height={64} className="mb-3 dark:invert" />
                <h3 className="text-lg font-medium mb-1">{p.title}</h3>
                <p className="text-sm text-black/70 dark:text-white/70 mb-4">Цена: {p.price} ₽</p>
              </div>
              <Link
                href="/checkout"
                className="mt-auto inline-flex justify-center items-center h-10 rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                Купить
              </Link>
            </div>
          ))}
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
