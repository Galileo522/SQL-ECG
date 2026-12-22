-- ============================================================
--  Base « prepacrousty » — données d'exemple (fictives)
--  Le PrépaCrousty, une chaîne imaginaire de riz-poulet pané
--  fréquentée par des élèves de prépa.
-- ============================================================

CREATE TABLE restaurants (
  id_restaurant INTEGER PRIMARY KEY,
  ville         TEXT,
  places        INTEGER   -- nombre de places assises
);

CREATE TABLE plats (
  id_plat INTEGER PRIMARY KEY,
  nom     TEXT,
  sauce   TEXT,     -- 'blanche', 'curry', 'thaï' ou 'piment'
  piquant INTEGER,  -- de 0 (doux) à 5 (déraisonnable)
  prix    INTEGER   -- en euros
);

CREATE TABLE clients (
  id_client INTEGER PRIMARY KEY,
  prenom    TEXT,
  statut    TEXT,   -- 'ECG1', 'ECG2' ou 'professeur'
  ville     TEXT
);

CREATE TABLE commandes (
  id_commande   INTEGER PRIMARY KEY,
  id_client     INTEGER,
  id_restaurant INTEGER,
  id_plat       INTEGER,
  quantite      INTEGER,
  date_commande TEXT,     -- au format AAAA-MM-JJ
  note          INTEGER,  -- note du client, sur 20
  FOREIGN KEY (id_client)     REFERENCES clients(id_client),
  FOREIGN KEY (id_restaurant) REFERENCES restaurants(id_restaurant),
  FOREIGN KEY (id_plat)       REFERENCES plats(id_plat)
);

INSERT INTO restaurants VALUES
  (1, 'Massy', 40),
  (2, 'Sceaux', 25),
  (3, 'Cachan', 30),
  (4, 'Palaiseau', 20),
  (5, 'Versailles', 35);

INSERT INTO plats VALUES
  (1, 'Le Concours Blanc', 'blanche', 0, 9),
  (2, 'Le Dérivable', 'curry', 2, 10),
  (3, 'Intégrale XL', 'blanche', 1, 14),
  (4, 'Le Bernoulli', 'thaï', 3, 11),
  (5, 'Le Point Critique', 'piment', 5, 12),
  (6, 'La Khôlle', 'blanche', 3, 8),
  (7, 'Le Khûbe', 'curry', 3, 13),
  (8, 'La Loi Normale', 'thaï', 1, 7),
  (9, 'Tenders de Poisson', 'piment', 4, 6),
  (10, 'Le Cas Limite', 'piment', 4, 15);

INSERT INTO clients VALUES
  (1, 'Camille', 'ECG1', 'Massy'),
  (2, 'Rayan', 'ECG2', 'Palaiseau'),
  (3, 'Inès', 'ECG2', 'Massy'),
  (4, 'Basile', 'ECG1', 'Sceaux'),
  (5, 'Lina', 'ECG1', 'Cachan'),
  (6, 'Gaspard', 'ECG2', 'Versailles'),
  (7, 'Camille', 'ECG2', 'Antony'),
  (8, 'Moussa', 'ECG1', 'Massy'),
  (9, 'Jade', 'ECG2', 'Sceaux'),
  (10, 'M. Epsilon', 'professeur', 'Cachan');

INSERT INTO commandes VALUES
  (1, 1, 1, 1, 1, '2026-11-02', 15),
  (2, 3, 1, 4, 1, '2026-11-02', 13),
  (3, 2, 4, 2, 2, '2026-11-03', 16),
  (4, 5, 3, 8, 1, '2026-11-04', 12),
  (5, 6, 5, 3, 1, '2026-11-05', 17),
  (6, 8, 1, 6, 2, '2026-11-06', 14),
  (7, 9, 2, 1, 1, '2026-11-06', 11),
  (8, 10, 3, 1, 1, '2026-11-09', 10),
  (9, 1, 1, 5, 1, '2026-11-10', 4),
  (10, 3, 2, 2, 1, '2026-11-12', 15),
  (11, 2, 1, 7, 1, '2026-11-13', 18),
  (12, 6, 5, 9, 3, '2026-11-13', 9),
  (13, 8, 4, 4, 1, '2026-11-16', 12),
  (14, 5, 3, 6, 1, '2026-11-17', 16),
  (15, 9, 2, 8, 2, '2026-11-18', 13),
  (16, 1, 2, 3, 1, '2026-11-20', 19),
  (17, 10, 3, 8, 1, '2026-11-20', 11),
  (18, 3, 1, 9, 2, '2026-11-23', 7),
  (19, 2, 4, 6, 1, '2026-11-24', 14),
  (20, 6, 1, 1, 1, '2026-11-25', 13),
  (21, 2, 2, 5, 1, '2026-11-27', 8),
  (22, 9, 2, 6, 3, '2026-11-27', 15),
  (23, 10, 2, 5, 3, '2026-11-27', 20),
  (24, 8, 1, 5, 3, '2026-11-27', 6),
  (25, 5, 2, 2, 1, '2026-11-27', 14),
  (26, 1, 1, 2, 1, '2026-12-01', 16),
  (27, 3, 1, 3, 1, '2026-12-02', 18),
  (28, 2, 4, 7, 1, '2026-12-03', 17),
  (29, 6, 5, 4, 2, '2026-12-04', 12),
  (30, 8, 1, 1, 4, '2026-12-07', 16),
  (31, 5, 3, 9, 1, '2026-12-08', 5),
  (32, 9, 5, 7, 1, '2026-12-09', 14),
  (33, 10, 3, 1, 1, '2026-12-10', 10),
  (34, 1, 1, 6, 1, '2026-12-11', 13),
  (35, 3, 4, 8, 1, '2026-12-14', 12),
  (36, 2, 1, 4, 2, '2026-12-15', 15);
