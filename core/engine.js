/**
 * Streamly Engine
 * Responsibility: Low-level Canvas manipulation using Fabric.js.
 * Pattern: Agnostic Drawing Engine.
 */
class StreamlyEngine {
    constructor(canvasId) {
        this.canvasElement = document.getElementById(canvasId);
        this.canvas = null;
        this.eventListeners = {}; // Para implementar um sistema simples de eventos
    }

    /**
     * Permite que o App se inscreva em eventos do motor
     * @param {string} event
     * @param {function} callback
     */
    on(event, callback) {
        if (!this.eventListeners[event]) {
            this.eventListeners[event] = [];
        }
        this.eventListeners[event].push(callback);
    }

    /**
     * Initializes the Fabric.js canvas
     * @param {number} width
     * @param {number} height
     */
    init(width = 800, height = 450) {
        if (!this.canvasElement) {
            throw new Error("Canvas element not found");
        }

        this.canvas = new fabric.Canvas(this.canvasElement, {
            width: width,
            height: height,
            backgroundColor: '#ffffff',
            preserveObjectStacking: true // Importante para gestão de camadas
        });

        this._setupEventListeners();
        console.log("Engine: Canvas inicializado.");
    }
    /**
     * Internally listens to Fabric.js events to notify the Orchestrator (app.js)
     * @private
     */
    _setupEventListeners() {
        this.canvas.on({
            'object:added': (e) => this._notify('object:added', e.target),
            'object:removed': (e) => this._notify('object:removed', e.target),
            'object:modified': (e) => this._notify('object:modified', e.target),
            'object:moving': (e) => this._notify('object:modified', e.target),
            'selection:created': (e) => this._notify('object:selected', e.target),
            'selection:updated': (e) => this._notify('object:selected', e.target),
            'selection:cleared': () => this._notify('object:deselected'),
        });
    }

    /**
     * Notifica os ouvintes de eventos
     * @private
     */
    _notify(eventName, data) {
        if (this.eventListeners[eventName]) {
            this.eventListeners[eventName].forEach(callback => callback(data));
        }
    }

    // --- FACTORY METHODS (Criação de Objetos) ---

    addRect(options = {}) {
        const id = crypto.randomUUID();
        const rect = new fabric.Rect({
            left: 100,
            top: 100,
            fill: options.fill || '#7e57c2',
            width: 100,
            height: 100,
            ...options
        });
        
        rect.set('streamlyId', id);
        rect.set('name', options.name || `Retângulo ${this.canvas.getObjects().length}`);
        
        this.canvas.add(rect);
        this.canvas.setActiveObject(rect);
        return rect;
    }

    addText(options = {}) {
        const id = crypto.randomUUID();
        const text = new fabric.IText('Novo Texto', {
            left: 150,
            top: 150,
            fontSize: 40,
            fill: options.fill || '#000000',
            fontFamily: 'Arial',
            ...options
        });
        
        text.set('streamlyId', id);
        text.set('name', options.name || `Texto ${this.canvas.getObjects().length}`);
        
        this.canvas.add(text);
        this.canvas.setActiveObject(text);
        return text;
    }

    // --- LAYER MANAGEMENT (Z-INDEX & VISIBILITY) ---

    getLayers() {
        return this.canvas.getObjects().map(obj => ({
            id: obj.get('streamlyId'),
            name: obj.get('name'),
            type: obj.type,
            visible: obj.get('visible'),
            zIndex: obj.getZIndex()
        }));
    }

    bringToFront(obj) {
        this.canvas.bringToFront(obj);
        this.canvas.renderAll();
    }

    sendToBack(obj) {
        this.canvas.sendToBack(obj);
        this.canvas.renderAll();
    }

    moveUp(obj) {
        this.canvas.bringObject(obj);
        this.canvas.renderAll();
    }

    moveDown(obj) {
        this.canvas.sendObject(obj);
        this.canvas.renderAll();
    }

    toggleVisibility(obj) {
        const isVisible = obj.get('visible');
        obj.set('visible', !isVisible);
        this.canvas.renderAll();
        return !isVisible;
    }

    getCanvas() {
        return this.canvas;
    }
}