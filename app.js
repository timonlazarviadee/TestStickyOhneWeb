const status = document.getElementById('status');

async function start() {
  if (typeof BpmnJS === 'undefined') {
    throw new Error('bpmn-js konnte nicht geladen werden. Internetverbindung prüfen.');
  }

  const response = await fetch('diagram.bpmn');
  if (!response.ok) {
    throw new Error(`Diagramm konnte nicht geladen werden (HTTP ${response.status}).`);
  }

  const modeler = new BpmnJS({ container: '#canvas' });
  const { warnings } = await modeler.importXML(await response.text());
  if (warnings.length) {
    console.warn('Hinweise beim Import:', warnings);
  }

  const canvas = modeler.get('canvas');
  canvas.zoom(1);
  document.getElementById('left').addEventListener('click', () => canvas.scroll({ dx: 300, dy: 0 }));
  document.getElementById('right').addEventListener('click', () => canvas.scroll({ dx: -300, dy: 0 }));
  status.textContent = 'Diagramm geladen. Die Pool- und Lane-Beschriftungen scrollen mit.';
}

start().catch((error) => {
  console.error(error);
  status.textContent = `Fehler: ${error.message}`;
});
