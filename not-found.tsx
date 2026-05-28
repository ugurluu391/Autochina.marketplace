import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen grid place-items-center px-5 text-center">
      <div>
        <div className="font-display text-8xl font-bold text-gradient">404</div>
        <h1 className="font-display text-2xl font-bold mt-4 mb-2">Səhifə tapılmadı</h1>
        <p className="text-content-dim mb-6">Axtardığın hissə və ya səhifə mövcud deyil.</p>
        <Link href="/"><Button>Ana səhifəyə qayıt</Button></Link>
      </div>
    </main>
  );
}
