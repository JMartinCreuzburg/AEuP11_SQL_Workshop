USE rfidv5;

CREATE TABLE IF NOT EXISTS _loesungen (
    aufgabe_id        VARCHAR(50) PRIMARY KEY,
    beschreibung      VARCHAR(200),
    loesung_sql       TEXT NOT NULL,
    erwartete_spalten TEXT,
    erwartete_zeilen  INT
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO _loesungen (aufgabe_id, beschreibung, loesung_sql, erwartete_spalten, erwartete_zeilen) VALUES
('02-select-all', 'Alle Reader anzeigen', 'SELECT * FROM tblReader;', '["ReaderID","Bezeichnung"]', 4),
('03-select-columns', 'Chip-Uebersicht: ID und Seriennummer', 'SELECT ChipsID, ChipSerienNr FROM tblChips;', '["ChipsID","ChipSerienNr"]', 7),
('04-where-basic', 'Genehmigte Zutritte filtern', 'SELECT * FROM tblZutrittsversuche WHERE Ergebnis = ''Zutritt gestattet'';', '["ZutrittsversuchID","Zeitstempel","tblChips_ChipsID","tblReader_ReaderID","Ergebnis","DB_User"]', 44),
('05-where-operators', 'Zutritte nach November 2017', 'SELECT * FROM tblZutrittsversuche WHERE Zeitstempel > ''2017-11-01'';', '["ZutrittsversuchID","Zeitstempel","tblChips_ChipsID","tblReader_ReaderID","Ergebnis","DB_User"]', 24),
('06-where-and-or', 'Zutritte von Chip 5 am Reader 4', 'SELECT * FROM tblZutrittsversuche WHERE tblChips_ChipsID = 5 AND tblReader_ReaderID = 4;', '["ZutrittsversuchID","Zeitstempel","tblChips_ChipsID","tblReader_ReaderID","Ergebnis","DB_User"]', 10),
('07-order-by', 'Zutritte chronologisch sortiert', 'SELECT * FROM tblZutrittsversuche ORDER BY Zeitstempel DESC;', '["ZutrittsversuchID","Zeitstempel","tblChips_ChipsID","tblReader_ReaderID","Ergebnis","DB_User"]', 84),
('08-like', 'Chips mit Serienmuster 0110', 'SELECT * FROM tblChips WHERE ChipSerienNr LIKE ''0110%'';', '["ChipsID","ChipSerienNr","tblBenutzer_BenutzerID"]', 6),
('09-aggregate', 'Anzahl Zutrittsversuche zaehlen', 'SELECT COUNT(*) AS Anzahl FROM tblZutrittsversuche;', '["Anzahl"]', 1),
('10-group-by', 'Zutritte pro Ergebnis zaehlen', 'SELECT Ergebnis, COUNT(*) AS Anzahl FROM tblZutrittsversuche GROUP BY Ergebnis;', '["Ergebnis","Anzahl"]', 2),
('11-having', 'Reader mit mehr als 20 Zutrittsversuchen', 'SELECT tblReader_ReaderID, COUNT(*) AS Anzahl FROM tblZutrittsversuche GROUP BY tblReader_ReaderID HAVING COUNT(*) > 20;', '["tblReader_ReaderID","Anzahl"]', 2),
('12-subselect', 'Chips mit mehr Versuchen als Chip 4', 'SELECT tblChips_ChipsID, COUNT(*) AS Anzahl FROM tblZutrittsversuche GROUP BY tblChips_ChipsID HAVING COUNT(*) > (SELECT COUNT(*) FROM tblZutrittsversuche WHERE tblChips_ChipsID = 4);', '["tblChips_ChipsID","Anzahl"]', 2),
('13-inner-join', 'Chips mit Benutzernamen', 'SELECT c.ChipSerienNr, b.Nachname FROM tblChips c INNER JOIN tblBenutzer b ON c.tblBenutzer_BenutzerID = b.BenutzerID;', '["ChipSerienNr","Nachname"]', 7),
('14-multi-join', 'Vollstaendiges Zutrittsprotokoll', 'SELECT b.Nachname, r.Bezeichnung, z.Zeitstempel, z.Ergebnis FROM tblZutrittsversuche z JOIN tblChips c ON z.tblChips_ChipsID = c.ChipsID JOIN tblBenutzer b ON c.tblBenutzer_BenutzerID = b.BenutzerID JOIN tblReader r ON z.tblReader_ReaderID = r.ReaderID ORDER BY z.Zeitstempel;', '["Nachname","Bezeichnung","Zeitstempel","Ergebnis"]', 84),
('15a-zutritte-pro-benutzer', 'Zutritte pro Benutzer', 'SELECT b.Nachname, COUNT(*) AS Anzahl FROM tblZutrittsversuche z JOIN tblChips c ON z.tblChips_ChipsID = c.ChipsID JOIN tblBenutzer b ON c.tblBenutzer_BenutzerID = b.BenutzerID GROUP BY b.Nachname ORDER BY Anzahl DESC;', '["Nachname","Anzahl"]', 5),
('15b-meistgenutzter-reader', 'Meistgenutzter Reader', 'SELECT r.Bezeichnung, COUNT(*) AS Anzahl FROM tblZutrittsversuche z JOIN tblReader r ON z.tblReader_ReaderID = r.ReaderID GROUP BY r.Bezeichnung ORDER BY Anzahl DESC;', '["Bezeichnung","Anzahl"]', 4),
('15c-abgelehnte-zutritte', 'Abgelehnte Zutritte mit Details', 'SELECT b.Nachname, r.Bezeichnung, z.Zeitstempel FROM tblZutrittsversuche z JOIN tblChips c ON z.tblChips_ChipsID = c.ChipsID JOIN tblBenutzer b ON c.tblBenutzer_BenutzerID = b.BenutzerID JOIN tblReader r ON z.tblReader_ReaderID = r.ReaderID WHERE z.Ergebnis = ''Zutritt abgelehnt'' ORDER BY z.Zeitstempel;', '["Nachname","Bezeichnung","Zeitstempel"]', 40);
