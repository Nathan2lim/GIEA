# GIEA CRM — POC (HTML / CSS / JS)

Maquette fonctionnelle d'un **CRM dédié au métier GIEA** : courtage en
**prévoyance pour TNS** (médecins, avocats, artisans BTP, commerçants, gérants
de SARL…). Conçu d'après l'analyse de `giea.fr/solutions/prevoyance`.

## Lancer

Aucune dépendance, aucun build. Ouvrir le fichier :

```bash
# directement
xdg-open crm-poc/index.html
# ou via un petit serveur (recommandé pour les deep-links ?view=)
python3 -m http.server 8777   # puis http://localhost:8777/crm-poc/
```

## Ce que couvre le POC

| Vue | Contenu métier |
|-----|----------------|
| **Tableau de bord** | KPIs (prospects, études, contrats signés, commissions), tunnel de conversion, prochains RDV, activité, portefeuille par métier & par assureur |
| **Pipeline commercial** | Kanban : Nouveau lead → Étude gratuite → Devis → RDV → Signé |
| **Prospects** | Table filtrable : métier TNS, statut, source, revenu déclaré, conseiller |
| **Clients & Contrats** | Contrats prévoyance : assureur (Swiss Life/Generali/AXA), garanties, cotisation |
| **Études gratuites** | Demandes entrantes, engagement « réponse < 48h » |
| **Agenda & RDV** | Rendez-vous conseiller de la semaine |
| **Fiche prospect** | Panneau latéral : coordonnées, garanties simulées (IJ, capital invalidité dès 1%, décès, exonération, reconversion), cotisation estimée, historique |

## Fidélité au métier GIEA

- Vocabulaire : indemnités journalières, franchise/carence, capital invalidité
  **dès 1%**, exonération des cotisations, sélection médicale, régime SSI,
  bonus fidélité, capital reconversion (exclusivités GIEA).
- Cibles : professions libérales santé, artisans BTP, commerçants, gérants SARL.
- Partenaires assureurs : Swiss Life, Generali, AXA.

## Détails techniques

- `index.html` — structure + les 6 vues
- `styles.css` — charte (bleu marine `#0a2540` / bleu accent `#2d6cdf`), responsive
- `app.js` — données de démo + navigation, filtres, fiche prospect, deep-link `?view=`

> POC visuel : données fictives, pas de backend. Brancher ensuite sur l'API
> Symfony du projet (`../backend`) pour la persistance.
