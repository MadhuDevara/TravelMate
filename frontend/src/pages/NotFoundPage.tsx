import { Container, Typography } from '@/components/ui';

export function NotFoundPage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <Typography variant="display" className="text-primary/10">
        404
      </Typography>
      <Typography variant="h2" className="mt-4">
        Page Not Found
      </Typography>
      <Typography variant="body" className="mt-2 text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </Typography>
    </Container>
  );
}
