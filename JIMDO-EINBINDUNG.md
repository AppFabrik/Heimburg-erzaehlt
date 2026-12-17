# Einbindung von „Heimburg erzählt“ auf der Ortsheimat-Homepage

## Empfohlener Einstieg

Auf der bestehenden Homepage https://heimburg.jimdofree.com/ einen gut sichtbaren Menüpunkt oder eine Startseiten-Kachel anlegen:

**Heimburgs Online-Chronik**

„Entdecken Sie historische Fotos, Geschichten und Erinnerungen aus Heimburg – und helfen Sie mit, unsere Ortsgeschichte weiterzuschreiben.“

Zieladresse: https://appfabrik.github.io/Heimburg-erzaehlt/chronik.html

Das ist die zuverlässigste Variante und funktioniert auch dann, wenn Jimdo eingebettete Inhalte blockiert.

## Alternative: öffentliche Chronik einbetten

Nur verwenden, wenn der konkrete Jimdo-Editor einen HTML-/Widget-Bereich mit iframe-Unterstützung anbietet. Nicht den Administrator- oder Chronistenbereich einbetten.

```html
<div style="width:100%;max-width:1200px;margin:0 auto;">
  <iframe
    src="https://appfabrik.github.io/Heimburg-erzaehlt/chronik.html"
    title="Heimburgs Online-Chronik"
    loading="lazy"
    style="display:block;width:100%;height:1600px;border:0;border-radius:12px;background:#f5f1e7;"
    referrerpolicy="strict-origin-when-cross-origin">
  </iframe>
  <p style="text-align:center;margin:12px 0;">
    <a href="https://appfabrik.github.io/Heimburg-erzaehlt/chronik.html" target="_blank" rel="noopener">
      Online-Chronik in einem eigenen Fenster öffnen
    </a>
  </p>
</div>
```

Die Höhe von 1600 Pixeln ist ein Startwert. Falls Jimdo den Inhalt abschneidet oder eine doppelte Scrollleiste entsteht, die Höhe anpassen oder auf die Link-Variante wechseln. Eine automatische Anpassung der iframe-Höhe ist ohne zusätzliche technische Einbindung nicht garantiert.

## Vor Veröffentlichung prüfen

- Funktioniert der Menüpunkt auf Smartphone und Desktop?
- Wird die Chronik vollständig angezeigt?
- Sind die beiden Formulare erreichbar?
- Bleibt die Jimdo-Navigation sichtbar und verständlich?
- Wenn Jimdo den iframe-Code entfernt oder blockiert: stattdessen den direkten Link verwenden.

**Wichtig:** Die konkrete Jimdo-Einbindung ist noch nicht live vorgenommen. Dafür muss im Jimdo-Konto der tatsächlich verwendete Editor und der verfügbare HTML-/Widget-Bereich geprüft werden.