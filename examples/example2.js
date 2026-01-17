import {Layout1} from "../src/components/layout1.js";
import {Note, Theme} from "../src/components/note.js";
import {Breadcrumb} from "../src/components/breadcrumb.js";

document.addEventListener("DOMContentLoaded", function(e) {
    const layout = new Layout1();
    document.body.append(layout);

    layout.headerElement.innerHTML += `<div class="" style="display: flex; align-items: center; gap: var(--spacing-sm);">
        <button class="btn btn-outline show-xs toggle-sidebar-btn" title="Toggle sidebar">
          <i class="fa fa-bars"></i>
        </button>
        <h1>Header</h1>
      </div>`;
    layout.sideBarElement.innerHTML += `<h2>Sidebar</h2>
      <ul class="menu">
      <li><a href="#">aa</a></li>
</ul>`;

    layout.bodyElement.innerHTML = '<h1>Page</h1>';

    layout.addNotes(
        new Breadcrumb().addItem("aaa", "#").addSeparator().addCurrent("home"),
        new Note().setTheme(Theme.Warning).setStandalone(true).setContent("Something went wrong."),
        new Note().setTheme(Theme.Danger).setStandalone(false).setContent(`Something went <a href='#'>wrong</a>.`)
    );
})