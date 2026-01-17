
export class BreadcrumbItem {}

export class Breadcrumb extends HTMLElement {

    breadcrumb;

    constructor() {
        super();

        this.classList.add('breadcrumb-wrapper');
        this.breadcrumb = document.createElement('div');
        this.breadcrumb.classList.add('breadcrumb');

        this.append(this.breadcrumb);
    }
    connectedCallback() {}
    disconnectedCallback() {}
    static get observedAttributes() {}
    attributeChangedCallback() {}

    addSeparator() {
        const span = document.createElement("span");
        span.classList.add('breadcrumb-separator');
        span.textContent = '›';
        this.breadcrumb.append(span);
        return this;
    }
    addCurrent(label) {
        //<span class="breadcrumb-current">Current Page</span>
        const span = document.createElement("span");
        span.classList.add('breadcrumb-current');
        span.textContent = label;
        this.breadcrumb.append(span);
        return this;
    }
    addItem(label, link) {
        //<a href="#" class="breadcrumb-item danger-text">Page</a>
        const a = document.createElement("a");
        a.classList.add('breadcrumb-item');
        a.href = link;
        a.textContent = label;
        this.breadcrumb.append(a);
        return this;
    }
}
customElements.define('wf-breadcrumb', Breadcrumb);