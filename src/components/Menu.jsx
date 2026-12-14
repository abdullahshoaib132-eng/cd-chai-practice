// Menu.jsx - THE MENU SECTION
// In the plain JavaScript version we used a loop and createElement to build each card.
// In React we use .map(): it goes through the list and returns one card for each item.

import { menuItems } from "../menu.js";   // bring in the list from menu.js

function Menu() {
  return (
    <section id="menu">
      <h2>Menu</h2>
      <div className="grid">
        {/* Curly brackets { } let us write JavaScript inside the HTML.
            For every "item" in menuItems we make one <article> card.
            "key" is a name tag React needs for each card in a list, so it can tell them apart. */}
        {menuItems.map((item) => (
          <article className="card" key={item.name}>
            <img src={item.image} alt={item.alt} />
            <div className="card-body">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">Rs {item.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;
