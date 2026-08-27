import { attachStyles } from '../../../../utils/styles.js';
import { loadTemplate } from '../../../../utils/load.js';

export class List extends HTMLElement {
    #ready;

    constructor() {
        super();

        this.attachShadow({ mode: 'open' });
    }

    async connectedCallback() {
        if (!this.#ready) {
            this.#ready = this.#init();
        }

        await this.#ready;
    }

    async #init() {
        const template = await loadTemplate(
            new URL('./list.html', import.meta.url).href,
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            new URL('../../../../styles/modules/blog.css', import.meta.url)
                .href,
            content,
        );

        this.list = this.shadowRoot.querySelector('.blog__list');
    }
}
