class StreamlyEngine {
    constructor(canvasId) {
        this.canvasElement = document.getElementById(canvasId);
        this.canvas = null;
    }

    init(width = 800, height = 450) {
        this.canvas = new fabric.Canvas(this.canvasElement, {
            width: width,
            height: height,
            backgroundColor: '#ffffff'
        });
        console.log("Engine: Canvas inicializado.");
    }

    addRect(options = {}) {
        const rect = new fabric.Rect({
            left: 100,
            top: 100,
            fill: options.fill || '#7e57c2',
            width: 100,
            height: 100,
            ...options
        });
        rect.set('name', 'Retângulo ' + this.canvas.getObjects().length);
        this.canvas.add(rect);
        this.canvas.setActiveObject(rect);
    }

    addText(options = {}) {
        const text = new fabric.IText('Novo Texto', {
            left: 150,
            top: 150,
            fontSize: 40,
            fill: '#000000',
            fontFamily: 'Arial',
            ...options
        });
        text.set('name', 'Texto ' + this.canvas.getObjects().length);
        this.canvas.add(text);
        this.canvas.setActiveObject(text);
    }

    // --- MÉTODOS DE CAMADAS ---

    bringToFront(obj) {
        this.canvas.bringToFront(obj);
        this.canvas.renderAll();
    }

    sendToBack(obj) {
        this.canvas.sendToBack(obj);
        this.canvas.renderAll();
    }

    toggleVisibility(obj) {
        obj.set('visible', !obj.get('visible'));
        this.canvas.renderAll();
    }

    getCanvas() {
        return this.canvas;
    }
}
