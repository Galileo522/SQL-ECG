// Mémo SQL en PDF (une page A4). Pour le régénérer, depuis la racine du projet :
//
//   quarto typst compile outils/memo.typ assets/memo-sql.pdf --root . --font-path outils/polices
//
// Rien d'autre à installer : typst est fourni avec Quarto.

#let bleu = rgb("#1d5fa8")
#let encre = rgb("#16283d")
#let gris = rgb("#5b6672")
#let filet = rgb("#d5dde6")
#let fond = rgb("#f8f9fa")
#let bandeau = rgb("#dbe8f5")
#let marge = 1.7cm

#set document(title: "Mémo SQL", author: "SQL en ECG")
#set page(paper: "a4", margin: (x: marge, top: 0cm, bottom: 1.2cm))
#set text(font: "Atkinson Hyperlegible", size: 10.5pt, fill: rgb("#1f2933"), lang: "fr")
#set par(leading: 0.6em)
#set block(spacing: 0pt)

// Code : mots-clés en bleu gras, sans ligatures (<= reste <=)
#show raw: set text(font: "JetBrains Mono", size: 10pt, ligatures: false, features: (calt: 0))
#show raw: it => {
  show regex("\b(SELECT|FROM|INNER|JOIN|ON|WHERE|AND|OR|NOT|CREATE|TABLE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|INTEGER|TEXT|PRIMARY|FOREIGN|KEY|REFERENCES)\b"): m => text(fill: bleu, weight: "bold", m)
  it
}

#let titre(t) = block(below: 7pt, text(size: 13.5pt, weight: "bold", fill: encre, t))
#let cadre(corps) = block(width: 100%, radius: 5pt, clip: true, stroke: 0.7pt + filet, corps)
// Une ligne = du code à gauche (fond gris), ce qu'il fait à droite
#let fiche(..l) = cadre(table(
  columns: (1.42fr, 1fr), align: horizon + left, inset: (x: 10pt, y: 6.6pt),
  fill: (x, y) => if x == 0 { fond },
  stroke: (x, y) => (top: if y > 0 { 0.7pt + filet }, left: if x > 0 { 0.7pt + filet }),
  ..l,
))
#let carte(nom, colonnes) = cadre(block(inset: (x: 10pt, y: 7pt), width: 100%, height: 49pt)[
  #text(weight: "bold", fill: bleu, nom) \ #text(size: 9.5pt, colonnes)
])
#let cle(c) = underline(offset: 2pt, c)

// ---- Bandeau ----
#move(dx: -marge, block(width: 21cm, fill: bandeau, inset: (x: marge, y: 17pt), grid(
  columns: (auto, 1fr, auto), column-gutter: 12pt, align: horizon,
  image("../images/logo.svg", height: 32pt),
  [#text(size: 21pt, weight: "bold", fill: encre)[Mémo SQL] #h(7pt) #text(size: 11.5pt, fill: encre)[la syntaxe exigible au concours]],
  text(size: 9.5pt, fill: encre)[galileo522.github.io/SQL-ECG],
)))
#v(1fr)

// ---- Contenu ----
#block(below: 7pt)[
  #text(size: 13.5pt, weight: "bold", fill: encre)[Les tables des exemples]
  #h(1fr) #text(size: 9.5pt, fill: gris)[#cle[souligné]~: clé primaire #h(8pt) \#~: clé étrangère]
]
#grid(columns: (1fr, 1fr, 1fr), column-gutter: 8pt,
  carte("clients")[#cle[id_client], nom, prenom, ville, annee_naissance],
  carte("commandes")[#cle[id_commande], \#id_client, date_commande],
  carte("produits")[#cle[id_produit], libelle, categorie, prix, stock],
)
#v(1fr)

#titre[Interroger une table]
#fiche(
  [`SELECT * FROM clients;`], [Toutes les colonnes],
  [`SELECT nom, ville FROM clients;`], [Seulement deux colonnes],
  [`SELECT libelle, prix * 2 FROM produits;`], [Un calcul~: `+`, `-` ou `*`],
  [```
SELECT libelle FROM produits
WHERE categorie = 'Audio' AND prix < 70;
```], [Les lignes qui vérifient la condition],
  [`=  <>  <  <=  >  >=`], [Comparer (`<>`~: différent)],
  [`AND  OR  NOT`], [Combiner, avec des parenthèses],
  [`'Paris'  '2025-09-02'`], [Textes et dates~: avec apostrophes],
)
#v(1fr)

#titre[Croiser deux tables]
#fiche(
  [```
SELECT clients.nom, commandes.date_commande
FROM commandes
INNER JOIN clients
  ON commandes.id_client = clients.id_client
WHERE clients.ville = 'Paris';
```], stack(spacing: 10pt,
    [Après `ON`~: \ *clé étrangère = clé primaire*],
    [Colonne présente dans les deux~: \ écrire `table.colonne`],
    [Troisième table~: \ ajouter un autre `INNER JOIN`],
  ),
)
#v(1fr)

#titre[Créer et modifier]
#fiche(
  [```
CREATE TABLE avis (
  id_avis   INTEGER PRIMARY KEY,
  id_client INTEGER,
  texte     TEXT,
  FOREIGN KEY (id_client)
    REFERENCES clients(id_client)
);
```], stack(spacing: 10pt,
    [Créer une table~: \ chaque colonne avec son type],
    [`INTEGER`~: entier \ `TEXT`~: texte],
  ),
  [```
INSERT INTO avis
VALUES (1, 4, 'Très bien');
```], [Ajouter une ligne \ (valeurs dans l'ordre des colonnes)],
  [```
UPDATE produits SET prix = prix + 1
WHERE categorie = 'Audio';
```], [Modifier des lignes],
  [`DELETE FROM avis WHERE id_avis = 1;`], [Supprimer des lignes],
  table.cell(colspan: 2, fill: rgb("#fdf3e3"))[*Attention~:* sans `WHERE`, `UPDATE` et `DELETE` touchent *toutes* les lignes.],
)
#v(1fr)

#block(fill: bandeau, width: 100%, inset: 9pt, radius: 5pt, align(center)[
  *L'ordre à respecter* #h(10pt) `SELECT` #h(3pt) → #h(3pt) `FROM` #h(3pt) → #h(3pt) `INNER JOIN … ON` #h(3pt) → #h(3pt) `WHERE`
])
