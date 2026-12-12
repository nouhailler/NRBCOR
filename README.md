# <p align="center"><img src="public/logo.svg" alt="NRBCOR Logo" width="320" /></p>

<h1 align="center">NRBCOR - Protection Civile & Résilience Face aux Risques NRBC</h1>

<p align="center">
  <strong>Application PWA citoyenne 100% autonome et hors-ligne</strong> conçue pour préparer votre foyer et réagir avec calme et méthode face aux risques technologiques majeurs, chimiques, radiologiques, biologiques et nucléaires.
</p>

<p align="center">
  <a href="landing.html"><strong>✨ Découvrir la Landing Page NRBCOR</strong></a> • 
  <a href="README.en.md"><strong>🇬🇧 English Documentation (README.en.md)</strong></a> • 
  <a href="docs/I18N_IMPLEMENTATION_REPORT.md"><strong>🌐 Rapport d'Implémentation i18n</strong></a> • 
  <a href="docs/DEPLOIEMENT_CLOUDFLARE.md"><strong>🚀 Déploiement Cloudflare Pages</strong></a> • 
  <a href="docs/LANDING_PAGE_DEPLOYMENT.md"><strong>Netlify / page de présentation</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PWA-100%25%20Hors--Ligne-98f6c5?style=for-the-badge&logo=pwa&logoColor=001126" alt="PWA Offline" />
  <img src="https://img.shields.io/badge/Bilingue-FR%20%2F%20EN%20Int%C3%A9gral-0036ce?style=for-the-badge" alt="Bilingue FR/EN" />
  <img src="https://img.shields.io/badge/Version-v1.6.0%20PWA-0036ce?style=for-the-badge" alt="Version 1.6.0" />
  <img src="https://img.shields.io/badge/Corpus%20Doctrinal-v2.6%20(Transfrontalier%20FR%2FCH%2FBE%2FLU)-3f9d73?style=for-the-badge" alt="Doctrines Officielles" />
  <img src="https://img.shields.io/badge/Audit%20CI-273%20Tests%20OK-brightgreen?style=for-the-badge" alt="Tests OK" />
  <img src="https://img.shields.io/badge/Données-Zéro%20Serveur%20/%20IndexedDB-12263f?style=for-the-badge" alt="Souveraineté des Données" />
</p>

---

## 📋 Commandes de Contrôle & Intégration Continue

```bash
# 1. Vérification TypeScript strict
npm run lint

# 2. Audit automatisé du corpus de sécurité civile (URLs, métadonnées, doctrines FR/CH/BE/LU/AIEA)
npm run check:content

# 3. Suite complète de tests (autonomie, cohérence & parité i18n : 273 tests)
npm test

# 4. Audit spécifique de l'internationalisation bilingue (FR/EN)
npm run test:i18n

# 5. Compilation de production PWA
npm run build
```

Pour consulter la documentation détaillée :
- 🌐 [Rapport d'Implémentation de l'Internationalisation](docs/I18N_IMPLEMENTATION_REPORT.md)
- 🇬🇧 [English Documentation](README.en.md)
- 📜 [Corpus Doctrinal & Traçabilité Réglementaire](docs/CORPUS_NRBC.md)
- 🧪 [Protocole de Recette & Checklist de Test](docs/TESTING_CHECKLIST.md)
- 📦 [Historique des Versions & Mises à Jour](CHANGELOG.md)

---

## 📸 Captures d’Écran Réelles de l’Application

L'interface de **NRBCOR** a été conçue pour être immédiatement opérationnelle, hautement contrastée et lisible sous stress, aussi bien sur écran d'ordinateur que sur smartphone en conditions terrain.

### 🖥️ 1. Tableau de Bord & Écran d'Accueil (Vue Bureau)
> *Barre de titre avec bascule Grand Public / Expert, raccourci d'installation PWA, détection locale de connectivité, fraîcheur du corpus réglementaire et accès prioritaire 1-clic aux fiches d'alerte vitale.*

<p align="center">
  <img src="public/screenshots/nrbcor_desktop_home.png" alt="NRBCOR - Tableau de Bord et Accueil sur Ordinateur" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,17,38,0.25); max-width: 100%; height: auto;" />
</p>

---

### 📱 2. Expérience Mobile Smartphone : Accueil & Mode Réagir
> *Conçue pour une manipulation à une main : détection réseau en direct, bouton rouge CRISE, mode lisibilité extrême, triage réflexe 0-60s et synthèse vocale des consignes sous stress.*

<p align="center">
  <img src="public/screenshots/nrbcor_mobile_home.png" alt="NRBCOR - Écran d'Accueil Smartphone" width="45%" style="border-radius: 16px; box-shadow: 0 8px 24px rgba(0,17,38,0.2); margin-right: 4%;" />
  <img src="public/screenshots/nrbcor_mobile_reagir.png" alt="NRBCOR - Mode Réagir Smartphone" width="45%" style="border-radius: 16px; box-shadow: 0 8px 24px rgba(0,17,38,0.2);" />
</p>

---

### 🗺️ 3. Radar PPI & Carte Hors-Ligne des 19 Centrales Nucléaires et Sites Seveso
> *Calculateur géodésique embarqué 100% hors-ligne (zéro cloud). Radar concentrique de 80 km affichant les périmètres réflexes (5 km), PPI nucléaires (20 km) et zones de vigilance (50 km).*

<p align="center">
  <img src="public/screenshots/nrbcor_desktop_perimetres.png" alt="NRBCOR - Radar PPI et Carte des Périmètres Hors-Ligne" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,17,38,0.25); max-width: 100%; height: auto;" />
</p>

<p align="center">
  <img src="public/screenshots/nrbcor_mobile_perimetres.png" alt="NRBCOR - Carte des Périmètres sur Smartphone" width="45%" style="border-radius: 16px; box-shadow: 0 8px 24px rgba(0,17,38,0.2);" />
</p>

---

### 🎒 4. Résilience Logistique (Kit 72h) & Plan Familial de Mise en Sûreté
> *À gauche : score d'autonomie explicable sur 100 points, décomposition des réserves d'eau (3L/jour/personne) et calories. À droite : Plan Familial de Mise en Sûreté (PFMS), contacts d'urgence et stockage 100% confiné dans IndexedDB.*

<p align="center">
  <img src="public/screenshots/nrbcor_mobile_kit72h.png" alt="NRBCOR - Kit 72h et Tableau de Bord Logistique" width="45%" style="border-radius: 16px; box-shadow: 0 8px 24px rgba(0,17,38,0.2); margin-right: 4%;" />
  <img src="public/screenshots/nrbcor_mobile_monplan.png" alt="NRBCOR - Plan Familial de Mise en Sûreté" width="45%" style="border-radius: 16px; box-shadow: 0 8px 24px rgba(0,17,38,0.2);" />
</p>

---

### 📚 5. Mini-Encyclopédie Documentée & Glossaire Doctrinal A-Z
> *25 notices expertes (ALARA, Sievert, Gray, MOPP, CMIC, ABEK2P3, etc.), histoire complète depuis 1914 et panorama comparatif des doctrines mondiales (France, Suisse, Belgique, États-Unis, Russie, Israël).*

<p align="center">
  <img src="public/screenshots/nrbcor_desktop_encyclopedie.png" alt="NRBCOR - Mini-Encyclopédie et Glossaire NRBC" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,17,38,0.25); max-width: 100%; height: auto;" />
</p>

---

## 🌟 Nouvelles Fonctionnalités Majeures (Mise à Jour v1.6.0)

### 🌐 1. Internationalisation Intégrale Bilingue (Français & Anglais)
* **Architecture i18n 100% hors-ligne & souveraine** : Aucun recours à des APIs distantes de traduction. Les 248 clés de traduction sont embarquées directement dans le service worker PWA.
* **Sélecteur de langue instantané et accessible** : Bascule FR / EN compacte dans la barre de titre et variante complète accessible dans le tiroir du menu et l'écran des paramètres.
* **Corpus CBRN bilingue** : Protocoles Nucléaire, Radiologique, Biologique, Chimique et Confinement traduits avec une rigueur terminologique experte (ALARA, Shelter-in-place, Seveso, Biotox, KI 65mg).
* **Préservation des doctrines nationales (FR, CH, BE, LU)** : Les numéros d'urgence (15, 18, 112, 144, 100, 114) et spécificités juridiques (PPI français 20km, Alertswiss 50km, BE-Alert) sont rigoureusement préservés et explicités sans fausse anglicisation.
* **Synthèse vocale bilingue** : Lecture audio des consignes de sécurité sous stress en français (`fr-FR`) ou en anglais (`en-US`).
* **Suite de 46 tests automatisés de parité i18n** : `npm run test:i18n` garantit 0 clé orpheline et 0 régression.

---

## 🌟 Fonctionnalités Précédentes (Mise à Jour v1.5.0)

### 📚 1. Mini-Encyclopédie Documentée du Risque NRBC
* **Histoire & Origines** : 4 ères clés décortiquées (naissance en 1914-1925 avec Ypres et le chlore de Fritz Haber, Seconde Guerre Mondiale avec les neurotoxiques organophosphorés et l'atome, Guerre Froide avec le VX et Tchernobyl, ère contemporaine avec le métro de Tokyo, Fukushima et les Novitchok).
* **Doctrines Géopolitiques comparées** : Étude approfondie des modèles de défense et de résilience des pays et armées (France et son continuum SGDSN/Sécurité Civile, Suisse et ses 370 000 abris civils pour 100% des habitants, États-Unis et le standard MOPP de l'OTAN, Russie et ses troupes autonomes RKhBZ, Israël et les abris Mamad obligatoires).
* **Arsenal Technologique développé pour combattre le risque** :
  * *Détection* : Compteurs Geiger-Müller, spectromètres de mobilité ionique (IMS), tubes colorimétriques Dräger, PCR mobile.
  * *Protection (EPI & Abris)* : Masques panoramiques à cartouche combinée ABEK2P3, combinaisons étanches Type 1, abris en surpression d'air filtré.
  * *Décontamination* : Déshabillage méthodique (élimination de 80-90% du toxique), Terre de Foulon, solutions alcalines.
  * *Antidotes* : Auto-injecteurs atropine/pralidoxime, comprimés d'iode stable KI 65mg, chélateurs (Bleu de Prusse, DTPA).

### 📖 2. Glossaire Terminologique & Acronymes A-Z
* Dictionnaire de plus de 20 fiches complètes avec acronyme, définition courte, définition approfondie, contexte d'usage sur le terrain, note d'origine historique et liens croisés.
* Moteur de recherche instantané, filtres thématiques (Nucléaire, Chimique, Biologique, Radiologique, Matériel, Secours, Réglementaire) et sélecteur alphabétique A-Z.

---

## 🌟 Fonctionnalités Précédentes (Mise à Jour v1.4.0)

### 🛡️ 1. Vérificateur Automatisé de Corpus & CI GitHub Actions
* Script d'audit de conformité `scripts/verify-corpus.ts` exécutable via `npm run check:content`.
* Contrôle strict des URLs (RFC 3986), complétude des fiches de preuve, dates réelles et présence des doctrines françaises (DGSCGC, ASNR, Ineris, SGDSN), suisses (OFPP/BABS, CENAL, OFSP/BAG), belges (NCCN, AFCN) et internationales (AIEA, OMS).
* Workflow GitHub Actions `.github/workflows/ci.yml` assurant le passage continu du linter, des 227 tests unitaires, du corpus et du build Vite PWA.

### 🚨 2. Matrice de Cohérence des 6 Scénarios d'Urgence
* Audit systématique des scénarios critiques (confinement, évacuation ordonnée, incident de nature inconnue, black-out réseau, fiches non encore validées, contradiction officielle).
* Triage 1-Tap « Que faire maintenant ? » avec annuaire d'urgence direct (France, Suisse, Belgique, Luxembourg) et trame d'appel aux régulateurs de secours.

### 📊 3. Tableau de Bord de Préparation Réellement Explicable
* Autonomie en eau (3 L/pers/jour) et vivres avec explicitation totale des hypothèses.
* Décomposition des besoins du foyer, identification des données estimées / manquantes, et file d'attente des 3 actions prioritaires.

### 📄 4. Dossier de Secours Personnel & Mode Formateur Collectif
* Générateur de fiche personnelle imprimable (A4/format poche) avec sélection granulaire et confidentialité locale garantie (zéro donnée de santé sur le cloud ou dans les QR codes).
* Mode formateur avec simulateur de sessions d'exercice collectif, objectifs pédagogiques, pièges mortels et fiche de débriefing.

---

## 🌟 Fonctionnalités Précédentes (Mises à Jour v1.2.0 - v1.3.0)

### 🍔 1. Menu Hamburger avec Organisation Thématique
* **Regroupement fonctionnel par catégories d'urgence** :
  * 🚨 **1. Urgence & Réflexes Immédiats** : Mode Réagir, Déshabillage & Décontamination (8 étapes), Guide Confinement Étanche, Signaux d'Alerte RNA.
  * 🛡️ **2. Fiches & Risques NRBC** : Catalogue complet, Nucléaire, Chimique, Biologique, Fiche Iode Stable (KI 65mg).
  * 📦 **3. Résilience & Préparation** : Kit 72h, Inventaire & Péremptions, Plan Familial, Risques Locaux (Géorisques).
  * 🎓 **4. Formation & Exercices** : Simulations d'immersion, Exercices chronométrés, Quiz de validation.
  * ⚙️ **5. Paramètres Système & Données** : Mises à jour, Échelle de texte WCAG, Sauvegarde/Restauration JSON, Mentions Légales.

---

### ⚙️ 2. Paramètres Système & Mises à Jour Automatiques en Arrière-Plan
* **Date de sortie officielle** : Horodatage certifié du cycle doctrinal (`13 Octobre 2026 - v1.2.0 PWA`).
* **Date de la dernière vérification** : Horodatage dynamique mémorisé en local lors de chaque audit réseau.
* **Bouton « Vérifier les mises à jour »** : Déclenche une inspection en direct auprès du Service Worker et rafraîchit le cache sans recharger la page.
* **Bouton « Forcer la mise à jour »** : Purge les anciens caches Workbox et recharge la version la plus récente de l'application.
* **Système d'auto-actualisation silencieuse en tâche de fond** : Le Service Worker interroge périodiquement (toutes les 15 minutes) le serveur pour récupérer d'éventuels correctifs sans interrompre l'utilisateur.

---

### ☀️ 3. Thème Clair & Sombre avec Basculement Immédiat
* **Thème Clair (Mode Jour)** : Palette lumineuse contrastée optimisée pour une consultation en plein soleil ou en déplacement extérieur.
* **Thème Sombre (Mode Nuit & Confinement)** : Interface feutrée préservant l'autonomie de la batterie et réduisant l'éblouissement en pièce calfeutrée sans éclairage.
* **Thème Système Automatique** : S'adapte en temps réel aux réglages d'affichage de votre smartphone ou de votre ordinateur.
* **Accès rapide** : Bouton d'inversion directe (☀️ / 🌙) dans l'en-tête, le menu hamburger et les paramètres.

---

### ⚖️ 4. Onboarding & Décharge Formelle de Responsabilité
* **Clause juridique explicite de non-responsabilité** : Mention obligatoire spécifiant que l'éditeur et l'auteur déclinent formellement toute responsabilité quant aux données, calculs et protocoles fournis dans l'application.
* **Rappel des prérogatives régaliennes** : Rappel que l'application est un outil civique et éducatif qui **ne se substitue en aucun cas aux décisions et ordres d'évacuation des autorités publiques compétentes** (Préfet, Sécurité Civile, SAMU 15, Pompiers 18, FDO 17).
* **Validation contractuelle** : Case à cocher obligatoire pour débloquer le premier usage, avec possibilité de revoir la clause à tout moment depuis le menu ou les paramètres.

---

### 💡 5. Onboarding Contextuel & Infobulles d'Aide (Tooltips)
* **Infobulles interactives discrètes (💡)** réparties sur les points clés :
  * Explication de la norme de 3L d'eau par jour et par personne.
  * Rappel absolu de ne **jamais prendre d'iode stable sans ordre explicite du Préfet**.
  * Intérêt stratégique du contact relais familial hors-zone (+50 km).
  * Principe du calcul d'autonomie d'oxygène en pièce hermétiquement close.
  * Consignes de libération des réseaux mobiles (SMS courts, pas d'appels superflus).

---

### 📲 6. Bouton « Installer l'application » (PWA Install)
* **Bouton dédié visible dans le header, le menu hamburger et l'accueil** :
  * Sur **Android / Chrome / Edge** : Déclenche l'invite native d'installation en 1 clic.
  * Sur **iPhone / iPad (Safari)** : Ouvre un guide pas-à-pas illustré (*« Bouton Partager ⎋ > Sur l'écran d'accueil ⊕ »*).
  * Sur **Ordinateur (Desktop)** : Guide l'utilisateur vers l'icône d'installation dans la barre d'adresse.
  * Idéal pour les utilisateurs novices voulant retrouver l'application directement parmi leurs icônes de smartphone.

### 🛡️ 7. Priorité 1 — Fiabilisation des Consignes de Sécurité & Non-Substitution Opérationnelle
* **Confinement contextualisé par scénario précis** :
  * *Accident Chimique* : Mise à l'abri immédiate dans un bâtiment clos. Priorité absolue aux consignes sectorielles diffusées par la Préfecture et FR-Alert (pas de règle universelle d'étage car la dispersion dépend des conditions météorologiques, du produit et de la configuration du bâti).
  * *Accident Nucléaire / Radiologique* : Le sous-sol ou la pièce centrale en dur offre l'écran radiologique le plus dense contre les rayonnements gamma (atténuation 10 à 20x supérieure à un étage sous toiture).
  * *Accident Biologique* : Pièce isolée avec point d'eau, masque FFP3 ajusté pour agents particulaires, arrêt immédiat des VMC non filtrées.
* **Simulateur d'air disponible fiabilisé** :
  * Calcul basé sur la cinétique d'accumulation du CO2 (< 1% seuil de vigilance) et la consommation respiratoire au repos.
  * Encadré d'avertissement formel : **modèle mathématique indicatif non opérationnel**. Rappel qu'une simulation ne doit JAMAIS être interprétée comme une durée de confinement garantie ni inciter à différer l'ordre d'aération ou d'évacuation préfectorale.
* **Fiche Iode Stable (KI 65mg) rigoureusement conforme ASN / IRSN** :
  * **Ordre préfectoral formel obligatoire** : Aucune ingestion préventive sauvage.
  * **Fenêtre temporelle d'efficacité** : Optimale 1 à 2h avant le panache (~100%), résiduelle jusqu'à 6h, inutile et déconseillée après 24h.
  * **Contre-indications médicales officielles** : Allergie avérée, maladies thyroïdiennes actives graves, maladies cutanées auto-immunes (dermatite herpétiforme).
  * **Avertissement contre les faux remèdes mortels** : Interdiction formelle de boire de la Bétadine (corrosif digestif létal) ou de surconsommer du sel de cuisine (hypernatrémie mortelle).
* **Risques Chimiques fiabilisés** :
  * Rappel capital : **les masques FFP2 / FFP3 ainsi que les linges humides ne protègent PAS contre les gaz et vapeurs chimiques toxiques**.
  * Aucune direction de fuite ni aucun étage ne constituent une garantie universelle de protection.
  * Interdiction absolue de prendre de l'iode pour un risque chimique.

---

### 🗺️ 8. Audit de Fonctionnement & Transparence Géorisques
* **🟢 Fonctions Réellement Opérationnelles** :
  * **Géolocalisation GPS W3C Réelle** : Récupération des coordonnées physiques matérielles du terminal (latitude, longitude, précision). Géocodage inverse officiel automatique via l'API `geo.api.gouv.fr` ou projection géodésique hors-ligne (Haversine) sur les bassins de référence sans aucun transit serveur.
  * **Recherche de Communes en Direct** : Recherche instantanée parmi les 35 000 communes françaises via l'API publique nationale.
  * **Export d'un Instantané Territorial Réel** : Génération et téléchargement effectif d'un fichier normé `instantane-georisques-[commune]-[date].json` sur votre terminal avec traçabilité explicite du niveau de fiabilité (`OFFICIEL_DIRECT_API`, `OFFICIEL_CACHE_LOCAL`, `OFFICIEL_DIRECT_API_AUCUN_RISQUE_RECENSE` ou `ECHANTILLON_PEDAGOGIQUE`).
  * **Synthèses Communales & Cadre Réflexe** : Consultation hors-ligne des synthèses d'information préventive (DICRIM, PCS), fiches réflexes et contact officiel de la Mairie via l'Annuaire du Service Public (DILA). Les textes intégraux paraphés par les Maires restent opposables auprès des mairies respectives.
* **🟡 Démonstration & Schéma Pédagogique** :
  * **Carte Vectorielle Schématique** : Modélisation didactique légère des périmètres PPI, couloirs TMD et CNPE en SVG natif (maquette d'entraînement sans prétention de Système d'Information Géographique officiel).
* **🔵 Fonctionnalités Indisponibles Hors-Connexion** :
  * **Actualisation en direct de l'API Géorisques** (`georisques.gouv.fr / GASPAR`) et **liens sortants** vers les portails officiels de l'État : nécessitent une connexion Internet active et basculent automatiquement sur le cache local vérifié en cas d'absence de réseau.

---

### 💾 9. Priorité 4 — Unification de la Persistance Locale & Stratégie Double-Niveau
* **Architecture à Double Niveau (IndexedDB Prioritaire + Cache Miroir)** :
  * **IndexedDB (Autorité Principale)** : Moteur asynchrone robuste sans contrainte de quota (magasins dédiés : `settings`, `checklistItems`, `familyPlans`, `inventoryItems`, `localRiskSnapshots`, `quizProgress`). Tous les éléments du kit 72h, le plan familial complet, l'inventaire des vivres et les données de profil y sont conservés durablement.
  * **Miroir Local Synchrone (`localStorage`)** : Cache d'amorçage immédiat pour le thème clair/sombre et les éléments critiques évitant tout flash ou sursaut au rechargement de page.
* **Sauvegarde & Restauration Intégrale V2 (`NRBCOR_BACKUP_V2`)** :
  * Fichier d'archive JSON scellé contenant l'intégralité des données (Kit personnalisé, Plan familial, Membres, Contacts, Inventaire des stocks, Préférences).
  * Validation stricte du schéma avec rétrocompatibilité V1.
* **Purge Sécurisée Totale (Wipe)** :
  * Réinitialisation atomique de l'ensemble des magasins IndexedDB et des clés de cache local sans laisser de résidu.
* **Tableau de Bord & Santé du Stockage** :
  * Diagnostic en direct dans l'écran Paramètres avec monitoring des magasins, estimation de l'espace alloué (`navigator.storage.estimate`) et bouton de vérification d'intégrité.

---

### 📊 10. Priorité 5 — Tableau de bord « Suis-je prêt ? » (Parcours Concret & Mesurable)
* **Score de Préparation Transparent (100 Pts)** :
  * Repose sur **5 piliers audités sans boîte noire** :
    1. *Réserves Vitales (Eau & Alimentation)* — 25 pts (3L/jour/pers + 0,5L/jour/animal, rations sans cuisson, purification).
    2. *Énergie, Éclairage & Communication* — 20 pts (Radio FM/DAB+ indépendante, torches LED, Powerbanks, piles de rechange).
    3. *Santé, Hygiène & Besoins Spécifiques* — 20 pts (Trousse normée, couverture médicale/ordonnances, adaptation PMR/nourrisson).
    4. *Plan Familial & Procédures de Repli* — 20 pts (Contact relais hors-zone > 100 km, point de ralliement, vannes d'arrêt).
    5. *Vigilance Logistique & Maintenance* — 15 pts (Contrôle semestriel, 0 produit périmé, kit calfeutrage hermétique).
  * **Avertissement déontologique rigoureux** : Le score mesure un niveau d'anticipation matérielle selon les guides de la Sécurité Civile mais n'offre aucune garantie d'immunité face aux aléas exceptionnels. Les ordres diffusés par les autorités restent toujours prioritaires.
* **Personnalisation & Besoins Spécifiques** :
  * Prise en compte dynamique de la composition réelle du foyer : adultes, enfants (4-12 ans, PPMS école), nourrissons (lait infantile, couches, sérum physiologique), personnes âgées et animaux de compagnie.
  * Prise en compte explicite des vulnérabilités : personnes à mobilité réduite (PMR), affections de longue durée (stock 15-30j ordonnances), et voisinage d'installations Seveso ou centrales nucléaires (périmètre PPI).
* **Jauges d'Autonomie en Coupure Totale** :
  * *Eau potable* : Heures et jours réels calculés selon les personnes et animaux (+ bouton rapide d'ajout de packs de 9L).
  * *Alimentation de survie* : Rations consommables froides sans cuisson ni électricité.
  * *Éclairage* : Heures d'éclairage LED disponibles avec les piles en réserve.
  * *Énergie & Info* : Recharges smartphone possibles et radio manivelle d'alerte.
* **Éléments Manquants & Actions de Progrès** :
  * Liste triée par criticité (Vital, Sécurité, Logistique) avec bouton d'acquisition en 1 clic mettant à jour IndexedDB et le score en direct.
  * Suivi des échéances de péremption avec alertes à 60 jours et validation de l'audit semestriel ce jour.
  * Actions recommandées hiérarchisées avec estimation du gain de points (+3 à +8 pts).

---

## 🏛️ Corpus Doctrinal et Risques Couverts

| Code | Risque | Scénarios Clés | Actions Réflexes Principales |
|---|---|---|---|
| **N** | **Nucléaire** | Accident de réacteur civil, rejet de radionucléides atmosphériques | Confinement en dur, murs épais, attente de l'ordre préfectoral pour l'iode stable (KI). |
| **R** | **Radiologique** | Source orpheline perdue, dispersion radiologique (bombe sale) | Éloignement immédiat, interposition d'écrans denses (plomb, béton, terre), lavage sans friction. |
| **B** | **Biologique** | Épidémie émergente, dissémination aéroportée d'agents pathogènes | Masque FFP3, barrière cutanée, hygiène stricte, isolement des flux d'air. |
| **C** | **Chimique** | Fuite d'usine Seveso, déraillement TMD, gaz toxiques ou neurotoxiques | Fuite transversale au vent, calfeutrage des aérations, arrêt immédiat de la VMC. |

---

## 🧰 Fiches et Procédures Incluses

* 🧴 **Déshabillage & Décontamination Pas-à-Pas (8 étapes)** : Délimitation de sas souillé, découpe des vêtements sans secouer, double ensachage hermétique étanche, rinçage cutané doux à l'eau claire.
* 💊 **Calculateur d'Iodure de Potassium (KI 65mg)** : Posologie certifiée selon l'âge (nouveau-né, nourrisson, enfant, adulte, femme enceinte).
* 🚪 **Guide Confinement Étanche & Simulateur Didactique d'Air** : Modèle volumétrique indicatif de renouvellement d'air en pièce calfeutrée avec avertissement formel interdisant d'interpréter ce calcul comme une garantie de survie.
* 📢 **Simulateur Sonore du Signal National d'Alerte (RNA)** : Synthétiseur Web Audio API reproduisant le cycle réglementaire (1 min 41 s x 3) et le signal de fin d'alerte (30 s continu).
* 📋 **Checklist Paramétrique du Kit 72h** : Rations, lampes dynamo, radio FM, pharmacie d'urgence et inventaire avec alerte de péremption.
* 🧭 **Mon Plan Familial de Mise en Sûreté** : Points de ralliement, mode discret pour masquer les données à l'écran, et bouton de purge complète sécurisée.
* 🗺️ **Module Géorisques & Analyse Territoriale** : Consultation des arrêtés préfectoraux GASPAR en direct ou mis en cache local, échantillon didactique d'entraînement distinct, coordonnées officielles de la Mairie et schéma vectoriel d'incidence.

---

## 🖥️ Application de Bureau (Debian, Windows, macOS)

Solution de secours si la PWA ne peut pas être utilisée sur le téléphone : la même application, **100 % hors-ligne**, empaquetée avec Electron (dossier [`desktop/`](desktop/)). Les binaires sont attachés à chaque [release GitHub](https://github.com/nouhailler/NRBCOR/releases).

**Installation en une commande** (dernière version, sans avertissement de sécurité) :

```bash
# Linux (Debian/Ubuntu : paquet .deb ; autres : AppImage) et macOS
curl -fsSL https://nrbcor.swinux.ch/install.sh | sh
```

```powershell
# Windows 10/11, dans PowerShell (pour l'utilisateur courant, sans droits administrateur)
irm https://nrbcor.swinux.ch/install.ps1 | iex
```

Les scripts ([`public/install.sh`](public/install.sh), [`public/install.ps1`](public/install.ps1)) sont servis par Cloudflare Pages avec le site ; `NRBCOR_VERSION=1.2.2` force une version précise. Installation manuelle :

| Système | Fichier | Installation |
|---|---|---|
| Debian / Ubuntu | `NRBCOR-<version>-linux-amd64.deb` | `sudo apt install ./NRBCOR-<version>-linux-amd64.deb`, puis « NRBCOR » dans le menu |
| Autres Linux | `NRBCOR-<version>-linux-x86_64.AppImage` | `chmod +x NRBCOR-*.AppImage && ./NRBCOR-*.AppImage` |
| Windows 10/11 | `NRBCOR-<version>-windows-setup-x64.exe` | Lancer l'installeur (sans droits administrateur) |
| macOS 12+ (Intel & Apple Silicon) | `NRBCOR-<version>-macos-universal.dmg` | Glisser NRBCOR dans Applications |

> ⚠️ **Binaires non signés** (pas de certificat éditeur) :
> * **Windows** : SmartScreen affiche « Windows a protégé votre ordinateur » → *Informations complémentaires* → *Exécuter quand même*.
> * **macOS** : Gatekeeper bloque le premier lancement → *Réglages Système → Confidentialité et sécurité → Ouvrir quand même* (ou `xattr -dr com.apple.quarantine /Applications/NRBCOR.app`).

Les données (kit, plan familial…) restent locales à l'ordinateur et ne sont pas synchronisées avec le téléphone : utilisez l'export/import JSON pour les transférer. La géolocalisation automatique peut ne pas fonctionner sur ordinateur : saisissez la commune à la main.

**Construire localement** (plateforme courante) : `npm run build` à la racine, puis `cd desktop && npm ci && npm run dist` (fichiers dans `desktop/release/`). **Publier** : pousser un tag `vX.Y.Z` égal à la version du `package.json` ; le workflow [`desktop-release.yml`](.github/workflows/desktop-release.yml) construit les trois plateformes et crée la release.

---

## 💻 Installation et Commandes de Développement

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-compte/nrbcor.git
cd nrbcor

# 2. Installer les dépendances
npm install

# 3. Lancer l'environnement de développement local (Port 3000)
npm run dev

# 4. Vérifier les types TypeScript
npm run lint

# 5. Exécuter la suite complète de 133 tests fonctionnels & réglementaires
npm test

# 6. Contrôler la conformité éditoriale et la traçabilité doctrinale
npm run check:content

# 7. Compiler l'application pour la production
npm run build
```

---

## 🛡️ Respect de la Vie Privée & Zéro Télémétrie

1. **Aucun cookie de pistage**, aucun identifiant publicitaire, aucune analyse tierce.
2. **Stockage strictement confiné** dans l'espace `IndexedDB` local de votre navigateur (`nrbc-preparation-db`).
3. **Export et Import JSON** sous votre contrôle exclusif pour migrer vos données d'un appareil à l'autre sans jamais transiter par un serveur.

---

## 📜 Mentions Légales & Avertissement

L'éditeur et l'auteur de l'application **NRBCOR** déclinent toute responsabilité quant à l'exactitude, l'exhaustivité, la mise à jour ou l'usage des données, informations, simulateurs et protocoles fournis dans l'application. Cette application est un outil d'information civique et éducatif. En situation de crise réelle ou d'accident technologique, **seules les consignes formelles des autorités publiques (Préfet de département, Ministère de l'Intérieur, Sécurité Civile, SAMU 15, Pompiers 18, Police/Gendarmerie 17) sont valables et opposables.**
