-- ============================================================
--  Base « boutique » — données d'exemple (fictives)
--  Une petite boutique en ligne : clients, produits, commandes.
-- ============================================================

CREATE TABLE clients (
  id_client       INTEGER PRIMARY KEY,
  nom             TEXT,
  prenom          TEXT,
  ville           TEXT,
  annee_naissance INTEGER
);

CREATE TABLE produits (
  id_produit INTEGER PRIMARY KEY,
  libelle    TEXT,
  categorie  TEXT,
  prix       INTEGER,   -- en euros
  stock      INTEGER
);

CREATE TABLE commandes (
  id_commande   INTEGER PRIMARY KEY,
  id_client     INTEGER,
  date_commande TEXT,   -- au format AAAA-MM-JJ
  FOREIGN KEY (id_client) REFERENCES clients(id_client)
);

CREATE TABLE lignes (
  id_commande INTEGER,
  id_produit  INTEGER,
  quantite    INTEGER,
  PRIMARY KEY (id_commande, id_produit),
  FOREIGN KEY (id_commande) REFERENCES commandes(id_commande),
  FOREIGN KEY (id_produit)  REFERENCES produits(id_produit)
);

INSERT INTO clients VALUES
  (1,  'Martin',  'Léa',    'Paris',     2004),
  (2,  'Bernard', 'Hugo',   'Lyon',      2003),
  (3,  'Dubois',  'Chloé',  'Lille',     2005),
  (4,  'Thomas',  'Nathan', 'Paris',     1998),
  (5,  'Robert',  'Inès',   'Marseille', 2001),
  (6,  'Petit',   'Lucas',  'Lyon',      2006),
  (7,  'Durand',  'Emma',   'Bordeaux',  1999),
  (8,  'Leroy',   'Adam',   'Nantes',    2002),
  (9,  'Moreau',  'Jade',   'Paris',     2000),
  (10, 'Simon',   'Louis',  'Toulouse',  2004),
  (11, 'Laurent', 'Manon',  'Lyon',      1997),
  (12, 'Michel',  'Rayan',  'Lille',     2003);

INSERT INTO produits VALUES
  (1,  'Clé USB 64 Go',          'Informatique', 12,  150),
  (2,  'Souris sans fil',        'Informatique', 25,  80),
  (3,  'Clavier mécanique',      'Informatique', 89,  30),
  (4,  'Écran 27 pouces',        'Informatique', 249, 12),
  (5,  'Casque audio',           'Audio',        79,  45),
  (6,  'Enceinte Bluetooth',     'Audio',        59,  0),
  (7,  'Calculatrice graphique', 'Papeterie',    95,  25),
  (8,  'Cahier grands carreaux', 'Papeterie',    3,   500),
  (9,  'Stylo plume',            'Papeterie',    18,  60),
  (10, 'Sac à dos',              'Bagagerie',    45,  40),
  (11, 'Lampe de bureau',        'Maison',       35,  22),
  (12, 'Gourde isotherme',       'Maison',       22,  0);

INSERT INTO commandes VALUES
  (1,  1,  '2025-09-02'),
  (2,  4,  '2025-09-05'),
  (3,  2,  '2025-09-12'),
  (4,  1,  '2025-09-20'),
  (5,  7,  '2025-10-01'),
  (6,  9,  '2025-10-03'),
  (7,  5,  '2025-10-10'),
  (8,  2,  '2025-10-15'),
  (9,  11, '2025-10-28'),
  (10, 4,  '2025-11-02'),
  (11, 3,  '2025-11-08'),
  (12, 9,  '2025-11-15'),
  (13, 8,  '2025-11-21'),
  (14, 6,  '2025-11-29'),
  (15, 1,  '2025-12-03'),
  (16, 10, '2025-12-10'),
  (17, 2,  '2025-12-18'),
  (18, 7,  '2026-01-07'),
  (19, 11, '2026-01-15'),
  (20, 9,  '2026-01-22');

INSERT INTO lignes VALUES
  (1, 8, 10), (1, 9, 1), (1, 7, 1),
  (2, 4, 1),  (2, 3, 1),
  (3, 5, 1),
  (4, 1, 2),  (4, 2, 1),
  (5, 10, 1), (5, 12, 1),
  (6, 8, 5),  (6, 9, 2),
  (7, 6, 1),  (7, 5, 1),
  (8, 11, 1),
  (9, 7, 1),  (9, 8, 6),
  (10, 2, 1),
  (11, 1, 3), (11, 10, 1),
  (12, 4, 1),
  (13, 6, 2),
  (14, 8, 8), (14, 7, 1),
  (15, 12, 2), (15, 11, 1),
  (16, 3, 1), (16, 2, 1),
  (17, 9, 3),
  (18, 1, 1), (18, 5, 1),
  (19, 10, 1),
  (20, 8, 4), (20, 9, 1);
