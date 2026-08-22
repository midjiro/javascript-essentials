import { attachStyles } from '../../../utils/styles.js';

export class List extends HTMLElement {
    render() {
        const template = document.querySelector('#blog-list');
        const shadow = this.attachShadow({ mode: 'open' });
        const content = template.content.cloneNode(true);

        attachStyles(shadow, './styles/modules/blog.css', content);
        this.list = shadow.querySelector('.blog__list');
    }
}
