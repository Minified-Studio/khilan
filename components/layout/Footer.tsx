import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-plaster">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-4 max-w-xs text-concrete">বানানোর আগে জানুন।</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">যোগাযোগ</h3>
          <ul className="mt-3 space-y-1 text-concrete">
            <li>[ফোন / WhatsApp]</li>
            <li>[ইমেইল]</li>
            <li>[ঠিকানা ও সেবা এলাকা]</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">অনুসরণ করুন</h3>
          <ul className="mt-3 space-y-1 text-concrete">
            <li><a href="#" className="hover:text-plaster">YouTube</a></li>
            <li><a href="#" className="hover:text-plaster">Facebook</a></li>
            <li><a href="#" className="hover:text-plaster">Instagram</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5 font-label text-xs text-concrete">© 2026 KHILAN STUDIO</p>
    </footer>
  );
}
