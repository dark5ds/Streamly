/**
 * LayersManager
 * Responsibility: UI Controller for the Layers Panel.
 * Pattern: UI Component.
 */
class LayersManager {
    constructor(containerId, mediator) {
        this.container = document.getElementById(containerId);
        this.mediator = mediator; // O app.js
    }

    /**
     * Re-renders the layers list based on current engine state
     * @param {Array} layers 
     */
    render(layers) {
        if (!this.container) return;
        
        this.container.innerHTML = ''; // Limpa a lista atual
        
        if (!layers || layers.length === 0) {
            this.container.innerHTML = '<p class="empty-msg" style="padding: 10px; color: #888; font-size: 0.9em;">Sem camadas</p>';
            return;
        }

        const list = document.createElement('ul');
        list.className = 'layers-list';
        list.style.listStyle = 'none';
        list.style.padding = '0';
        list.style.margin = '0';

        // Invertemos a ordem para que o objeto do topo do Canvas apareça no topo da lista
        [...layers].reverse().forEach(layer => {
            const li = document.createElement('li');
            li.className = `layer-item ${layer.visible ? '' : 'hidden'}`;
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.justifyContent = 'space-between';
            li.style.padding = '8px';
            li.style.borderBottom = '1px solid #eee';
            li.style.background = layer.visible ? '#fff' : '#f9f9f9';

            li.innerHTML = `
                <div class="layer-info" style="display: flex; flex-direction: column; overflow: hidden;">
                    <span class="layer-type" style="font-size: 0.7em; color: #888; text-transform: uppercase;">${layer.type}</span>
                    <span class="layer-name" style="font-size: 0.9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${layer.name}</span>
                </div>
                <div class="layer-actions" style="display: flex; gap: 5px;">
                    <button class="btn-visibility" title="Toggle Visibility" style="cursor: pointer; border: none; background: none;">
                        ${layer.visible ? '👁️' : '🚫'}
                    </button>
                    <button class="btn-up" title="Move Up" style="cursor: pointer; border: none; background: none;">▲</button>
                    <button class="btn-down" title="Move Down" style="cursor: pointer; border: none; background; background: none;">▼</button>
                </div>
            `;

            // Bind de eventos de UI para o Mediador
            li.querySelector('.btn-visibility').onclick = (e) => {
                e.stopPropagation();
                this.mediator.handleUIAction('toggleVisibility', layer.id);
            };
            li.querySelector('.btn-up').onclick = (e) => {
                e.stopPropagation();
                this.mediator.handleUIAction('moveUp', layer.id);
            };
            li.querySelector('.btn-down').onclick = (e) => {
                e.stopPropagation();
                this.mediator.handleUIAction('moveDown', layer.id);
            };

            list.appendChild(li);
        });

        this.container.appendChild(list);
    }
}

