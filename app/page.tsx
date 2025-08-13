import Link from "next/link";

export default function Home() {
  return (
    <main>
     <Link href={"/auth"}>Login</Link>
    </main>
  );
}
