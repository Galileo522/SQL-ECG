/* =====================================================================
   AGENDA DU SITE : c'est le seul fichier à modifier pour changer une date.

   Une ligne = un événement :

     date | horaire | type | titre | précision (facultative)

   - date    : 2027-04-13, ou 2027-06-14 > 2027-06-30 pour une période
   - horaire : 08:00-12:00, ou un tiret (-) pour toute la journée
   - type    : ecricome, bce, cours, ds ou autre (voir TYPES plus bas)

   Pour ajouter un cours, il suffit donc d'une ligne comme celle-ci :
     2027-01-12 | 10:00-12:00 | cours | Les jointures | Chapitre 3 et TD 2

   Les lignes vides et celles qui commencent par # sont ignorées.
   ===================================================================== */
window.AGENDA = `

# ---- ECRICOME 2027 (source : ecricome.org) ----
2026-12-07 > 2027-01-11 | -           | ecricome | Inscriptions ECRICOME         | Clôture le lundi 11 janvier à 23 h 59
2027-04-13 > 2027-04-15 | -           | ecricome | Écrits ECRICOME               | Trois journées d'épreuves
2027-04-13              | 08:00-12:00 | ecricome | Maths appliquées · ECRICOME   | À confirmer sur votre convocation
2027-06-08              | -           | ecricome | Admissibilité ECRICOME        | Résultats dans l'espace candidat
2027-06-11 > 2027-06-13 | -           | ecricome | Rendez-vous pour les oraux    | Du vendredi 10 h au dimanche 23 h 59, dans l'espace candidat
2027-06-14 > 2027-06-30 | -           | ecricome | Oraux ECRICOME                |
2027-07-07              | -           | ecricome | Admission ECRICOME            | Résultats à partir de 10 h

# ---- BCE 2027 (source : concours-bce.com) ----
2026-12-07 > 2027-01-11 | -           | bce | Inscriptions BCE                   | Clôture le lundi 11 janvier à 17 h précises
2027-01-12 > 2027-01-19 | -           | bce | Paiement et pièces justificatives BCE | Jusqu'au mardi 19 janvier
2027-04-21              | 08:00-12:00 | bce | Culture générale · EDHEC, ESSEC    | Épreuve 252
2027-04-21              | 14:00-18:00 | bce | Maths appliquées · emlyon          | Épreuve 296
2027-04-22              | 08:00-12:00 | bce | HGG · ESSEC, ou ESH · ESSEC, HEC   | Épreuves 265 et 245
2027-04-22              | 14:00-18:00 | bce | Maths appliquées · ESSEC, HEC      | Épreuve 288
2027-04-23              | 08:00-12:00 | bce | Culture générale · emlyon, HEC     | Épreuve 254
2027-04-23              | 14:00-18:00 | bce | Maths 2 appliquées · ESSEC         | Épreuve 287
2027-04-26              | 08:00-12:00 | bce | HGG · ESCP, ou ESH · ESCP, SKEMA   | Épreuves 266 et 270
2027-04-26              | 14:00-18:00 | bce | Maths appliquées · EDHEC           | Épreuve 298
2027-04-27              | 08:00-12:00 | bce | Synthèse de textes · ESCP, HEC     | Épreuve 304
2027-04-27              | 14:00-18:00 | bce | Langue vivante A · ELVi            | Épreuve 75
2027-04-28              | 08:00-12:00 | bce | Langue vivante B · ELVi            | Épreuve 76
2027-05-05              | -           | bce | Journée de secours BCE             | Seulement si une épreuve doit être reprogrammée
2027-06-09 > 2027-06-10 | -           | bce | Admissibilité BCE                  | Le 9 ou le 10 juin selon les écoles
2027-06-14              | -           | bce | Notes des écrits BCE               | À partir de 10 h, dans l'espace candidat
2027-06-14 > 2027-07-06 | -           | bce | Oraux BCE                          | Les dates varient selon les écoles
2027-07-06 > 2027-07-08 | -           | bce | Admission BCE                      | Selon les écoles

`;

/* Nom affiché et couleur de chaque type : jaune, bleu, vert, violet ou gris. */
window.AGENDA_TYPES = {
  ecricome: { nom: 'ECRICOME', couleur: 'jaune' },
  bce:      { nom: 'BCE',      couleur: 'bleu' },
  cours:    { nom: 'Cours',    couleur: 'vert' },
  ds:       { nom: 'DS',       couleur: 'violet' },
  autre:    { nom: 'Autre',    couleur: 'gris' }
};
