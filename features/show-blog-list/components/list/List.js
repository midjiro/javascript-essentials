import { attachStyles } from '../../../../utils/styles.js';
import { loadTemplate } from '../../../../utils/load.js';

export class List extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' });
    }

    async connectedCallback() {
        const template = await loadTemplate(
            './features/show-blog-list/components/list/list.html',
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            './styles/modules/blog.css',
            content,
        );

        this.list = this.shadowRoot.querySelector('.blog__list');
    }
}
