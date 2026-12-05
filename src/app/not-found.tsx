import { Sunny } from "@/components/brand/Sunny";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
      <Sunny mood="think" className="size-28" />
      <h1 className="mt-4 text-4xl font-black">This page is hiding</h1>
      <p className="mt-2 text-lg">We couldn't find it. Let's go back home.</p>
      <ButtonLink href="/" className="mt-6">Go home</ButtonLink>
    </main>
  );
}
