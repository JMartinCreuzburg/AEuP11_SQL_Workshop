USE handel;

-- Lieferanten
INSERT INTO lieferanten (firmenname, kontaktperson, email, telefon, land) VALUES
('TechDistri GmbH', 'Klaus Weber', 'weber@techdistri.de', '089-12345678', 'Deutschland'),
('BueroWelt AG', 'Sabine Hartmann', 'hartmann@buerowelt.de', '0221-9876543', 'Deutschland'),
('MoebelPro KG', 'Thomas Richter', 'richter@moebelpro.de', '040-5551234', 'Deutschland');

-- Artikel
INSERT INTO artikel (bezeichnung, kategorie, einkaufspreis, verkaufspreis, lagerbestand, lieferant_id, erstellt_am) VALUES
('Laptop ProBook 450',      'Elektronik', 620.00,  899.99,  25, 1, '2025-01-15'),
('Monitor UltraWide 34"',   'Elektronik', 280.00,  449.99,  18, 1, '2025-02-01'),
('Tastatur MechPro',        'Elektronik',  45.00,   79.99,  50, 1, '2025-01-20'),
('Schreibtisch FlexDesk',   'Moebel',     320.00,  549.99,  12, 3, '2025-03-01'),
('Buerostuhl ErgoSit',      'Moebel',     280.00,  459.99,   8, 3, '2025-02-15'),
('Druckerpapier A4 500Bl',  'Buero',        2.80,    4.99, 200, 2, '2025-01-10'),
('Kugelschreiber 10er-Pack','Buero',        3.50,    6.99, 150, 2, '2025-01-10'),
('Webcam HD Pro',           'Elektronik',  38.00,   64.99,  35, 1, '2025-03-10');

-- Kunden
INSERT INTO kunden (firmenname, anrede, vorname, nachname, strasse, plz, ort, email, telefon, kundenseit) VALUES
('Mueller & Sohn GmbH',    'Herr',  'Peter',    'Mueller',    'Industriestr. 15',    '80333', 'Muenchen',   'mueller@muellersohn.de',    '089-1111111', '2024-06-01'),
(NULL,                       'Frau',  'Anna',     'Schmidt',    'Gartenweg 7',         '50667', 'Koeln',      'a.schmidt@email.de',        '0221-2222222', '2024-09-15'),
('Digital Solutions AG',     'Herr',  'Markus',   'Fischer',    'Technikpark 3',       '10115', 'Berlin',     'fischer@digitalsolutions.de','030-3333333', '2024-03-20'),
(NULL,                       'Frau',  'Lisa',     'Wagner',     'Blumenstr. 22',       '20095', 'Hamburg',    'l.wagner@email.de',         '040-4444444', '2025-01-05'),
('Stadtwerke Freiburg',     'Herr',  'Johannes', 'Becker',     'Rathausplatz 1',      '79098', 'Freiburg',   'becker@sw-freiburg.de',     '0761-5555555', '2024-11-10'),
(NULL,                       'Frau',  'Sophie',   'Hoffmann',   'Lindenallee 45',      '70173', 'Stuttgart',  's.hoffmann@email.de',       '0711-6666666', '2025-02-20');

-- Bestellungen
INSERT INTO bestellungen (kunden_id, bestelldatum, status, gesamtbetrag) VALUES
(1, '2025-10-05', 'geliefert',  1449.98),
(2, '2025-10-08', 'geliefert',   84.98),
(3, '2025-10-12', 'versendet',  2809.94),
(4, '2025-10-15', 'offen',       549.99),
(1, '2025-10-18', 'offen',       919.98),
(5, '2025-10-20', 'versendet',   524.98),
(3, '2025-10-22', 'offen',       449.99),
(6, '2025-10-25', 'offen',        11.98),
(2, '2025-11-01', 'storniert',   899.99),
(4, '2025-11-03', 'offen',       144.98);

-- Bestellpositionen
INSERT INTO bestellpositionen (bestell_id, artikel_id, menge, einzelpreis) VALUES
(1, 1, 1, 899.99),
(1, 3, 1,  79.99),
(1, 8, 1,  64.99),
(2, 3, 1,  79.99),
(2, 7, 1,   6.99),
(3, 1, 2, 899.99),
(3, 2, 1, 449.99),
(3, 3, 2,  79.99),
(4, 4, 1, 549.99),
(5, 5, 2, 459.99),
(6, 5, 1, 459.99),
(6, 8, 1,  64.99),
(7, 2, 1, 449.99),
(8, 7, 1,   6.99),
(8, 6, 1,   4.99),
(9, 1, 1, 899.99),
(10, 3, 1,  79.99),
(10, 8, 1,  64.99);
