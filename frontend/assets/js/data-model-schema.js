/**
 * Central schema definition for all database tables.
 * Single source of truth — slides reference tables by name.
 */
window.DATA_MODEL_SCHEMA = {
    tblBenutzer: {
        name: 'tblBenutzer',
        columns: [
            { name: 'BenutzerID',  type: 'INT',         pk: true  },
            { name: 'Nachname',    type: 'VARCHAR(45)',  pk: false }
        ]
    },
    tblChips: {
        name: 'tblChips',
        columns: [
            { name: 'ChipsID',                 type: 'INT',         pk: true  },
            { name: 'ChipSerienNr',            type: 'VARCHAR(14)', pk: false },
            { name: 'tblBenutzer_BenutzerID',  type: 'INT',         pk: false, fk: true }
        ]
    },
    tblZutrittsversuche: {
        name: 'tblZutrittsversuche',
        columns: [
            { name: 'ZutrittsversuchID', type: 'INT',         pk: true  },
            { name: 'Zeitstempel',       type: 'TIMESTAMP',   pk: false },
            { name: 'tblChips_ChipsID',  type: 'INT',         pk: false, fk: true },
            //{ name: 'tblReader_ReaderID',type: 'INT',         pk: false, fk: true },
            { name: 'Ergebnis',          type: 'VARCHAR(50)', pk: false },
            { name: 'DB_User',           type: 'VARCHAR(50)', pk: false }
        ]
    },
    tblReader: {
        name: 'tblReader',
        columns: [
            { name: 'ReaderID',    type: 'INT',         pk: true  },
            { name: 'Bezeichnung', type: 'VARCHAR(50)', pk: false }
        ]
    },
    tblBerechtigung: {
        name: 'tblBerechtigung',
        columns: [
            { name: 'tblChips_ChipsID',  type: 'INT', pk: true, fk: true },
            { name: 'tblReader_ReaderID', type: 'INT', pk: true, fk: true }
        ]
    }
};
