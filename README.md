# Heimburg erzählt

Digitales Erinnerungsarchiv und öffentliche Online-Chronik der Ortschronisten Heimburg.

## Öffentliche Seiten

- **Öffentliche Online-Chronik und Bürgerformulare:** https://appfabrik.github.io/Heimburg-erzaehlt/chronik.html
- **Öffentliche Projekt-Startseite:** https://appfabrik.github.io/Heimburg-erzaehlt/
- **Ortsheimat-Homepage:** https://heimburg.jimdofree.com/

Die öffentliche Chronik enthält veröffentlichte Beiträge, das gemeinsame Formular „Heimburgs Chronik mitgestalten“ und ein separates Kontaktformular. Bürger benötigen dafür keinen Zugang zum internen Portal.

## Interne Zugänge

- **Anmeldung:** https://appfabrik.github.io/Heimburg-erzaehlt/auth.html
- **Administration:** https://appfabrik.github.io/Heimburg-erzaehlt/admin.html
- **Chronisten-Arbeitsbereich:** https://appfabrik.github.io/Heimburg-erzaehlt/chronisten.html

Die internen Bereiche sind durch Supabase Auth und rollenbasierte Datenbankregeln geschützt. Konten werden durch die Administration verwaltet. Die Anmeldung allein gewährt keine zusätzlichen Rechte.

## Einreichungen

Das öffentliche Mitgestaltungsformular nimmt eine gemeinsame Einsendung aus Texten, Erinnerungen, Fotos und PDF-Dokumenten entgegen.

- Maximal 10 Dateien je Einsendung
- JPG, PNG, WEBP und PDF
- Maximal 25 MB je Datei, 100 MB insgesamt
- Bilder und Dokumente liegen im privaten Speicherbereich heimburg-private.
- Kontaktanfragen werden zentral als Vorgänge gespeichert und nicht per E-Mail an einzelne Chronisten verteilt.
- Die Weitergabe von Kontaktdaten an zuständige Chronisten erfolgt nur nach Einwilligung und administrativer Freigabe.
- Eine Veröffentlichung wird nicht automatisch ausgelöst. Die entsprechenden Freigaben werden separat erfasst und redaktionell geprüft.

## Einbindung auf der Ortsheimat-Homepage

Die öffentliche Chronik ist die Bürgeroberfläche. Nur diese Seite soll auf der Ortsheimat-Homepage verlinkt oder – sofern der verwendete Jimdo-Tarif und Editor HTML-Einbettungen zulassen – eingebettet werden.

Eine responsive Einbettung ist in JIMDO-EINBINDUNG.md dokumentiert. Wenn Jimdo den iframe blockiert, stattdessen einen gut sichtbaren Link „Heimburgs Online-Chronik“ verwenden.

## Technische Hinweise

- Hosting der Weboberfläche: GitHub Pages
- Quellcode: https://github.com/AppFabrik/Heimburg-erzaehlt
- Backend: Supabase, Region Zentral-EU (Frankfurt)
- Öffentliche Feed-Funktion: public-chronicle-feed; liefert nur freigegebene und veröffentlichte Beiträge.
- Einreichungsfunktion: submit-entry; prüft Eingaben, Einwilligungen und Rate-Limit und speichert Vorgänge.
- Der Bucket heimburg-private bleibt privat. Keine Service-Role-Schlüssel oder geheimen Zugangsdaten in HTML-Dateien oder im Repository ablegen.

## Geplante Praxistests (bewusst noch offen)

Diese Prüfungen werden vor dem produktiven Einsatz mit echten Bürgerdaten durchgeführt:

1. Testbeitrag mit Text und ohne Datei.
2. Testbeitrag mit mehreren Bildern und mindestens einer PDF-Datei.
3. Kontaktanfrage einschließlich Einwilligung.
4. Kontrolle der Vorgangsnummer und Datensätze im Administratorbereich.
5. Prüfung der Zuweisung und Bearbeitung im Chronistenbereich.
6. Prüfung der Kontaktfreigabe und des vertraulichen Zugriffs.
7. Redaktionelle Freigabe eines Testartikels und Anzeige in der öffentlichen Chronik.
8. Prüfung auf Smartphone und Desktop.
9. Einbindung oder Verlinkung auf der Jimdo-Ortsheimat-Homepage.

Bis diese Tests durchgeführt wurden, keine echten personenbezogenen oder urheberrechtlich geschützten Inhalte zu Testzwecken verwenden.

## Pflege

- Änderungen immer zuerst im Repository vornehmen und anschließend die veröffentlichten Seiten kontrollieren.
- Datenbank- und Funktionsänderungen nur mit passender Migration bzw. kontrolliertem Deployment durchführen.
- Private Storage-Buckets und Row-Level-Security nicht öffentlich schalten, um Darstellungsprobleme zu umgehen.
- Bei Änderungen an Formularfeldern stets Frontend, Edge Function, Datenbank und beide internen Dashboards gemeinsam prüfen.