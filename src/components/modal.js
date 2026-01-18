import {el} from "./utils.js";

export class Modal extends HTMLElement {

    contentElement;
    headerElement;
    titleElement;
    actionsElement;
    closeButtonElement;
    bodyElement;
    footerElement;
    isClosable = false;

    constructor() {
        super();

        this.classList.add("modal");
        this.style.display = 'none';

        this.closeButtonElement = el('button', {
            type: 'button',
            class: 'modal-close modal-closable',
            onclick: e => {
                e.preventDefault();
                this.close();
            }
        }, '×');

        this.titleElement = el('h3', {style: {flexGrow: '1'}}, 'Title');
        this.actionsElement = el('div', {class: 'actions'}, this.closeButtonElement);
        this.headerElement = el('div', {class: 'modal-header'}, this.titleElement, this.actionsElement);

        this.bodyElement = el('div', {class: 'modal-body'});
        this.footerElement = el('div', {class: 'modal-footer'});

        this.contentElement = el('div', {class: 'modal-content'},
            this.headerElement,
            this.bodyElement,
            this.footerElement
        );

        this.append(this.contentElement);
    }

    static get observedAttributes() {
        return ['title', 'closable'];
    }

    connectedCallback() {
        // Apply initial attribute values
        if (this.hasAttribute('closable')) {
            this.setClosable(this.getAttribute('closable') !== 'false');
        }
        if (this.hasAttribute('title')) {
            this.setTitle(this.getAttribute('title'));
        }
    }

    disconnectedCallback() {
    }

    attributeChangedCallback(name, oldValue, newValue) {
        switch (name) {
            case 'title':
                this.setTitle(newValue);
                break;
            case 'closable':
                this.setClosable(newValue !== 'false');
                break;
        }
    }

    /**
     * @param {string} newTitle
     * @returns {Modal}
     */
    setTitle(newTitle) {
        this.titleElement.textContent = newTitle;
        return this;
    }

    /**
     * @param {boolean} isClosable
     * @returns {Modal}
     */
    setClosable(isClosable) {
        this.closable = isClosable;
        this.closeButtonElement.style.display = isClosable ? '' : 'none';
        return this;
    }
    getIsClosable() {
        return this.closable;
    }

    /**
     * @param {...(string|Node)} content
     * @returns {Modal}
     */
    setBody(...content) {
        this.bodyElement.replaceChildren(...content);
        return this;
    }

    /**
     * @param {...(string|Node)} content
     * @returns {Modal}
     */
    setFooter(...content) {
        this.footerElement.replaceChildren(...content);
        return this;
    }

    /**
     * @param {...Node} actions
     * @returns {Modal}
     */
    addActions(...actions) {
        // Insert before the close button
        for (const action of actions) {
            this.actionsElement.insertBefore(action, this.closeButtonElement);
        }
        return this;
    }

    open() {
        this.style.display = 'flex';
        return this;
    }

    close() {
        this.style.display = 'none';
        return this;
    }

    isOpen() {
        return this.style.display === 'flex';
    }
}

customElements.define("wf-modal", Modal);
