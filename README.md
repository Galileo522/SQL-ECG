# SQL en ECG

Site de cours sur les bases de données et SQL pour les classes préparatoires ECG, option mathématiques appliquées : cours, TD corrigés, annales, calendrier des concours et bac à sable SQL qui tourne dans le navigateur.

**Voir le site : <https://Galileo522.github.io/SQL-ECG/>**

## Réutiliser le site

1. Installer [Quarto](https://quarto.org/docs/get-started/). Ni R, ni Python, ni LaTeX ne sont nécessaires pour compiler.
2. Récupérer le dépôt et afficher le site :

   ```bash
   git clone https://github.com/Galileo522/SQL-ECG.git
   cd SQL-ECG
   quarto preview
   ```

3. Dans `_quarto.yml`, remplacer `Galileo522` par votre pseudo GitHub.
4. Pour publier sur GitHub Pages, lancer une fois `quarto publish gh-pages`. Ensuite, chaque `git push` met le site à jour.

## Modifier le contenu

| Quoi | Où |
|---|---|
| Cours, TD, annales | `cours/`, `td/`, `annales/` (et les cases de `annales.qmd`) |
| Dates du calendrier | `assets/agenda.js`, une ligne par date |
| Bases de données | `bases/*.sql`, puis `python3 outils/maj-bases.py` |
| Mémo en PDF | `outils/memo.typ`, puis `quarto typst compile outils/memo.typ assets/memo-sql.pdf --root . --font-path outils/polices` |
| Couleurs et mise en page | `theme.scss`, `theme-dark.scss`, `styles.css` |

Un cadre SQL s'écrit ainsi ; `check` (facultatif) contient la solution et ajoute le bouton *Vérifier* :

````markdown
::: {.sql-sandbox base="boutique" check="SELECT nom FROM clients;"}
```sql

```
:::
````

Pour compiler sans les corrigés des TD et des annales : `quarto render --profile eleves`.

## Crédits

- Structure et organisation très fortement inspirées des sites de cours de l'Université Paris Cité, notamment ceux de [Stéphane Boucheron](https://github.com/s-v-b), mon chargé de TD d'intégration et probabilités en MIASHS, et du cours de bases de données enseigné par Bertrand Gentou. Les textes et les exercices sont originaux ; les questions d'annales sont reformulées à partir des sujets officiels.
- Moteur SQL : [sql.js](https://github.com/sql-js/sql.js), sous licence MIT.

## Licence

© 2026 Galileo522. Le contenu du site est sous licence [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr) : vous pouvez le réutiliser et l'adapter en citant la source, sans usage commercial et sous la même licence.

Cette licence ne couvre pas les polices de `outils/polices/` (licence SIL OFL), ni sql.js (`assets/sql-*.js` et `.wasm`, sauf `sql-sandbox.js`), sous licence MIT, ni les sujets de concours vers lesquels le site renvoie.
