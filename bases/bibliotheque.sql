-- ============================================================
--  Base « bibliotheque » — données d'exemple
--  Les livres et auteurs sont réels ; adhérents, exemplaires
--  et emprunts sont fictifs.
-- ============================================================

CREATE TABLE auteurs (
  id_auteur   INTEGER PRIMARY KEY,
  nom         TEXT,
  prenom      TEXT,
  nationalite TEXT
);

CREATE TABLE livres (
  id_livre       INTEGER PRIMARY KEY,
  titre          TEXT,
  id_auteur      INTEGER,
  annee_parution INTEGER,
  genre          TEXT,
  exemplaires    INTEGER,  -- nombre d'exemplaires possédés
  FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur)
);

CREATE TABLE adherents (
  id_adherent     INTEGER PRIMARY KEY,
  nom             TEXT,
  prenom          TEXT,
  annee_naissance INTEGER,
  ville           TEXT
);

CREATE TABLE emprunts (
  id_emprunt   INTEGER PRIMARY KEY,
  id_livre     INTEGER,
  id_adherent  INTEGER,
  date_emprunt TEXT,     -- au format AAAA-MM-JJ
  rendu        INTEGER,  -- 1 si le livre a été rendu, 0 sinon
  FOREIGN KEY (id_livre)    REFERENCES livres(id_livre),
  FOREIGN KEY (id_adherent) REFERENCES adherents(id_adherent)
);

INSERT INTO auteurs VALUES
  (1, 'Hugo',          'Victor',           'française'),
  (2, 'Zola',          'Émile',            'française'),
  (3, 'Camus',         'Albert',           'française'),
  (4, 'Austen',        'Jane',             'britannique'),
  (5, 'Orwell',        'George',           'britannique'),
  (6, 'García Márquez','Gabriel',          'colombienne'),
  (7, 'Ernaux',        'Annie',            'française'),
  (8, 'Adichie',       'Chimamanda Ngozi', 'nigériane');

INSERT INTO livres VALUES
  (1,  'Les Misérables',        1, 1862, 'roman',  3),
  (2,  'Notre-Dame de Paris',   1, 1831, 'roman',  2),
  (3,  'Les Contemplations',    1, 1856, 'poésie', 1),
  (4,  'Germinal',              2, 1885, 'roman',  4),
  (5,  'L''Assommoir',          2, 1877, 'roman',  2),
  (6,  'L''Étranger',           3, 1942, 'roman',  5),
  (7,  'La Peste',              3, 1947, 'roman',  3),
  (8,  'Le Mythe de Sisyphe',   3, 1942, 'essai',  1),
  (9,  'Orgueil et Préjugés',   4, 1813, 'roman',  2),
  (10, '1984',                  5, 1949, 'roman',  4),
  (11, 'La Ferme des animaux',  5, 1945, 'roman',  3),
  (12, 'Cent ans de solitude',  6, 1967, 'roman',  2),
  (13, 'Les Années',            7, 2008, 'récit',  2),
  (14, 'Americanah',            8, 2013, 'roman',  1);

INSERT INTO adherents VALUES
  (1,  'Garcia',    'Sofia', 2006, 'Massy'),
  (2,  'Roux',      'Théo',  2005, 'Palaiseau'),
  (3,  'Fournier',  'Lina',  2004, 'Massy'),
  (4,  'Girard',    'Noah',  2007, 'Orsay'),
  (5,  'Bonnet',    'Zoé',   2003, 'Palaiseau'),
  (6,  'Lambert',   'Malo',  2006, 'Massy'),
  (7,  'Fontaine',  'Alice', 2005, 'Orsay'),
  (8,  'Mercier',   'Yanis', 2004, 'Les Ulis'),
  (9,  'Blanc',     'Rose',  2007, 'Massy'),
  (10, 'Guérin',    'Sacha', 2002, 'Les Ulis'),
  (11, 'Chevalier', 'Nour',  2006, 'Orsay');

INSERT INTO emprunts VALUES
  (1,  6,  1,  '2025-09-08', 1),
  (2,  10, 2,  '2025-09-10', 1),
  (3,  4,  3,  '2025-09-15', 1),
  (4,  1,  1,  '2025-09-29', 1),
  (5,  7,  5,  '2025-10-02', 1),
  (6,  10, 4,  '2025-10-06', 1),
  (7,  12, 7,  '2025-10-13', 1),
  (8,  6,  6,  '2025-10-20', 1),
  (9,  2,  3,  '2025-10-27', 1),
  (10, 11, 8,  '2025-11-03', 1),
  (11, 9,  7,  '2025-11-05', 1),
  (12, 13, 5,  '2025-11-12', 1),
  (13, 6,  9,  '2025-11-17', 1),
  (14, 10, 1,  '2025-11-24', 1),
  (15, 5,  2,  '2025-12-01', 1),
  (16, 14, 3,  '2025-12-03', 0),
  (17, 7,  6,  '2025-12-08', 0),
  (18, 4,  10, '2025-12-10', 1),
  (19, 1,  5,  '2026-01-05', 0),
  (20, 6,  2,  '2026-01-07', 0),
  (21, 11, 4,  '2026-01-12', 0),
  (22, 12, 1,  '2026-01-14', 0),
  (23, 8,  7,  '2026-01-19', 0),
  (24, 10, 9,  '2026-01-21', 0);
