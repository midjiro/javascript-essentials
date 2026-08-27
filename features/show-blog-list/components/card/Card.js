import { attachStyles } from '../../../../utils/styles.js';
import { loadTemplate } from '../../../../utils/load.js';

export class Card extends HTMLElement {
    #ready;

    constructor() {
        super();

        this.attachShadow({
            mode: 'open',
            slotAssignment: 'manual',
        });
    }

    async connectedCallback() {
        this.#ready = this.#init();
        await this.#ready;
    }

    async #init() {
        const template = await loadTemplate(
            './features/show-blog-list/components/card/card.html',
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            './styles/modules/card.css',
            content,
        );
    }

    #fillSlot(slotName, content) {
        const node = document.createTextNode(content);
        const slot = this.shadowRoot.querySelector(`slot[name="${slotName}"]`);

        this.appendChild(node);
        slot.assign(node);
    }

    async render(title, body) {
        await this.#ready;

        let truncatedBody = body.slice(0, 75);

        if (body.length > 75) {
            truncatedBody += '...';
        }

        this.#fillSlot('card-title', title);
        this.#fillSlot('card-content', truncatedBody);
    }
}
