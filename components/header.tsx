import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-4 sm:px-6">
      <Link href="/" className="flex items-center">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
      </Link>

      <nav className="flex items-center gap-6 text-sm font-medium text-zinc-700">
        <Link href="/" className="transition hover:text-zinc-950">
          Home
        </Link>
        <Link href="/posts" className="transition hover:text-zinc-950">
          Posts
        </Link>
      </nav>
    </header>
  );
}
