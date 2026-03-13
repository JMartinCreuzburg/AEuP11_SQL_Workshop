USE handel;

INSERT INTO _loesungen (aufgabe_id, beschreibung, loesung_sql, erwartete_spalten, erwartete_zeilen) VALUES
('02-select-all', 'Alle Lieferanten anzeigen', 'SELECT * FROM lieferanten;', '["lieferant_id","firmenname","kontaktperson","email","telefon","land"]', 3),
('03-select-columns', 'Preisliste: Bezeichnung und Verkaufspreis', 'SELECT bezeichnung, verkaufspreis FROM artikel;', '["bezeichnung","verkaufspreis"]', 8),
('04-where-basic', 'Elektronik-Artikel filtern', 'SELECT * FROM artikel WHERE kategorie = ''Elektronik'';', '["artikel_id","bezeichnung","kategorie","einkaufspreis","verkaufspreis","lagerbestand","lieferant_id","erstellt_am"]', 4),
('05-where-operators', 'Artikel mit Lagerbestand unter 50', 'SELECT bezeichnung, lagerbestand FROM artikel WHERE lagerbestand < 50;', '["bezeichnung","lagerbestand"]', 5),
('06-where-and-or', 'Guenstige Elektronik-Artikel', 'SELECT * FROM artikel WHERE kategorie = ''Elektronik'' AND verkaufspreis < 200;', '["artikel_id","bezeichnung","kategorie","einkaufspreis","verkaufspreis","lagerbestand","lieferant_id","erstellt_am"]', 2),
('07-order-by', 'Artikelliste nach Preis sortiert', 'SELECT bezeichnung, verkaufspreis FROM artikel ORDER BY verkaufspreis DESC;', '["bezeichnung","verkaufspreis"]', 8),
('08-like', 'Artikel mit Pro im Namen', 'SELECT * FROM artikel WHERE bezeichnung LIKE ''%Pro%'';', '["artikel_id","bezeichnung","kategorie","einkaufspreis","verkaufspreis","lagerbestand","lieferant_id","erstellt_am"]', 3),
('09-aggregate', 'Anzahl und Durchschnittspreis', 'SELECT COUNT(*) AS anzahl, AVG(verkaufspreis) AS durchschnittspreis FROM artikel;', '["anzahl","durchschnittspreis"]', 1),
('10-group-by', 'Artikel pro Kategorie', 'SELECT kategorie, COUNT(*) AS anzahl FROM artikel GROUP BY kategorie;', '["kategorie","anzahl"]', 3),
('11-having', 'Kategorien mit mehr als 2 Artikeln', 'SELECT kategorie, COUNT(*) AS anzahl FROM artikel GROUP BY kategorie HAVING COUNT(*) > 2;', '["kategorie","anzahl"]', 1),
('12-subselect', 'Artikel ueber Durchschnittspreis', 'SELECT bezeichnung, verkaufspreis FROM artikel WHERE verkaufspreis > (SELECT AVG(verkaufspreis) FROM artikel);', '["bezeichnung","verkaufspreis"]', 4),
('11-inner-join', 'Artikel mit Lieferant', 'SELECT a.bezeichnung, l.firmenname FROM artikel a INNER JOIN lieferanten l ON a.lieferant_id = l.lieferant_id;', '["bezeichnung","firmenname"]', 8),
('12-multi-join', 'Kunden-Artikel-Bestelluebersicht', 'SELECT k.firmenname, a.bezeichnung, bp.menge FROM kunden k JOIN bestellungen b ON k.kunden_id = b.kunden_id JOIN bestellpositionen bp ON b.bestell_id = bp.bestell_id JOIN artikel a ON bp.artikel_id = a.artikel_id;', '["firmenname","bezeichnung","menge"]', 17),
('13a-umsatz-pro-kunde', 'Umsatz pro Kunde', 'SELECT k.firmenname, SUM(b.gesamtbetrag) AS gesamtumsatz FROM kunden k JOIN bestellungen b ON k.kunden_id = b.kunden_id GROUP BY k.firmenname ORDER BY gesamtumsatz DESC;', '["firmenname","gesamtumsatz"]', 5),
('13b-meistverkauft', 'Meistverkaufter Artikel', 'SELECT a.bezeichnung, SUM(bp.menge) AS gesamtmenge FROM artikel a JOIN bestellpositionen bp ON a.artikel_id = bp.artikel_id GROUP BY a.bezeichnung ORDER BY gesamtmenge DESC;', '["bezeichnung","gesamtmenge"]', 7),
('13c-offene-bestellungen', 'Offene Bestellungen', 'SELECT k.vorname, k.nachname, b.bestelldatum, b.gesamtbetrag FROM kunden k JOIN bestellungen b ON k.kunden_id = b.kunden_id WHERE b.status = ''offen'' ORDER BY b.bestelldatum;', '["vorname","nachname","bestelldatum","gesamtbetrag"]', 5);
