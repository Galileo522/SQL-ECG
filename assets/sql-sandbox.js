/* ==================================================================
   Bac à sable SQL — exécute du SQL dans le navigateur avec sql.js
   (SQLite compilé pour le web). Aucun serveur n'est nécessaire.

   Dans un fichier .qmd :

     ::: {.sql-sandbox base="boutique"}
     ```sql
     SELECT * FROM clients;
     ```
     :::

   Attributs facultatifs :
     check="…"   requête solution : ajoute un bouton « Vérifier »
     verify="…"  requête lancée après la solution ET après la requête
                 de l'élève, pour comparer l'état d'une table
                 (exercices INSERT / UPDATE / DELETE / CREATE TABLE)
     choice="oui" affiche un menu pour choisir la base
   ================================================================== */
{
  const boxes = Array.from(document.querySelectorAll('.sql-sandbox'));
  const meta = document.querySelector('meta[name="quarto:offset"]');
  const A = (meta ? meta.getAttribute('content') : './') + 'assets/';
  const MAX_ROWS = 200;

  const loadScript = (src) => new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => ko(new Error('Impossible de charger ' + src));
    document.head.appendChild(s);
  });

  let enginePromise = null;
  const engine = () => {
    if (!enginePromise) {
      enginePromise = (async () => {
        if (!window.SQL_BASES) await loadScript(A + 'bases.js');
        try {
          await loadScript(A + 'sql-wasm.js');
          return await window.initSqlJs({ locateFile: (f) => A + f });
        } catch (e) {
          // Pas de WebAssembly (fichier ouvert en local, page restreinte…) :
          // on se rabat sur la version 100 % JavaScript.
          await loadScript(A + 'sql-asm.js');
          return await window.initSqlJs();
        }
      })();
    }
    return enginePromise;
  };

  const fresh = (SQL, base) => {
    const script = (window.SQL_BASES || {})[base];
    if (script === undefined) throw new Error('Base inconnue : « ' + base + ' »');
    const db = new SQL.Database();
    db.run('PRAGMA foreign_keys = ON;');
    db.exec(script);
    return db;
  };

  const lastResult = (db, sql) => {
    const r = db.exec(sql);
    return r.length ? r[r.length - 1] : { columns: [], values: [] };
  };

  // Messages d'erreur SQLite traduits, avec une piste de correction.
  const TIPS = [
    [/no such table: ([\w.]+)/, 'La table « $1 » n’existe pas. Vérifiez son nom avec le bouton « Tables ».'],
    [/no such column: ([\w.]+)/, 'La colonne « $1 » n’existe pas dans les tables citées après FROM / JOIN (ou une chaîne de caractères n’est pas entre apostrophes).'],
    [/ambiguous column name: ([\w.]+)/, 'La colonne « $1 » existe dans plusieurs tables de la jointure : écrivez table.colonne pour préciser laquelle.'],
    [/near "(.*)": syntax error/, 'Erreur de syntaxe près de « $1 ». Vérifiez l’ordre des mots-clés, les virgules et les apostrophes.'],
    [/incomplete input/, 'Requête incomplète : il manque sans doute une parenthèse, une apostrophe ou la fin de la requête.'],
    [/UNIQUE constraint failed: ([\w.]+)/, 'La valeur de $1 existe déjà : une clé primaire ne peut pas apparaître deux fois.'],
    [/FOREIGN KEY constraint failed/, 'Contrainte de clé étrangère : la valeur ne correspond à aucune clé primaire de la table référencée, ou d’autres lignes y font encore référence.'],
    [/table (\w+) already exists/, 'La table « $1 » existe déjà dans cette base.'],
    [/table (\w+) has (\d+) columns but (\d+) values were supplied/, 'La table $1 a $2 colonnes, mais $3 valeurs ont été fournies.'],
    [/(\d+) values for (\d+) columns/, 'Il y a $1 valeurs pour $2 colonnes.'],
    [/no such function: (\w+)/, 'La fonction « $1 » n’existe pas en SQL (SQLite).'],
    [/misuse of aggregate/, 'Fonction d’agrégation mal utilisée : elle ne peut pas apparaître dans un WHERE.'],
  ];
  const explain = (msg) => {
    for (const [re, fr] of TIPS) {
      const m = msg.match(re);
      if (m) return fr.replace(/\$(\d)/g, (_, k) => m[k]);
    }
    return null;
  };

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  const table = (res) => {
    const wrap = el('div', 'sb-table');
    const t = el('table');
    const head = t.createTHead().insertRow();
    res.columns.forEach((c) => head.appendChild(el('th', '', c)));
    const body = t.createTBody();
    res.values.slice(0, MAX_ROWS).forEach((row) => {
      const tr = body.insertRow();
      row.forEach((v) => {
        const td = tr.insertCell();
        if (v === null) { td.textContent = 'NULL'; td.className = 'sb-null'; }
        else { td.textContent = String(v); if (typeof v === 'number') td.className = 'sb-num'; }
      });
    });
    wrap.appendChild(t);
    return wrap;
  };

  // Coloration syntaxique du SQL, comme dans une console.
  const MOTS = new Set(('select from where inner join left right outer cross natural on using as and or not in is null like between exists ' +
    'insert into values update set delete create table drop alter add primary foreign key references unique default check ' +
    'distinct order group by having asc desc limit offset union intersect except all case when then else end pragma with').split(' '));
  const TYPES = new Set(['integer', 'int', 'text', 'real', 'blob', 'numeric', 'varchar', 'date']);
  const FONCTIONS = new Set(['count', 'sum', 'avg', 'min', 'max', 'round', 'abs', 'length', 'upper', 'lower']);
  const LEXEMES = /(--[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|('(?:[^']|'')*'?)|(\b\d+(?:\.\d+)?\b)|([\p{L}_][\p{L}\d_]*)|(<>|<=|>=|!=|[=<>+\-*\/])/gu;
  const colorer = (cible, sql) => {
    cible.textContent = '';
    let fin = 0;
    for (const m of sql.matchAll(LEXEMES)) {
      if (m.index > fin) cible.append(sql.slice(fin, m.index));
      const mot = m[4] && m[4].toLowerCase();
      const cls = m[1] ? 'sq-com' : m[2] ? 'sq-txt' : m[3] ? 'sq-num' : m[5] ? 'sq-op'
        : MOTS.has(mot) ? 'sq-mot' : TYPES.has(mot) ? 'sq-typ'
        : FONCTIONS.has(mot) && /^\s*\(/.test(sql.slice(m.index + m[0].length)) ? 'sq-fon' : '';
      cible.append(cls ? el('span', cls, m[0]) : m[0]);
      fin = m.index + m[0].length;
    }
    cible.append(sql.slice(fin) + '\n');
  };

  const rowsLabel = (n) => (n === 0 ? 'Aucune ligne' : n === 1 ? '1 ligne' : n + ' lignes');

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* idem */ } },
  };

  boxes.forEach((box, i) => {
    const pre = box.querySelector('pre');
    const initial = (pre ? pre.textContent : '').replace(/\s+$/, '');
    let base = box.dataset.base || 'boutique';
    const check = box.dataset.check;
    const verify = box.dataset.verify;
    const key = 'sql-ecg:' + location.pathname + ':' + i;
    let db = null;

    box.textContent = '';
    box.id = box.id || 'bac-' + (i + 1);

    const headBar = el('div', 'sb-head');
    const label = el('span', 'sb-base');
    if (box.dataset.choice) {
      const sel = el('select', 'form-select form-select-sm');
      sel.id = box.id + '-base';
      sel.setAttribute('aria-label', 'Base utilisée');
      Object.keys(window.SQL_BASES || { boutique: '' }).forEach((b) => {
        const o = el('option', '', b);
        o.value = b;
        if (b === base) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => { base = sel.value; db = null; out.textContent = ''; schemaOut.hidden = true; });
      label.append('Base ', sel);
    } else {
      label.append('Base ', el('b', '', base));
    }
    const schemaBtn = el('button', 'sb-btn sb-ghost', 'Tables');
    schemaBtn.type = 'button';
    schemaBtn.setAttribute('aria-expanded', 'false');
    headBar.append(label, schemaBtn);

    const code = el('textarea', 'sb-code');
    code.id = box.id + '-code';
    code.spellcheck = false;
    code.setAttribute('wrap', 'off');
    code.setAttribute('autocapitalize', 'off');
    code.setAttribute('autocomplete', 'off');
    code.setAttribute('aria-label', 'Requête SQL');
    code.value = store.get(key) ?? initial;

    // Coloration : un calque coloré est affiché derrière le texte (transparent) de la zone de saisie.
    const edit = el('div', 'sb-edit');
    const calque = el('pre', 'sb-calque');
    calque.setAttribute('aria-hidden', 'true');
    edit.append(calque, code);
    const paint = () => { colorer(calque, code.value); calque.scrollLeft = code.scrollLeft; };
    code.addEventListener('scroll', () => { calque.scrollLeft = code.scrollLeft; });

    const bar = el('div', 'sb-bar');
    const runBtn = el('button', 'sb-btn sb-primary', 'Exécuter');
    runBtn.type = 'button';
    bar.appendChild(runBtn);
    let checkBtn = null;
    if (check) {
      checkBtn = el('button', 'sb-btn sb-check', 'Vérifier');
      checkBtn.type = 'button';
      bar.appendChild(checkBtn);
    }
    const resetBtn = el('button', 'sb-btn sb-ghost', 'Réinitialiser');
    resetBtn.type = 'button';
    resetBtn.title = 'Remet la requête de départ et la base dans leur état initial';
    bar.append(resetBtn, el('span', 'sb-hint', 'Ctrl + Entrée pour exécuter'));

    const schemaOut = el('div', 'sb-schema');
    schemaOut.hidden = true;
    const out = el('div', 'sb-out');
    out.setAttribute('aria-live', 'polite');

    box.append(headBar, edit, bar, schemaOut, out);

    const fit = () => { code.style.height = 'auto'; code.style.height = Math.max(code.scrollHeight + code.offsetHeight - code.clientHeight, 64) + 'px'; paint(); };
    requestAnimationFrame(fit);
    code.addEventListener('input', () => { fit(); store.set(key, code.value); });
    code.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
      else if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        const a = code.selectionStart, b = code.selectionEnd;
        code.setRangeText('  ', a, b, 'end');
        fit(); store.set(key, code.value);
      }
    });

    const message = (cls, text, detail) => {
      const m = el('div', 'sb-msg ' + cls, text);
      if (detail) m.appendChild(el('div', 'sb-detail', detail));
      return m;
    };

    const showError = (e) => {
      const fr = explain(e.message);
      out.replaceChildren(message('sb-err', fr || 'Erreur : ' + e.message, fr ? 'Message de SQLite : ' + e.message : ''));
    };

    const showResult = (res, changed, sql) => {
      out.textContent = '';
      if (res.length) {
        const r = res[res.length - 1];
        const n = r.values.length;
        out.appendChild(el('div', 'sb-count', rowsLabel(n) + (n > MAX_ROWS ? ' (les ' + MAX_ROWS + ' premières sont affichées)' : '')));
        out.appendChild(table(r));
      } else if (/^\s*(insert|update|delete)/im.test(sql.replace(/--.*$/gm, ''))) {
        const done = changed === 0 ? 'aucune ligne modifiée' : changed === 1 ? '1 ligne modifiée' : changed + ' lignes modifiées';
        out.appendChild(message('sb-ok', 'Requête exécutée : ' + done + '.',
          'La modification reste en mémoire dans ce cadre jusqu’à « Réinitialiser ». Tapez un SELECT pour voir la table.'));
      } else {
        out.appendChild(message('sb-ok', 'Requête exécutée.', 'Aucun résultat à afficher : seul un SELECT renvoie une table.'));
      }
    };

    const busy = (on) => { [runBtn, checkBtn, resetBtn].forEach((b) => b && (b.disabled = on)); };

    const run = async () => {
      const sql = code.value;
      if (!sql.trim()) { out.replaceChildren(message('sb-warn', 'Écrivez d’abord une requête.')); return; }
      busy(true);
      try {
        const SQL = await engine();
        if (!db) db = fresh(SQL, base);
        const res = db.exec(sql);
        showResult(res, db.getRowsModified(), sql);
      } catch (e) {
        showError(e);
      } finally {
        busy(false);
      }
    };

    const sameRows = (a, b, ordered) => {
      const ka = a.values.map((r) => JSON.stringify(r));
      const kb = b.values.map((r) => JSON.stringify(r));
      if (!ordered) { ka.sort(); kb.sort(); }
      return ka.length === kb.length && ka.every((x, j) => x === kb[j]);
    };
    const sortCells = (r) => ({ columns: r.columns, values: r.values.map((row) => row.map((v) => JSON.stringify(v)).sort()) });

    const verifyIt = async () => {
      const sql = code.value;
      if (!sql.trim()) { out.replaceChildren(message('sb-warn', 'Écrivez d’abord une requête.')); return; }
      busy(true);
      try {
        const SQL = await engine();
        const ref = fresh(SQL, base);
        let expected = lastResult(ref, check);
        if (verify) expected = lastResult(ref, verify);
        const mine = fresh(SQL, base);
        let got;
        try {
          got = lastResult(mine, sql);
          if (verify) got = lastResult(mine, verify);
        } catch (e) { showError(e); return; }

        const ordered = !verify && /order\s+by/i.test(check);
        let verdict;
        if (got.columns.length !== expected.columns.length) {
          verdict = message('sb-warn', 'Pas encore : il faut ' + expected.columns.length + ' colonne(s), votre requête en renvoie ' + got.columns.length + '.');
        } else if (sameRows(got, expected, ordered)) {
          verdict = message('sb-ok', 'Bravo, c’est exactement le résultat attendu.');
        } else if (ordered && sameRows(got, expected, false)) {
          verdict = message('sb-warn', 'Ce sont les bonnes lignes, mais pas dans l’ordre demandé.');
        } else if (sameRows(sortCells(got), sortCells(expected), ordered)) {
          verdict = message('sb-warn', 'Les bonnes valeurs, mais les colonnes ne sont pas dans l’ordre demandé.');
        } else if (got.values.length !== expected.values.length) {
          verdict = message('sb-warn', 'Pas encore : votre résultat compte ' + rowsLabel(got.values.length).toLowerCase() + ', le résultat attendu ' + rowsLabel(expected.values.length).toLowerCase() + '.');
        } else {
          verdict = message('sb-warn', 'Pas encore : le nombre de lignes est bon (' + got.values.length + '), mais certaines valeurs diffèrent.');
        }
        out.replaceChildren(verdict);
        if (verify) out.appendChild(el('div', 'sb-count', 'Table obtenue après votre requête (' + rowsLabel(got.values.length).toLowerCase() + ')'));
        else out.appendChild(el('div', 'sb-count', 'Votre résultat : ' + rowsLabel(got.values.length).toLowerCase()));
        out.appendChild(table(got));
        db = mine;
      } catch (e) {
        showError(e);
      } finally {
        busy(false);
      }
    };

    const showSchema = async () => {
      const open = schemaOut.hidden;
      schemaOut.hidden = !open;
      schemaBtn.setAttribute('aria-expanded', String(open));
      if (!open) return;
      try {
        const SQL = await engine();
        if (!db) db = fresh(SQL, base);
        const names = lastResult(db, "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY rowid").values.map((r) => r[0]);
        schemaOut.textContent = '';
        names.forEach((t) => {
          const cols = lastResult(db, 'PRAGMA table_info(' + JSON.stringify(t) + ')').values;
          const fks = lastResult(db, 'PRAGMA foreign_key_list(' + JSON.stringify(t) + ')').values;
          const line = el('div', 'sb-rel');
          line.appendChild(el('b', '', t));
          line.append(' (');
          cols.forEach((c, j) => {
            if (j) line.append(', ');
            const name = c[1];
            const span = el('span', c[5] ? 'sb-pk' : '', name);
            const fk = fks.find((f) => f[3] === name);
            if (fk) { span.classList.add('sb-fk'); span.title = 'Clé étrangère → ' + fk[2] + '(' + fk[4] + ')'; }
            line.appendChild(span);
          });
          line.append(')');
          schemaOut.appendChild(line);
        });
        schemaOut.appendChild(el('div', 'sb-legend', 'Souligné : clé primaire. Pointillé : clé étrangère (survoler pour voir la table référencée).'));
      } catch (e) { schemaOut.textContent = e.message; }
    };

    runBtn.addEventListener('click', run);
    if (checkBtn) checkBtn.addEventListener('click', verifyIt);
    schemaBtn.addEventListener('click', showSchema);
    resetBtn.addEventListener('click', () => {
      code.value = initial;
      store.del(key);
      db = null;
      out.textContent = '';
      schemaOut.hidden = true;
      schemaBtn.setAttribute('aria-expanded', 'false');
      fit();
    });
  });

  // On prépare le moteur dès que la page est calme, pour que le premier clic soit rapide.
  if (boxes.length) setTimeout(() => engine().catch(() => {}), 400);
}
