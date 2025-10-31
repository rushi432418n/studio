export default function Footer() {
  return (
    <footer className="py-6 px-6 border-t mt-auto bg-card">
      <div className="container mx-auto text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Heritage Watch. All rights reserved.</p>
      </div>
    </footer>
  );
}
