import { EventBus } from './event-bus.js';

const bus = new EventBus();

const tabTriggers = document.querySelectorAll('[data-tab]');
const sideTrigger = document.getElementById('change-tab');

const availableTabs = ['home', 'profile', 'settings'];

sideTrigger.addEventListener('click', () => {
    const randomTab =
        availableTabs[Math.floor(Math.random() * availableTabs.length)];
    bus.emit('tab-change', randomTab);
});

tabTriggers.forEach((tabTrigger) => {
    tabTrigger.addEventListener('click', () => {
        const tabName = tabTrigger.dataset.tab;

        bus.emit('tab-change', tabName);
    });
});

bus.subscribe('tab-change', (tabName) => {
    tabTriggers.forEach((tabTrigger) => {
        tabTrigger.classList.toggle(
            'tabs__trigger--active',
            tabTrigger.dataset.tab === tabName,
        );
    });

    document.querySelectorAll('[data-content]').forEach((tab) => {
        tab.hidden = tab.id !== tabName;
    });
});
