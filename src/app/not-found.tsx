import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-24">
      <Container className="text-center">
        <p className="font-display text-8xl font-bold text-gold-500/20">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-cream-50">
          Page Not Found
        </h1>
        <p className="mt-4 text-cream-200">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/" className="mt-8">
          Back to Home
        </Button>
      </Container>
    </section>
  );
}
