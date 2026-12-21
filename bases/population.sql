-- Base « population » : annales, ECRICOME 2025. Personnes, codes et effectifs inventés pour s'entraîner.

CREATE TABLE departement (
  d_numero     INTEGER PRIMARY KEY,
  d_nom        TEXT,
  d_population INTEGER
);

CREATE TABLE profession (
  p_pcs       INTEGER PRIMARY KEY,
  p_categorie INTEGER,
  p_intitule  TEXT
);

CREATE TABLE individu (
  i_nom             TEXT,
  i_prenom          TEXT,
  i_departement     INTEGER REFERENCES departement(d_numero),
  i_insee           INTEGER PRIMARY KEY,
  i_code_profession INTEGER REFERENCES profession(p_pcs)
);

INSERT INTO departement VALUES
  (28, 'Eure-et-Loir', 430000), (33, 'Gironde', 1700000), (69, 'Rhône', 1900000), (91, 'Essonne', 1300000);

INSERT INTO profession VALUES
  (101, 1, 'Agriculteur'), (201, 2, 'Boulanger'), (301, 3, 'Professeur'),
  (401, 4, 'Infirmier'), (501, 5, 'Secrétaire'), (601, 6, 'Conducteur');

INSERT INTO individu VALUES
  ('Morel',  'Alice',  28, 1001, 401), ('Garnier', 'Hugo',  28, 1002, 101),
  ('Diallo', 'Awa',    28, 1003, 401), ('Lopez',   'Marc',  33, 1004, 201),
  ('Petit',  'Jeanne', 69, 1005, 301), ('Nguyen',  'Linh',  91, 1006, 301),
  ('Roche',  'Emma',   28, 1007, 501), ('Benali',  'Karim', 69, 1008, 601),
  ('Faure',  'Louis',  28, 1009, 101), ('Marchand','Zoé',   91, 1010, 501);
