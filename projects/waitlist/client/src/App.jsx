// Author: Vulcan CodeWorks
// Page composition stays separate from form behaviour so the page can grow
// without turning the form component into an entire application.
import WaitlistForm from "./components/WaitlistForm.jsx";

export default function App() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="https://vulcancodeworks.org/">VULCAN CODEWORKS</a>
        <a className="community-link" href="https://chat.whatsapp.com/IOD7xSVAU5F05fZb12DacO">
          Community <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow"><span /> BUILD. LEARN. GROW.</p>
        <h1 id="page-title">Good things are built <em>together.</em></h1>
        <p className="intro">
          Get on the list and hear about what we're building, upcoming
          opportunities, and ways to grow with the Vulcan CodeWorks community.
        </p>
        <WaitlistForm />
        <p className="privacy-note">No noise. Just useful updates from Vulcan CodeWorks.</p>
      </section>
      <footer>© {new Date().getFullYear()} Vulcan CodeWorks</footer>
    </main>
  );
}
