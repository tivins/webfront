import {Layout1} from "../src/components/layout1.js";
import {Note, Theme} from "../src/components/note.js";
import {Breadcrumb} from "../src/components/breadcrumb.js";
import {el} from "../src/components/utils.js";

document.addEventListener("DOMContentLoaded", function(e) {
    const layout = new Layout1();
    document.body.append(layout);


    layout.sideBarElement.append(
        el('h2', {}, 'Sidebar'),
        el('ul', {class: 'menu'},
            el('li', {}, el('a', {href: '#'}, 'aa'))
        )
    );

    layout.bodyElement.append(el('h1', {}, 'Page'));

    const breadcrumb = new Breadcrumb()
        .addItem("Home", "/")
        .addSeparator()
        .addCurrent("home");

    const a = el("a", { 
      href: "#", 
      class: "btn btn-outline",
      onclick: event => {
        event.preventDefault();
        console.log("Admin");
      }
    }, "Admin");

    layout.addActions(a);

    layout.addNotes(
        breadcrumb,
        new Note().setTheme(Theme.Warning).setStandalone(true).setContent("Something went wrong !!"),
        new Note().setTheme(Theme.Danger).setStandalone(false).setContent(`Something went <a href='#'>wrong</a>.`)
    );
})