-- Base « compagnies » : annales, ECRICOME 2026. Données inventées pour s'entraîner.

CREATE TABLE compagnie (
  id  INTEGER PRIMARY KEY,
  nom TEXT
);

CREATE TABLE adherent (
  assure  INTEGER PRIMARY KEY,
  id_2025 INTEGER REFERENCES compagnie(id),
  id_2026 INTEGER REFERENCES compagnie(id)
);

CREATE TABLE avis (
  id          INTEGER PRIMARY KEY,
  usr         TEXT,
  compagnie   TEXT,
  note        INTEGER,
  commentaire TEXT
);

INSERT INTO compagnie VALUES
  (1, 'Alizé'), (2, 'Boréale'), (3, 'Cassiopée'), (4, 'Dune');

INSERT INTO adherent VALUES
  (101, 1, 1), (102, 1, 2), (103, 2, 2), (104, 3, 1), (105, 4, 4), (106, 2, 3),
  (107, 3, 3), (108, 4, 1), (109, 1, 1), (110, 2, 2), (111, 3, 4), (112, 1, 3);

INSERT INTO avis VALUES
  (1, 'lea75',   'Alizé',     4, 'Réponse rapide'),
  (2, 'momo',    'Alizé',     5, 'Très bien'),
  (3, 'jules_b', 'Boréale',   2, 'Trop d''attente au téléphone'),
  (4, 'nina',    'Cassiopée', 3, 'Correct'),
  (5, 'sam',     'Dune',      5, 'Rien à redire'),
  (6, 'ines',    'Boréale',   3, 'Moyen'),
  (7, 'theo',    'Cassiopée', 4, 'Bon rapport qualité-prix'),
  (8, 'zoe',     'Dune',      5, 'Parfait'),
  (9, 'paul',    'Alizé',     3, 'Un peu cher');
-- La table des moyennes par compagnie (utilisée à la dernière question).
CREATE TABLE moyenne (
  compagnie TEXT PRIMARY KEY,
  note      REAL
);
INSERT INTO moyenne
  SELECT compagnie, AVG(note) FROM avis GROUP BY compagnie;
