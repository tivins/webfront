import {Layout1} from "../src/components/layout1.js";
import {Note, Theme} from "../src/components/note.js";
import {Breadcrumb} from "../src/components/breadcrumb.js";
import {Modal} from "../src/components/modal.js";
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

    // Create a modal
    const modal = new Modal()
        .setTitle("Confirmation")
        .setClosable(true)
        .setBody(el('p', {}, 'Are you sure you want to continue?'))
        .setFooter(
            el('button', {
                class: 'btn btn-outline',
                onclick: () => modal.close()
            }, 'Cancel'),
            el('button', {
                class: 'btn btn-primary',
                onclick: () => {
                    console.log('Confirmed!');
                    modal.close();
                }
            }, 'Confirm')
        );
    document.body.append(modal);

    const openModalBtn = el("a", { 
      href: "#", 
      class: "btn btn-outline",
      onclick: event => {
        event.preventDefault();
        modal.open();
      }
    }, "Open Modal");

    const a = el("a", { 
      href: "#", 
      class: "btn btn-outline",
      onclick: event => {
        event.preventDefault();
        console.log("Admin");
      }
    }, "Admin");

    layout.addActions(openModalBtn, a);

    layout.addNotes(
        breadcrumb,
        new Note().setTheme(Theme.Warning).setStandalone(true).setContent("Something went wrong !!"),
        new Note().setTheme(Theme.Danger).setStandalone(false).setContent(`Something went <a href='#'>wrong</a>.`)
    );


    // ESCAPE KEY
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            // dropDown.close();
            // dropDown2.close();
            if (modal.getIsClosable()) modal.close();
        }
    });
})