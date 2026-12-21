-- Base « voitures » : annales, ECRICOME sujet zéro n° 2 (2023). Marques, modèles et prix inventés.

CREATE TABLE vehicule (
  id_vehicule INTEGER PRIMARY KEY,
  marque      TEXT,
  modele      TEXT,
  prix_neuf   INTEGER
);

CREATE TABLE annonce (
  id_annonce    INTEGER PRIMARY KEY,
  id_vehicule   INTEGER REFERENCES vehicule(id_vehicule),
  annee         INTEGER,
  km            INTEGER,
  prix_occasion INTEGER
);

INSERT INTO vehicule VALUES
  (1, 'Dubreuil Motors', 'Comète', 18000), (2, 'Dubreuil Motors', 'Mistral', 26500),
  (3, 'Valmont',         'Iris',   15500), (4, 'Valmont',         'Orion',   32000),
  (5, 'Dubreuil Motors', 'Zéphyr', 21000);

INSERT INTO annonce VALUES
  (1, 1, 2018, 64000, 9800),  (2, 1, 2022, 12000, 18900), (3, 2, 2019, 71000, 14200),
  (4, 3, 2016, 98000, 5400),  (5, 4, 2021, 33000, 24900), (6, 5, 2020, 45000, 13600),
  (7, 3, 2023, 4000,  16200), (8, 2, 2015, 130000, 7900);
