// App.jsx - THE WHOLE PAGE
// In React the page is built from small pieces called COMPONENTS.
// A component is a function that returns a piece of HTML (this HTML-in-JavaScript is called JSX).
// Here we put the four pieces together, like building blocks.

import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Menu from "./components/Menu.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    // An empty <> </> is a wrapper. A component must return ONE thing, so we wrap everything in it.
    <>
      <Header />
      <main>
        <About />
        <Menu />
      </main>
      <Footer />
    </>
  );
}

export default App;   // "export" lets other files (main.jsx) use this component
