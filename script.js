// Elemento de el footer
class PiePagina extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <footer class="pie-pagina">
                <p class="titulo-footer">Estudiante</p>
                <p>Kriscia Tatiana Del Cid Argueta - SMSS089424</p>
            </footer>
        `;
    }
}
customElements.define('mi-footer', PiePagina);

