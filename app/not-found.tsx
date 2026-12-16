import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <h1 className="text-5xl font-extrabold">পাতাটি পাওয়া যায়নি।</h1>
      <p className="mt-4 text-lg text-ink/75">লিংকটি ভুল হতে পারে বা পাতাটি সরানো হয়েছে।</p>
      <Button href="/" className="mt-8">হোমে ফিরুন</Button>
    </section>
  );
}
