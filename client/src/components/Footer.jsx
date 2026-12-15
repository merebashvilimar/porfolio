export default function Footer({ short = false }) {
  return (
    <footer className={short ? 'footer short' : 'footer'}>
      <span>© 2026 Mariam Merebashvili</span>
      <span>AI-native engineer · Tbilisi</span>
    </footer>
  );
}
