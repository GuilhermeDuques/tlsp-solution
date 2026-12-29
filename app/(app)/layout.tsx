import Nav from "@/components/Nav";
import { Luz } from "@/components/Efeitos";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app">
      <Nav />
      <Luz />
      <main>{children}</main>
    </div>
  );
}
