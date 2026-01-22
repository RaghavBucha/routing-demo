import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Next Js Routing Demo</h1>
      <nav>
        <ul>
          <li>
            <Link href="/about">About</Link>
            <Link href="/pokemon">Pokemon</Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}