export class Layout1 extends HTMLElement {

    sideBarElement;
    containerElement;
    headerElement;
    notesElement;
    bodyElement;

    constructor() {
        super();

        this.classList.add("wrapper");
        this.sideBarElement = document.createElement("div");
        this.sideBarElement.classList.add("sidebar");

        this.containerElement = document.createElement("div");
        this.containerElement.classList.add("container");

        this.headerElement = document.createElement("header");
        this.notesElement = document.createElement("div");
        this.bodyElement = document.createElement("div");
        this.bodyElement.classList.add("content");

        this.containerElement.append(this.headerElement, this.notesElement, this.bodyElement);
        this.append(this.sideBarElement, this.containerElement);
    }

    connectedCallback() {
    }

    disconnectedCallback() {
    }

    static get observedAttributes() {
        return [];
    }

    attributeChangedCallback(name, oldValue, newValue) {
    }

    addNotes(...newNote) {
        this.notesElement.append(...newNote);
        return this;
    }
}
customElements.define("wf-layout1", Layout1);