export class Modal
{
    /**
     * @type {HTMLElement|null}
     */
    elementWrapper = null;

    /**
     *
     * @type {boolean}
     */
    isClosable

    constructor(selector, isClosable) {
        this.elementWrapper = document.querySelector(selector);
        this.isClosable = isClosable;

        this.elementWrapper.querySelectorAll('.modal-closable').forEach(element => {
            if (!this.isClosable) {
                element.style.display = 'none';
            } else {
                element.addEventListener('click', event => {
                    event.preventDefault();
                    this.close();
                });
            }
        });
    }

    open() {
        this.elementWrapper.style.display = 'flex';
    }

    close() {
        this.elementWrapper.style.display = 'none';
    }

    isOpen() {
        return this.elementWrapper.style.display === 'flex';
    }
}