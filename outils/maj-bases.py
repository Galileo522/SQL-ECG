"""Régénère les fichiers dérivés des bases d'exemple.

À lancer depuis la racine du projet après avoir modifié un fichier bases/*.sql :

    python3 outils/maj-bases.py

Produit :
  - assets/bases.js    (les scripts SQL, lus par le bac à sable du site)
  - bases/<nom>.db     (fichiers SQLite à ouvrir dans DB Browser for SQLite)
"""
import json
import pathlib
import sqlite3

racine = pathlib.Path(__file__).resolve().parent.parent
scripts = {}

for fichier in sorted((racine / "bases").glob("*.sql")):
    sql = fichier.read_text(encoding="utf-8")
    scripts[fichier.stem] = sql

    db = fichier.with_suffix(".db")
    db.unlink(missing_ok=True)
    con = sqlite3.connect(db)
    con.executescript(sql)
    con.commit()
    con.close()
    print(f"{fichier.name} -> {db.name}")

js = "// Fichier généré par outils/maj-bases.py : ne pas modifier à la main.\n"
js += "window.SQL_BASES = " + json.dumps(scripts, ensure_ascii=False, indent=1) + ";\n"
(racine / "assets" / "bases.js").write_text(js, encoding="utf-8")
print("assets/bases.js mis à jour")
