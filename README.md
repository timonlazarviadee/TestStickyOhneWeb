# BPMN Modeler ohne Bundler

Ein kleines Browser-Beispiel mit bpmn-js 18.31.1 und einem lokalen BPMN-Diagramm. Es verwendet weder Webpack noch einen anderen Bundler. Das Sticky-Lane-Labels-Add-on ist **nicht** eingebunden und kann später von Hand ergänzt werden.

## Start

Voraussetzungen: Node.js, pnpm und eine Internetverbindung. Der Browser lädt den fertigen bpmn-js-Modeler und seine Stylesheets von unpkg; pnpm installiert nur den lokalen Webserver.

```powershell
pnpm install
pnpm start
```

Öffne anschließend <http://localhost:8080>. Die Dateien nicht direkt über `file://` öffnen, da das Diagramm per `fetch` geladen wird.

## Ausprobieren

Das Diagramm enthält einen breiten Pool mit drei Lanes. Mit **Nach rechts** und **Nach links** lässt sich der sichtbare Ausschnitt horizontal verschieben. Ohne Add-on wandern die Pool- und Lane-Beschriftungen dabei aus dem sichtbaren Bereich. Über die Palette links können BPMN-Elemente hinzugefügt und im Diagramm bearbeitet werden; Änderungen werden nicht gespeichert.

Zum Beenden des Servers im Terminal `Strg+C` drücken. Falls das Diagramm nicht erscheint, die Meldung auf der Seite und die Browser-Konsole prüfen.
