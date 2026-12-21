-- ============================================================
--  Base « velos » — données d'exemple (fictives)
--  Un service de vélos en libre-service : stations, vélos,
--  abonnés et trajets (sujet type concours).
-- ============================================================

CREATE TABLE stations (
  id_station INTEGER PRIMARY KEY,
  nom        TEXT,
  quartier   TEXT,
  capacite   INTEGER   -- nombre de places
);

CREATE TABLE velos (
  id_velo   INTEGER PRIMARY KEY,
  modele    TEXT,
  electrique INTEGER,  -- 1 si le vélo est électrique, 0 sinon
  annee_mise_en_service INTEGER
);

CREATE TABLE abonnes (
  id_abonne       INTEGER PRIMARY KEY,
  nom             TEXT,
  prenom          TEXT,
  formule         TEXT,  -- 'annuel' ou 'mensuel'
  annee_naissance INTEGER
);

CREATE TABLE trajets (
  id_trajet   INTEGER PRIMARY KEY,
  id_velo     INTEGER,
  id_abonne   INTEGER,
  id_depart   INTEGER,  -- station de départ
  id_arrivee  INTEGER,  -- station d'arrivée
  date_trajet TEXT,     -- au format AAAA-MM-JJ
  duree       INTEGER,  -- en minutes
  FOREIGN KEY (id_velo)    REFERENCES velos(id_velo),
  FOREIGN KEY (id_abonne)  REFERENCES abonnes(id_abonne),
  FOREIGN KEY (id_depart)  REFERENCES stations(id_station),
  FOREIGN KEY (id_arrivee) REFERENCES stations(id_station)
);

INSERT INTO stations VALUES
  (1, 'Gare', 'Centre', 30),
  (2, 'Université', 'Campus', 25),
  (3, 'Marché', 'Centre', 20),
  (4, 'Parc des Sports', 'Nord', 15),
  (5, 'Hôpital', 'Est', 20),
  (6, 'Port', 'Sud', 25);

INSERT INTO velos VALUES
  (1, 'Urbain', 0, 2023),
  (2, 'Urbain', 0, 2022),
  (3, 'E-City', 1, 2024),
  (4, 'E-City', 1, 2021),
  (5, 'Urbain', 0, 2021),
  (6, 'Urbain', 0, 2025),
  (7, 'E-City', 1, 2021),
  (8, 'E-Trek', 1, 2023),
  (9, 'Urbain', 0, 2025),
  (10, 'E-Trek', 1, 2021);

INSERT INTO abonnes VALUES
  (1, 'Nguyen', 'Camille', 'annuel', 2005),
  (2, 'Perrin', 'Mathis', 'mensuel', 2004),
  (3, 'Colin', 'Sarah', 'annuel', 1998),
  (4, 'Faure', 'Enzo', 'mensuel', 2006),
  (5, 'André', 'Lou', 'annuel', 2003),
  (6, 'Mercier', 'Ilyes', 'mensuel', 2001),
  (7, 'Lemoine', 'Anaïs', 'annuel', 1995),
  (8, 'Gautier', 'Tom', 'mensuel', 2007);

INSERT INTO trajets VALUES
  (1, 9, 2, 1, 2, '2026-03-02', 33),
  (2, 7, 1, 2, 1, '2026-03-02', 41),
  (3, 7, 1, 5, 1, '2026-03-02', 20),
  (4, 10, 1, 5, 6, '2026-03-02', 31),
  (5, 1, 2, 1, 6, '2026-03-03', 14),
  (6, 5, 4, 2, 6, '2026-03-03', 13),
  (7, 10, 3, 5, 2, '2026-03-03', 12),
  (8, 10, 5, 6, 2, '2026-03-03', 29),
  (9, 2, 5, 6, 1, '2026-03-04', 42),
  (10, 1, 5, 2, 5, '2026-03-04', 40),
  (11, 7, 7, 3, 5, '2026-03-04', 43),
  (12, 8, 3, 3, 2, '2026-03-04', 17),
  (13, 4, 1, 5, 3, '2026-03-05', 39),
  (14, 8, 3, 6, 4, '2026-03-05', 24),
  (15, 10, 1, 1, 6, '2026-03-05', 32),
  (16, 3, 7, 3, 2, '2026-03-05', 37),
  (17, 7, 1, 6, 1, '2026-03-06', 41),
  (18, 10, 7, 3, 4, '2026-03-06', 28),
  (19, 10, 4, 5, 4, '2026-03-06', 10),
  (20, 2, 3, 4, 1, '2026-03-06', 9),
  (21, 5, 6, 5, 4, '2026-03-09', 24),
  (22, 7, 6, 3, 1, '2026-03-09', 35),
  (23, 6, 2, 5, 1, '2026-03-09', 37),
  (24, 1, 2, 3, 2, '2026-03-09', 21),
  (25, 7, 4, 4, 1, '2026-03-10', 16),
  (26, 8, 4, 5, 3, '2026-03-10', 14),
  (27, 7, 7, 5, 3, '2026-03-10', 32),
  (28, 6, 6, 4, 2, '2026-03-10', 15),
  (29, 2, 2, 2, 3, '2026-03-11', 48),
  (30, 4, 1, 4, 6, '2026-03-11', 17),
  (31, 5, 3, 1, 3, '2026-03-11', 32),
  (32, 9, 3, 5, 6, '2026-03-11', 26);
