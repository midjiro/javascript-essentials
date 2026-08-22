import { attachStyles } from '../utils/styles.js';

export class BlogCard extends HTMLElement {
    constructor() {
        super();

        const template = document.querySelector('#card');
        const card = template.content.cloneNode(true);

        const shadow = this.attachShadow({
            mode: 'open',
            slotAssignment: 'manual',
        });

        attachStyles(shadow, './styles/modules/card.css', card);
    }

    #fillSlot(slotName, content) {
        const node = document.createTextNode(content);
        const slot = this.shadowRoot.querySelector(`slot[name="${slotName}"]`);

        this.appendChild(node);

        slot.assign(node);
    }

    get body() {
        return this.getAttribute('body');
    }

    create(title, body) {
        let truncatedBody = body.slice(0, 75);

        if (body.length > 75) {
            truncatedBody += '...';
        }

        //  Think of it as passing props to the component
        this.#fillSlot('card-title', title);
        this.#fillSlot('card-content', truncatedBody);
    }
}
