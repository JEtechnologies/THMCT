import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getLocale } from "@/lib/locale";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
