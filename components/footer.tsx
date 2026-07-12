export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-4 py-6 text-center text-sm text-zinc-500 sm:px-6">
      &copy; {new Date().getFullYear()} Blog Site. All rights reserved.
    </footer>
  );
}
