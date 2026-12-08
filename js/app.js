document.addEventListener('DOMContentLoaded', () => {
    const engine = new StreamlyEngine('main-canvas');
    engine.init(800, 450);

    // Inicializa o Painel de Propriedades
    const propertiesPanel = new PropertiesPanel('controls', engine);
    
    // NOVO: Inicializa o Painel de Camadas
    const layersPanel = new LayersPanel('layers-list', engine);

    const btnAddRect = document.getElementById('btn-add-rect');
    const btnAddText = document.getElementById('btn-add-text');
    const btnExport = document.getElementById('btn-export');

    btnAddRect.addEventListener('click', () => engine.addRect());
    btnAddText.addEventListener('click', () => engine.addText());

    btnExport.addEventListener('click', () => {
        const dataURL = engine.getCanvas().toDataURL({ format: 'png', quality: 1 });
        const link = document.createElement('a');
        link.download = 'meu-design-streamly.png';
        link.href = dataURL;
        link.click();
    });

    console.log("App: Motor, Interface e Camadas prontos!");
});
