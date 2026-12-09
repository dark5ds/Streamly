/**
 * App (Mediator)
 * Responsibility: Orchestrating communication between Core and Editor.
 * Pattern: Mediator.
 */
class App {
    constructor() {
        this.engine = null;
        this.layersManager = null;
    }

    /**
     * Bootstrapping the application
     */
    async init() {
        console.log("Streamly: Iniciando Orquestrador...");

        try {
            // 1. Inicializar o Motor
            this.engine = new StreamlyEngine('main-canvas');
            this.engine.init(800, 450);

            // 2. Inicializar o Gestor de Camadas (UI)
            this.layersManager = new LayersManager('layers-list', this);

            // 3. Configurar as Subscrições (Ouvir o Motor)
            this._bindEngineEvents();

            // 4. Configurar os botões da Toolbar (Adicionar objetos)
            this._bindToolbarEvents();

            console.log("Streamly: App inicializado com sucesso.");
            this._refreshUI();

        } catch (error) {
            console.error("Streamly: Erro crítico na inicialização:", error);
        }
    }

    /**
     * Subscribes the App to Engine events
     * @private
     */
    _bindEngineEvents() {
        this.engine.on('object:added', () => this._refreshUI());
        this.engine.on('object:removed', () => this._refreshUI());
        this.engine.on('object:modified', () => this._refreshUI());
        this.engine.on('object:selected', () => this._refreshUI());
        this.engine.on('object:deselected', () => this._refreshUI());
    }

    /**
     * Binds toolbar buttons to engine actions
     * @private
     */
    _bindToolbarEvents() {
        const btnRect = document.getElementById('btn-add-rect');
        const btnText = document.getElementById('btn-add-text');

        if (btnRect) {
            btnRect.onclick = () => this.engine.addRect();
        }
        if (btnText) {
            btnText.onclick = () => this.engine.addText();
        }
    }

    /**
     * Centralized handler for UI interactions (The Mediator Pattern)
     * @param {string} action
     * @param {string} targetId
     */
    handleUIAction(action, targetId) {
        const canvas = this.engine.getCanvas();
        const obj = canvas.getObjects().find(o => o.get('streamlyId') === targetId);

        if (!obj) {
            console.warn(`App: Objeto ${targetId} não encontrado para ação ${action}`);
            return;
        }

        switch (action) {
            case 'toggleVisibility':
                this.engine.toggleVisibility(obj);
                break;
            case 'moveUp':
                this.engine.moveUp(obj);
                break;
            case 'moveDown':
                this.engine.moveDown(obj);
                break;
            default:
                console.error(`App: Ação ${action} desconhecida.`);
        }

        this._refreshUI();
    }

    /**
     * Synchronizes the UI with the current Canvas state
     * @private
     */
    _refreshUI() {
        const layers = this.engine.getLayers();
        this.layersManager.render(layers);
    }
}

// Iniciar a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.streamlyApp = new App();
    window.streamlyApp.init();
});

