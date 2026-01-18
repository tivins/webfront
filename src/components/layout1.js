import {el} from "./utils.js";

export class Layout1 extends HTMLElement {

    sideBarElement;
    containerElement;

    headerElement;
    smallScreenButtonElement;
    titleElement;
    actionsElement;

    notesElement;
    bodyElement;

    constructor() {
        super();



        this.classList.add("wrapper");

        const btnClose = el('button', {
            title: 'Close sidebar',
            //class: 'btn btn-outline',
            // style: {display: 'block'},
            onclick: e => console.log("close btn click"),//this.sideBarElement.style.left = "-280px",
        }, 'close');
        this.sideBarElement = el("div", {class: "sidebar"}, btnClose);

        /*
        layout.headerElement.innerHTML += `
            <button class="btn btn-outline show-xs toggle-sidebar-btn" title="Toggle sidebar">
              <i class="fa fa-bars"></i>
            </button>`;
            */
        this.smallScreenButtonElement = el("button", {
                class: "btn btn-outline show-xs",
                title: "Toggle sidebar",
                onclick: e => this.sideBarElement.style.left = "0",
            },
            el("i", {class: "fa fa-bars"})
        );

        this.titleElement = el("h1", {}, "page title");
        this.actionsElement = el("div", {class: "actions"});
        this.headerElement = el("header", {},
            this.smallScreenButtonElement,
            this.titleElement,
            this.actionsElement
        );

        this.notesElement = el("div");
        this.bodyElement = el("div", {class: "content"});

        this.containerElement = el("div", {class: "container"},
            this.headerElement,
            this.notesElement,
            this.bodyElement
        );

        this.append(this.sideBarElement, this.containerElement);
    }

    static get observedAttributes() {
        return [];
    }

    connectedCallback() {
    }

    disconnectedCallback() {
    }

    attributeChangedCallback(name, oldValue, newValue) {
    }

    addNotes(...newNote) {
        this.notesElement.append(...newNote);
        return this;
    }

    addActions(...newActions) {
        this.actionsElement.append(...newActions);
        return this;
    }
}

customElements.define("wf-layout1", Layout1);