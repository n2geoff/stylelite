class ThemeToggle extends HTMLElement {
    constructor() {
        super();
        this.isLight = true;
    }

    connectedCallback() {
        this.render();
        this.addEventListener('click', this.toggleTheme.bind(this));
    }

    toggleTheme() {
        this.isLight = !this.isLight;
        document.documentElement.setAttribute('data-theme', this.isLight ? 'light' : 'dark');
        this.render();
    }

    render() {
        this.innerHTML = `
            <style>
                theme-toggle:hover {
                    cursor: pointer;
                }
            </style>
            ${this.isLight
                ? '<i class="ft-moon"></i>'
                : '<i class="ft-sun"></i>'

            }
        `;
    }
}

customElements.define('theme-toggle', ThemeToggle);
