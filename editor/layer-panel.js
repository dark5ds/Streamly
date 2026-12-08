class LayersPanel {
    constructor(containerId, engine) {
        this.container = document.getElementById(containerId);
        this.engine = engine;
        this.canvas = engine.getCanvas();

        this.initListeners();
        this.render();
    }

    initListeners() {
        // Quando algo for adicionado, removido ou modificado, atualizamos a lista
        this.canvas.on('object:added', () => this.render());
        this.canvas.on('object:removed', () => this.render());
        this.canvas.on('selection:created', () => this.render());
        this.canvas.on('selection:updated', () => this.render());
        this.canvas.on('selection:cleared', () => this.render());
    }

    render() {
        this.container.innerHTML = ''; // Limpa a lista
        
        // Pegamos os objetos do canvas. 
        // Invertemos (reverse) para que o objeto que está na frente apareça no topo da lista
        const objects = [...this.canvas.getObjects()].reverse();

        if (objects.length === 0) {
            this.container.innerHTML = '<p style="color: #777; font-size: 12px;">Nenhuma camada</p>';
            return;
        }

        objects.forEach((obj) => {
            const layerItem = document.createElement('div');
            layerItem.className = 'layer-item';
            if (this.canvas.getActiveObject() === obj) layerItem.classList.add('active');

            const name = obj.get('name') || 'Objeto';
            
            layerItem.innerHTML = `
                <span class="layer-name">${name}</span>
                <div class="layer-actions">
                    <button class="btn-layer-visibility" title="Visibilidade">${obj.visible ? '👁️' : '🕶️'}</button>
                    <button class="btn-layer-up" title="Subir">↑</button>
                    <button class="btn-layer-down" title="Descer">↓</button>
                </div>
            `;

            // Evento de clicar no nome para selecionar o objeto no canvas
            layerItem.querySelector('.layer-name').addEventListener('click', () => {
                this.canvas.setActiveObject(obj);
                this.canvas.renderAll();
            });

            // Botão Visibilidade
            layerItem.querySelector('.btn-layer-visibility').addEventListener('click', (e) => {
                e.stopPropagation();
                this.engine.toggleVisibility(obj);
                this.render();
            });

            // Botão Subir (Bring to front)
            layerItem.querySelector('.btn-layer-up').addEventListener('click', (e) => {
                e.stopPropagation();
                this.engine.bringToFront(obj);
                this.render();
            });

            // Botão Descer (Send to back)
            layerItem.querySelector('.btn-layer-down').addEventListener('click', (e) => {
                e.stopPropagation();
                this.engine.sendToBack(obj);
                this.render();
            });

            this.container.appendChild(layerItem);
        });
    }
}
