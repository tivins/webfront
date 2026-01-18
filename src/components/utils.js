/**
 * Crée un élément DOM avec classes, attributs et enfants
 * @param {string} tag - Le nom de la balise HTML
 * @param {Object} props - Propriétés de l'élément (classes, attributs, événements)
 * @param {...(string|Node|Array)} children - Enfants de l'élément
 * @returns {HTMLElement} L'élément DOM créé
 *
 * @example
 * el('div', { class: 'container' }, 'Hello')
 * el('button', { class: 'btn', onclick: () => alert('click') }, 'Click me')
 * el('div', { id: 'main', 'data-test': 'value' }, el('p', {}, 'Text'))
 */
export function el(tag, props = {}, ...children) {
    const element = document.createElement(tag);

    // Appliquer les propriétés
    for (const [key, value] of Object.entries(props)) {
        if (key === 'class' || key === 'className') {
            // Gérer les classes (string ou array)
            const classes = Array.isArray(value) ? value : value.split(/\s+/).filter(Boolean);
            element.classList.add(...classes);
        } else if (key.startsWith('on') && typeof value === 'function') {
            // Gérer les événements (onclick, onchange, etc.)
            const eventName = key.slice(2).toLowerCase();
            element.addEventListener(eventName, value);
        } else if (key === 'style' && typeof value === 'object') {
            // Gérer le style comme objet
            Object.assign(element.style, value);
        } else if (value !== null && value !== undefined) {
            // Attributs HTML standards
            element.setAttribute(key, value);
        }
    }

    // Ajouter les enfants
    for (const child of children) {
        if (child === null || child === undefined) {
            continue;
        }
        if (Array.isArray(child)) {
            element.append(...child);
        } else if (typeof child === 'string' || typeof child === 'number') {
            element.appendChild(document.createTextNode(String(child)));
        } else {
            element.appendChild(child);
        }
    }

    return element;
}
