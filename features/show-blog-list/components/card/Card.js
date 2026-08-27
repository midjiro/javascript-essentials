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
        if (!this.#ready) {
            this.#ready = this.#init();
        }

        await this.#ready;
    }

    async #init() {
        const template = await loadTemplate(
            new URL('./card.html', import.meta.url).href,
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            new URL('../../../../styles/modules/card.css', import.meta.url)
                .href,
            content,
        );
    }

    #fillSlot(slotName, content) {
        const node = document.createTextNode(content);
        const slot = this.shadowRoot.querySelector(`slot[name="${slotName}"]`);

        this.appendChild(node);
        slot.assign(node);
    }

    async render(title, body, id) {
        await this.#ready;

        this.shadowRoot.querySelector('.card__link').href = `/posts/${id}`;

        let truncatedBody = body.slice(0, 75);

        if (body.length > 75) {
            truncatedBody += '...';
        }

        this.#fillSlot('card-title', title);
        this.#fillSlot('card-content', truncatedBody);
    }
}
