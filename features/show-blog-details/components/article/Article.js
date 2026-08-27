import { attachStyles } from '../../../../utils/styles.js';
import { loadTemplate } from '../../../../utils/load.js';

export class Article extends HTMLElement {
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
            new URL('./article.html', import.meta.url).href,
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            new URL('../../../../styles/modules/article.css', import.meta.url)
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

    async render(post) {
        await this.#ready;

        this.replaceChildren();
        this.#fillSlot('article-title', post.title);
        this.#fillSlot('article-body', post.body);
    }
}

customElements.define('blog-article', Article);
