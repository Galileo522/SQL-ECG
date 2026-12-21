-- Base « sinistres » : annales, emlyon 2025. Données inventées pour s'entraîner.

CREATE TABLE sinistres (
  id      INTEGER PRIMARY KEY,
  annee   INTEGER,
  mois    TEXT,
  montant INTEGER
);

INSERT INTO sinistres VALUES
  (7601, 2022, 'mars',      2300),
  (7602, 2022, 'juillet',   1250000),
  (7603, 2023, 'janvier',   870),
  (7604, 2023, 'juin',      15400),
  (7605, 2023, 'octobre',   2100000),
  (7606, 2024, 'février',   640),
  (7607, 2024, 'avril',     3900),
  (7608, 2024, 'avril',     1000000),
  (7609, 2024, 'août',      1780000),
  (7610, 2024, 'décembre',  5200),
  (7611, 2025, 'janvier',   910),
  (7612, 2025, 'mars',      47000);
