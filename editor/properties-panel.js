class PropertiesPanel {
    constructor(containerId, engine) {
        this.container = document.getElementById(containerId);
        this.engine = engine;
        this.canvas = engine.getCanvas();

        this.initListeners();
    }

    initListeners() {
        // Quando um objeto for selecionado ou modificado
        this.canvas.on('selection:created', (e) => this.showControls(e.selected[0]));
        this.canvas.on('selection:updated', (e) => this.showControls(e.selected[0]));
        this.canvas.on('selection:cleared', () => this.clearControls());
        
        // Quando o usuário mudar algo no input, aplica no canvas
        this.container.addEventListener('input', (e) => this.handleInput(e));
    }

    clearControls() {
        this.container.innerHTML = '<p>Selecione um objeto</p>';
    }

    showControls(obj) {
        this.container.innerHTML = ''; // Limpa o painel

        // 1. Controle de Cor (Comum para quase tudo)
        this.createControl('Cor', 'color', obj.fill, (val) => {
            obj.set('fill', val);
            this.canvas.renderAll();
        });

        // 2. Controle de Opacidade
        const opacityVal = (obj.opacity * 100).toFixed(0);
        this.createControl('Opacidade', 'range', opacityVal, (val) => {
            obj.set('opacity', val / 100);
            this.canvas.renderAll();
        }, { min: 0, max: 100 });

        // 3. Controles Específicos
        if (obj.type === 'i-text') {
            // Controle de Tamanho de Fonte
            this.createControl('Fonte', 'number', obj.fontSize, (val) => {
                obj.set('fontSize', parseInt(val));
                this.canvas.renderAll();
            }, { min: 10, max: 200 });
        }
    }

    createControl(label, type, value, onChange, extra = {}) {
        const div = document.createElement('div');
        div.className = 'control-group';
        
        const lbl = document.createElement('label');
        lbl.innerText = label;
        lbl.style.display = 'block';
        lbl.style.fontSize = '12px';
        lbl.style.marginTop = '10px';

        const input = document.createElement('input');
        input.type = type;
        input.value = value;
        
        // Aplicar atributos extras (min, max)
        if (extra.min !== undefined) input.min = extra.min;
        if (extra.max !== undefined) input.max = extra.max;

        // Guardar referência para o evento de input
        input.dataset.prop = label; 

        // O evento de mudança é tratado no handleInput para ser mais eficiente
        input.addEventListener('change', (e) => onChange(e.target.value));

        div.appendChild(lbl);
        div.appendChild(input);
        this.container.appendChild(div);
    }

    handleInput(e) {
        // Esta parte é simplificada para o exemplo atual
        // Na prática, o onChange acima já trata o evento
    }
}
