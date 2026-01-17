export class Dropdown {

    /**
     * @type {HTMLElement|null}
     */
    elementWrapper = null;
    /**
     * @type {HTMLElement|null}
     */
    element = null;

    constructor(selector) {
        this.elementWrapper = document.querySelector(selector);
        this.element = this.elementWrapper.querySelector('.dropdown');
        const trigger = this.elementWrapper.querySelector(".dropdown-trigger");
        if (trigger) {
            trigger.addEventListener('click', event => {
                if (event) event.stopPropagation();
                this.open();
            });
        }
    }

    open() {
        if (!this.element) {
            return;
        }
        this.element.classList.add('visible');
    }

    close() {
        if (!this.element) {
            return;
        }
        this.element.classList.remove('visible');
    }

    toggle() {
        if (!this.element) {
            return;
        }
        this.element.classList.toggle('visible');
    }

    autoclose(event) {
        if (this.elementWrapper && !this.elementWrapper.contains(event.target)) {
            this.close();
        }
    }
}
