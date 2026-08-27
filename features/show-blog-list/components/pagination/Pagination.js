import { attachStyles } from '../../../../utils/styles.js';
import { loadTemplate } from '../../../../utils/load.js';

export class Pagination extends HTMLElement {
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
            new URL('./pagination.html', import.meta.url).href,
        );
        const content = template.content.cloneNode(true);

        await attachStyles(
            this.shadowRoot,
            new URL(
                '../../../../styles/modules/pagination.css',
                import.meta.url,
            ).href,
            content,
        );
    }

    #fillSlot(slotName, content) {
        const node = document.createTextNode(content);
        const slot = this.shadowRoot.querySelector(`slot[name="${slotName}"]`);

        this.appendChild(node);
        slot.assign(node);
    }

    #createButton(label, disabled, onClick) {
        const button = document.createElement('button');
        button.textContent = label;
        button.disabled = disabled;

        button.addEventListener('click', () => {
            if (button.disabled) {
                return;
            }

            onClick();
        });

        return button;
    }

    #assignButton(slotName, label, disabled, onClick) {
        const button = this.#createButton(label, disabled, onClick);

        this.appendChild(button);
        this.shadowRoot
            .querySelector(`slot[name="${slotName}"]`)
            .assign(button);
    }

    async render({ displayed, total, page, perPage, onPageChange }) {
        await this.#ready;

        this.replaceChildren();

        this.#fillSlot('pagination-displayed', String(displayed));
        this.#fillSlot('pagination-total', String(total));

        const handleNext = () => onPageChange(page + 1);
        const handlePrev = () => onPageChange(page - 1);
        const disablePrev = page === 1;
        const disableNext = page * perPage >= total;

        this.#assignButton('pagination-next', 'Next', disableNext, handleNext);
        this.#assignButton('pagination-prev', 'Prev', disablePrev, handlePrev);
    }
}
