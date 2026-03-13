USE handel;

CREATE TABLE lieferanten (
    lieferant_id    INT AUTO_INCREMENT PRIMARY KEY,
    firmenname      VARCHAR(100) NOT NULL,
    kontaktperson   VARCHAR(100),
    email           VARCHAR(100),
    telefon         VARCHAR(30),
    land            VARCHAR(50) DEFAULT 'Deutschland'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE artikel (
    artikel_id      INT AUTO_INCREMENT PRIMARY KEY,
    bezeichnung     VARCHAR(100) NOT NULL,
    kategorie       VARCHAR(50)  NOT NULL,
    einkaufspreis   DECIMAL(10,2) NOT NULL,
    verkaufspreis   DECIMAL(10,2) NOT NULL,
    lagerbestand    INT NOT NULL DEFAULT 0,
    lieferant_id    INT,
    erstellt_am     DATE NOT NULL DEFAULT (CURRENT_DATE),
    FOREIGN KEY (lieferant_id) REFERENCES lieferanten(lieferant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE kunden (
    kunden_id       INT AUTO_INCREMENT PRIMARY KEY,
    firmenname      VARCHAR(100),
    anrede          VARCHAR(10),
    vorname         VARCHAR(50) NOT NULL,
    nachname        VARCHAR(50) NOT NULL,
    strasse         VARCHAR(100),
    plz             VARCHAR(10),
    ort             VARCHAR(50),
    email           VARCHAR(100),
    telefon         VARCHAR(30),
    kundenseit      DATE NOT NULL DEFAULT (CURRENT_DATE)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE bestellungen (
    bestell_id      INT AUTO_INCREMENT PRIMARY KEY,
    kunden_id       INT NOT NULL,
    bestelldatum    DATE NOT NULL DEFAULT (CURRENT_DATE),
    status          VARCHAR(30) DEFAULT 'offen',
    gesamtbetrag    DECIMAL(10,2),
    FOREIGN KEY (kunden_id) REFERENCES kunden(kunden_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE bestellpositionen (
    position_id     INT AUTO_INCREMENT PRIMARY KEY,
    bestell_id      INT NOT NULL,
    artikel_id      INT NOT NULL,
    menge           INT NOT NULL DEFAULT 1,
    einzelpreis     DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (bestell_id) REFERENCES bestellungen(bestell_id),
    FOREIGN KEY (artikel_id) REFERENCES artikel(artikel_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE _loesungen (
    aufgabe_id        VARCHAR(50) PRIMARY KEY,
    beschreibung      VARCHAR(200),
    loesung_sql       TEXT NOT NULL,
    erwartete_spalten TEXT,
    erwartete_zeilen  INT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
