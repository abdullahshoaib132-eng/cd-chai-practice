// Footer.jsx - THE BOTTOM BAR
// new Date().getFullYear() gives this year's number, so the copyright year stays correct by itself.

function Footer() {
  return (
    <footer>
      &copy; {new Date().getFullYear()} CD chai. All rights reserved.
    </footer>
  );
}

export default Footer;
