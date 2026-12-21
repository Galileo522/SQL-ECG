-- Base « ordinateurs » : annales, ECRICOME 2024. Données inventées pour s'entraîner.
-- La colonne duree_vie, ajoutée en cours d'énoncé dans le sujet, est déjà présente et vaut -1 partout.

CREATE TABLE ordinateur (
  id                INTEGER PRIMARY KEY,
  annee_fabrication INTEGER,
  adresse_ip        INTEGER,
  annee_panne       INTEGER,
  duree_vie         INTEGER
);

INSERT INTO ordinateur VALUES
  (1,  2000, 19216801, 2004, -1), (2,  2003, 19216802, 2004, -1), (3,  2005, 19216803, 2011, -1),
  (4,  2008, 19216804, 2009, -1), (5,  2010, 19216805, 2018, -1), (6,  2012, 19216806, 2015, -1),
  (7,  2014, 19216807, 2015, -1), (8,  2016, 19216808, -1,   -1), (9,  2017, 19216809, 2022, -1),
  (10, 2019, 19216810, 2021, -1), (11, 2020, 19216811, -1,   -1), (12, 2021, 19216812, 2022, -1),
  (13, 2022, 19216813, -1,   -1), (14, 2023, 19216814, -1,   -1);
