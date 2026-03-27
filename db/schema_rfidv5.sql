use rfidv5;

REATE TABLE IF NOT EXISTS `tblBenutzer` (
  `BenutzerID` int(11) NOT NULL AUTO_INCREMENT,
  `Nachname` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`BenutzerID`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=11 ;

CREATE TABLE IF NOT EXISTS `tblBerechtigung` (
  `tblChips_ChipsID` int(11) NOT NULL,
  `tblReader_ReaderID` int(11) NOT NULL,
  PRIMARY KEY (`tblChips_ChipsID`, `tblReader_ReaderID` ),
  KEY `fk_tblBerechtigung_ChipsID` (`tblChips_ChipsID`),
  KEY `fk_tblBerechtigung_tblReaderID` (`tblReader_ReaderID`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=11 ;

CREATE TABLE IF NOT EXISTS `tblChips` (
  `ChipsID` int(11) NOT NULL AUTO_INCREMENT,
  `ChipSerienNr` varchar(14) DEFAULT NULL,
  `tblBenutzer_BenutzerID` int(11) DEFAULT NULL,
  PRIMARY KEY (`ChipsID`),
  KEY `fk_tblChips_tblBenutzer_BenutzerID` (`tblBenutzer_BenutzerID`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=16 ;

CREATE TABLE IF NOT EXISTS `tblReader` (
  `ReaderID` int(11) NOT NULL AUTO_INCREMENT,
  `Bezeichnung` varchar(30) DEFAULT NULL,
  PRIMARY KEY (`ReaderID`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=3 ;

CREATE TABLE IF NOT EXISTS `tblZutrittsversuche` (
  `ZutrittsversuchID` int(11) NOT NULL AUTO_INCREMENT,
  `Zeitstempel` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `tblChips_ChipsID` int(11) DEFAULT NULL,
  `tblReader_ReaderID` int(11) DEFAULT NULL,
  `Ergebnis` varchar(45) DEFAULT NULL,
  `DB_User` varchar(45) DEFAULT NULL, 
  PRIMARY KEY (`ZutrittsversuchID`),
  KEY `fk_tblZutrittsversuche_tblChips_ChipsID` (`tblChips_ChipsID`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=2359 ;

--
-- Constraints der Tabelle `tblBerechtigung`
--
ALTER TABLE `tblBerechtigung`
  ADD CONSTRAINT `fk_tblBerechtigung_ChipsID` FOREIGN KEY (`tblChips_ChipsID`) REFERENCES `tblChips` (`ChipsID`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_tblBerechtigung_tblReaderID` FOREIGN KEY (`tblReader_ReaderID`) REFERENCES `tblReader` (`ReaderID`) ON DELETE NO ACTION ON UPDATE NO ACTION;
  
--
-- Constraints der Tabelle `tblChips`
--
ALTER TABLE `tblChips`
  ADD CONSTRAINT `fk_tblChips_tblBenutzer_BenutzerID` FOREIGN KEY (`tblBenutzer_BenutzerID`) REFERENCES `tblBenutzer` (`BenutzerID`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints der Tabelle `tblZutrittsversuche`
--
ALTER TABLE `tblZutrittsversuche`
  ADD CONSTRAINT `fk_tblZutrittsversuche_tblChips_ChipsID` FOREIGN KEY (`tblChips_ChipsID`) REFERENCES `tblChips` (`ChipsID`) ON DELETE SET NULL ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_tblZutrittsversuche_tblReaderID` FOREIGN KEY (`tblReader_ReaderID`) REFERENCES `tblReader` (`ReaderID`) ON DELETE NO ACTION ON UPDATE NO ACTION;
  