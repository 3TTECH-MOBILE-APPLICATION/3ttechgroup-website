import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <Container className="flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>3TTechGroup · Connected infrastructure technology</p>
        <p className="text-white/70">
          Development status is shown clearly on every page.
        </p>
      </Container>
    </footer>
  );
}
