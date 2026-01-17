
export class Theme {
    static Warning  = 'warning';
    static Danger = 'danger';
}

export class Note extends HTMLElement {

    constructor() {
        super();
        this.classList.add("note");
        this.style.display = 'block';
    }

    static get observedAttributes() {
        return ['theme', 'standalone'];
    }

    /**
     * @param newTheme {string}
     * @returns {Note}
     */
    setTheme(newTheme) {
        if (newTheme === Theme.Warning) {
            this.classList.add("warning-bg", "warning-text");
            this.classList.remove("danger-bg", "danger-text");
        }
        if (newTheme === Theme.Danger) {
            this.classList.remove("warning-bg", "warning-text");
            this.classList.add("danger-bg", "danger-text");
        }
        return this;
    }

    setStandalone(isStandalone) {
        if (isStandalone) {
            this.classList.add("standalone");
        } else {
            this.classList.remove("standalone");
        }
        return this;
    }

    setContent(content) {
        this.innerHTML = content;
        return this;
    }

    attributeChangedCallback(name, oldValue, newValue) {
        switch (name) {
            case "theme":
                this.setTheme(newValue);
                break;
            case "standalone":
                this.setStandalone(newValue);
                break;
        }
    }

    connectedCallback() {
    }

    disconnectedCallback() {
    }


}

customElements.define("wf-note", Note);