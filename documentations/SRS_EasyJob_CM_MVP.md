# Software Requirements Specification (SRS)
# Easyjob CM — MVP v1.1

> **Statut :** Draft v1.1
> **Dernière mise à jour :** Mai 2025
> **Auteur :** Fondateur Easyjob CM
> **Stack cible :** Next.js 14+ · TypeScript · Supabase · Tailwind CSS · shadcn/ui · next-intl
> **Langues supportées :** Français (par défaut) · Anglais

---

## Table des matières

1. [Introduction](#1-introduction)
2. [Parties prenantes et utilisateurs](#2-parties-prenantes-et-utilisateurs)
3. [Périmètre du MVP](#3-périmètre-du-mvp)
4. [Hypothèses et contraintes](#4-hypothèses-et-contraintes)
5. [Règles métier](#5-règles-métier)
6. [Fonctionnalités détaillées](#6-fonctionnalités-détaillées)
7. [Flux utilisateurs principaux](#7-flux-utilisateurs-principaux)
8. [Modèle de données](#8-modèle-de-données)
9. [Exigences non fonctionnelles](#9-exigences-non-fonctionnelles)
10. [Sécurité et conformité](#10-sécurité-et-conformité)
11. [Points ambigus et décisions ouvertes](#11-points-ambigus-et-décisions-ouvertes)
12. [Hors périmètre MVP](#12-hors-périmètre-mvp)
13. [Critères d'acceptation globaux](#13-critères-dacceptation-globaux)

---

## 1. Introduction

### 1.1 Présentation du produit

Easyjob CM est une plateforme bilatérale de mise en relation entre **chercheurs d'emploi** (candidats) et **entreprises** (PME, commerces, événementiel, restauration, logistique) pour des missions de travail **temporaires** (courte ou longue durée, sans limite maximale fixée) et **permanentes** au Cameroun.

Le modèle s'inspire de Zenjob (Allemagne) et Instaff (UK), adapté aux réalités du marché camerounais : paiement Mobile Money, économie informelle dominante, faible confiance initiale, connectivité variable.

### 1.2 Problèmes résolus

| Problème | Côté candidat | Côté entreprise |
|---|---|---|
| Accès à l'emploi | Canaux informels, non fiables, lents | Recrutement opaque, coûteux, chronophage |
| Confiance | Pas de preuve de fiabilité | Pas de garantie de présence ou de compétence |
| Paiement | Retard, non-paiement | Gestion de paie complexe pour petites missions |
| Traçabilité | Aucune preuve de mission | Pas d'historique RH structuré |

### 1.3 Objectifs MVP

- Valider la liquidité du marché sur Douala et Yaoundé.
- Prouver que le paiement sécurisé via séquestre réduit les litiges.
- Atteindre 1 500 missions/mois d'ici le mois 10.
- Générer un revenu brut de **500 à 1 000 FCFA** par mission confirmée.

### 1.4 Vision long terme (hors MVP)

Assurance mission automatisée, expansion multi-pays (Côte d'Ivoire, Sénégal), marketplace de formations, payroll intégré, application native iOS/Android.

---

## 2. Parties prenantes et utilisateurs

### 2.1 Rôles système

| Rôle | Description | Permissions clés |
|---|---|---|
| `candidate` | Chercheur d'emploi inscrit | Postuler, suivre missions, noter employeurs |
| `candidate_premium` | Candidat abonné premium | Priorisation dans les candidatures, badges avancés, paiement accéléré |
| `company` | Compte entreprise standard | Publier offres, gérer candidatures, valider missions |
| `company_premium` | Compte entreprise abonné | Tout company + options urgentes gratuites, reporting, support prioritaire |
| `admin_support` | Agent service client Easyjob CM | Lire et répondre aux tickets, escalader, consulter profils |
| `admin_ops` | Haut cadre Easyjob CM | Gérer utilisateurs, offres, litiges, paramètres opérationnels |
| `admin_founder` | Fondateur | Accès total, logs complets, configuration système, paramètres financiers |

> **Note :** Les trois groupes admin ont des niveaux d'accès strictement séparés. `admin_support` ne voit jamais les données financières. `admin_ops` ne peut pas modifier les paramètres financiers. Seul `admin_founder` a accès aux taux de commission, aux virements et aux logs de sécurité critiques.

### 2.2 Profils utilisateurs types

**Candidat type A — Étudiant 20-25 ans, Douala**
- Cherche des missions ponctuelles pour compléter ses revenus.
- Utilise un Android d'entrée de gamme, connexion MTN 4G.
- Sensible à la vitesse d'inscription et à la clarté des offres.

**Candidat type B — Demandeur d'emploi 25-35 ans**
- Cherche un emploi permanent ou des missions régulières.
- Dispose de compétences spécifiques (caissier, magasinier, agent d'accueil).
- Veut pouvoir prouver son expérience avec un historique vérifiable.

**Entreprise type A — PME commerciale, Yaoundé**
- Besoin ponctuel de 2-5 agents pour un événement ou une période de pointe.
- Pas de service RH dédié. Décision prise par le gérant.
- Sensible au coût et à la garantie de présence.

**Entreprise type B — Entreprise structurée, Douala**
- Besoins récurrents (remplacement, renfort hebdomadaire).
- Veut un outil de reporting simple.
- Prête à payer un abonnement si la valeur est prouvée.

---

## 3. Périmètre du MVP

### 3.1 Inclus dans le MVP

- [x] Authentification (email/mot de passe, OTP SMS, Google/Facebook comme option secondaire)
- [x] Onboarding guidé par IA pour candidats et entreprises
- [x] Profil candidat avec système de complétude et badges
- [x] Gestion des dates d'expiration des documents candidat
- [x] Profil entreprise avec dossier vérifié par EasyJob (RCCM, NIU, représentant — lot 11, §6.3.1)
- [x] Publication d'offres assistée par IA avec modération admin obligatoire
- [x] Système d'offres multi-jours décomposées par journée
- [x] Catégorisation et paramétrage automatique des offres par l'IA
- [x] Matching IA candidats/offres avec priorité aux anciens travailleurs
- [x] Système de candidature simplifié (sans message) et sélection
- [x] Contrat de mission généré automatiquement (format simple < 3 jours / formalisé >= 3 jours)
- [x] Suivi de mission (statuts candidat + validation entreprise)
- [x] Code de validation de fin de mission
- [x] Système d'évaluations réciproques
- [x] Paiement sécurisé par mission sans portefeuille permanent (Mobile Money MTN/Orange)
- [x] Remboursement automatique du surplus à l'entreprise
- [x] Système de délai de paiement candidat selon profil (premium + note)
- ~~[x] Système Sandbox (niveaux de confiance progressifs, configurable admin)~~ Retiré le 2026-11-08 (lot 9b, §5.2) : la réputation affichée est la note des évaluations de missions.
- [x] Sanctions automatiques pour absences et annulations tardives
- [x] Abonnements entreprise et candidat premium
- [x] Dashboard admin complet avec 3 niveaux d'accès
- [x] Chatbot IA support + escalade humaine
- [x] Multilingue FR/EN
- [x] Notifications (push, SMS, email)
- [x] Système de litiges basique

### 3.2 Hors périmètre MVP

Voir section 12.

---

## 4. Hypothèses et contraintes

### 4.1 Hypothèses produit

- Les utilisateurs ont accès à un smartphone Android avec connexion data.
- Mobile Money (MTN MoMo / Orange Money) est le moyen de paiement principal.
- La langue principale est le français, l'anglais est nécessaire pour Buéa et certains candidats.
- Les missions peuvent être de courte durée (1 jour) ou de longue durée (plusieurs semaines ou mois), sans limite maximale.

### 4.2 Contraintes techniques

- L'application doit fonctionner correctement sur des connexions 3G lentes.
- Les pages doivent se charger en moins de 3 secondes sur mobile.
- Le backend est hébergé sur Supabase + Vercel (infrastructure serverless).
- Pas d'application native au MVP — PWA ou web responsive uniquement.

### 4.3 Contraintes réglementaires

- Respect de la loi camerounaise sur la protection des données personnelles.
- Les contrats générés doivent être conformes au Code du travail camerounais.
- La collecte du NIU implique une vérification minimale de l'existence légale de l'entreprise.
- Les règles de pause obligatoires s'inspirent des standards européens (voir section 5.4).

---

## 5. Règles métier

### 5.1 Règles générales

- Toute mission doit être contractualisée (contrat généré à la sélection). La signature n'est pas exigée avant le début du travail : voir la décision du 2026-11-06 au §6.7 (signature du candidat requise pour le paiement).
- Le paiement doit être confirmé (fonds bloqués) avant que l'offre ne soit soumise à la modération admin.
- Un candidat ne peut pas postuler à une offre si son profil est incomplet à moins de 60%. En plus du seuil de 60%, trois champs dits **essentiels** (identité complète, CNI vérifiée non expirée, compte Mobile Money vérifié) sont bloquants en propre : ils doivent être validés même si le pourcentage global atteint 60% (voir §6.2 et §6.6).
- **Décision produit du 2026-11-10 (lot 9d), CNI en cours de validité :** toute **nouvelle** candidature exige une CNI vérifiée et non expirée, y compris sur une offre sans document requis. Contrôle en base dans `apply_to_job`, au moment de la candidature, sur `candidate_profiles.cni_expires_at` (colonne `date` ; convention inchangée : valide jusqu'à 00:00:00 UTC du jour d'échéance inclus, expirée juste après ; sans date, valide), indépendamment du passage de la tâche planifiée des rappels. Refus : code `cni_expired`, HTTP 403, avec l'état `expired` (pièce expirée), `renewal_pending` (nouvelle pièce soumise, en vérification) ou `renewal_rejected` (nouvelle pièce refusée, complément demandé). L'accès reprend à l'approbation d'une pièce dont la date d'échéance n'est pas dépassée ; `moderate_cni` refuse désormais une approbation sans date valide (`cni_expiry_invalid`), le défaut « naissance + 10 ans » étant passé pour un adulte. Candidatures, sélections, contrats et missions existants ne sont pas relus ; les étoiles acquises sont conservées (la CNI n'entre pas dans la réputation, et une CNI en renouvellement — date d'échéance passée — reste comptée dans la complétude).
- Les évaluations sont obligatoires après chaque mission terminée (bloquantes pour la mission suivante si non soumises après 48h). **Décision produit du 2026-11-07 (lot 7c) :** la note de l'entreprise par le candidat est obligatoire (tâche « Noter l'entreprise » affichée dès l'acceptation du code de fin, jusqu'à la note) ; la note du candidat par l'entreprise est facultative et ne bloque aucune étape. Une seule évaluation par auteur, mission et sens. Le blocage de la mission suivante après 48 h n'est pas encore appliqué.

#### 5.1.1 Verrouillage des informations vérifiées — mise à jour initiée par l'admin

Pour éviter qu'un candidat ne contrevienne aux informations personnelles et documents **déjà vérifiés** (intégrité de l'identité vérifiée côté CNI), les données vérifiées sont **verrouillées** pour le candidat :

- **Scope verrouillé** (si `cni_verified = verified`) : identité (`first_name`, `last_name`, `date_of_birth`) + documents CNI (recto/verso/selfie). Hors périmètre : bio, ville, quartier, géolocalisation, compétences, photo de profil, Mobile Money.
- **Déverrouillage** : uniquement si un administrateur (`admin_ops` / `admin_founder`) a initié une **demande de mise à jour** (`profile_update_requests` en statut `pending` couvrant le groupe `identity` et/ou `cni_documents`). **Lot 9d — renouvellement :** une CNI vérifiée dont la date d'échéance est passée libère ses photos (groupe `cni_documents`) sans demande ; l'identité reste verrouillée. L'envoi d'une photo repasse la CNI en `pending` (renouvellement soumis).
- **Canaux d'information** : la demande se matérialise **à la fois** (1) en **notification** (centre `notifications`, type `document_status`) et (2) en **tâche** (page *Tâches*, carte dédiée + modal détaillant le motif de l'admin).
- **Exécution** : le candidat ouvre la page *Modifier mes informations* ; les champs déverrouillés y sont actifs ; l'admin peut suivre le motif (colonne `reason`) ; la date d'initiation (colonne `created_at`) est tracée.
- **Révérification obligatoire** : la résoumission d'un champ déverrouillé repasse `cni_verified` à `pending` (même mécanisme que T1 — SRS §6.2/§6.6). Le candidat ne peut pas contourner la révérification en changeant uniquement la DOB ou un nom partiel sans déclencher la ré-évaluation.
- **Clôture automatique** : la demande `pending` passe `done` dès que le candidat exécute la mise à jour (seules les lignes couvrant un groupe effectivement modifié sont clôturées, jamais celles qui se contentent de rester `pending`).
- **Garde-fou RLS** : la RLS garantit (1) que le candidat ne peut lire que ses propres demandes `pending`, (2) que seul un admin `admin_ops/admin_founder` peut créer/annuler une demande, (3) que le candidat ne peut la clôturer qu'en `done`. Le serveur reste la source de vérité (masquage client = confort seulement, jamais le seul contrôle).
- **UI admin d'initiation** : incluse en **T8** (refonte dashboard admin) ; l'endpoint `POST /api/admin/profile-update-requests` est disponible depuis T2.

### 5.2 Réputation EasyJob (remplace le système Sandbox)

**Décision produit du 2026-11-08 (lot 9b) :** les niveaux Sandbox (Nouveau, Confirmé, Fiable, Expert), le niveau minimum des offres, le « mode Sandbox » (missions d'initiation) et leurs seuils configurables sont **supprimés**.

**Décision produit du 2026-11-09 (lot 9c) :** la réputation affichée n'est plus la moyenne des avis. Chaque candidat et chaque entreprise a une **réputation EasyJob** de 0 à 5 étoiles, par demi-étoiles, calculée en base (migration `20261109120000_reputation_stars.sql`, suivi `docs/audit/AUDIT.md` §26). Chaque catégorie est plafonnée séparément ; le total est la somme.

| Catégorie | Candidat | Entreprise | Règle |
|---|---|---|---|
| Profil | 1 étoile | 1 étoile | Complétude ≥ 50 % → ½, 100 % → 1. Candidat : `profile_completion_pct` (§6.2). Entreprise : secteur 20, description de plus de 20 caractères 20, logo 15, ville et adresse 15, RCCM ou NIU 15, nom et téléphone du contact 15 (mêmes critères que l'écran de profil). |
| Expérience et engagements | 2 étoiles | 2 étoiles | Solde de 0 à 20 unités ; 5/10/15/20 unités → ½/1/1½/2. Candidat : +1 par mission réalisée : toutes ses journées confirmées, par le code de fin, par le support après confirmation explicite de l'entreprise (lot 15) ou par décision du support après instruction et double validation (lot 16). Entreprise : +1 par offre réalisée, une seule fois, quel que soit le nombre de places, de candidats ou de journées, sous-offres regroupées (règle du lot 12 ci-dessous). Un manquement confirmé retire 5 unités. |
| Avis reçus | 1 étoile | 2 étoiles | Note 4 ou 5 → +1, 3 → 0, < 3 → −5. Solde de 0 à 10 (candidat) ou 0 à 20 (entreprise) ; 5 unités → ½ étoile. Seuls comptent les avis du parcours de mission, sur une mission dont le travail est confirmé (code de fin, confirmation par le support, lot 15, ou décision exceptionnelle, lot 16), non invalidés par une contestation. |
| Compétences vérifiées | 1 étoile | — | ½ par compétence distincte dont un justificatif lié est approuvé et valide ; deux justificatifs d'une même compétence comptent une fois. Compétence de conduite : permis approuvé, valide et de catégorie couvrante (§6.14.2). Validité : règle de la candidature (§6.14). Un renouvellement compte après approbation ; un diplôme sans échéance reste valable. |

- **Rejeu déterministe.** Les soldes sont rejoués dans l'ordre chronologique des événements, avec les bornes appliquées à chaque événement. Une contestation acceptée sur un avis ancien, ou l'annulation d'un manquement par le support, donne le même résultat qu'un calcul complet.
- **Manquements — application (implémentée).** Une décision de manquement confirmée (ligne non annulée de `reputation_incidents`) retire 5 unités d'expérience, au moment du fait, dans le rejeu. Pour l'entreprise, trois décisions en 90 jours donnent un seul retrait. L'annulation d'une décision par le support rétablit le solde. La base ne contrôle que la cohérence des faits (mission ou offre de la partie concernée ; pas de manquement sur une mission dont une journée est confirmée, par code ou par le support).
- **Manquements du candidat — décisions validées le 2026-11-17 (appliquées aux lots 17b–17c, encadré ci-dessous).** Après sélection, le candidat Free annule sans sanction au moins **48 h** avant la journée, le candidat Premium au moins **24 h** avant ; les limites exactes sont incluses. Après ce délai, l'annulation reste possible et est signalée au support, dont la décision précède toute sanction : empêchement reconnu → aucune sanction ; annulation tardive injustifiée ou absence injustifiée confirmée → retrait de 5 unités d'expérience. Un même événement ne produit qu'un manquement ; l'abandon de plusieurs journées dans une même demande est un seul événement. Journées au choix : l'annulation vise les journées désignées ; période complète : le support examine la poursuite de l'engagement et le remplacement éventuel ; les réalisations antérieures sont conservées. Le retrait avant sélection reste sans sanction. Un retard suivi du travail peut figurer dans l'avis privé, sans sanction automatique. **Plan retenu (décision validée, appliquée au lot 17a)** : le délai dépend du plan effectif **au moment de la sélection réussie**. Il est figé avec l'instant de sélection pour chaque journée de l'engagement (`mission_day_commitment_terms`) ; une activation, une prolongation, un arrêt ou une échéance ultérieurs ne le modifient pas. **Délai de réaction (décision validée le 2026-11-18, lot 17b)** : si la sélection intervient après le seuil personnel (48 h ou 24 h), le candidat peut se désister sans sanction jusqu'à **sélection + 1 h inclus**. L'origine est l'heure de sélection enregistrée en base. **Notification découverte tardivement (décision du 2026-11-18, lot 17b)** : le candidat peut signaler cette circonstance au support, qui l'examine avant toute sanction ; la création de la notification et sa consultation restent deux faits distincts, sans effet sur l'origine du délai. **Engagements historiques (décision du 2026-11-18, appliquée au lot 17a)** : les journées sélectionnées avant le lot 17a sont marquées `legacy` (plan et délai inconnus). Aucune sanction automatique d'annulation tardive ne leur est appliquée sur la base d'un plan ou d'un délai supposé ; les autres faits restent examinés par le support selon leurs règles. **À arbitrer** (options : `docs/audit/AUDIT.md` §38) : abandon mêlant journées dans et hors délai, remplacement.
- **Lots 17b–17c (intégrés à `origin/main-dev`, `d2f1ecb`, constat Git du 2026-11-25 ; `docs/audit/AUDIT.md` §40).**
  - *Demande* : le candidat choisit des journées d'une même offre, non commencées, avant leur début, et voit un récapitulatif. Une demande est un événement. Le désistement est enregistré tout de suite et l'entreprise prévenue (dates seulement, sans motif ni plan). Une mission entièrement annulée libère sa place, sans prolonger l'échéance de recrutement. Une période interrompue garde sa place (poursuite et remplacement examinés par le support) et ses journées réalisées.
  - *Classement par journée* (conditions figées à la sélection, heure de la base, limites incluses) : dans le délai ; délai de réaction (sélection après le seuil, jusqu'à sélection + 1 h) ; hors délai ; historique (conditions inconnues : aucune sanction automatique).
  - *Hors délai* : motif et choix explicite exigés. « Je n'ai pas de justificatif » : retrait immédiat de 5 unités et un manquement. Justificatif annoncé : attente de la pièce (un envoi échoué ne vaut pas déclaration et peut être réessayé), puis décision motivée d'un `admin_ops` ou `admin_founder` actif. Accepté : aucune sanction. Refusé : retrait de 5 unités et un manquement. Motif « notification découverte tardivement » proposé. Recours sous 7 jours, décidé par un autre agent ; un recours accepté annule le manquement, la réputation et les exclusions sont recalculées.
  - *Un seul manquement par demande*, quel que soit le nombre de journées tardives. Une journée annulée ne peut plus être commencée, confirmée ni signalée comme absence.
  - *Exclusions progressives*, sur toute la vie du compte, avec les annulations tardives retenues : 3 manquements → suspension de 6 mois ; après le retour, 3 nouveaux → 1 an ; après le deuxième retour, 3 nouveaux → exclusion définitive. Durées calendaires calculées par la base. Seuls comptent les faits commis après le retour : un dossier ancien décidé tard reste dans sa période. Historique et cycles conservés. Notification : motif, durée, faits retenus, recours.
  - *Suspensions par cause* (administrative, cycle, fraude) : l'échéance d'une cause ne réactive pas un compte suspendu pour une autre. Le candidat suspendu garde l'accès à ses dossiers, pièces, recours et contestations. Ses engagements futurs ne sont ni supprimés ni transformés en absences (traitement à décider).
  - *Fraude présumée* : signalement et éléments par tout admin actif ; suspension décidée par un ops ou fondateur actif, avec une fin explicite ou jusqu'à levée ; contestation du candidat, maintien ou levée motivés. Aucun barème.
  - *Montant acquis d'un forfait interrompu* : forfait × heures prévues des journées réalisées ÷ heures prévues de toute la période, sur les horaires et le montant du contrat. Durée brute de début à fin (nuit : fin le lendemain), pause non déduite. Valeur exacte conservée, arrondi au franc proposé (demi supérieur) à valider. Journée interrompue ou partiellement effectuée : aucune part automatique, montant « en examen » (jamais présenté comme nul) jusqu'à un accord finalisé (ci-dessous). Information seulement : aucun versement, aucune amende.
  - *Interruption d'une journée commencée (décisions validées le 2026-11-19, le 2026-11-20 et le 2026-11-21, réalisées, intégrées à `origin/main-dev` (`d2f1ecb`) ; remplacent l'accord du 2026-11-18 où l'entreprise fixait le montant)* : le candidat ou l'entreprise « signale une interruption » sur une journée commencée et non confirmée (cause, heure de l'interruption, travail effectué, raison) ; dossier du support, un par journée. L'entreprise ne fixe ni ne modifie jamais un montant. **Pouvoirs** : `admin_support` et `admin_ops` actifs recueillent versions, justificatifs, contacts et notes ; seul `admin_founder` actif propose ou modifie un montant motivé, prolonge son délai, clôt le dossier ou finalise manuellement un accord, sans seconde validation (la double validation du lot 16 est refusée sur ce parcours ; les autres parcours de litiges sont inchangés) ; un ancien jeton d'admin suspendu est refusé. **Délais** (heure du serveur, contrôlés à chaque action, jamais par la tâche planifiée) : chaque partie a 72 h à compter de la demande qui lui est adressée (version de l'autre partie dès l'ouverture, demandes du support), réponse acceptée jusqu'à l'échéance incluse et refusée après ; à l'échéance, examen du fondateur avec les éléments disponibles (le silence ne prouve ni réalisation, ni absence, ni faute) ; 48 h pour répondre à une proposition (expiration sans deux acceptations, refus immédiatement non accepté et retour au fondateur) ; 72 h pour le fondateur ensuite (clôture motivée ou prolongation exceptionnelle : une seule par dossier, motif et date de fin explicite, 7 jours au plus après l'échéance prolongée), dont le dépassement est visible dans sa file et rappelé, jamais tranché automatiquement. **Avis** : uniquement dans l'application ; mise à disposition et consultation observée enregistrées séparément ; avis initial, rappel avant l'échéance et avis d'expiration, sans doublon. **Proposition** : montant motivé du fondateur, sans prorata ni répartition par étapes, identique pour les deux parties qui acceptent chacune pour son compte ; toute modification crée une version, annule les acceptations et rouvre 48 h ; tout est conservé. **Finalisation** : jamais sur une proposition expirée, refusée ou acceptée par une seule partie ; après deux acceptations valides, code reçu même avant la fin prévue (l'échéance n'annule pas l'accord), provenance « partial » ; code non remis : recours immédiat, puis finalisation manuelle du fondateur au montant accepté (provenance « partial_support ») ; jamais une réalisation complète ni le montant initial ; contrat signé et journées confirmées intacts. **Clôtures** : « interruption non établie » (parcours normal rétabli) ; « désaccord non résolu » (journée non confirmée, aucun montant définitif, ni renoncement, ni remboursement, ni sanction) ; un signalement identique ne rouvre rien ; un nouvel élément reste recevable pour examen sans rouvrir le blocage. **Bornes validées** : montant entier en XAF de 0 au plafond, sans multiple imposé ; plafond lu dans le contrat figé (jamais dans l'offre) = montant initial pour une mission d'une journée, sinon part de la journée selon les horaires contractuels et la formule du lot 17c, seul le plafond étant arrondi à l'entier inférieur ; le plafond encadre la proposition sans calculer la valeur du travail ; un montant de 0 exige les mêmes garanties (motif, affichage, acceptation explicite des deux parties). **Réexamen** : une partie peut signaler une erreur dans une décision du fondateur ; le fondateur seul maintient, rouvre (décision précédente conservée) ou renvoie à un traitement distinct ; la demande ne change ni blocage ni délai et ne modifie jamais un accord accepté ou réglé. **Suivi** : montant reconnu, proposition en attente, montant accepté et finalisation affichés, jamais présentés comme versés ; « Interrompue — règlement non résolu » pour un désaccord ; les autres journées d'une mission suivent leur parcours. Exemples : `docs/audit/AUDIT.md` §40. Aucun versement ni remboursement.
  - *Encore ouverts* : délai de complément d'un dossier sans pièce ; traitement des engagements futurs d'un candidat suspendu ; manquement annulé dans un cycle déjà suivi d'un autre ; unité « offre » de l'entreprise après un désistement ; remplacement ; arrondi et pauses ; durée d'une journée partielle ; durée et critères de la fraude ; suites de l'annulation par l'entreprise (retrait ciblé d'un candidat, réputation, frais et indemnités : lot 17d, `docs/product/DECISIONS.md` ANN-08, REP-04, MNT-04).
  - *Interventions du support sur les engagements (lot 17d-3, intégré à `origin/main-dev`, #61, `db74aa2` ; `docs/audit/AUDIT.md` §47)*. Règles : `docs/product/DECISIONS.md` ANN-17, ANN-18, SAN-08 (validées le 2026-11-23). **Retrait ciblé** : demande tracée de l'entreprise, motivée ; décision d'un ops ou fondateur actif avant le début ; annulation imputée à l'entreprise, candidat prévenu sans le motif. **Candidat suspendu** : la suspension ouvre une tâche du support ; seul un ops ou fondateur actif annule les journées couvertes, après revérification ; entreprise prévenue « candidat indisponible », sans cause ; le candidat suspendu demande l'annulation au support (l'ancien désistement lui est fermé), sans manquement ; une levée ne restaure rien. **Constat d'absence injustifiée** (modalités validées le 2026-11-24, `docs/product/DECISIONS.md` SAN-08) : distinct de la décision sur la réalisation du travail, sans dossier du lot 16 exigé ; décision bloquée par une contestation sur la réalisation encore en instruction, une proposition en attente ou un recours non résolu ; aucune conclusion d'absence injustifiée sur une journée confirmée, commencée, partielle ou ambiguë ; issues « absence injustifiée établie » ou « non établie » (cette dernière ne confirme ni le travail ni un droit au paiement) ; 72 h à compter de la notification d'ouverture et 7 jours de recours à compter de la notification de la décision, créées dans la même transaction (une notification créée n'est pas une notification lue) ; recours des deux parties examiné par un ops ou fondateur distinct des validateurs, infirmation qui conserve les décisions et rouvre l'instruction ; nouveaux éléments transmissibles à tout moment, sans plafond cumulatif : avant la décision finale, ils rendent périmée la proposition qui ne les inclut pas (relecture exigée, aucun délai prolongé) ; après, ils s'ajoutent à l'historique sans réouverture ; « absence injustifiée non établie » reste compatible avec une confirmation ultérieure du travail ; `admin_support` instruit sans décider ; aucun effet sur la réputation, les sanctions ni les montants. **Retrait ciblé** : réexamen motivé d'un refus, sans annulation automatique, un seul par refus (contrôle serveur) ; nombre de réexamens après des refus successifs à décider. Journées annulées : disponibilité libérée (ECH-09) ; aucune place rouverte, aucun remplacement.
  - *Constats prouvés (lot 17d-0, 2026-11-19 ; aucune règle modifiée)* : un désistement complet (candidature retirée) ne prive pas l'offre de l'unité « offre réalisée » si ses autres engagements sont confirmés ; une période abandonnée en cours (candidature restée sélectionnée, mission annulée) la bloque sans issue. Une absence ne produit aucun manquement : depuis le lot 16, son dossier se tranche par double validation sur la réalisation du travail (« établi » = journée confirmée ; « non établi » = aucune absence fautive) ; aucune issue ne qualifie une absence injustifiée et la nature `candidate_no_show` n'a aucun producteur.
  - *Annulation par l'entreprise après sélection (lot 17d-2, intégré à `origin/main-dev`, `6167235` ; `docs/audit/AUDIT.md` §45)*. Règles : `docs/product/DECISIONS.md` ANN-06 (délai, limites, figement, qualification), ANN-04 (un événement par demande, instruction du 2026-11-22), ANN-08 (éléments appliqués, à confirmer). Le plan effectif de l'entreprise est figé par journée à « Signer et sélectionner » (Free 48 h, Premium 24 h) ; un changement ultérieur de plan n'a aucun effet ; un engagement antérieur reste « délai inconnu ». L'entreprise choisit des dates entières de l'offre (tous les candidats encore engagés ce jour-là), futures et non commencées ; l'écran montre journées, candidats (prénom et initiale), conséquences et qualification calculée par la base avant la confirmation ; une journée tardive exige un accord explicite ; motif obligatoire, visible par l'entreprise et l'administration seulement (ANN-15). Le retrait d'un seul candidat d'une journée, sans faute de sa part, est réservé au support (ANN-16 ; parcours et habilitations à cadrer, aucun outil livré). Une seule transaction : événement, journées annulées (plus de début, de confirmation ni de signalement), missions sans journée restante annulées par l'entreprise, avis aux candidats (offre et dates, « non imputée »), audit ; relance idempotente. Conservés : contrat signé, candidature sélectionnée, place, journées confirmées et montant reconnu. Aucune sanction, aucun frais, aucune indemnité, aucun remboursement, aucun manquement du candidat, aucune réouverture ni remplacement (ANN-14 non déclenché). Journée dont le début est atteint : refus et orientation vers l'interruption (journée commencée) ou le support. Une journée annulée avant son début, par l'une ou l'autre partie, libère le créneau du candidat (ECH-09, ci-dessous). Les horaires d'un engagement sont figés pour tout auteur applicatif, clé service comprise (ECH-02).
  - *Recrutement de remplacement après désistement (lot 17d-4a, intégré à `origin/main-dev` ; lot 17d-4b, e-mails, terminé et vérifié localement avec un fournisseur simulé, commité et poussé, non fusionné, **activation réelle en attente des prérequis** ; lot 17d-4c, période commencée, implémenté et vérifié localement ; `docs/audit/AUDIT.md` §49 à §60)*. Règles : `docs/product/DECISIONS.md` ANN-14 (principe, destinataires, livraison progressive), ANN-20 (candidat désisté exclu des journées abandonnées), ANN-19 (période commencée : décidée le 2026-11-25, modalités validées le 2026-11-27, lot 17d-4c ; `docs/audit/AUDIT.md` §59 et §60), ANN-21 (e-mails : décidé le 2026-11-26), ANN-22 (avis quand l'entreprise ne peut pas recruter : décidé le 2026-11-26). Un désistement enregistré qui libère une journée au choix, ou une période complète avant son début, ouvre un cycle de remplacement tracé s'il reste au moins 4 h avant le début concerné ; confirmations et sélection jusqu'à H−2 ; seules les places réellement libérées sont ouvertes ; horaires, première publication, régime et échéance initiale inchangés. Avis dans l'application aux destinataires d'ANN-14. E-mail (lot 17d-4b, ANN-21) aux seuls candidats destinataires qui ont activé explicitement ces alertes (désactivables, aucun consentement rétroactif), jamais à l'entreprise ; revérifié juste avant chaque appel au fournisseur (cycle ouvert, places, date, entreprise autorisée, destinataire, préférence) ; aucune nouvelle tentative n'est faite après la fermeture du cycle, mais une tentative autorisée juste avant peut encore être acceptée ou livrée après celle-ci ; le lien ouvre l'offre et ne confirme rien ; aucun motif, justificatif ni donnée privée ; données d'envoi effacées au premier passage du balayage à partir de 90 jours après la création de la ligne d'envoi (ANN-21). Un échec d'e-mail n'annule ni ne bloque le désistement, le recrutement ou l'avis dans l'application. **L'envoi réel n'est pas activé** : il réutilisera le compte Resend et l'expéditeur `noreply@easyjobcm.com` déjà employés par le SMTP de Supabase Auth (réglage non modifié), avec une clé dédiée encore à créer ; domaine, droits et offre restent à vérifier ; l'adresse de réponse prévue (`support@easyjobcm.com`) n'existe pas encore et n'est pas configurée ; l'écran de préférence indique que l'envoi n'est pas en service. Confirmation d'intérêt explicite, y compris pour une candidature encore en attente : nouvelle candidature liée au cycle, l'ancienne n'est jamais réactivée. « Signer et sélectionner » revérifie places, entreprise, profil, CNI, documents, disponibilité et marge de 3 h, et crée un nouveau contrat. Aucun déclenchement pour une absence signalée, une suspension, une annulation par l'entreprise ou une intervention du support. Une annulation par l'entreprise d'une date couverte par un cycle ferme ce cycle et neutralise ses places dans la même transaction ; aucun cycle ne s'ouvre sur une date annulée. Plus généralement, une date annulée par l'entreprise n'accepte plus de candidature ni de sélection, même si son échéance initiale reste ouverte ; une période complète dont une date est annulée n'est plus ouverte au recrutement. Le retrait ciblé d'un candidat par le support n'annule pas la date. Quand le dossier de l'entreprise n'est pas valide ou que son compte est suspendu, les avis (application et e-mail) sont retenus ; au rétablissement, les avis encore pertinents sont envoyés une fois, sans prolongation du cycle (ANN-22). Lecture, candidature et sélection gardent leurs règles propres (un compte suspendu ne bloque que la sélection). **Période déjà commencée (lot 17d-4c, ANN-19)** : un désistement enregistré du candidat sélectionné sur une période complète déjà commencée — il peut garder certaines journées — ouvre un cycle limité aux journées abandonnées, futures, non commencées, non annulées par l'entreprise et dont le début est à au moins 4 h ; une journée exclue ne bloque pas les autres ; l'ensemble est figé à l'ouverture, ouverture et fermeture H−2 se mesurent depuis sa première journée, sans retrait ni prolongement. Le remplaçant signe un nouveau contrat limité à ces journées, aux horaires du contrat initial, d'un montant fixe égal au montant du contrat initial × minutes prévues de ces journées ÷ minutes prévues de toute la période, total arrondi une fois au franc inférieur (règle propre à ce contrat : ni règlement partiel ni versement) ; journées et montant sont présentés avant la confirmation et la signature. Les écrans nomment ce contrat « contrat source du candidat remplacé » : c'est celui que lit le calcul (contrat de la candidature qui se désiste, le contrat initial pour un premier remplacement). Un remplaçant qui se désiste, même avant le début de son propre contrat, ouvre un nouveau remplacement si les journées et les seuils sont admissibles : son contrat sert de source (toutes ses journées reprises → son montant ; sinon prorata de ses minutes prévues sur toutes les journées de ce contrat, total arrondi une fois au franc inférieur), la filiation est conservée et aucun cycle existant n'est prolongé ni rouvert. Montant nul après arrondi : aucun cycle ni contrat à zéro, raison tracée, entreprise informée par l'avis d'information « Remplacement non ouvert », envoyé immédiatement même si son dossier est invalide ou son compte suspendu, une seule fois par événement (relance comprise), sans nouvel envoi au rétablissement ; il n'ouvre aucun cycle ni aucun droit de recrutement (ANN-22, option A validée le 2026-11-29) ; désistement conservé, aucun montant minimum. Le candidat à l'origine d'un désistement n'est exclu que des journées qu'il a abandonnées, dans les cycles qui remplacent ces engagements, remplacements successifs compris ; aucune exclusion générale de l'offre (arbitrages validés le 2026-11-27, ANN-19 et ANN-20). La fiche du contrat s'intitule « Remplacement · N journées » et précise que l'engagement porte sur toutes les journées listées. L'e-mail ne donne aucun montant : il précise que le remplacement ne concerne que les journées indiquées et renvoie à l'offre pour le montant et la confirmation (présentation validée le 2026-11-27). Contrat, travail confirmé et montant reconnu du premier candidat restent inchangés ; sa place n'est pas comptée deux fois. Capacité contrôlée journée par journée ; plusieurs désistements donnent des cycles distincts, chacun avec son contrat source et son montant. Une annulation ultérieure par l'entreprise d'une date de l'ensemble ferme le cycle. Aucun cycle pour un désistement partiel d'une période non commencée, une interruption, une absence, une suspension ou une annulation par l'entreprise. Aucun frais, sanction, paiement ni garantie de remplacement.
- **Manquements de l'entreprise — conditions (à arbitrer, non implémentées).** *Renvoi (2026-11-22)* : la qualification d'une annulation tardive par l'entreprise suit ANN-06 (48 h Free, 24 h Premium ; seuil de 12 h remplacé, ANN-07), livrée en 17d-2 sans aucune conséquence ; le texte ci-après est conservé pendant la transition. Délai d'une annulation tardive (12 h, repris du §5.3, provisoire), cas d'une offre partiellement pourvue, imputabilité, justificatif d'absence (§11.9). Aucun de ces seuils, ni les délais du candidat, n'est encodé : ils ne déclenchent ni n'écartent aucune sanction. Ils seront appliqués par le parcours qui écrira la décision (lot 17 « Engagements et annulations », `docs/audit/PLAN_ACTION.md`). Un code jamais saisi ou une correction du support ne sont pas des fautes. **Dépendance :** aucun parcours d'annulation ni de constat d'absence n'existe encore ; aucune sanction n'est déduite.
- **Indépendance.** Le score ne dépend ni de l'abonnement ni du premium. Il ne conditionne pas la candidature : restent exigés le compte actif, l'inscription terminée, le profil ≥ 60 %, l'identité vérifiée (§6.6), une offre publiée avec des places disponibles, les documents requis valides (dont le permis) et les justificatifs des compétences.
- **Confidentialité.** Un tiers ne voit que les étoiles graphiques, avec un libellé accessible (« Réputation EasyJob : 3,5 étoiles sur 5 »), jamais la moyenne, le nombre d'avis, les motifs ni les commentaires (§6.9).
- **Données sources.** `average_rating` et `review_count` restent calculés comme données sources ; la réputation est une projection distincte (`reputation_scores`). `completed_missions` compte désormais les missions réalisées (toutes leurs journées confirmées, par code ou par le support).
- Le score de fiabilité (`reliability_score`, jamais calculé) n'est pas montré aux entreprises ; il reste visible en lecture sur la fiche admin.

Texte d'origine (supprimé le 2026-11-08), pour mémoire :

> Les seuils ci-dessous sont les **valeurs initiales configurables** depuis le dashboard `admin_founder`. Ils peuvent être modifiés à tout moment sans redéploiement.
>
> | Niveau | Condition de déblocage (valeurs initiales) | Types d'offres accessibles |
> |---|---|---|
> | Niveau 0 — Nouveau | Inscription validée | Missions faible risque (distribution de flyers, aide logistique simple) |
> | Niveau 1 — Confirmé | 1 mission réussie + note >= 3.5/5 | Missions intermédiaires (accueil, assistance vente) |
> | Niveau 2 — Fiable | 3 missions réussies + note >= 4/5 + profil >= 80% | Missions à responsabilité (caissier, gestion de stock) |
> | Niveau 3 — Expert | 10 missions + note >= 4.5/5 + badge vérifié | Toutes missions, priorisation dans le matching |
>
> > **Badge vérifié (Niveau 3)** — voir décision formalisée en §11.11 : le badge vérifié désigne exclusivement l'**identité vérifiée** (CNI validée par un admin, `cni_verified = verified`). La vérification de compétences par documents (§6.14) n'élargit pas cette condition tant qu'une évolution du Sandbox n'est pas explicitement validée par `admin_founder`.

### 5.3 Règles de paiement candidat

Le délai de paiement dépend du profil du candidat, après validation de la mission par l'entreprise :

| Situation | Délai de paiement |
|---|---|
| Candidat premium **ET** note >= 4 étoiles | **100%** du montant dans les **48h** |
| Candidat premium **OU** note >= 4 étoiles (mais pas les deux) | **50%** dans les **48h** + **50%** dans les **7 jours** |
| Ni premium, ni note >= 4 étoiles | **100%** du montant dans les **7 jours** |

> **À revoir au lot paiement (lot 9c).** Les délais ci-dessus et la sanction « perd son accès aux missions de niveau supérieur » s'appuient sur l'ancienne note moyenne et sur les niveaux Sandbox, qui ne sont plus des indicateurs (§5.2). Aucun délai de versement n'est implémenté. Le seuil « 4 étoiles » devra être redéfini sur la réputation EasyJob, ou abandonné.

**Règles complémentaires :**
- En cas de litige non résolu sous 48h, le paiement est suspendu et escaladé vers `admin_ops`.
- Les frais de service Easyjob CM sont prélevés automatiquement sur le montant bloqué avant libération.
- En cas d'annulation par l'entreprise à moins de 12h du début, une pénalité de 20% du montant est due au candidat.
- ~~En cas d'annulation par le candidat à **moins de 24h** du début, il perd son accès aux missions de niveau supérieur pendant **7 jours**.~~ Remplacé (décision du 2026-11-17, lot 17) : délais de 48 h (Free) et 24 h (Premium), décision du support, retrait de 5 unités d'expérience (§5.2).
- En cas d'**absence sans justificatif** (no-show), le compte du candidat est **bloqué temporairement pendant 7 jours**. *(Non appliqué. Une absence injustifiée confirmée retire 5 unités d'expérience, §5.2. Les lots 17b–17c appliquent des exclusions progressives aux annulations tardives retenues ; le sort du blocage pour absence reste à décider.)*
- Si le candidat cumule **3 absences sans justificatif valable**, son compte est **banni définitivement**. *(Non appliqué. Remplacé pour les annulations tardives par les exclusions progressives des lots 17b–17c — 6 mois, 1 an, définitive, §5.2 ; pour les absences, à décider.)*

> ⚠️ **Point ambigu #3** — Voir section 11.3 sur l'agrégateur de paiement (décision encore à prendre).

### 5.4 Règles d'offres

Une offre doit obligatoirement contenir les éléments suivants :

- **Titre** de la mission.
- **Catégorie** (attribuée automatiquement par l'IA).
- **Nombre de personnes requises** (par journée).
- **Lieu** : adresse précise + lien Google Maps + référence à un lieu populaire proche + photo du lieu si disponible.
- **Date(s)** de la mission.
- **Durée** journalière (en heures).
- **Durée de pause obligatoire** (calculée automatiquement selon les règles suivantes) :
  - Moins de 6h de travail : pas de pause obligatoire.
  - Entre 6h et 8h30 de travail : **30 minutes** de pause.
  - Plus de 8h30 de travail : **45 minutes** de pause.
- **Salaire** par jour et par personne. Le total par date = nombre de personnes × prix journalier. L'IA vérifie que le montant est raisonnable selon la durée effective (brute moins pause) et le marché camerounais.
- **Compétences requises** (générées et validées par l'IA).
- **Documents requis** (optionnel : casier judiciaire vierge, diplôme, permis de conduire, CNI vérifiée...). Lorsqu'un diplôme ou certificat est exigé pour une **compétence précise**, l'exigence précise le type de document et la compétence concernée (voir §6.14 et §8.1). Le candidat ne peut postuler que si le justificatif correspondant est présent, validé et non expiré (vérification serveur, pas seulement frontend).
- **Équipement demandé au candidat** (ex : chaussures fermées, tenue noire).
- **Équipement mis à disposition par l'entreprise** (ex : tablier, badge).
- **Avantages** (optionnels) : repas offert, remboursement de taxi, prime de présence, etc.
- ~~**Niveau Sandbox minimum requis** (déterminé automatiquement par l'IA selon le type de mission).~~ Retiré (lot 9b, §5.2) : une offre ne peut plus exiger de niveau.
- **Type de mission** (temporaire / permanent) — déterminé automatiquement par l'IA.
- **Instruction de ponctualité** : message automatique rappelant aux candidats d'être présents **30 minutes avant le début** de la mission.

**Règles de validité et modération :**
- Toute offre est soumise à **validation admin** avant publication. Elle ne peut être visible par les candidats qu'après approbation.
- Toute offre détectée comme malveillante (fausse offre, arnaque, demande de frais de dossier) est automatiquement signalée à l'équipe admin et à l'entreprise pour correction. Elle ne sera jamais publiée sans correction validée.
- ~~Une offre expire automatiquement si elle n'est pas pourvue **2 heures avant** la date de début.~~ Remplacé par les échéances du lot 11b ci-dessous (aucun passage automatique au statut `expired`).
- **Échéances de candidature et de sélection (décisions produit validées le 2026-11-11, lot 11b) :**
  - offre publiée en **régime normal** : candidatures et sélections autorisées uniquement avant **H−24** (H = début de l'offre, date et heure lues en heure de Douala) ;
  - offre publiée en **régime urgent** : uniquement avant **H−2** ;
  - à l'instant exact de clôture, toute nouvelle candidature ou sélection est refusée (`recruitment_closed`), en base, y compris en appel direct, avec l'heure de la base (jamais l'horloge du navigateur ni une tâche planifiée) ;
  - le régime est déduit de la **première publication effective** (approbation admin) et de l'horaire alors approuvé : publication à plus de 24 h du début → normal ; publication à moins de 24 h et au moins 4 h avant le début → urgent ; à exactement 24 h (décision confirmée), à moins de 4 h ou après le début → publication refusée (`job_start_too_close`, aussi dès la saisie). Il n'est jamais fourni par l'entreprise ;
  - **date de première publication, régime et échéance sont figés** à cette première publication : jamais recalculés ensuite, ni à la lecture, ni lors d'une nouvelle approbation, ni par aucun auteur (clé service comprise) ;
  - le badge « Urgente » (début dans 24 h ou moins) reste un repère visuel : il ne transforme pas une offre normale en publication urgente et ne prolonge jamais son échéance ;
  - le retour d'une offre après revalidation du dossier entreprise n'est pas une nouvelle publication : régime et échéance inchangés, aucun recrutement hors délai n'est rouvert ;
  - **règle de lancement (décision validée le 2026-11-11)** : après la première publication, les **dates et horaires** d'une offre ne sont plus modifiables en libre-service, quel que soit le plan ou le statut ultérieur de l'offre, même sans candidat sélectionné (`job_schedule_locked`, en base). Renvoyer les mêmes valeurs reste accepté ; les autres corrections restent possibles selon les règles existantes et repassent en modération, sans changer dates, régime ni échéance. Avant la première publication, dates et horaires restent modifiables. Pour déplacer une mission publiée, l'entreprise crée une **nouvelle offre** (nouvelle modération, régime calculé à sa première publication) : aucun transfert automatique des candidatures, et l'ancienne offre et ses engagements ne sont pas annulés. Aucun contournement support dans ce lot ; règle à réexaminer dans les lots « Engagements et annulations » et offres de plusieurs jours ;
  - offres publiées avant ce lot (aucun historique fiable) : closes, dates et horaires figés, sans republication automatique ni date inventée ;
  - après clôture : l'offre quitte la liste des offres ouvertes ; un lien direct reste consultable avec la mention « Les candidatures pour cette offre sont closes » et l'action « Voir les autres offres » ; candidatures, contrats, missions et leurs parcours sont conservés ; la relance d'une sélection déjà réussie retrouve sa mission et son contrat. Clôture du recrutement et fin de mission sont distinctes : le statut de l'offre n'est pas modifié ;
  - aucun frais, paiement ou avantage d'abonnement n'est associé à la publication urgente dans ce lot.
- Une offre peut être marquée **"urgente"** : visible en premier dans les résultats. Option **gratuite pour les comptes premium**, **payante pour les comptes standard**. *(Non appliqué : voir lot 9d et lot 11b ; le régime urgent est déduit de l'horaire à la publication, sans option ni frais.)*
- **Décision produit du 2026-11-10 (lot 9d), urgence calculée :** l'option « urgente » est retirée du formulaire entreprise. Côté candidat (liste et détail), le badge « Urgente » (« Urgent » en anglais) s'affiche automatiquement pour une offre ouverte (publiée, au moins une place libre) dont le début est strictement futur et à 24 h ou moins ; il disparaît au début de l'offre. Dates et heures en heure de Douala (Africa/Douala) ; le badge bascule sur un écran déjà ouvert (minuterie sur l'heure du serveur). L'ancienne valeur `jobs.urgency` n'est plus affichée aux candidats ni utilisée pour classer la liste. Les frais de publication urgente et la mise en avant payante relèvent du lot commercial.
- **Visibilité RLS** : une offre n'est lisible et postulable par un candidat qu'au statut `active` (après approbation admin). Les statuts `draft`, `pending_review`, `pending_moderation`, `rejected`, `filled`, `expired`, `cancelled` sont masqués aux candidats via la policy de lecture `jobs` (seul l'état `active`, ainsi que les offres de l'entreprise propriétaire, sont exposés). Cette règle est appliquée côté base (RLS), pas seulement côté frontend.

**Gestion des offres multi-jours :**
- ~~Une offre couvrant plusieurs journées est automatiquement décomposée en **sous-offres journalières** après validation admin.~~ ~~Chaque candidat peut postuler à **une ou plusieurs journées** selon ses disponibilités.~~ ~~Chaque journée est traitée comme une mission indépendante pour la contractualisation, le suivi et le paiement.~~ Remplacé par les règles du lot 12 ci-dessous.
- **Offres de plusieurs journées (décisions produit, lot 12, 2026-11-11) :**
  - **calendrier** : l'entreprise choisit chaque date travaillée, consécutive ou non (au plus **31 journées travaillées** par offre, décision confirmée le 2026-11-11 : ce n'est pas une limite de 31 jours calendaires, 20 journées réparties sur deux mois sont admises) ; aucun jour n'est ajouté entre deux dates. Horaires communs à toutes les journées ou propres à chacune. Heures lues en Africa/Douala ; une fin à l'heure du début ou avant signifie le lendemain (journée de nuit). Refus en base : date en double, début égal à la fin, chevauchement de deux journées, montant non entier ou non positif. Une offre d'une seule journée garde le parcours simple. Un aperçu (dates, horaires, montants, places) précède l'envoi ;
  - **deux formats** :
    - **période complète** : le candidat s'engage sur toutes les journées ; un montant fixe par candidat couvre toute la période (jamais divisé par journée) ; une candidature, une sélection, un contrat et une mission globale suivie par journée, avec un code par journée et par candidat ; la mission est réalisée quand toutes ses journées sont confirmées ;
    - **journées au choix** : montant par candidat et places propres à chaque journée ; le candidat choisit une ou plusieurs journées (envoi tout ou rien, journées bloquantes nommées), puis peut postuler plus tard aux autres journées encore ouvertes ; chaque sélection produit sa mission, son contrat et son code ; une candidature retirée ou refusée sur une journée n'est pas rouverte ;
  - **publication et échéances** (règles du lot 11b) : période complète, régime et échéance fondés sur le premier début ; journées au choix, régime et échéance propres à chaque journée, fixés à la première publication effective. Si une seule journée n'est plus publiable à l'approbation, toute l'offre est refusée et les journées concernées sont nommées (aucune publication partielle). Une offre au choix reste proposée tant qu'au moins une journée est ouverte ;
  - **calendrier figé** après la première publication (ajout, retrait, date, horaire, format), pour tout auteur ; les autres corrections suivent les règles existantes ;
  - **engagements** : une candidature ne réserve aucune place ; à la sélection, la capacité est vérifiée sous verrou ; un candidat ne peut pas tenir deux engagements distincts qui se chevauchent ou sont séparés de moins de 3 h (exactement 3 h : admis) ; pour une période complète, une seule journée en conflit refuse l'ensemble ; les journées d'une même mission globale ne sont pas des engagements distincts ; **une journée effectivement annulée avant son début, par le candidat ou par l'entreprise, ne bloque plus son créneau ni la marge de 3 h qui lui est attachée** (décision du 2026-11-22, `docs/product/DECISIONS.md` ECH-09 : sans effet sur les contrats, candidatures, conditions figées, justificatifs, sanctions, comptes suspendus ni places ; les autres journées gardent leur contrôle). L'entreprise reçoit un refus sans aucun détail des autres engagements. **Détection dès la candidature (décision confirmée le 2026-11-11)** : le conflit est recherché dès que le candidat postule, sur ses seuls engagements **déjà sélectionnés** (missions non annulées), avec la même marge de 3 h ; une candidature en attente ne bloque rien, ni pour lui ni pour un autre candidat. Le contrôle définitif reste celui de la sélection, sous verrou. **Comportement livré : refus, et non simple avertissement.** Période complète : la candidature est refusée (`schedule_conflict`) et les journées de l'offre en cause sont nommées. Journées au choix : tout l'envoi est refusé (`job_days_unavailable`), les journées incompatibles étant nommées avec le motif `schedule_conflict` ; le candidat peut renvoyer les seules journées compatibles. Rien n'est créé en cas de refus. **Blocage confirmé par le produit (2026-11-12), conflit expliqué avant l'envoi** : la lecture des journées renvoie au candidat, pour chacune, sa compatibilité et un code de motif, calculés par la base avec la même fonction que la candidature et la sélection (jamais le détail de l'autre engagement). Journées au choix : une journée incompatible reste visible, sa case est désactivée et le motif (engagement sélectionné, 3 h minimum) est écrit sous la journée ; les journées compatibles restent cochables. Période complète : les journées incompatibles sont nommées et la candidature est désactivée dès qu'une journée entre en conflit. Une sélection reçue pendant la consultation (signal privé), le retour au premier plan ou la reconnexion relisent la compatibilité : une journée cochée devenue incompatible est décochée, le résumé est mis à jour et le changement est expliqué avant toute confirmation. Une lecture en échec n'est jamais interprétée comme « disponible » : la vérification impossible est affichée avec « Réessayer » et la candidature reste bloquée. Le refus en base demeure pour un écran périmé ;
  - **réalisation** : début disponible 15 minutes avant chaque journée ; à la fin prévue de chaque journée (lot 15), saisie de son code ou, si l'entreprise ne l'a pas remis, contact du support ; confirmation de chaque journée par son code, ou par le support après confirmation explicite de l'entreprise. Une journée non confirmée reste non confirmée, sans sanction automatique, sans annulation des journées suivantes et sans paiement déclenché. Le signalement, la justification, la décision du support, les contestations, remplacements, sanctions et remboursements relèvent du lot « Engagements et annulations » ;
  - **réputation de l'entreprise (décision validée, lot 12)** : une offre rapporte **+1 unité, une seule fois**, quand (1) au moins une réalisation est confirmée (par code ou, depuis le lot 15, par le support après confirmation de l'entreprise), (2) tous ses engagements sont résolus — travail confirmé (toutes les journées d'une mission confirmées, par code ou par le support), ou absence validée avec remboursement effectivement confirmé — et (3) aucun nouveau recrutement n'est possible : l'échéance de recrutement de l'offre (pour les journées au choix, celle de la dernière journée) est atteinte. Sans travail réalisé, aucune unité, même si toutes les absences ont été validées et remboursées. Les sanctions éventuelles sont indépendantes de cette unité. Une offre masquée parce que le dossier de l'entreprise est en revue n'est pas close. Aucun gain provisoire : une offre au choix ne compte pas après une première mission tant que son recrutement reste ouvert. Le calcul est rejoué à partir des données (une invalidation de preuve ou une décision du support le corrige) ; à l'échéance, la tâche planifiée existante recalcule le score sans visite ni nouvelle écriture. **Périmètre livré** : les parcours d'absence validée et de remboursement n'existent pas encore (lots « Engagements et annulations » et paiement) ; aucun statut (`no_show`, mission annulée ou contestée) n'en tient lieu, et le manque de code ne vaut jamais absence : tout engagement dont une journée n'est confirmée ni par code ni par le support empêche l'unité ;
  - **offres antérieures** : une offre sans intervalle reçoit une journée identique à son horaire ; une offre à intervalle (date de fin différente) n'est pas convertie (sens non établi) et ne peut pas être publiée tant que ses dates ne sont pas saisies.

**Modification et réutilisation des offres :**
- ~~L'entreprise peut modifier ou supprimer une offre jusqu'à **12h avant le début**, à condition que le nombre de candidats requis ne soit **pas encore atteint**.~~ Remplacé pour la suppression par le lot 17d-1 ci-dessous ; dates et horaires figés après publication (lot 11b).
- **Suppression et clôture (décisions validées, lot 17d-1, intégré à `origin/main-dev` (`d346aeb`) ; `docs/audit/AUDIT.md` §41)** :
  - *offre jamais publiée, sans engagement* : suppression par l'entreprise (contrôles d'accès existants) ;
  - *offre déjà publiée, sans engagement* : suppression physique refusée (`job_published`) ; **clôture** par l'entreprise propriétaire active, motif obligatoire (10 à 500 caractères, non montré aux candidats), conservée dans l'historique (statut `cancelled`, date de clôture, auteur, statut précédent), trace d'audit ; les candidats ayant une candidature en cours (en attente ou ancienne présélection) sont prévenus une fois dans l'application ; plus aucune candidature, sélection ni refus ensuite. « Déjà publiée » ne dépend pas du statut courant : une offre publiée puis revenue en modération, ou une offre historique (`legacy_publication`), reste publiée ;
  - *offre avec engagement* (candidat sélectionné ou absent, mission, contrat ou pénalité, sur l'offre ou ses sous-offres) : ni suppression ni clôture ; l'entreprise est orientée vers le support (l'annulation après sélection relève d'un autre sous-lot) ;
  - candidatures jamais effacées ni changées en refus, et **figées** à la clôture (décision du 2026-11-24) : ni refus par l'entreprise, ni retrait par le candidat. Elles sont présentées comme historique, jamais « en cours » : le candidat voit « Offre clôturée par l'entreprise » dans son historique, l'entreprise un onglet « Offre clôturée » et aucune candidature « en attente » au tableau de bord ; un lien direct affiche l'offre clôturée sans permettre de postuler ;
  - **historique protégé** : ni l'offre publiée, ni ses candidatures, ni sa clôture ne s'effacent par l'application, clé service et cascades comprises (suppression d'une entreprise, d'un profil ou d'un compte refusée tant qu'elle effacerait cet historique) ; aucun parcours administratif de purge n'est validé (à cadrer avec le lot « Données personnelles ») ; seule une maintenance directe de la base, hors application, le peut ;
  - la perte de validation du dossier entreprise n'empêche pas la clôture ; une revalidation du dossier, une modération ou une écriture privilégiée ne rouvrent jamais une offre clôturée ;
  - offre de plusieurs journées : clôture de l'offre entière seulement, refusée si une journée a un engagement ; aucune clôture partielle ;
  - aucune sanction, aucun retrait d'unité de réputation, aucun paiement ni remboursement : la clôture est un fait tracé, pas un manquement.
- Si le quota est atteint, toute modification nécessite de contacter le service client (sauf comptes premium qui ont accès à la modification directe).
- Une entreprise peut **réutiliser une ancienne offre** en modifiant uniquement les éléments variables (date, heure, nombre de personnes, rémunération) sans repartir de zéro.

### 5.5 Règles de confiance entreprise

Un score de confiance entreprise est calculé à partir de :
- Taux de confirmation des missions publiées.
- Taux d'annulation à moins de 12h.
- Note moyenne reçue des candidats.
- Rapidité de validation de fin de mission.
- Litiges résolus vs. escaladés.

Le score est visible par les candidats sur la fiche entreprise.

> **Décision du 2026-11-09 (lot 9c).** Ce score de confiance est remplacé par la réputation EasyJob de l'entreprise (§5.2) : profil, offres réalisées et engagements (dont les annulations tardives), avis reçus. Les candidats en voient les seules étoiles sur le détail des offres. La rapidité de validation et le ratio de litiges ne sont pas mesurés ; `trust_score` n'est pas calculé.

---

## 6. Fonctionnalités détaillées

### 6.1 Authentification

**Description :** Création de compte et connexion sécurisée.

**Flux :**
1. Choix du type de compte (Candidat / Entreprise).
2. Méthode principale : email + mot de passe OU OTP SMS.
3. Méthode secondaire disponible : connexion Google ou Facebook.
4. Dans **tous les cas** : le numéro de téléphone camerounais doit être saisi et validé par OTP.
5. Vérification email obligatoire.
6. Redirection vers onboarding.

**Critères d'acceptation :**
- Un utilisateur peut créer un compte en moins de 2 minutes.
- L'OTP SMS expire après 10 minutes.
- Un compte inactif depuis 90 jours reçoit une notification de relance.
- Le mot de passe doit contenir au minimum 8 caractères, une majuscule, et un chiffre.
- Le numéro de téléphone est toujours validé par OTP, même via Google ou Facebook.

**Validations Zod côté serveur :**
- Email format valide.
- Mot de passe conforme.
- Numéro de téléphone camerounais (format +237XXXXXXXXX).

---

### 6.2 Onboarding candidat

**Description :** Parcours guidé pour compléter le profil avec l'aide de l'IA.

**Étapes :**
1. Informations personnelles (nom, prénom, date de naissance, ville).
2. Photo de profil.
3. Compétences et secteurs d'activité (choix guidé + suggestion IA). Le **permis de conduire** est une compétence déclarable : upload du document + date d'expiration enregistrée. Toute compétence déclarée peut, de façon **facultative**, être justifiée par un document probant (diplôme, certificat, attestation de formation ou de travail) pour obtenir le statut « Vérifiée » — voir §6.14. Le CV, lui, reste un document général du profil et ne vérifie jamais une compétence à lui seul.
4. Expériences passées (saisie libre + structuration IA).
5. Disponibilités (jours, horaires, mobilité géographique).
6. **Localisation GPS du domicile** : enregistrement de la position GPS depuis le lieu de résidence. Utilisée comme référence pour calculer les distances par rapport aux offres. Peut être mise à jour depuis le profil.
   - **T5 — flux de permission** : le navigateur ne réclame la permission d'accès à la localisation qu'après un geste utilisateur. Le candidat clique sur « Utiliser ma position » → la demande de permission du navigateur s'affiche à ce moment (un indice le rappelle tant que la position n'est pas enregistrée). Le badge « GPS enregistré » (précision ± m quand fournie par l'appareil) confirme le fix ; aucun chiffre lat/lng n'est affiché (principe de confidentialité : l'entreprise ne voit jamais le GPS domicile — US-ONBC, §12).
   - **T5 — coordonnées validées** : les coordonnées lat/lng sont bornées à leurs plages géographiques légales (±90/±180) côté API `identity` et côté onboarding (règle double AGENTS).
   - **T5 — ville** : le catalogue partagé `CAMEROON_CITIES` porte la graphie accentuée « Yaoundé » ; une migration (20260909150000) remplit les anciennes lignes sans accent.
   - **T5.1 — zone de service** : la position GPS du domicile est **référencée aux centres de service** (Douala 4.04°N / 9.69°E, Yaoundé 3.87°N / 11.51°E) et **rejetée** si elle est à plus de 20 km du centre le plus proche (règle `isNearCityZone`, bornes géographiques + zone, côté **API** `identity` ET **onboarding**) — le MVP ne sert que Douala et Yaoundé. Un fix **dans la zone** **auto-remplit** la ville (centre le plus proche) **et le quartier** (reverse geocoding OpenStreetMap Nominatim, 1 seule requête déclenchée par le geste utilisateur) ; en cas d'échec du reverse geocoding, le fix reste valable et le quartier est laissé à saisir. Les villes saisies manuellement sont **bornées au catalogue** `CAMEROON_CITIES` (règle `cityNotServed`).
   - **T5.1 — confidentialité GPS** : les coordonnées lat/lng n'existent que côté candidat ; aucune n'est journalisée ni exposée (badge « GPS enregistré » + précision ± m uniquement).
7. Upload **CNI** (recto/verso) + **selfie tenant la CNI** pour validation admin dans les 24h. La date d'expiration de la CNI est enregistrée et surveillée.
8. Vérification numéro **Mobile Money** (MTN ou Orange). Le nom enregistré sur le compte MoMo **doit correspondre au nom complet du candidat**. Les comptes au nom d'un tiers ne sont pas acceptés.
9. Consentement RGPD local.

**Gestion des documents expirés :**
- La plateforme surveille automatiquement les dates d'expiration (CNI, permis de conduire...).
- Notifications envoyées : 30 jours avant, 7 jours avant, et à l'expiration. **Lot 9c :** tâche planifiée `reputation_expiry_sweep` (pg_cron, toutes les 15 minutes, idempotente via `document_expirations`) pour les justificatifs approuvés de `candidate_documents` et pour la CNI vérifiée (`cni_expires_at`, ligne `document_expirations` de type `cni` reprise de `moderate_cni`, rappels remis à zéro au renouvellement ; notification privée avec lien vers le profil). La CNI n'entre dans aucune catégorie de la réputation : son expiration ne change ni la complétude (critère « CNI vérifiée ») ni les étoiles. ~~**Écart constaté (lot 9c) :** une CNI vérifiée mais expirée n'empêche la candidature que sur une offre qui exige le document `cni`.~~ **Corrigé au lot 9d** : toute nouvelle candidature exige une CNI en cours de validité (§5.1).
- Un document expiré est automatiquement marqué invalide. L'upload du document renouvelé relance la validation.
- Tant qu'un document requis par une offre est expiré, le candidat ne peut pas postuler à cette offre.

**Complétude minimale requise :** 60% pour postuler, **et** trois champs essentiels obligatoires :
- **Identité complète** — nom, prénom et date de naissance (déduit de l'âge) ;
- **CNI vérifiée** — `cni_verified = verified` et non expirée (`cni_expires_at` > aujourd'hui) ;
- **Compte Mobile Money vérifié** — `momo_verified = true`.

Ces trois critères sont évalués **indépendamment** du pourcentage global de complétude : un profil à 100% mais sans CNI vérifiée ne peut pas postuler. La vérification est faite côté serveur à chaque soumission de candidature (masquage côté client insuffisante) — voir §6.6.

**Modifier le profil candidat (post-onboarding) :** le candidat édite ses informations depuis *Profil → Modifier mes informations* : prénom, nom, **date de naissance**, ville, quartier, bio, géolocalisation, photo de profil et CNI. (Depuis T3, les **compétences ne sont plus éditables** sur cette page : elles vivent dans la page dédiée *Mes compétences* — voir §6.14.1. La carte compétences qui y existait faisait un delete-all + insert-all à chaque sauvegarde, ce qui remet `verification_status` à `unverified` et détruisait les liens `candidate_skill_documents` : la suppression de la carte corrige ce bug structurellement.) La **date de naissance** est modifiable (elle fait partie de l'identité complète exigée à la postulation) ; un changement de prénom, nom ou date de naissance sur un CNI déjà `verified` déclenche la **révérification** (modal de confirmation, CNI → `pending`, poste bloqué tant que non re-vérifiée). Les champs vérifiés sont **verrouillés** et ne peuvent être modifiés qu'après une demande de mise à jour initiée par l'admin — voir §5.1.1.

**Critères d'acceptation :**
- L'IA suggère des compétences à partir d'une description libre en moins de 3 secondes.
- La vérification CNI/MoMo affiche un statut clair (en attente / validé / rejeté).
- L'utilisateur peut sauvegarder et reprendre l'onboarding à tout moment.
- Les champs obligatoires sont indiqués visuellement.
- Le nom du compte MoMo est contrôlé pour correspondance avec le nom du candidat.
- Un changement de prénom/nom/date de naissance sur un CNI `verified` déclenche la révérification (modal + `cni_verified = pending`) et, en l'absence de demande admin `pending`, la modification est refusée côté serveur (`403 field_locked`, §5.1.1).

---

### 6.3 Onboarding entreprise

**Description :** Parcours guidé pour configurer le compte entreprise.

**Étapes :**
1. Nom de l'entreprise et secteur d'activité.
2. NIU (Numéro d'Identifiant Unique fiscal).
3. Adresse et villes d'opération.
4. Logo et description.
5. Contact principal et rôle.
6. Acceptation des CGU.

> Note : il n'y a pas de portefeuille permanent. Le paiement se fait mission par mission au moment de la publication d'une offre (voir section 6.10).

**Critères d'acceptation :**
- Le NIU est vérifié par regex (format valide) + validation manuelle admin dans les 24h (voir §6.3.1 : le format seul ne suffit jamais).
- L'onboarding est sauvegardable et reprennable.

### 6.3.1 Dossier entreprise vérifié par EasyJob (lot 11)

**Décision produit (2026-11-11) :** au lancement, seules les **entreprises dont le dossier est vérifié** publient des offres. Les particuliers et les professionnels non formalisés sont reportés (PLAN_ACTION.md, lot à cadrer) ; aucune implémentation n'est commencée.

**Dossier exigé** (pièces privées, bucket `company-documents`, lisibles par le propriétaire et les admins actifs seulement, jamais dans un profil public, une notification, un journal ou un signal Realtime) :
1. **RCCM** : numéro et document.
2. **NIU** : numéro (saisi à l'inscription, modifiable par le support seulement) et attestation correspondante.
3. **Représentant** : nom, fonction, pièce d'identité, et preuve de son habilitation — dirigeant mentionné dans les justificatifs, ou mandat de l'entreprise (document exigé dans ce cas). La vérification CNI des candidats n'est pas réutilisée : elle porte sur un autre compte et un autre parcours.

L'entreprise voit ses pièces manquantes, l'état de chaque contrôle (vérifié, à corriger avec motif, en attente) et l'action possible, dès l'onboarding, le tableau de bord, le profil et l'entrée de la création d'offre. Libellé affiché : « Dossier vérifié par EasyJob » (aucune certification générale de conformité).

**Contrôle manuel par l'équipe :**
- `admin_support` actif consulte (fiche, pièces par URL signée de 60 s) ; il ne décide jamais.
- `admin_ops` / `admin_founder` actifs enregistrent trois contrôles séparés, puis la décision finale :
  - **RCCM** : auprès d'une source officielle accessible, ou du greffe compétent si nécessaire ;
  - **NIU** : auprès du service officiel de la DGI ; il doit correspondre à l'entreprise. Un fichier envoyé ou un format valide ne suffit pas ;
  - **représentant** : identité et habilitation (dirigeant mentionné, ou mandat).
- Chaque contrôle enregistre l'auteur, la date, la source consultée, une référence ou note interne (jamais montrée à l'entreprise) et, en cas de refus, un motif communiqué. « Vérification impossible » (source indisponible) laisse le dossier en attente : aucune approbation automatique, aucune intégration externe simulée, aucun scraping, aucune validation par EasyBot.
- L'approbation finale exige les trois contrôles validés sur la **version courante** du dossier. La correction demandée porte un motif (10 à 500 caractères).

**État et sécurité :** toute modification d'un élément contrôlé invalide les contrôles qui en dépendent, sans effacer l'historique, et remet en revue une entreprise vérifiée :

| Modification | RCCM | NIU | Représentant |
|---|---|---|---|
| Raison sociale, nom légal (identité de l'entreprise) | invalidé | invalidé | invalidé |
| Numéro ou document RCCM | invalidé | — | invalidé (dirigeant vérifié sur l'immatriculation) |
| NIU (support seulement) ou attestation NIU | — | invalidé | — |
| Nom, fonction, habilitation, pièce d'identité ou mandat du représentant | — | — | invalidé |

Le NIU reste en lecture seule pour l'entreprise. Une décision sur une version ancienne est refusée ; deux décisions concurrentes n'en produisent qu'une. Décision, notification et `audit_logs` (sans référence interne, motif ni donnée personnelle) sont écrits dans la même transaction.

**Droit de publier :** vérifié en base par `create_job`, `update_job` et `moderate_job` (dossier complet approuvé, compte et entreprise actifs), y compris en appel direct. Une offre en attente n'est pas publiée si l'entreprise a perdu son autorisation entre-temps.

**Perte de la validation complète du dossier (décision produit du 2026-11-11) :**
- les offres actives disparaissent des recherches, listes et liens directs pour les nouveaux candidats (lien direct : « Offre indisponible », sans aucune donnée de l'offre) ;
- toute nouvelle candidature et toute nouvelle sélection sont refusées en base, y compris en appel direct ;
- les candidatures existantes restent consultables par leurs candidats et par l'entreprise ; le retrait d'une candidature suit les règles existantes ;
- missions, contrats et engagements existants sont conservés avec leurs actions (signature, début, code de fin, avis) ; la relance d'une sélection déjà réussie retrouve son résultat sans nouvel engagement ;
- le statut de l'offre n'est pas modifié (ni annulation, ni refus, ni suppression) : visibilité et disponibilité sont calculées à partir du dossier ;
- une opération terminée avant la remise en revue conserve ses effets ; une opération engagée après est refusée ;
- la suspension d'un compte garde ses propres règles.

**Retour après validation (décision du 2026-11-11, validée) :** une offre retrouve automatiquement sa visibilité dès que le dossier est de nouveau vérifié, sans nouvelle modération, **seulement si elle est toujours admissible** selon les règles existantes : statut `active` (une offre annulée, expirée, refusée, pourvue ou en attente de modération ne revient pas), places disponibles (sinon candidature et sélection refusées), règle de date de la liste (offre dont la date est passée absente de la liste), restrictions du compte (un compte suspendu reste privé de sélection et de publication). Une offre dont le contenu a été modifié repasse en modération : l'ancienne approbation n'est jamais réutilisée. Les conditions figées des contrats existants ne changent pas.

**Décisions associées (2026-11-11) :**
- correction du NIU réservée au support (l'entreprise le lit seulement) ;
- source officielle inaccessible (DGI, registre, greffe) : dossier en attente, aucune approbation automatique ; la procédure de relance reste à formaliser ;
- conservation des pièces (pièces d'identité, pièces remplacées) : à cadrer avant l'ouverture publique.

**Anciens dossiers :** aucun n'est réputé NIU ou représentant vérifié ; les entreprises « vérifiées » avant le lot 11 repassent en attente et complètent leur dossier (état précédent conservé dans `audit_logs`).

---

### 6.4 Publication d'offre assistée par IA

**Description :** Création d'une offre de mission en quelques étapes simples, avec modération admin obligatoire avant publication.

**Étapes :**
1. Description libre de la mission (texte court).
2. L'IA génère automatiquement : titre, catégorie, type de mission (temporaire/permanent), ~~niveau Sandbox minimum requis~~ (retiré, lot 9b), compétences requises, description structurée, durée de pause obligatoire.
3. L'entreprise complète et valide : lieu (adresse + référence populaire + photo optionnelle + lien map), date(s), durée journalière, nombre de personnes par jour, salaire par jour et par personne.
4. **L'IA valide le salaire** : cohérence avec la durée effective de travail et les standards du marché camerounais. Un avertissement est affiché si le montant semble incohérent ou insuffisant.
5. Définition des documents requis (optionnel).
6. Définition des équipements demandés et mis à disposition.
7. Définition des avantages éventuels (repas, taxi, prime...).
8. ~~Option "Urgente" : gratuite pour les comptes premium, payante pour les comptes standard.~~ Retirée du formulaire (lot 9d) : badge calculé, voir §5.4.
9. Prévisualisation + confirmation.
10. **Paiement du montant bloqué** (voir section 6.10) : l'offre ne peut être soumise à l'admin sans confirmation du paiement.
11. **Soumission à l'admin pour modération** : l'offre passe en statut "en attente de validation". Elle n'est pas visible par les candidats tant qu'elle n'est pas approuvée.
12. Après validation admin, si l'offre couvre plusieurs jours, elle est automatiquement décomposée en sous-offres journalières.

> **Décision produit du 2026-11-07 (lot 7c-bis), montant par mission :** les étapes 3 et 4 portent sur un **montant fixe en francs CFA (XAF), par candidat, pour la mission** (« Rémunération par candidat pour la mission (F CFA) »), et non plus sur un salaire par jour ou un taux horaire. Exemple : 3 personnes recherchées pour un inventaire de 8 h à 12 h à 10 000 F CFA ⇒ 10 000 F CFA pour chacune ; terminer à 11 h 30 ou à 12 h 30 conserve ce montant. Le montant est un entier strictement positif, contrôlé par le formulaire et par la base. Dates, horaires et nombre de personnes restent saisis et affichés séparément : ils servent à l'organisation du candidat et à l'appréciation du montant par le support, jamais à un calcul. La validation du montant par l'IA (étape 4) n'est pas implémentée ; la modération affiche ensemble le travail demandé, le montant par candidat et la plage horaire.

**Critères d'acceptation :**
- La génération IA prend moins de 5 secondes.
- L'entreprise peut modifier tous les champs avant soumission.
- Toute offre détectée comme malveillante est automatiquement bloquée et signalée.
- L'admin peut approuver, rejeter ou demander une correction avec commentaire.
- Une offre approuvée est visible sur la plateforme dans les 2 minutes suivant l'approbation.
- ~~Une offre urgente approuvée apparaît en premier dans les résultats.~~ Lot 9d : badge « Urgente » calculé (§5.4) ; classement par date de publication, la mise en avant relève du lot commercial.

---

### 6.5 Matching IA

**Description :** Algorithme de classement des candidats pour chaque offre.

**Critères de scoring (pondération indicative, configurable depuis admin) :**

| Critère | Poids |
|---|---|
| Compétences correspondantes | 30% |
| ~~Niveau Sandbox~~ (retiré, lot 9b) | ~~20%~~ |
| Note moyenne | 15% |
| Complétude du profil | 10% |
| Disponibilité déclarée | 10% |
| Proximité géographique (GPS domicile -> lieu de mission) | 10% |
| ~~Statut premium~~ (retiré, lot 17a) | ~~5%~~ |

> **Lot 17a, décision validée le 2026-11-18 :** le critère « Statut premium » est retiré du calcul (`lib/matching/ai-matching.ts`, cinq critères ramenés sur 100). Il favorisait un candidat selon son abonnement et renvoyait son plan à l'appelant, alors que le plan n'est jamais montré à une entreprise et qu'aucune priorité n'est livrée. La route de matching n'a aucun appelant dans l'interface. Une priorité éventuelle sera définie avec la future grille commerciale.
>
> **Décision produit du 2026-11-08 (lot 9b) :** le critère « Niveau Sandbox » disparaît. Les six autres critères gardent leurs proportions, ramenées sur 100 (`lib/matching/ai-matching.ts`). La note reste un critère pondéré parmi d'autres, sans seuil ni tri dédié ; un candidat sans avis reçoit la valeur neutre prévue pour « nouveau candidat ».

**Priorité aux anciens travailleurs :**
- Les candidats ayant déjà travaillé pour l'entreprise avec une note satisfaisante sont **priorisés** et affichés avec un **badge distinctif** visible par l'entreprise.
- Lors de la création d'une nouvelle offre (hors première offre), l'IA propose une **liste de recommandations** basée sur l'historique de l'entreprise.

**Critères d'acceptation :**
- Le score de pertinence est visible par l'entreprise (ex : 87% de correspondance).
- Les raisons du classement sont affichées (ex : "Compétences : caisse ✓ | Distance : 3 km | Déjà travaillé ici ✓").
- Le candidat peut voir son positionnement dans une offre (ex : "Vous êtes dans le top 10").
- L'entreprise peut filtrer par ~~niveau Sandbox,~~ distance, disponibilité (niveau retiré, lot 9b).

---

### 6.6 Candidature et sélection

**Description :** Le candidat postule en un clic, l'entreprise sélectionne.

**Flux candidat :**
1. Consultation de l'offre (ou de la sous-offre journalière).
2. Vérification automatique des prérequis (profil complet ≥ 60%, **champs essentiels**, ~~niveau Sandbox~~ (retiré, lot 9b), documents valides et non expirés). Les champs essentiels (identité complète, CNI vérifiée non expirée, Mobile Money vérifié) sont contrôlés côté serveur avant toute création de candidature. En cas d'échec, la candidature est refusée (HTTP 403), le candidat est notifié de la liste précise des critères manquants et redirigé vers la page de complétion.
3. Soumission de la candidature en un clic (sans message libre).
4. Suivi du statut : **en attente** / **accepté** / **refusé**.

**Flux entreprise :**
1. Consultation des candidatures triées par score IA.
2. Consultation du profil **partiel** du candidat : compétences, ~~niveau Sandbox~~, note et nombre d'avis (lot 9b), badges, disponibilités, distance, expériences, historique avec l'entreprise. Les données personnelles sensibles (téléphone, email, CNI) ne sont **jamais visibles** pour l'entreprise.
3. Les candidats ayant déjà travaillé pour cette entreprise avec une bonne note sont mis en avant avec un badge distinctif.
4. Sélection d'un ou plusieurs candidats (jusqu'au nombre requis par journée).
5. Déclenchement automatique de la génération du contrat.
6. Notification au candidat.

> **Lot 13 (2026-11-16) : sélection par signature du contrat.** Depuis une candidature, l'entreprise ouvre le **contrat proposé** (candidat en prénom et initiale, format, journées et horaires, lieu, montant en XAF, clauses exactes) et le signe par « **Signer et sélectionner** » (case de consentement cochée). Fermer l'aperçu ne laisse rien : la candidature reste en attente et la place disponible. À la confirmation, la base revérifie l'empreinte du contrat présenté, l'identité et les droits de l'entreprise, son dossier, la candidature, l'échéance, les places et les conflits de 3 h (lot 12) ; la signature de l'entreprise, la sélection, la mission, ses codes et la notification sont enregistrés dans une seule transaction. Si les conditions ont changé depuis l'aperçu (offre, clauses), la signature est refusée et le contrat mis à jour est présenté ; aucune signature ni aucun engagement partiel ne subsiste d'une opération refusée. Un double clic ou une réponse perdue retrouve le résultat initial. Aucune sélection n'est possible sans cette signature.
>
> **Présélection retirée (lot 13).** L'étape « présélectionnée » n'existe plus dans les écrans ni dans les écritures. Une candidature présélectionnée avant ce lot conserve son statut en base, s'affiche « en attente » et se traite comme telle (sélection, refus, retrait).

**Critères d'acceptation :**
- Une candidature est enregistrée en moins de 60 secondes.
- L'entreprise peut refuser une candidature avec motif optionnel.
- Le candidat est notifié immédiatement (push + SMS).
- Un candidat ne peut postuler qu'une seule fois à la même offre (période complète) ou à la même journée (journées au choix, lot 12) ; un retrait ou un refus n'est pas rouvert.
- Les données sensibles du candidat ne sont jamais exposées à l'entreprise.
- **Lecture RLS de l'offre** : le candidat ne peut lire ni postuler qu'à une offre au statut `active`. Une offre non active est inexistante pour lui via RLS (HTTP 404 à la lecture) : la postulation d'un candidat exige donc une offre lisible, ce qui garantit qu'une offre jamais approuvée ne peut générer de candidature.
- **Gate des champs essentiels** : la soumission est refusée (403) si l'identité complète, la CNI vérifiée non expirée ou le Mobile Money vérifié manque, même si la complétude globale est ≥ 60%. La réponse indique la liste des critères manquants. **Depuis T8.3** (`code: "profile_not_verified"`) : la décision repose sur le flag de synthèse `users.is_verified` (source de vérité en base, posé par `recompute_user_verification` — §11.5) ; le calcul client des champs manquants reste fourni en liste informationnelle pour guider le candidat, mais ne suffit plus à autoriser — le serveur lit le flag.
- **CNI expirée (lot 9d)** : refus `cni_expired` (403) avant `profile_not_verified`, avec l'état du renouvellement (§5.1). Interface : « Votre CNI a expiré. Renouvelez-la pour postuler. » et bouton « Renouveler ma CNI » ; renouvellement soumis : état « en cours de vérification » et bouton « Consulter le suivi ».

**Tâches du candidat (lot 9d) :**
- Chaque refus que le candidat peut résoudre (profil incomplet, identité, téléphone, Mobile Money, CNI, justificatif exigé par l'offre) propose un bouton qui ouvre la tâche précise de l'onglet *Tâches* (`/tasks?task=<clé>`), mise en évidence avec son action disponible.
- Les tâches sont recalculées en base à chaque lecture (`candidate_action_tasks`) : elles se retrouvent en ouvrant directement l'onglet ou après une reconnexion. Les justificatifs dépendent d'une offre : la route de candidature mémorise l'offre refusée (`candidate_application_blockers`, écrite par `record_application_blocker` après recalcul en base, jamais lisible en session) ; la tâche liste les offres concernées et disparaît quand la pièce est approuvée ou à la candidature.
- Elles s'ajoutent aux tâches de mission (signature, début, code de fin, notation) et aux demandes de mise à jour du profil.
- **Point rouge** sur l'icône *Tâches* de la barre d'onglets tant qu'au moins une action attend le candidat (libellé accessible « Tâches, une action vous attend »). Ouvrir l'onglet ne l'efface pas. Une pièce soumise en attente de vérification reste visible en suivi sans compter comme action, sauf si un complément est demandé (refus, demande de mise à jour). Mise à jour par les signaux Realtime existants (§9.5), à la reconnexion et au retour au premier plan.

**Détail d'offre (lot 9d, mobile d'abord) :** ordre des informations : travail demandé (titre, catégorie, description), montant par candidat, lieu, date et horaires, exigences (compétences, justificatifs, tenue, instructions), puis action disponible (bouton principal fixé au-dessus de la barre d'onglets). La phrase explicative sur le forfait est retirée des vues candidat et entreprise ; le nombre de personnes recherchées reste affiché côté entreprise et n'apparaît plus dans le détail candidat. Le cœur (favori) est retiré du détail ; le partage est conservé (partage natif, sinon copie du lien).

---

### 6.7 Contrat de mission

**Description :** Génération automatique d'un contrat avant le début de la mission.

**Format selon la durée (décision 11.1 — Option C) :**
- **Moins de 3 jours** : contrat simple avec consentement électronique (checkbox + horodatage + IP).
- **3 jours et plus** : contrat formalisé conforme au Code du travail camerounais, validé par un cabinet juridique.

> **Lot 12 (2026-11-11) :** la durée se compte en **journées travaillées** prévues au contrat (dates explicites), et non en écart entre la première et la dernière date. Une journée au choix produit un contrat simple. Le contrat fige le format, les journées et leurs horaires, le montant et la devise, couverts par l'empreinte ; clauses `simple-v3` et `formal-v3` (début et code de chaque journée), les anciennes versions et les contrats existants restant inchangés. **Convention produit confirmée le 2026-11-11** : le contrat est formalisé dès **trois journées prévues dans le même contrat**. Une période complète de trois journées, même non consécutives, est donc formalisée ; une période de deux journées reste un contrat simple ; trois missions journalières indépendantes (journées au choix) restent trois contrats simples distincts. Il s'agit d'une convention de produit pour choisir le format, **pas d'une validation juridique** : le contenu légal du contrat formalisé et sa conformité restent à valider (§11.1).

**Contenu du contrat :**
- Identité candidat et entreprise.
- Description de la mission.
- Date, horaires, lieu.
- Durée effective (brute moins pause obligatoire).
- Rémunération nette.
- Obligations des deux parties.
- Conditions d'annulation et pénalités.
- Consentement électronique avec horodatage et adresse IP.

> **Décision produit du 2026-11-07 (lot 7c-bis) :** la rémunération figée dans le contrat à la sélection est le montant fixe par candidat pour la mission, en XAF, avec la mention qu'il s'agit d'un forfait par mission. Elle est couverte par l'empreinte acceptée lors de la signature. Les horaires restent indiqués à titre d'organisation. Une modification ultérieure de l'offre ne change pas le contrat.

> **Lot 13 (2026-11-16) : signatures et PDF.**
> - L'entreprise signe le contrat **au moment de la sélection** (§6.6). Le candidat retrouve « Signer mon contrat » dans *Tâches* dès la sélection et jusqu'à sa propre signature ; il peut commencer la mission avant de signer (décision du lot 7c inchangée). Les contrats créés avant ce lot gardent leurs conditions, clauses et preuves ; aucune signature n'est attribuée rétroactivement à l'entreprise, qui signe elle-même un contrat antérieur encore non signé.
> - **Confidentialité des signatures** : chaque partie voit seulement l'action qu'elle doit accomplir (« Votre signature est attendue » ou « Signé par vous »), jamais l'état ni l'heure de la signature de l'autre partie, à l'écran, dans les réponses de l'API, dans les notifications et dans le PDF. Le détail (horodatages, IP, empreintes acceptées) reste en base pour le support habilité. La mention de signature est distincte de l'état de la mission (« Mission : Prévue »).
> - **PDF** : le candidat et l'entreprise téléchargent le contrat dès qu'il existe, y compris après la mission. Il est produit depuis les conditions et clauses figées du contrat (accents, montant en XAF, toutes les journées et leurs horaires en heure de Douala), en français ou en anglais. Un tiers reçoit la même réponse que pour un contrat inexistant. Période complète : un contrat pour l'ensemble des journées ; journées au choix : un contrat distinct par journée sélectionnée.

**Critères d'acceptation :**
- Le contrat est généré en moins de 10 secondes après sélection.
- ~~Les deux parties doivent signer avant que la mission ne démarre officiellement.~~ **Décision produit du 2026-11-06 (lot 7c) :** un candidat sélectionné peut commencer sa mission et pointer son arrivée et son départ même si aucune partie n'a encore signé le contrat. Sa propre signature sera exigée pour le paiement (lot paiement). La signature, le pointage et le paiement sont trois étapes distinctes.
- Le contrat est archivé et consultable à tout moment.
- Le contrat est disponible en PDF téléchargeable.

---

### 6.8 Suivi de mission

> **Lot 14 (2026-11-17) : incidents par journée.** Depuis *Tâches* ou le détail de la mission, le candidat peut signaler un retard, prévenir d'une absence ou signaler qu'il a travaillé sans recevoir son code de fin ; depuis la journée du candidat concerné, l'entreprise peut signaler un retard ou une absence. La mission et la date sont affichées avant l'envoi. Chaque partie consulte l'état du dossier et donne sa version ; les justificatifs (image ou PDF) ne sont lisibles que par le support habilité, l'autre partie n'en voit que le nombre. Le support (grades ops et fondateur) rend une décision motivée « fait établi » ou « fait non établi », tracée et notifiée aux deux parties.
>
> Règles : une journée confirmée par code ne peut pas être déclarée absente ni faire l'objet d'un « code non remis » ; un retard reste signalable ; la règle s'apprécie sur la journée concernée (un code accepté le lundi n'empêche pas l'examen d'une absence le mercredi). L'entreprise ne constate un retard ou une absence qu'à partir du début prévu de la journée ; le candidat peut prévenir à l'avance. Un code manquant laisse la journée non confirmée. Si la journée est confirmée par code après une absence ou un « code non remis » signalés, le signalement est clos. Un double envoi retrouve le même signalement.
>
> **Aucune conséquence n'est appliquée** par ce lot : ni sanction, ni annulation, remplacement, remboursement, indemnité ou paiement ; les autres journées, le contrat et la réputation sont inchangés. Une décision d'absence n'est jamais une preuve de remboursement.
>
> **Lot 15 (2026-11-17) : fin de journée et code non remis.**
> - **Échéance.** « Valider ma journée » (saisie du code) apparaît à la fin prévue de chaque journée commencée, en heure de Douala : à 17 h pour une journée de 9 h à 17 h, à 6 h le lendemain pour une journée de 22 h à 6 h. La base refuse un code reçu avant cette heure (horaire figé de la journée, heure de la base), même correct, sans toucher au code, au compteur d'essais, au blocage ni à la journée. *Tâches* et le détail de la mission affichent l'action à l'heure dite sur un écran déjà ouvert, et à toute ouverture ultérieure.
> - **Code non remis.** À la même échéance, et seulement pour une journée commencée, « Contacter le support » ouvre le dossier « code non remis » de cette journée (signalement du lot 14) ; une relance retrouve le dossier existant. La même règle s'applique à l'appel direct. Le retard et l'absence gardent leurs règles.
> - **Instruction.** Le support (tout grade actif) consigne ses contacts avec l'entreprise : date, canal, et soit une **demande** (envoyée, sans réponse, injoignable), soit une **réponse obtenue** (travail confirmé, contesté, autre), avec une référence privée et une note interne. Ces éléments ne sont lus que par le support.
> - **Confirmation manuelle (cas arbitré).** Quand l'entreprise confirme explicitement au support que le candidat a effectué le travail de la journée, un admin `admin_ops` ou `admin_founder` actif confirme la journée, avec le motif de sa décision et la réponse « travail confirmé » consignée sur le dossier. La journée est enregistrée comme **confirmée par le support** (jamais comme un code saisi), rattachée au candidat, à la journée et au dossier ; la décision, la trace et les notifications sont enregistrées dans la même transaction. Les parties voient « Journée confirmée par le support », sans le motif ni la référence.
> - **Entreprise injoignable ou travail contesté** : depuis le lot 16, instruction contradictoire et double validation (encadré ci-dessous) ; aucune décision n'est possible par une seule personne.
> - **Une seule réalisation.** Si le candidat saisit son code pendant que le support confirme, une seule réalisation est enregistrée ; la seconde opération retrouve le résultat acquis. Si le code arrive pendant l'instruction, la journée est confirmée par code et le dossier est clos.
> - **Effets.** Une journée confirmée par le support compte comme travail effectué : la mission se termine quand toutes ses journées sont confirmées (forfait global inchangé), l'évaluation s'ouvre, et la réputation suit les règles du lot 12 (une unité par mission, une par offre, une seule fois). Aucun paiement, remboursement ni retrait d'étoiles ne découle du seul signalement.

> **Lot 16 (2026-11-17) : journées contestées.**
> - **Instruction.** Pour une journée précise, chaque partie expose sa version et ses justificatifs ; le support qualifie la situation (entreprise injoignable, présence ou réalisation contestée, travail partiellement effectué, qualité contestée, retard ou comportement signalé), pose des questions à une partie (qui répond depuis son dossier), consigne ses contacts (demande distincte de la réponse obtenue, canal vérifié ou non) et ses vérifications (notes internes). Aucun nombre de pièces ne vaut preuve automatiquement.
> - **Délais** (origine : ouverture du dossier, à l'heure de la base) : notification initiale dans l'application ; à 24 h sans réponse de l'entreprise, relance dans l'application ; à 48 h, examen renforcé, avec une tentative sur un second canal vérifié à consigner par le support. Prolongation motivée, datée et historisée. Le silence ne vaut jamais confirmation. EasyJob n'envoie ni SMS ni e-mail : une tentative externe est celle que le support consigne, une réponse est celle réellement reçue. Les échéances sont calculées par la tâche planifiée existante, sans doublon.
> - **Décision à deux agents.** Un `admin_ops` ou `admin_founder` actif propose, sur une version précise du dossier ; un autre `admin_ops` ou `admin_founder` actif examine et décide. Déclaration de conflit d'intérêts à chaque étape ; un agent concerné est bloqué sur le dossier. Toute nouvelle réponse, pièce ou requalification après la proposition impose une relecture. `admin_support` instruit, consulte et consigne sans proposer ni décider. La confirmation explicite de l'entreprise (lot 15) reste possible à un seul agent.
> - **Contenu de la décision** : faits retenus, éléments vérifiés (internes), contradictions, justification. Les parties lisent les faits retenus, les contradictions et la justification, jamais les éléments vérifiés, références privées, notes internes ni pièces de l'autre partie.
> - **Résultats.** *Établi* : la journée est confirmée « par décision du support » (provenance distincte), avec les règles habituelles de fin de mission, d'évaluation et de réputation. *Non établi* : décision motivée, aucune absence fautive ni sanction. *Partiel* : dossier identifié pour un traitement spécifique ; la journée n'est pas terminée et le forfait global n'est pas divisé. *Désaccord persistant* : tentative amiable et orientation vers le recours compétent consignées. Aucun paiement, remboursement ni manquement n'est créé.
> - **Révision interne.** Chaque partie peut demander une révision pendant sept jours à compter de l'enregistrement de la décision notifiée (heure de la base, échéance affichée). Un agent habilité distinct de ceux qui ont proposé et validé l'examine ; sans agent distinct disponible, la révision attend son affectation. Les décisions successives sont conservées. Une journée confirmée n'est pas annulée par la révision (arbitrage, §11.13). Ce délai interne ne supprime aucun recours légal et n'empêche pas le support de recevoir de nouveaux éléments.

**Description :** Traçabilité complète du déroulement de la mission.

**Statuts candidat :**

```
CONFIRMÉ → EN ROUTE → ARRIVÉ → EN COURS → TERMINÉ (en attente validation)
```

**Actions candidat :**
- "Je suis en route" (déclenche notification à l'entreprise).
- **Décision produit du 2026-11-07 (lot 7c), mission rémunérée à la tâche :** les actions candidat de ce paragraphe sont remplacées par deux tâches. « Commencer la mission » est disponible 15 minutes avant l'heure prévue (heure de Douala) et enregistre le début une seule fois. « Fin de mission » est rappelée à l'heure de fin prévue : le candidat saisit le code de fin remis par l'entreprise (depuis le lot 15, à partir de cette heure seulement, refus en base avant ; voir l'encadré ci-dessus). Aucune géolocalisation n'est demandée ni bloquante. Le montant convenu ne dépend pas de la durée ; les horaires prévus restent la référence affichée, le début et la fin déclarés servent au suivi. « En route », « Arrivé » et « J'ai commencé » ne sont pas implémentés.
- "Je suis arrivé" (horodatage). Le candidat est attendu **30 minutes avant le début** de la mission.
- "J'ai commencé" (démarrage officiel de la mission).
- "J'ai terminé" (soumission du code de validation reçu de l'entreprise).

**Actions entreprise :**
- Génération du code de validation (4-6 chiffres, usage unique). **Décision du 2026-11-07 :** un code de six chiffres par mission et par candidat, généré à la sélection (distinct pour chaque candidat d'une offre), visible par la seule entreprise propriétaire. Son unique action en fin de mission est de le communiquer à chaque candidat présent ayant effectué le travail ; en cas de litige, le support.
- ~~Validation de la fin de mission.~~ Remplacée par la saisie du code par le candidat (réalisation enregistrée avec son horodatage). Aucune validation des heures par l'entreprise. Lot 15 : à défaut de code, la journée peut être confirmée par le support sur confirmation explicite de l'entreprise ; l'entreprise voit alors « Confirmée par le support » et le code n'est plus affiché.
- Signalement d'un problème.

**Critères d'acceptation :**
- Chaque changement de statut est horodaté et sauvegardé.
- ~~Le code de validation expire 2 heures après génération.~~ Le code ne sert qu'une fois et n'expire pas (généré à la sélection) ; après 5 erreurs, la saisie est bloquée 15 minutes.
- **Lot 12 :** un code par journée de mission et par candidat, unique dans l'offre ; le code d'une autre journée ou d'un autre candidat est refusé (tentative comptée) ; essais et blocage comptés par journée. L'évaluation de l'entreprise par le candidat (obligatoire) suit la réalisation de la mission entière : une par mission globale (période complète), une par mission journalière (journées au choix).
- L'entreprise est notifiée à chaque étape importante.
- En cas de non-présentation, l'entreprise peut déclencher un "no-show" dans les 30 minutes suivant l'heure de début.

---

### 6.9 Système d'évaluations

**Description :** avis réciproques après chaque mission confirmée par code. **Décision du 2026-11-09 (lot 9c) :** les avis ne sont plus publics. Ils alimentent la réputation EasyJob (§5.2), seule information visible des tiers, et restent consultables en entier par l'administration.

**Flux :**
1. Le code de fin est accepté (§6.8).
2. Le candidat note l'entreprise (obligatoire, tâche persistante) ; l'entreprise note le candidat (facultatif).
3. La note est enregistrée une seule fois par auteur, mission et sens ; elle est immuable.
4. La réputation de la partie évaluée est recalculée dans la même transaction.
5. Délai de 48 h et blocage de la mission suivante : **non appliqués** (§5.1).

**Structure de l'évaluation :**
- Note globale de 1 à 5 étoiles.
- **Motifs** proposés selon la partie évaluée, pour une note de 1 à 3, en FR/EN :
  - candidat évalué : retard, départ anticipé, travail non conforme, consignes non respectées, comportement inapproprié, tenue ou équipement inadaptés ;
  - entreprise évaluée : consignes peu claires, conditions différentes de l'offre, manque de respect, conditions de travail dangereuses, code de fin remis tardivement, tâches non prévues.
  Au moins un motif est exigé pour une note inférieure à 3, et refusé pour 4 ou 5. La base vérifie que chaque motif correspond à la partie évaluée.
- Commentaire libre (facultatif, 1000 caractères), réservé à l'examen administratif. ~~Critères détaillés (ponctualité, compétence…)~~ remplacés par les motifs. ~~Modération par l'IA~~ non implémentée : le commentaire n'est jamais publié.

**Confidentialité :**
- Aucune lecture de session sur `reviews` ; la policy « avis publics » est supprimée.
- Les surfaces consultables par un tiers (liste des candidats d'une offre, détail d'offre, matching) et leurs réponses API/RPC ne renvoient que les étoiles. Les signaux temps réel ne portent qu'un domaine et un identifiant (§9.5, lot 7d), sur le canal du seul titulaire.
- Une baisse due à un avis est notifiée au titulaire avec le seul résumé des motifs, jamais le commentaire ni l'auteur.

**Progression et notifications :**
- Espace personnel (candidat et entreprise) : prochain palier nommé (« Prochain palier : 3 étoiles »), barre de progression, action restante (« Encore 2 missions confirmées »), progression par catégorie.
- Chaque variation réelle (au moins ½ étoile) crée une notification durable. Une courte animation de félicitations accompagne un gain ; une animation discrète avec l'action adaptée accompagne une baisse (motifs et contestation auprès du support, renouvellement d'un justificatif expiré, complétion du profil). `prefers-reduced-motion` respecté. L'animation n'est jouée qu'une fois, même avec plusieurs onglets ou après reconnexion (accusé enregistré en base).
- À la reprise des données existantes, les scores sont initialisés sans notification.

**Contestation (dashboard admin) :**
- Fiches `/admin/candidates/[id]` et `/admin/companies/[id]` : détail par catégorie, chaque avis avec son auteur, sa mission, ses motifs, son commentaire et son impact sur le solde.
- La contestation reçue par le support (support@easyjob.cm) est rattachée à l'avis par un admin (3 grades) : litige `disputes` de type `review_contest`. `admin_ops` ou `admin_founder` la tranche (acceptée : l'avis sort du calcul ; rejetée : il est maintenu). Décision définitive, tracée dans `audit_logs` avec les étoiles avant et après ; la partie qui conteste est notifiée.

**Critères d'acceptation :**
- Une évaluation soumise ne peut pas être modifiée.
- Une note inférieure à 3 sans motif est refusée côté client et côté serveur.
- Un tiers n'obtient jamais la note, les motifs ni le commentaire d'un avis, par aucune API, RPC, lecture directe ou charge utile temps réel.
- Les avis admissibles contribuent immédiatement à la réputation EasyJob. ~~Ils impactent le délai de paiement~~ : à redéfinir au lot paiement (§5.3).

---

### 6.10 Paiement sécurisé par mission (sans portefeuille permanent)

**Description :** Mécanisme de paiement sécurisé sans wallet permanent côté entreprise. Chaque paiement est directement lié à une offre spécifique.

**Flux de paiement :**
1. Lors de la soumission d'une offre, l'entreprise effectue un **virement Mobile Money** du montant total : (nombre de personnes × salaire journalier × nombre de jours) + frais Easyjob CM.
2. Ce montant est **bloqué sur le compte de la plateforme** et affiché dans le tableau de bord de l'entreprise comme "montant réservé pour cette offre".
3. Si, à la fin de la mission, le nombre de candidats ayant effectivement travaillé est inférieur au nombre prévu, la plateforme **rembourse automatiquement le surplus** sur le même compte Mobile Money ayant effectué le virement, dans les meilleurs délais.
4. À la confirmation de réalisation par le code de fin (décision du 2026-11-07, §6.8 ; versement : lot paiement, signature du candidat exigée ; l'effet d'une journée confirmée par le support, lot 15, sur le versement reste à arbitrer dans ce lot) :
   - Les frais Easyjob CM sont prélevés.
   - Le solde est libéré vers le compte Mobile Money du candidat selon le délai défini en section 5.3.
5. En cas de litige, le montant reste bloqué jusqu'à résolution par `admin_ops`.

> **Décision produit du 2026-11-07 (lot 7c-bis) :** le montant de l'étape 1 se lit désormais (nombre de personnes × montant par candidat pour la mission) + frais Easyjob CM ; aucun terme ne dépend de la durée. Le blocage, le versement et les frais restent à réaliser dans le lot paiement.

**Critères d'acceptation :**
- Le montant bloqué est visible par l'entreprise dans son tableau de bord (par offre, par journée, par candidat).
- Les transactions sont listées avec statut (réservé / libéré / remboursé / litige).
- Le remboursement du surplus est automatique, sans action de l'entreprise.
- Les frais Easyjob CM sont détaillés de façon transparente avant confirmation du paiement.
- Un reçu est généré pour chaque transaction.

---

### 6.11 Abonnements

**Description :** Plans payants pour candidats et entreprises.

**Plans entreprise :**

| Plan | Prix / mois | Avantages |
|---|---|---|
| Gratuit | 0 FCFA | Publication d'offres soumises à modération, matching standard, options urgentes payantes, 2 offres actives max |
| Starter | 5 000 FCFA | Jusqu'à 5 offres actives simultanées, légère mise en avant dans les résultats, support standard |
| Pro | 12 000 FCFA | Offres illimitées, options urgentes gratuites, modification directe des offres actives, recommandations IA d'anciens travailleurs, reporting basique |
| Business | 25 000 FCFA | Tout Pro + remplacement garanti sous 2h, SLA support prioritaire, bulk hiring, reporting avancé, gestionnaire de compte dédié |

**Plans candidat :**

| Plan | Prix / mois | Avantages |
|---|---|---|
| Gratuit | 0 FCFA | Accès aux offres standard, paiement dans les 7 jours |
| Premium | 1 000 FCFA | Priorisation dans les candidatures, badge premium visible par les entreprises, accès aux offres exclusives, paiement accéléré selon règle section 5.3 |

> **État des avantages candidat (audit du 2026-11-17, `docs/audit/AUDIT.md` §38).** Aucun des avantages ci-dessus n'est appliqué : l'ordre des candidats vus par l'entreprise est la date de candidature (`match_score` jamais écrit), aucune offre n'est réservée, le plan n'est pas montré aux entreprises, aucun versement n'existe. Les écrans annoncent encore « priorité » et « offres exclusives » : retrait prévu au lot 17a. **Décision validée (lot 17)** : souplesse d'annulation après sélection, 48 h pour Free et 24 h pour Premium (§5.2). Prix existant : 1 000 FCFA / mois, durée à fixer. Pour les deux plans : réputation, vérifications, support, signalements, contestations et montant fixé par le contrat identiques. Grille proposée, à valider : même section de l'audit.
>
> **Lot 17a (intégré à `origin/main-dev`, `3ae5aff` ; `docs/audit/AUDIT.md` §39).** Plan effectif calculé en base (`candidate_effective_plan`) : Premium si le rôle est `candidate_premium` **et** si la fin est dans le futur ; à l'instant exact de la fin, le plan est Free. Premium est une **attribution administrative** : `admin_ops` et `admin_founder` actifs l'activent, la prolongent ou l'arrêtent depuis la fiche admin du candidat, avec une date de fin explicite et future (aucune durée imposée ; borne technique : avant l'an 10000) et un motif ; `admin_support` consulte. Chaque opération écrit le plan, l'historique (`candidate_premium_grants`, en ajout seul), l'audit et une notification au candidat dans une transaction ; aucune ligne d'abonnement ni de paiement. Les écrans candidat affichent le plan et sa date de fin (heure de Douala), sans prix ni avantage non livré ; « priorité » et « offres exclusives » sont retirées. Les sessions candidat ne peuvent modifier ni leur plan ni ses dates.

**Critères d'acceptation :**
- Un essai gratuit de 14 jours est disponible pour le plan Pro.
- L'abonnement est géré via Mobile Money avec renouvellement automatique.
- En cas d'échec de paiement, l'entreprise est notifiée et a 3 jours pour régulariser avant suspension des avantages.
- Les avantages premium sont activés immédiatement après paiement confirmé.

> **Décision produit du 2026-11-08 (lot 7d), droits effectifs des plans actuels :** le plan entreprise stocké (`company_profiles.subscription_plan`) ne vaut que jusqu'à `subscription_expires_at` ; au-delà, les droits sont ceux du plan Gratuit, sans écriture en base (calcul `company_effective_plan`, appliqué par `update_job` pour la modification directe des offres actives). Une échéance vide signifie « sans fin ». Une annulation en fin de période (`auto_renew = false`) conserve le plan jusqu'à la date de fin. Le premium candidat est actif si le rôle est `candidate_premium` **et** `premium_until` est dans le futur. Les écrans ouverts basculent à l'échéance (minuterie sur l'heure du serveur, puis relecture). **Dépendances manquantes**, à traiter dans les lots Free/Premium et paiement : aucun parcours d'activation, de changement de plan, de renouvellement automatique Mobile Money, de délai de régularisation de 3 jours ni d'essai Pro de 14 jours n'existe ; les plans ne sont aujourd'hui écrits que par la clé service. Les quotas d'offres actives (2 / 5) et la mise en avant Starter ne sont pas appliqués.

---

### 6.12 Dashboard admin

**Description :** Interface de gestion à trois niveaux d'accès distincts.

**Niveau `admin_support` (service client) :**
- Consultation et réponse aux tickets de support.
- Consultation des profils utilisateurs (sans données financières ni logs admin).
- Escalade vers `admin_ops` pour les cas complexes.

**Niveau `admin_ops` (haut cadre) :**
- Tout `admin_support` +
- KPIs temps réel : missions actives, CA du jour/mois, taux de conversion, alertes.
- Gestion des utilisateurs : suspension, ~~modification du niveau Sandbox~~ (retiré, lot 9b), vérification manuelle CNI, vérification du dossier entreprise (RCCM, NIU auprès de la DGI, représentant — §6.3.1).
- Modération des offres : approbation, rejet, demande de correction.
- Suivi et intervention sur les missions en cours.
- Gestion des litiges : décision, libération ou remboursement.
- Annulations des candidats (lots 17b–17c) : dossiers, pièces, décision et recours (ops et fondateur), fraude présumée (signalement par tout admin actif, suspension par ops et fondateur), suspensions par cause et levées motivées ; écran `/admin/cancellations`.
- Gestion des abonnements et essais gratuits. *(Lot 17a : Premium candidat attribué, prolongé ou arrêté depuis la fiche du candidat, par `admin_ops` et `admin_founder` ; `admin_support` en lecture.)*
- Paramètres dynamiques : ~~seuils Sandbox~~ (retirés, lot 9b), règles de matching, base de connaissances chatbot.

**Niveau `admin_founder` (fondateur) :**
- Tout `admin_ops` +
- Taux de commission (configurable).
- Accès aux logs d'audit complets.
- Configuration des paramètres financiers et de sécurité.
- Gestion des permissions par membre de l'équipe admin.
- Confirmation à deux facteurs pour les modifications de montants de transaction.

**Vue centralisée des comptes (T8.4a) — `/admin/candidates` + `/admin/companies`** :
le menu admin remplace l'ancien « Utilisateurs » par **Candidats** et
**Entreprises**, deux pages de pilotage centralisé (objectif produit : avec
beaucoup d'utilisateurs, se repérer vite d'un seul écran).

- **Sections** (une seule visible à la fois, badges compteurs) :
  - **Candidats** : *En attente* (non `is_verified`, **y compris les rejetés** —
    ils restent en attente avec le motif affiché et peuvent ré-émettre, flux
    T8.3), *Validés* (`users.is_verified = true`), *Suspendus*
    (`users.is_active = false`).
  - **Entreprises** : *En attente* (`company_profiles.verification_status =
    'pending'`, rejetées incluses), *Validées* (`'verified'`),
    *Suspendues* (`is_active = false`).
- **Recherche libre** (nom / e-mail / téléphone) au-dessus des sections.
- **Carte par utilisateur** : photo de profil (URL **signée** de courte durée
  via `GET /api/admin/profiles/[profileId]/photo-url`, jamais de chemin raw),
  nom complet, e-mail, compte MoMo (opérateur + numéro, en clair à l'admin
  seulement), téléphone, statut + badge ⭐ vérifié, badges d'état CNI/MoMo,
  motif de rejet si applicable.
- **Boutons de la carte** : *Voir le profil* → `/admin/candidates/[id]`
  (T8.4b), *CNI* → `/admin/cni?userId=`, *MoMo* → `/admin/momo?userId=`,
  *Documents* → `/admin/skill-documents?userId=` (reprise de contexte par
  paramètre, T8.4c) ; *Suspendre* / *Réactiver* (grades `admin_ops` /
  `admin_founder` uniquement — `admin_support` est en lecture seule ;
  confirmation native avant action).
- **Suspension** (`users.is_active`, levier baseline — **jamais** de colonne
  dédiée) : RPC `admin_set_user_active(p_user_id, boolean)` SECURITY DEFINER.
  Gardes RPC : admin uniquement → grade ops/founder → pas sur soi-même →
  cible candidat/entreprise uniquement (pas les comptes admin) → inconnu →
  404 ; idempotent si même état. Écrit `audit_logs`
  (`suspend_user`/`activate_user`, acteur = admin réel) + **notification**
  `system` (« Compte suspendu » / « Compte réactivé »).
- **Écrans ouverts (lot 7d, 2026-11-08)** : la suspension et la réactivation s'affichent sans rechargement chez la personne concernée (bandeau « Votre compte est suspendu », actions retirées : candidature, publication, sélection, refus, signature, début, code de fin, avis) ; la lecture de ses propres informations reste possible. Une action envoyée depuis un écran pas encore à jour est refusée par la base (`account_suspended`). Un changement de rôle ou de grade admin s'applique de la même façon ; la perte du rôle admin vide le cache admin et fait quitter `/admin`.
- **Gates de suspension** : candidat `is_active = false` →
  `POST /api/jobs/[id]/apply` et `POST /api/jobs` (candidature / création de
  mission côté entreprise) retournent **403 `code: "account_suspended"`** —
  contrôlé **avant** tout autre gate (vérification, profil complet) ; une
  entreprise suspendue ne peut plus publier d'offre. La réactivation restaure
  l'ancien comportement (les autres gates redevenant applicables).
- **Lecture de liste en `service_role`** : `users` et `company_profiles` n'ont
  aucune policy SELECT admin — les APIs GET utilisent `createAdminClient()`
  (deux requêtes séparées + merge sur `user_id` : PostgREST refuse l'embed
  `users → candidate_profiles`, deux FK ; la recherche est faite côté serveur
  sur le lot). Les mutations passent par le RPC en session admin pour que
  l'audit loggue l'admin réel.
- **Décision produit — comptes rejetés « Conserver et ré-émettre »** : les
  candidats/entreprises **refusés ne sont PAS supprimés** ni de la base ni de
  l'UI : le compte reste en « En attente », le motif de rejet est affiché sur
  la carte et le formulaire, et la ré-émission passe par les flux existants
  (T8.3). **Seuls les fichiers rejetés** (photos CNI, documents de
  compétences) sont **supprimés immédiatement et automatiquement** du bucket
  `candidate-documents` (T8.4c), le candidat pouvant ré-envoyer.

**Profil candidat admin (T8.4b) — `/admin/candidates/[id]`** : page
complète d'un candidat (atteinte via le bouton *Voir le profil* de la
carte T8.4a).
- **Lecture seule** pour les 3 grades (`GET /api/admin/candidates/[id]`,
  lecture `service_role` : identité, contact, statuts CNI/MoMo,
  compétences + statuts, documents + statuts, historique missions,
  statistiques). Jamais de chemin de fichier renvoyé (photo via l'URL
  signée T8.4a).
- **Édition de l'identité** (prénom / nom / date de naissance) réservée à
  **`admin_founder` UNIQUEMENT** (décision produit « juste modifiable par
  l'admin founder » — plus strict que le gate ops/founder) :
  `POST /api/admin/candidates/[id]/identity` → RPC
  `admin_edit_candidate_identity` (SECURITY DEFINER, en session admin pour
  que l'audit loggue le vrai admin). Le RPC re-vérifie le grade et refuse
  soi-même / compte admin / inconnu / prénom-ou-nom vide.
- **Ré-vérification CNI** : sur un candidat dont
  `cni_verified='verified'`, tout changement de prénom/nom/date de
  naissance **remet `cni_verified='pending'`** (+ `cni_rejection_reason`
  NULL) — le nom déclaré sur la CNI/MoMo ne correspond plus. Le RPC appelle
  `recompute_user_verification` : `users.is_verified` retombe à `false` et
  le candidat est de nouveau bloqué au gate de postulation (T8.3) jusqu'à
  re-vérification. Notification `document_status` + audit
  `admin_edit_identity` (avant/après logués). Si le CNI n'était **pas**
  vérifié, l'édition se fait sans reset (simple mise à jour + notification
  « informations mises à jour »).

**Revues « En attente » uniquement (T8.4c) — `/admin/cni`, `/admin/momo`,
`/admin/skill-documents`** : décision produit de la refonte T8.4 — ces trois
pages de revue ne conservent que la file **En attente** (les onglets/sections
Vérifié / Rejeté / Expiré sont supprimés) : l'état de chaque document
s'affiche désormais sur la section de l'utilisateur (carte centralisée T8.4a
+ profil T8.4b). La recherche libre est conservée sur `/admin/skill-documents`.

- **Filtre `?userId=<uuid>`** (SSR, depuis les boutons *CNI* / *MoMo* /
  *Documents* de la carte T8.4a) : la page ne liste que les documents de cet
  utilisateur — la page admin affiche une mention « vue restreinte » ( clé
  i18n partagée `admin.candidateProfile.filteredByUser` ) et un lien retour
  vers `/admin/candidates`. Pour `candidate_documents` (clé
  `candidate_id` = id du profil), l'admin résout d'abord
  `user_id` → `candidate_id` côté SSR avant le filtre.
- **Sémantique « En attente »** : CNI = `cni_verified='pending'` + photo
  recto présente ; MoMo = `momo_verified=false` **ET**
  `momo_reject_reason IS NULL` (un compte rejeté porte son motif et est
  tombé de la file) ; documents de compétences = `status='pending'`.
- **Purge immédiate des FICHIERS rejetés** (décision « Conserver et
  ré-émettre » — le COMPTE et la LIGNE restent, seul le FICHIER est
  supprimé) :
  - CNI : `removeCniPhotos(profile_id)` (API `POST /api/admin/cni`) est
    désormais appelée **à l'approbation ET au rejet** — les 3 photos
    recto/verso/selfie sont retirées du bucket privé `candidate-documents`
    (service role) et les `cni_*_url` NULLifiées si la suppression
    storage a réussi. À la ré-émission, le RPC `candidate_update_cni`
    repose les URLs (coalesce) → le candidat re-entre dans la file.
  - Documents de compétences : au rejet (`POST
    /api/admin/skill-documents/[id]`), le fichier `storage_path` est
    supprimé du bucket (service role, garde de préfixe
    `<user_id>/` — l'admin ne supprime JAMAIS un objet qui n'appartient
    pas au candidat propriétaire). La LIGNE reste en `status='rejected'`
    + `rejection_reason` (la preuve de l'état, visible sur le profil T8.4b)
    et le recalcul `recompute_skill_verification_status` porte le statut de
    la compétence liée.
  - MoMo : aucun fichier à purger (le statut est porté par les colonnes du
    profil).
- Les purges sont **best effort** (try/catch) : un échec storage (réseau)
  est loggué et **ne bloque jamais le verdict admin** — le statut est déjà
  posé et l'audit déjà écrit. Le verdict passe toujours par la session
  admin (RPC / policy RLS) pour que l'audit loggue l'admin réel ; la purge
  post-verdict est un housekeeping storage sans valeur audit.

**Critères d'acceptation (vue centralisée + suspension + profil) :**
- `GET /admin/candidates` / `/admin/companies` → 200 pour les 3 grades
  (`admin_support` lecture seule), 403 pour un candidat ; la liste ne renvoie
  **jamais** de chemin de fichier (photo/logo en booléen, URL signée dédiée).
- Un candidat suspendu est bloqué sur l'application d'offre
  (`403 account_suspended`) ; l'entreprise suspendue sur la publication
  d'offre ; la réactivation restaure le flux.
- La suspension/réactivation écrit `audit_logs` (acteur admin réel) + une
  notification `system` au compte concerné ; la modification de son propre
  compte ou d'un compte admin est refusée par le RPC.
- La recherche et les compteurs de sections se mettent à jour sans rechargement.

**Mises à jour de profil admin (T8.5) — `/admin/update-requests` + section
du profil candidat** : implémentation de l'UI admin du modèle T2 (SRS §5.1.1)
— l'**admin initie**, le **candidat exécute** (pas de sémantique
approuver/refuser). Le verrou T2 (`profile_update_requests`) est déjà en base ;
T8.5 livre la surface admin qui manque :

- Page `/admin/update-requests` (lecture 3 grades, mutations
  `admin_ops`/`admin_founder` uniquement — `admin_support` = lecture seule) :
  liste `GET /api/admin/profile-update-requests` (SWR, tri `created_at` desc,
  `limit 500`) en 4 sections avec compteurs — *En attente* / *Exécutées* /
  *Annulées* / *Toutes* — chaque ligne : candidat (nom), groupes de champs
  (`identity` / `cni_documents`), motif, date + initiateur (e-mail résolu
  service_role — la session admin ne lit pas les autres lignes `users`),
  date d'exécution.
- Actions par ligne : **Annuler** (`PATCH {status:"cancelled"}`) seule pour
  une demande `pending` ; **Supprimer** (`DELETE`) seule pour une demande
  clôturée (`done`/`cancelled`). **Jamais de DELETE sur une `pending`**
  (409 `request_pending` — la supprimer déverrouillerait silencieusement les
  champs du candidat en cours d'édition : on annule d'abord). La
  transition `pending → cancelled` est la seule transition admin, idempotente
  (409 `invalid_transition` sinon) ; la RLS admin est permissive, la route
  est donc l'unique source de vérité des transitions. Chaque action
  (`cancel_profile_update_request` / `delete_profile_update_request`) écrit
  `audit_logs` (acteur admin réel, mutation en session — l'audit est écrit
  AVANT le `DELETE`) ; l'annulation notifie le candidat
  (`document_status`, les champs restent verrouillés).
- **Initiation admin (2 entrées, décision produit)** : le bouton
  *Demander une mise à jour* ouvre `UpdateRequestModal` (composant partagé)
  (a) sur la page `/admin/update-requests` (recherche de candidat SWR sur
  `GET /api/admin/candidates?q=`, sélection d'un groupe de champs + motif ≥ 5)
  et (b) sur le profil candidat `/admin/candidates/[id]` (nouvelle section
  *Mises à jour de profil* : liste `?candidate_id=<profile_id>` + modal
  **épinglé** au candidat affiché). Le `POST` (existant depuis T2) crée la
  ligne `pending` + audit `request_profile_update` + notification au candidat.
- La clôture en `done` reste automatique et côté base (trigger
  `trg_protect_verified_candidate_data`, dans l'écriture de PUT identity /
  POST documents) — l'admin ne
  pose jamais le statut `done` ; aucun item de navigation basse (accès via
  le dashboard + le profil candidat, §6.12).

**Critères d'acceptation (T8.5)** :
- `GET /api/admin/profile-update-requests` → 200 pour les 3 grades +
  `?status=` / `?candidate_id=` ; 401 non authentifié ; 403 candidat/
  entreprise.
- `POST` → 201-like pour `admin_ops`/`admin_founder` (ligne `pending` +
  notification + audit) ; 403 `admin_support` ; rejet Zod (motif < 5,
  `fields` vide).
- `PATCH` `pending` → `cancelled` (200 + audit `cancel_profile_update_request`
  + notification) ; idempotent sur déjà `cancelled` (200) ; `done`/`cancelled`
  → 409 `invalid_transition` ; `DELETE` sur `pending` → 409
  `request_pending` ; `DELETE` sur `done`/`cancelled` → 200 + ligne purgée +
  audit conservé ; `admin_support` sur PATCH/DELETE → 403.
- Le profil candidat `/admin/candidates/[id]` affiche les demandes du candidat
  (section dédiée) et propose l'initiation épinglée pour `canModerate`.

---

### 6.13 Chatbot IA support

**Description :** Assistant IA de première ligne pour les utilisateurs.

**Capacités :**
- Répondre aux FAQ (inscription, paiement, mission, litiges).
- Guider l'onboarding étape par étape.
- ~~Expliquer le fonctionnement du Sandbox et des niveaux.~~ (retiré, lot 9b) Expliquer les évaluations après mission.
- Aider à publier une offre.
- Expliquer les délais de paiement selon le profil du candidat.
- Détecter les questions hors périmètre et escalader vers `admin_support`.

**Critères d'acceptation :**
- Le chatbot répond en moins de 3 secondes.
- L'escalade vers un humain est proposée si le chatbot ne peut pas résoudre en 2 échanges.
- L'historique de conversation est conservé 30 jours.
- Le chatbot répond en français et en anglais selon la langue de l'utilisateur.

---

### 6.14 Vérification des compétences par documents

**Description :** Un candidat peut justifier une compétence déclarée en joignant un document probant (diplôme, certificat professionnel, attestation de formation, attestation de travail/expérience, permis de conduire, ou autre justificatif professionnel pertinent). Un CV général peut également être stocké sur le profil, mais ne vaut jamais preuve d'une compétence.

**Statuts d'une compétence déclarée :**

| Statut | Signification |
|---|---|
| Déclarée | Compétence ajoutée sans justificatif |
| Justificatif manquant | Un document requis par une offre est absent pour cette compétence |
| Vérification en attente | Document envoyé, en attente de traitement admin |
| Vérifiée | Document validé par un administrateur autorisé |
| Justificatif rejeté | Document refusé (motif obligatoire) |
| Justificatif expiré | Document validé mais dont la date d'expiration est dépassée |

**Ajout d'un document :**
- Types acceptés : CV, diplôme, certificat professionnel, attestation de formation, attestation de travail/expérience, permis de conduire, autre justificatif professionnel.
- Champs demandés : type, titre, organisme émetteur (facultatif pour le CV), date d'obtention, date d'expiration (facultative — non exigée pour les documents qui n'expirent normalement pas, comme un diplôme ; **obligatoire pour le permis de conduire** depuis T3.1), **catégorie du permis** (obligatoire pour `permis_conduire`, T3.1 — §6.14.2), compétence(s) associée(s) (le CV reste un document général, non rattaché à une compétence), fichier.
- Formats acceptés : PDF, JPEG, PNG, WebP — réutilisation du bucket privé `candidate-documents` existant (limite 5 Mio, extension de `allowed_mime_types` pour inclure `application/pdf`).
- Un même document peut être associé à plusieurs compétences réellement couvertes, sans dupliquer le fichier.
- Après envoi, le statut passe à "Vérification en attente". Aucune compétence n'est marquée "Vérifiée" avant validation admin — un CV seul ne suffit jamais à vérifier une compétence.

**Validation administrateur :**
- Rôle autorisé à valider/refuser : `admin_ops` (et `admin_founder` par accès total). `admin_support` dispose d'un accès **lecture seule** aux justificatifs (consultation des métadonnées et du document via URL signée), sans droit de validation ni de refus.
- Validation : le document passe à "verified" ; les compétences associées et couvertes par ce document passent à "Vérifiée" ; le badge "Compétence vérifiée" s'affiche ; le candidat est notifié ; un audit log est enregistré ; les offres exigeant ce justificatif deviennent accessibles si les autres conditions sont remplies.
- Refus : motif obligatoire ; le candidat est notifié avec le motif ; le document ne vérifie aucune compétence ; le candidat peut le remplacer ; un audit log est enregistré.
- Toute transition de statut est effectuée côté serveur. Un candidat ne peut jamais valider son propre document.

**Expiration et remplacement :**
- Réutilisation de la table `document_expirations` (alertes J-30 / J-7 / expiré), dont la contrainte de types est étendue au-delà de `cni`/`driving_license`. **Lot 9c :** alertes envoyées par la tâche planifiée `reputation_expiry_sweep` ; la réputation des tiers tient compte de l'échéance dès qu'elle est atteinte (calcul à la lecture), puis la tâche enregistre la baisse et notifie le candidat. Le statut brut `candidate_documents.status` n'est toujours pas réécrit en `expired` : l'expiration reste dérivée de `expires_at`.
- À expiration, le statut "Vérifiée" de la compétence repasse à "Justificatif expiré" ; seules les offres exigeant ce justificatif précis sont bloquées, jamais l'ensemble des candidatures du candidat.
- Le remplacement d'un document relance une nouvelle vérification admin (statut "Vérification en attente").

**Documents requis par une offre (par compétence) :**
- Une entreprise peut exiger, pour une compétence donnée, un type de justificatif précis (diplôme, certificat, permis de conduire, CNI vérifiée, casier judiciaire, autre document professionnel validé).
- Avant candidature, le serveur vérifie que le document correspondant est présent, validé, non expiré et associé à la compétence exigée. Le masquage du bouton côté frontend seul ne suffit pas : un appel API direct à la candidature doit être bloqué de la même façon.
- L'entreprise ne voit jamais le fichier privé : uniquement un statut ("Compétence vérifiée"), le type de preuve validée, et l'organisme émetteur si cette donnée est autorisée.

**Récompense (strictement fonctionnelle) :**

Après validation d'un justificatif, le candidat obtient uniquement :
1. le badge "Compétence vérifiée" sur la ou les compétences validées ;
2. une notification de confirmation ;
3. l'accès aux offres exigeant ce justificatif (si les autres conditions sont remplies) ;
4. la prise en compte normale de la compétence dans le matching existant (§6.5), sans pondération additionnelle.

Cette validation n'ajoute **aucun point de score**, n'augmente pas la note moyenne, n'accorde pas Premium, et ne modifie pas les pondérations du matching. (Le niveau Sandbox et son « badge vérifié » du §11.11 ont été retirés au lot 9b.)

**Confidentialité :**
- Bucket Storage privé existant réutilisé (`candidate-documents`), policies RLS fondées sur `auth.uid()` pour le candidat propriétaire, plus une policy dédiée de lecture pour les administrateurs autorisés.
- URLs signées de courte durée uniquement, jamais de lien public permanent.
- Aucune donnée sensible (ex : numéro complet de diplôme) exposée aux entreprises.

**Critères d'acceptation :**
- Un candidat peut déclarer une compétence sans justificatif (statut "Déclarée", ou "Justificatif manquant" si une offre l'exige).
- Un CV seul ne vérifie jamais une compétence ni ne débloque une offre exigeant un diplôme.
- Un document peut être associé à plusieurs compétences sans duplication de fichier.
- Un candidat ne peut pas valider son propre document (contrôle serveur systématique).
- Un refus nécessite un motif obligatoire, visible par le candidat.
- Un document expiré retire uniquement le statut vérifié des compétences concernées et bloque uniquement les offres qui l'exigent.
- `admin_support` peut consulter un justificatif mais ne peut ni le valider ni le refuser.

### 6.14.1 Page « Mes compétences » (candidat) — T3

**Description :** page dédiée `GET /profile/skills` (menu *Profil → Mes compétences*) consolidant sur une seule vue : (1) la **section CV + permis de conduire** au-dessus de la liste, (2) la **liste des compétences** du candidat avec leur statut de vérification (§6.14) et les actions de justificatif, (3) l'**ajout de compétences depuis un catalogue** structuré et recherché. Elle **absorbe la page** `GET /profile/skill-documents` (T0), qui devient un **redirect serveur 307** vers `/profile/skills` (les deep links et anciens liens restent fonctionnels).

**Section CV / permis (documents « généraux ») :** le CV et le permis de conduire sont gérés comme des documents généraux du profil (`document_type = cv` / `permis_conduire`, **non rattachés à une compétence** — `skill_ids = []`) :
- deux cartes (CV, permis) affichant le statut du dernier document (`pending` / `rejected` / `verified` / `expired`) et permettant la **suppression** quand le document est `pending` ou `rejected` (RLS T0) ;
- l'upload utilise le même endpoint et la même validation Zod que §6.14 (`POST /api/profile/skill-documents`), en verrouillant le `document_type` ; la contrainte Zod « au moins une compétence » est exemptée **exclusivement** pour `GENERAL_DOC_TYPES` (`cv`, `permis_conduire`) ;
- le permis est saisi **avec date d'expiration et catégorie** depuis T3.1 (document général) ; le contrôle d'expiration exigé par les offres le lit depuis `candidate_documents.expires_at` (§6.14) et le verrou des compétences de conduite depuis `license_category` (§6.14.2) — le flag mort `candidate_profiles.driving_license_verified` n'est alimenté par aucune UI et sera corrigé en **T8** (refonte admin).

**Ajout de compétences (catalogue) :**
- **Catalogue** (`lib/data/skill-catalog.ts`) : 14 groupes thématiques (services, vente, restauration, manutention, transport, artisanat, nettoyage, sécurité, événementiel, bureautique, digital, beauté, soins, langues) couvrant les compétences fréquentes camerounaises (Douala / Yaoundé). Noms des compétences non accentués, **identiques** à l'existant (`COMMON_SKILLS` de l'onboarding) : un candidat existant retrouve ses compétences cochées dans l'UI.
- **Recherche** : filtre sous-chaîne insensible à la casse sur les noms du catalogue ; sans saisie, la vue affiche les 14 groupes.
- **Ajout** : insertion unitaire dans `candidate_skills` (une ligne, `skill_level = 3`) — plus de delete-all/insert-all côté candidat (bug de remise à zéro du statut de vérification, §6.2). Un modal « Certifier maintenant / Plus tard » propose immédiatement de joindre un justificatif.
- **Suppression** : modal de confirmation puis `.delete()` sur la ligne `candidate_skills` (les liens documents sont en cascade, T0) ; `router.refresh()` pour resynchroniser.
- Les compétences saisies hors catalogue (historiques) restent affichées dans un bloc « Vos autres compétences ».

**Navigation mise à jour :** menu profil *Mes compétences* → `/profile/skills` ; l'entrée *Documents et compétences vérifiées* (`/profile/skill-documents`) est retirée du menu (doublon) ; le CTA de complétion « critère compétences manquant » pointe vers `/profile/skills` ; la page `candidate` (carte compétences) et le lien « Modifier » pointent vers `/profile/skills`.

**Autorisations :** accès candidat / `candidate_premium` uniquement (redirect sinon) ; sans `candidate_profiles` → `/onboarding/candidate`. RLS et écritures inchangées par rapport à T0 (RLS candidat propriétaire sur `candidate_skills` / `candidate_documents` ; recompute RPC + trigger de protection du statut).

**Critères d'acceptation :**
- `/profile/skill-documents` redirige (307) vers `/profile/skills`.
- L'ajout d'une compétence ne remet **jamais** à zéro `verification_status` d'une autre compétence (pas de delete-all du côté candidat).
- Le CV et le permis peuvent être uploadés **sans sélectionner de compétence** ; tout autre type exige au moins une compétence (client **et** serveur).
- Un candidat retrouve ses compétences de l'onboarding cochées dans le catalogue.
- Les compétences vérifiées conservent leur badge émeraude après un save de profil (bug T1 corrigé).

### 6.14.2 Catégories de permis + verrou des compétences de conduite — T3.1

**Description :** le permis de conduire est désormais saisi **avec une catégorie** (`candidate_documents.license_category`), et un candidat ne peut déclarer une **compétence de conduite** que s'il détient un permis **vérifié** couvrant la catégorie requise. La règle s'applique dans **tous** les points d'entrée des compétences : la page `/profile/skills` **et** l'onboarding (step 3).

**Catégories** (CHECK DB `candidate_documents_license_category_chk` + Zod `licenseCategorySchema`) : `moto`, `voiture`, `fourgon`, `camion`, `bus`, `tous_types` (wildcard côté document — couvre **toute** exigence).

**Mapping compétences → catégorie requise** (fonction SQL `public.skill_requires_license` **et** miroir TS `lib/utils/license-requirements.ts` — les deux doivent rester synchrones, verrouillé par vitest + preuve E2E) :

| Compétence(s) | Catégorie requise |
|---|---|
| Conduite moto · Taxi moto · Livraison moto | `moto` |
| Conduite voiture · Livraison voiture | `voiture` |
| Conduite fourgon | `fourgon` (satisfaite par `fourgon` **ou** `camion`) |
| Conduite camion | `camion` |
| Conduite bus | `bus` (compétence ajoutée au catalogue en T3.1) |
| Toute autre compétence | aucune exigence |

**Modèle de satisfaction (sets) :** un permis vérifié satisfait l'exigence si sa catégorie appartient au set requis (`fourgon ← {fourgon, camion}`) **ou** si sa catégorie est `tous_types` (wildcard). Implémenté de façon identique côté SQL (`public.has_verified_license_for`, sets en `VALUES`) et côté TS (`SATISFIES_SETS`).

**Trigger Postgres :** `BEFORE INSERT` sur `candidate_skills` (`trg_enforce_license_for_driving_skill`) — si la compétence requiert un permis que le candidat ne possède pas vérifié, l'insertion est **refusée** avec un message préfixé `EASYJOB_LICENSE_REQUIRED:` (préfixe stable détecté côté client, pas de SQLSTATE). Exonération système via `set_config('easyjob.system_update','on',true)` (même mécanisme que la recompute T0) — service role uniquement.

**UI :**
- **`/profile/skills`** : le modal « Ajouter mon permis » exige la **catégorie** (select obligatoire) **et** la date d'expiration ; la carte permis affiche un **badge de catégorie** (« Catégorie : Moto ») ; les chips de compétences de conduite sans permis couvrant vérifié sont **désactivées** (verrou visuel + tooltip) et l'insertion est bloquée côté client également (double défense avec le trigger) ; un échec d'insertion préfixé `EASYJOB_LICENSE_REQUIRED:` affiche le message dédié.
- **Onboarding (step 3)** : les chips de conduite (`Conduite moto`, `Conduite voiture` dans `COMMON_SKILLS`) sont **désactivées** tant que le candidat n'a pas de permis vérifié couvrant la catégorie (liste calculée côté serveur à l'ouverture de la page depuis `candidate_documents`) + hint « Les compétences de conduite nécessitent un permis de conduire vérifié. Ajoutez-les dans votre profil après vérification. ». La règle « minimum 2 compétences » ne compte que les compétences réellement sélectionnables.

**Conséquence assumée :** le permis étant validé *a posteriori* par un administrateur, le candidat qui termine son onboarding sans permis vérifié **ajoute ses compétences de conduite ensuite, dans `/profile/skills`**, après la vérification du permis.

**Critères d'acceptation :**
- INSERT `candidate_skills` sans permis vérifié → **refusé** (session candidat réelle) avec un message préfixé `EASYJOB_LICENSE_REQUIRED` ; aucune ligne créée.
- Permis `moto` vérifié → « Conduite moto » OK ; « Conduite voiture » **refusée** (catégories distinctes).
- Permis `tous_types` vérifié → « Conduite camion » **OK** (wildcard).
- Permis `camion` vérifié → « Conduite fourgon » **OK** (set de satisfaction).
- Compétence non-conduite (ex. « Cuisine ») : toujours insérable, quel que soit le permis.
- Onboarding (HTML rendu) : les chips de conduite sont `disabled` sans permis vérifié couvrant.
- Bypass système : avec `easyjob.system_update = on` (service role), l'INSERT passe malgré l'absence de permis.

### 6.14.3 Page « Mes documents » (candidat) — T4

**Description :** page dédiée `GET /profile/documents` (menu *Profil → Mes documents*) qui liste **uniquement et exhaustivement** tous les justificatifs `candidate_documents` du candidat (CV, permis, diplôme, certificat, attestations de formation/travail, casier judiciaire, autre). Elle est une vue **lecture seule** de consultation : chaque document expose son **statut effectif** et permet de **Voir** (aperçu) et **Télécharger** le fichier. L'ajout de justificatif reste la responsabilité de la page « Mes compétences » (§6.14.1) et le **remplacement** est géré côté **administrateur** (§6.14.4, T8) — la page n'expose donc ni bouton d'ajout inline ni de suppression côté candidat.

**Périmètre (lecture seule, décidé avec le produit) :**
- **Liste** : tous les `candidate_documents` du candidat, triés par date de création décroissante. Chaque ligne affiche : type (`document_type`), titre, organisme émetteur, catégorie du permis (si `permis_conduire`, T3.1), dates d'obtention et d'expiration, **compétences associées** (via `candidate_skill_documents`), et le **motif de refus** si `rejected`.
- **Statut effectif « au vol »** : la base n'a pas de job qui passe `status` de `verified` à `expired` (point ouvert : pas de cron). Comme §6.5 / `lib/matching/skill-document-requirements.ts`, le statut affiché est **dérivé en lecture** : un document `verified` dont `expires_at` est dépassé s'affiche **Expiré** (`lib/utils/document-status.ts` : `effectiveDocStatus`). Un `rejected`/`pending`/`expired` brut s'affiche tel quel. C'est la **même source de vérité** que le matching des offres.
- **Voir** : ouvre un modal de consultation du fichier via **URL signée de courte durée** (`GET /api/profile/skill-documents/[id]/url`, TTL 60 s, bucket privé `candidate-documents`) — jamais de lien public permanent (confidentialité §6.14). PDF affiché en `<iframe>`, images en `<img>`.
- **Télécharger** : même URL signée, déclenche le téléchargement du fichier avec un nom lisible dérivé du titre.
- **Aucune écriture côté candidat** sur cette page : pas de suppression (la RLS `candidate_documents_delete_own_pending_or_rejected` reste la garante du retrait par le candidat, utilisée par la page compétences), pas de remplacement. L'ajout d'`expires_at`/métadonnées passe par le flow d'upload existant.

**Navigation :** menu profil *Mes documents* → `/profile/documents` (remplace l'ancien pointeur vers *Modifier mes informations → focus photo*, qui reste accessible via celle-ci). Accès candidat / `candidate_premium` uniquement ; sans `candidate_profiles` → `/onboarding/candidate`.

**Autorisations / confidentialité :** lecture `candidate_documents_select_own_or_admin` ; URL signée (TTL 60 s) ; le candidat ne voit **que ses** documents ; l'entreprise ne voit jamais de fichier (uniquement un statut, §6.14).

**Remplacement — décision produit (implémenté côté admin en T8) :** lorsqu'un document doit être **remplacé ou mis à jour**, c'est l'administrateur qui le **signale au candidat via une notification et la page « Mes tâches »** (pas un bouton de remplacement côté candidat). La **règle de rétention** : **l'ancien document (ligne `candidate_documents` + fichier Storage) n'est supprimé que si le nouveau document est `verified` par l'admin** ; tant que le nouveau est `pending`/`rejected`, l'ancien reste en place. Cette règle est portée par l'UI/canale admin (T8) et n'implique **aucun** changement de RLS candidat ni d'écriture côté candidat.

**Critères d'acceptation :**
- `GET /profile/documents` → 200, liste tous les `candidate_documents` du candidat (CV, permis, diplôme, attestations…), triés par création décroissante.
- Un document `verified` en cours de validité s'affiche **Vérifié** ; un `verified` dont la date d'expiration est dépassée s'affiche **Expiré** (détection au vol, sans écriture DB).
- « Voir » charge l'aperçu via une URL **signée** (TTL ≈ 60 s) ; PDF en `iframe`, images en `img` ; « Télécharger » télécharge le fichier via la même URL signée.
- La page n'expose **aucun** bouton d'ajout inline ni de suppression côté candidat (l'ajout est en `/profile/skills` ; le remplacement via notif/admin est en T8).
- Motif de refus affiché pour un document `rejected` ; compétences associées listées via `candidate_skill_documents`.
- Candidat sans document → état vide dédié.
- Non connecté → redirect login ; rôle non-candidat → redirect `/profile`.

---

## 7. Flux utilisateurs principaux

### 7.1 Flux complet candidat

```
Inscription (email/SMS ou Google/Facebook + validation téléphone obligatoire)
    ↓
Onboarding IA (profil, GPS domicile, CNI + selfie, MoMo au nom du candidat)
    ↓
Consultation des offres (filtrées par distance, disponibilité ; niveau Sandbox retiré, lot 9b)
    ↓
Candidature en un clic (pour une offre ou une journée spécifique)
    ↓
Notification de sélection
    ↓
Signature du contrat (simple < 3j / formalisé >= 3j)
    ↓
Suivi de mission (En route → Arrivé 30 min avant → En cours)
    ↓
Soumission du code de validation
    ↓
Évaluation de l'entreprise
    ↓
Réception du paiement selon profil :
  - Premium + note >= 4 : 100% en 48h
  - Premium OU note >= 4 : 50% en 48h + 50% en 7j
  - Aucun des deux : 100% en 7j
    ↓
Note et nombre d'avis du profil mis à jour (lot 9b ; plus de niveau Sandbox)
```

### 7.2 Flux complet entreprise

```
Inscription + NIU
    ↓
Dossier entreprise (RCCM, NIU, représentant) vérifié par EasyJob (§6.3.1)
    ↓
Onboarding entreprise
    ↓
Publication offre (assistée par IA)
    ↓
Paiement du montant bloqué (Mobile Money)
    ↓
Soumission à l'admin pour modération
    ↓
Validation admin -> Publication + décomposition multi-jours si applicable
    ↓
Réception et tri des candidatures (matching IA + priorité anciens travailleurs)
    ↓
Sélection du/des candidat(s)
    ↓
Génération et signature du contrat
    ↓
Suivi de la mission
    ↓
Génération du code de validation
    ↓
Validation de fin de mission
    ↓
Évaluation du candidat
    ↓
Libération automatique du paiement (selon profil candidat)
    ↓
Remboursement automatique du surplus si moins de personnes que prévu
```

### 7.3 Flux litige

```
Fin de mission non validée / problème signalé
    ↓
Ouverture d'un ticket litige (par l'une ou l'autre partie)
    ↓
Notification aux deux parties (48h pour soumettre preuves)
    ↓
Examen par admin_ops
    ↓
Décision (paiement total / partiel / remboursement)
    ↓
Notification de la décision
    ↓
Libération ou remboursement du montant bloqué
```

---

## 8. Modèle de données

### 8.1 Tables principales

**`users`**
```
id, email, phone, phone_verified, role, locale,
created_at, updated_at, is_active, is_verified,
ban_reason, ban_expires_at, no_show_count
```

**`candidate_profiles`**
```
id, user_id, first_name, last_name, date_of_birth, city,
photo_url, bio, skills[], sectors[], availability{},
driving_license_verified, driving_license_expires_at,
cni_verified, cni_expires_at, cni_selfie_url,
momo_verified, momo_number, momo_provider, momo_name_match,
momo_account_name, momo_reject_reason,
momo_verified_by, momo_verified_at,   ← T6 : cycle de vie de la vérification MoMo — `momo_provider` ∈ (mtn, orange) ; `momo_account_name` = nom déclaré sur le compte (optionnel, ≤ 100) ; **validation admin MANUELLE** (pas de preuve de possession OTP au lancement — décision produit 2026-09-10) : l'admin `admin_ops`/`admin_founder` approuve ou refuse (motif requis ≥ 3 car) en confrontant le nom déclaré au nom CNI (comptes familiaux / au nom d'un tiers refusés), revue ≤ 24 h ; `momo_reject_reason` = motif de refus ; `momo_verified_by` / `momo_verified_at` écrits exclusivement par l'admin (RPC `apply_momo_verification`). Les 5 colonnes de vérification (`momo_verified`, `momo_name_match`, `momo_verified_by`, `momo_verified_at`, `momo_reject_reason`) sont **protégées par un trigger** (`easyjob.system_update`) : un candidat ne peut se marquer `momo_verified=true` — seules les fonctions SECURITY DEFINER (`candidate_update_momo`, `apply_momo_verification`) les écrivent.
quartier, address, latitude, longitude, max_travel_distance_km,   ← T5 : alignement codebase (la base utilise latitude/longitude, pas home_gps_ ; `quartier` est saisi librement ou **auto-rempli par le GPS** depuis T5.1, `address` n'est pas collectée par l'UI candidat) ; T5.1 : les paires lat/lng sont **validées à l'intérieur de la zone de service** (≤ 20 km du centre de Douala ou de Yaoundé) — `latitude: null` / `longitude: null` = fallback « même ville ».
average_rating, review_count, total_missions,   ← lot 9b : sandbox_level supprimée ; review_count = nombre d'avis de average_rating
profile_completion_pct, premium_until,
created_at, updated_at
```

**`profile_update_requests`** (T2 — verrou des infos vérifiées, §5.1.1)
```
id, candidate_id, fields[] (identity | cni_documents),
status (pending / done / cancelled),
reason, requested_by (uuid -> users),
created_at, updated_at, completed_at
```

**`company_profiles`**
```
id, user_id, name, niu, niu_verified, sector, cities[],
logo_url, description, contact_name, contact_phone,
trust_score, average_rating, total_missions_posted,
subscription_plan, subscription_expires_at,
created_at, updated_at
```

**`jobs`**
```
id, company_id, parent_job_id,
title, description, category, required_skills[],
required_documents[],   ← lot 9b : sandbox_level_required supprimée
job_type (temp/permanent), date, duration_hours,
break_duration_minutes, effective_hours,
location_address, location_lat, location_lng,
location_reference, location_photo_url, location_map_url,
required_candidates_count, salary_per_person_per_day,
required_equipment[], provided_equipment[], benefits[],
status (draft/pending_review/active/filled/expired/cancelled/rejected),
is_urgent, rejection_reason,
views_count, applications_count,
created_at, updated_at
```

**`applications`**
```
id, job_id, candidate_id,
status (pending/accepted/rejected),
ai_score, has_worked_here_before, previous_rating,
created_at, updated_at
```

**`missions`**
```
id, job_id, application_id, candidate_id, company_id,
status (confirmed/en_route/arrived/in_progress/
        completed/validated/cancelled/disputed/no_show),
contract_url, contract_type (simple/formal),
validation_code, validation_code_expires_at,
started_at, ended_at, validated_at,
salary_amount, platform_fee,
payment_status (pending/partial/full/failed),
payment_first_tranche_at, payment_second_tranche_at,
created_at, updated_at
```

**`reviews`**
```
id, mission_id, reviewer_id, reviewer_type (candidate/company),
reviewed_id, reviewed_type, overall_rating, comment,
reasons[],      ← lot 9c : motifs (au moins un si note < 3)
origin (mission_flow/legacy), is_public (sans effet, lecture fermée), created_at
```

**`reputation_scores`** (lot 9c — projection, écrite par `refresh_reputation` seul)
```
subject_type (candidate/company), subject_id, user_id, stars (0..5 par 0,5),
profile_pct, profile_stars, experience_units, experience_stars,
confirmed_count, breach_count, review_units, review_stars,
skill_count, skill_stars, next_expiry_at, computed_at
```

**`reputation_changes`** (lot 9c — variations, notification et accusé d'animation)
```
id, subject_type, subject_id, user_id, from_stars, to_stars,
direction (gain/loss), cause, details{reasons|documents|href},
notification_id, acknowledged_at, created_at
```

**`reputation_incidents`** (lot 9c — décisions de manquement confirmées, appliquées sans seuil ; aucun producteur à ce jour)
```
id, subject_type, subject_id, kind (candidate_late_cancellation/candidate_no_show/company_late_cancellation),
source (support_decision/cancellation_flow), mission_id, job_id,
scheduled_start_at, occurred_at, decided_by, voided_at, voided_by, void_reason
```

**`transactions`**
```
id, company_id, candidate_id, mission_id, job_id,
type (block/release/refund/surplus_refund/fee/subscription),
amount, currency, status (pending/completed/failed),
momo_reference, momo_account_name,
created_at
```

**`subscriptions`**
```
id, user_id, plan, price, started_at, expires_at,
is_trial, auto_renew, status (active/cancelled/expired)
```

**`candidate_cancellations`** (lots 17b–17c — une demande = un événement)
```
id, request_id (unique), candidate_id, candidate_user_id, job_id, created_at,
day_count, late_day_count, reason_code, reason_text, evidence_choice (provided/none),
status (closed_no_sanction/awaiting_evidence/under_review/sanctioned_no_evidence/accepted/refused),
decided_at, decided_by, decision_note, incident_id,
review_requested_at, review_note, review_decided_at, review_decided_by, review_outcome
```

**`candidate_cancellation_days`** (journée annulée, classement et plan figés ; immuable)
```
mission_day_id, cancellation_id, mission_id, starts_at,
classification (in_time/reaction_window/late/legacy), terms_source, candidate_plan,
cancellation_notice_hours, deadline_at, reaction_until
```

**`case_evidence`** (pièces privées d'une annulation ou d'une fraude), **`fraud_reports`**, **`account_suspensions`** (cause admin/cancellation_cycle/fraud, cycle, début, fin, faits retenus, levée, contestation). `reputation_incidents.cancellation_id` : un manquement par demande.

**Interruptions (décisions du 2026-11-19 et du 2026-11-20)** : `mission_incidents` admet la nature `interruption` (`interruption_cause`, `interruption_declared_at`, `work_done` ; un dossier par journée) ; `mission_incident_info_requests.respond_by` (72 h, dossiers d'interruption) ; **`mission_interruption_versions`** (version de chaque partie) ; **`mission_interruption_proposals`** (proposition du fondateur, une ligne figée par version : montant, motivation, bornes appliquées, échéance de 48 h, remplacement) ; **`mission_interruption_responses`** (réponse de chaque partie par version) ; **`mission_interruption_closures`** (clôture unique : non établie, désaccord non résolu, réglée avec montant et provenance) ; **`mission_interruption_extensions`** (prolongation unique du fondateur : échéance prolongée, date de fin, motif) ; **`mission_interruption_reexaminations`** (demandes de réexamen et décisions du fondateur) ; **`mission_interruption_closure_history`** (décisions remplacées après réouverture) ; **`mission_interruption_recourses`** (code non remis) ; **`mission_interruption_notices`** (avis : mise à disposition, notification liée, consultation observée). Tout en ajout seul, aucun accès direct des sessions. `mission_days.completion_source` admet `partial` et `partial_support` (sans effet de réputation).

**`job_closures`** (lot 17d-1 — clôture d'une offre publiée sans engagement, en ajout seul : `job_id` (clé), `company_id`, `closed_by`, `reason` (10 à 500), `previous_status`, `open_applications`, `notified_users`, `closed_at` ; lisible par l'entreprise propriétaire et les admins, aucune écriture de session). `jobs.closed_at` marque l'offre clôturée (statut `cancelled`), lisible par les candidats qui y ont postulé.

**`candidate_premium_grants`** (lot 17a — historique en ajout seul des attributions de Premium ; jamais un paiement)
```
id, request_id (unique, idempotence), candidate_user_id,
operation (activate/extend/stop), period_started_at, previous_ends_at,
ends_at, reason, source ('admin_grant'), actor_id, actor_role, created_at
```

**`mission_day_commitment_terms`** (lot 17a — conditions figées à la sélection, une ligne par journée ; immuables, illisibles en session)
```
mission_day_id, mission_id, application_id, candidate_id,
terms_source (selection/legacy),
candidate_plan (free/premium ; null si legacy),
cancellation_notice_hours (48/24 ; null si legacy),
selected_at, recorded_at
```
`candidate_profiles.premium_started_at` : début de la période Premium en cours (null si inconnu).

**`disputes`**
```
id, mission_id, opened_by, type, description, evidence_urls[],
status (open/under_review/resolved/escalated),
resolution, resolved_by, created_at, resolved_at
```

**`notifications`**
```
id, user_id, type, title, body, data{},
channel (push/sms/email), is_read, sent_at, created_at
```

**`candidate_skills`** *(étendue)*
```
id, candidate_id, skill_name, skill_level, is_ai_suggested,
verification_status (unverified/pending/verified/rejected/expired),
created_at
```

**`candidate_documents`** *(nouveau)*
```
id, candidate_id, document_type
  (cv/diplome/certificat/attestation_formation/attestation_travail/
   permis_conduire/casier_judiciaire/autre),
title, issuing_organization, reference_number,
issued_at, expires_at, storage_path,
status (pending/verified/rejected/expired),
rejection_reason, verified_by, verified_at,
license_category (moto/voiture/fourgon/camion/bus/tous_types ; T3.1 —
  nulle sauf pour document_type = permis_conduire),
created_at, updated_at
```

**`candidate_skill_documents`** *(nouveau — table de liaison compétence ↔ document)*
```
id, candidate_skill_id, candidate_document_id, created_at
```

**`job_required_skill_documents`** *(nouveau — exigence de document par compétence sur une offre)*
```
id, job_id, skill_name, document_type, created_at
```

**`document_expirations`**
```
id, candidate_id, candidate_document_id (nullable),
document_type (cni/driving_license/skill_document/other),
expires_at, notified_30d, notified_7d, notified_expired,
updated_at
```

**`audit_logs`**
```
id, actor_id, actor_role, action, resource_type, resource_id,
metadata{}, ip_address, created_at
```

---

## 9. Exigences non fonctionnelles

### 9.1 Performance

- Temps de chargement initial < 3 secondes sur 3G.
- API response time < 500ms pour 95% des requêtes.
- Disponibilité cible : 99.5% (hors maintenance planifiée).

### 9.2 Scalabilité

- L'architecture doit supporter 10 000 utilisateurs actifs sans refactoring majeur.
- Les jobs Supabase doivent être configurés pour : expiration d'offres, rappels évaluation, alertes documents expirés, remboursements automatiques, sanctions absences.

### 9.3 Accessibilité

- Contraste minimum WCAG AA sur les éléments clés.
- Textes lisibles sans zoom sur mobile (minimum 16px).
- Messages d'erreur explicites et actionnables.

### 9.4 Internationalisation

- Français par défaut.
- Anglais complet requis pour le MVP.
- Les dates, montants et formats de téléphone sont localisés.

### 9.5 Offline / connectivité dégradée

- Les pages consultées restent accessibles en lecture partielle si la connexion est coupée.
- Les formulaires affichent un message clair en cas de perte de connexion avant soumission.

> **Décision technique du 2026-11-08 (lot 7d), mises à jour en direct :** un changement fait dans une autre session (autre utilisateur, autre onglet, admin, serveur) est visible sans rechargement sur les écrans ouverts. La base émet par Realtime un signal minimal (domaine et identifiant, jamais de donnée) sur un canal privé ; l'écran relit ensuite ce à quoi il a droit. À la reconnexion, au retour au premier plan et au retour du réseau, les écrans relisent tout : les événements manqués ne sont pas rejoués, l'état affiché est celui de la base, suppressions et retraits d'accès compris. Une seule connexion WebSocket par onglet, aucune interrogation périodique du serveur au repos. Les droits sont toujours revérifiés par la base à chaque opération : un écran pas encore à jour ne peut rien obtenir de plus. Les notifications push, SMS et e-mail restent hors du MVP actuel.

---

## 10. Sécurité et conformité

### 10.1 Authentification et autorisation

- Supabase Auth avec JWT.
- Row Level Security (RLS) sur toutes les tables sensibles.
- Les rôles sont vérifiés côté serveur sur chaque requête.
- Les tokens expirent après 1 heure (refresh token : 7 jours).
- Validation OTP téléphone obligatoire, quelle que soit la méthode de connexion.

### 10.2 Données sensibles

- Les numéros de CNI et données biométriques ne sont jamais stockés en clair.
- Les numéros Mobile Money sont masqués dans l'interface (ex : +237 *** *** 45).
- Les données personnelles des candidats (téléphone, email, CNI) ne sont jamais exposées aux entreprises.
- Les justificatifs de compétences (diplôme, certificat, attestation, permis, CV) sont stockés dans le bucket privé `candidate-documents` : accès restreint au candidat propriétaire et aux administrateurs autorisés (`admin_ops`, `admin_founder`, `admin_support` en lecture seule), jamais d'URL publique permanente.
- Les secrets sont uniquement dans les variables d'environnement.
- Aucune donnée sensible dans les logs.

### 10.3 Protection des paiements

- Toute logique de blocage et libération de fonds est gérée côté serveur uniquement.
- Chaque transaction est signée et horodatée.
- Les tentatives de double débit sont détectées et bloquées (idempotency keys).
- Les remboursements de surplus sont déclenchés automatiquement par un job serveur.

### 10.4 Audit

- Toutes les actions admin sont loguées dans `audit_logs` avec rôle, IP et horodatage.
- Les modifications de montants de transaction nécessitent une confirmation à deux facteurs pour `admin_founder`.
- Les logs financiers ne sont accessibles qu'à `admin_founder`.

---

## 11. Points ambigus et décisions ouvertes

---

### 11.1 — Valeur légale des contrats générés

**Décision : Option C appliquée.**
- Contrat simple (consentement + horodatage + IP) pour les missions < 3 jours.
- Contrat formalisé validé par un cabinet juridique camerounais pour les missions >= 3 jours.
- Budget à prévoir : 200 000 à 500 000 FCFA pour la validation juridique.

**Statut :** ✅ Décision prise — consultation juridique à planifier avant lancement.

---

### 11.2 — Seuils exacts du Sandbox

> **Caduque depuis le 2026-11-08 (lot 9b)** : les niveaux Sandbox et leurs seuils sont supprimés (§5.2).

**Décision : Option C appliquée (configurable admin + valeurs initiales basses).**
- Seuils configurables depuis `admin_founder` sans redéploiement.
- Valeurs initiales : Niveau 1 après 1 mission, Niveau 2 après 3 missions, Niveau 3 après 10 missions.
- Révision prévue après 2 mois de données réelles.

**Statut :** ✅ Décision prise.

---

### 11.3 — Agrégateur de paiement Mobile Money

**Question :** Quel agrégateur pour connecter MTN MoMo et Orange Money ?

**Options à évaluer :**
- A) CinetPay — frais ~2-3%.
- B) Campay — spécialisé Cameroun.
- C) NotchPay — API moderne.
- D) Intégration directe MTN MoMo API.

**Questions critiques à répondre avant décision :**
- Délai d'activation du compte marchand ?
- Limites de transaction journalières ?
- Frais sur les payouts vers les candidats ?
- Support des remboursements automatiques vers l'expéditeur original ?

**Recommandation :** Campay ou NotchPay pour la rapidité MVP.

**Statut :** ☐ Décision à prendre — **priorité critique, bloque tout le flux de paiement.**

---

### 11.4 — Connexion sociale (Google / Facebook)

**Décision appliquée.**
- Email + OTP SMS en méthode principale.
- Google et Facebook disponibles comme méthode secondaire dès le MVP.
- Le numéro de téléphone camerounais reste obligatoire et doit être validé par OTP dans tous les cas.

**Statut :** ✅ Décision prise.

---

### 11.5 — Processus de vérification CNI / MoMo

**Décision : Option D appliquée.**
- Upload CNI (recto/verso) + selfie tenant la CNI.
- Validation admin dans les 24h.
- Le nom du compte MoMo doit correspondre au nom complet de la CNI. Comptes familiaux refusés.
- Option KYC automatisé (Smile Identity) envisagée pour V1.1.

**Implémentation T6 (MoMo) — validation admin MANUELLE (Option D) :**
1. **Déclaration (candidat)** : le candidat déclare opérateur (`MTN MoMo` /
   `Orange Money`) + numéro (format téléphone camerounais, 9 chiffres préfixe 6)
   + nom du compte (optionnel, ≤ 100 chars) via `PUT /api/profile/payment` → RPC
   `candidate_update_momo` (SECURITY DEFINER). Tout changement de numéro/opérateur
   **réinitialise le cycle** (vérification remise à zéro : l'admin re-voit).
   **Pas de preuve de possession par OTP SMS au lancement** — l'étape est jugée
   superflue et coûteuse (1 SMS par numéro) pour le MVP ; le numéro est la
   responsabilité du candidat, l'admin arbitre.
2. **Validation admin** (`POST /api/admin/momo`, rôles `admin_ops`/`admin_founder`,
   `admin_support` en lecture seule via `GET` + filtre `?verified=true|false`) :
   l'admin approuve ou refuse en **confrontant le nom du compte déclaré au nom
   de la CNI** — les comptes familiaux / au nom d'un tiers sont **refusés** avec
   un motif obligatoire (3..300 car, `momo_reject_reason`). L'opération est
   transactionnelle (RPC `apply_momo_verification`, SECURITY DEFINER) : écriture
   protégée de `momo_verified`/`momo_name_match`/`momo_verified_by`/`momo_verified_at`
   (+ motif au rejet), **notification** `momo_status` au candidat (« Mobile Money
   vérifié » / « … refusé » + motif) et **audit log** (`approve_momo`/`reject_momo`,
   acteur = l'admin réel, jamais `service_role`). La revue est **manuelle ≤ 24 h**.
   La page candidat `/profile/payment` montre le statut : non configuré →
   formulaire ; « En attente de vérification » (déclaré, pas encore vu) ; refus
   avec motif affiché (+ bouton Modifier) ; « Vérifié » seulement après
   l'approbation admin (le numéro y est **masqué**, affiché en clair dans
   l'interface admin).

   **Implémentation T8.2 (UI admin de revue)** : la page `/admin/momo` liste les
   déclarations MoMo par statut (en attente / vérifié / refusé) avec filtres ;
   le numéro est affiché **en clair** à l'admin (jamais au candidat). Le
   panneau de revue (modal) confronte le **nom du compte déclaré** au **nom de
   la CNI** (`cni_front_url`/`cni_back_url`/`cni_selfie_url`, bucket privé
   `candidate-documents`) via des **URLs signées** de courte durée
   (`GET /api/admin/momo/[profileId]/cni-url?field=…`). Rôles : `admin_support`
   en **lecture seule** (consulter la liste + le CNI, pas de mutation) ;
   `admin_ops`/`admin_founder` peuvent approuver/refuser (motif de refus
   obligatoire ≥ 3 car). Toute action passe par `POST /api/admin/momo`
   (opérationnel depuis T6, infra déjà prouvée).

   **Implémentation T8.3 (revue CNI + `users.is_verified`)** : la page
   `/admin/cni` liste les candidats ayant soumis une CNI par statut
   (en attente / vérifiée / refusée) avec les 3 photos (recto/verso/selfie)
   affichées via les **URLs signées** T8.2. Toute action passe par
   `POST /api/admin/cni` → RPC `moderate_cni` (SECURITY DEFINER) :
   approbation → `cni_verified='verified'` + `cni_expires_at` (défaut =
   date de naissance **+ 10 ans**, CNI camerounaise, overridable par l'admin)
   + ligne `document_expirations` (type `'cni'`) ; rejet → motif obligatoire
   ≥ 3 car. Notification `document_status` (« CNI vérifiée » / « CNI refusée »
   + motif) + audit (`approve_cni`/`reject_cni`, acteur = admin réel).
   **Suppression des photos** : à l'approbation, les 3 objets sont retirés
   du bucket privé `candidate-documents` (service role) et les URLs du
   profil NULLifiées — la certification `cni_verified='verified'` est la
   source de vérité, les photos ne sont conservées que le temps de la
   revue (SRS §8.4).
   **Protection trigger** : un trigger `BEFORE UPDATE` sur
   `candidate_profiles` (pattern `easyjob.system_update` du T6) restaure
   `cni_verified`/`cni_rejection_reason`/`cni_expires_at` si le GUC
   transactionnel n'est pas posé — **un candidat ne peut plus s'auto-marquer
   `cni_verified='verified'`** via la RLS « update own profile » (avant T8.3,
   la colonne était librement écritable).
   **Flag `users.is_verified`** — nouveau flag de synthèse, **source de
   vérité du gate de postulation** (§6.6). Posé UNIQUEMENT par le RPC
   `recompute_user_verification` (SECURITY DEFINER, appelé par
   `moderate_cni` et `apply_momo_verification`) : `is_verified = true` si et
   seulement si `cni_verified='verified'` **ET** `momo_verified=true` **ET**
   infos personnelles complètes (prénom, nom, date de naissance) **ET**
   téléphone présent.
   La recompute porte sur l'**état de certification** (pas la présence des
   photos, qui sont supprimées après approbation). Notification
   `document_status` « Profil vérifié » à la bascule `false → true`.
   **Protection trigger** `users` : `is_verified` n'est écrit QUE par le
   recompute (un candidat ne peut ni forcer ni verrouiller le flag).

   **Rattachement à la vue centralisée (T8.4a → T8.4c, SRS §6.12)** : les
   revues CNI / MoMo / documents de compétences sont accessibles depuis la
   carte de chaque utilisateur de `/admin/candidates` (boutons *CNI*, *MoMo*,
   *Documents* passants `?userId=`). Décision produit de la refonte T8.4 :
   ces pages de revue ne conservent que la section **En attente** — l'état
   de chaque document (vérifié / refusé + motif / expiré) s'affiche désormais
   sur la section de l'utilisateur dans la vue centralisée. Les **fichiers
   rejetés** sont supprimés **immédiatement et automatiquement** du bucket
   `candidate-documents` (service role) : le compte reste « En attente »
   (pas de suppression de compte) et le candidat ré-émet via le formulaire
   existant (T8.4c).

**Automatisation future (T6.1 — à l'étude, non implémentée)** : un agrégateur
« get account name » (API B2B opérateur : *MTN MoMo for Business*, *Orange
Money API Developer* ; ou agrégateur local : *eTrazact*, *Flutterwave*,
*Hubtel*…) retourne le nom opérateur du numéro pour une auto-confrontation au
nom déclaré / CNI (auto-approve sur match exact normalisé). Référence produit
comparable : **Taptap Send** (envoi d'argent Europe → Afrique) qui affiche le
nom du destinataire avant validation. Coût ≈ 10–200 F CFA par lookup. À
reprendre comme spike (RFP opérateur + sandbox) une fois le MVP en prod.

**Statut :** ✅ Décision prise — **implémenté (T6)** : déclaration + validation
admin MANUELLE + notification/audit. Preuve OTP **retirée** au lancement
(décision produit 2026-09-10) ; T6.1 à l'étude.

---

### 11.6 — Vérification automatique du NIU

**Décision : Option A + B appliquée (précisée au lot 11, 2026-11-11).**
- Vérification du format par regex à la saisie.
- Validation manuelle par `admin_ops` (ou `admin_founder`) auprès du **service officiel de la DGI** : le NIU doit correspondre à l'entreprise ; l'attestation envoyée ou un format valide ne suffisent pas. Source et référence sont enregistrées ; si la DGI est inaccessible, le dossier reste en attente.
- Surveillance de l'évolution des APIs gouvernementales. Aucune intégration n'est simulée tant qu'aucune API officielle n'est disponible.

**Statut :** ✅ Décision prise.

---

### 11.7 — Modèle IA de matching

**Décision : Option A appliquée.**
- Algorithme de scoring simple basé sur règles et pondération, configurable admin.
- Embeddings sémantiques envisagés pour V1.1.

**Statut :** ✅ Décision prise.

---

### 11.8 — Valeur légale de la signature électronique

**Décision : Recommandation appliquée.**
- Consentement explicite avec horodatage et adresse IP pour le MVP.
- Consultation juridique (droit du travail camerounais) à planifier avant lancement commercial.
- Base légale provisoire : loi camerounaise n°2010/021 sur le commerce électronique.

**Statut :** ✅ Décision prise — consultation juridique à planifier.

---

### 11.9 — Gestion des absences répétées (nouveau)

**Question :** Comment valider techniquement les justificatifs d'absence ?

**Règle métier définie :**
- 1ère absence : blocage du compte 7 jours.
- 2ème absence : blocage 7 jours + avertissement formel.
- 3ème absence ou plus : bannissement définitif.
- Un justificatif valable (hospitalisation, décès, force majeure) soumis dans un délai défini peut annuler le comptage si validé par `admin_ops`.

**Questions ouvertes :**
- Quel format de justificatif accepté (photo, document PDF, déclaration texte) ?
- Quel délai pour soumettre le justificatif après l'absence ?
- Qui valide : `admin_support` ou `admin_ops` ?

> **Lots 17b–17c (2026-11-18).** Annulations tardives : justificatif examiné par un ops ou fondateur actif, recours sous 7 jours par un autre agent, exclusions progressives (6 mois, 1 an, définitive) à la place du blocage et du bannissement. Les absences gardent la règle ci-dessous : constat et sanction encore à cadrer.
>
> **Décision partielle du 2026-11-17 (lot 17).** La décision du support précède toute sanction ; un empêchement reconnu n'entraîne aucune sanction ; une absence injustifiée confirmée retire 5 unités d'expérience (§5.2), un seul manquement par événement. Restent ouverts : format et délai du justificatif, grade qui décide, maintien ou abandon du blocage de 7 jours et du bannissement ci-dessus.

**Statut :** ☐ Décision à prendre (partiellement tranchée, voir ci-dessus).

---

### 11.10 — Délai de modération des offres (nouveau)

**Question :** Quel délai maximum pour la modération admin ? Que se passe-t-il si l'admin ne répond pas dans ce délai ?

**Options :**
- A) Délai de 4h en heures ouvrées. Au-delà, approbation automatique (risque de publications non contrôlées).
- B) Délai de 4h en heures ouvrées. Au-delà, alerte escaladée vers `admin_founder`.
- C) Délai de 2h pour les offres urgentes, 12h pour les offres standard. Au-delà, alerte escaladée.

**Recommandation :** Option C avec escalade automatique si dépassement.

**Statut :** ☐ Décision à prendre.

---

### 11.11 — Définition du "badge vérifié" du Sandbox Niveau 3

> **Caduque depuis le 2026-11-08 (lot 9b)** : le Niveau 3 n'existe plus (§5.2). Le badge « Compétence vérifiée » reste distinct et inchangé.

**Question :** Le §5.2 exige un "badge vérifié" pour débloquer le Niveau 3, sans préciser sa nature exacte (identité vérifiée, compétence vérifiée, ou profil professionnel globalement vérifié).

**Décision : Option A appliquée pour le MVP.**
- Le "badge vérifié" du Sandbox Niveau 3 désigne exclusivement l'**identité vérifiée** (`cni_verified = verified`), inchangé par rapport au comportement actuel. Aucune modification du calcul Sandbox n'est appliquée par la fonctionnalité de vérification des compétences (§6.14).
- La vérification de compétences par documents introduit un badge **distinct** "Compétence vérifiée", qui **n'entre pas** dans le calcul du Sandbox Niveau 3 pour le MVP.
- Toute évolution (ex : exiger en plus au moins une compétence vérifiée pour le Niveau 3) devra être explicitement validée par `admin_founder` et documentée ici avant toute implémentation.

**Statut :** ✅ Décision prise (périmètre MVP).

---

### 11.12 — Code non remis : entreprise injoignable ou travail contesté (nouveau)

**Contexte :** depuis le lot 15 (§6.8), le support confirme une journée seulement quand l'entreprise confirme explicitement que le travail a été effectué. Deux cas restent sans issue : l'entreprise ne répond pas, ou elle conteste le travail.

**Questions :** quelles preuves suffisent pour trancher (témoins, photos, pointage, nombre de relances, délai de réponse) ; qui tranche, dans quel délai, avec quelle information de l'entreprise et quel recours ; effet sur la réputation et sur le futur versement.

**Statut :** ✅ Processus décidé et livré au lot 16 (§6.8) : instruction contradictoire, délais de 24 h et 48 h, décision motivée à deux agents, révision interne de sept jours. Restent ouverts : le traitement d'une réalisation partielle et l'effet d'une décision sur le futur versement (lot paiement), les recours externes à indiquer précisément (liste à valider).

---

### 11.13 — Annulation d'une journée déjà confirmée (nouveau)

**Contexte :** une révision interne (lot 16) peut conclure qu'une journée confirmée (par code, par l'entreprise ou par décision) ne l'aurait pas dû. Le lot 16 ne l'annule pas : l'agent maintient la décision ou consigne « arbitrage demandé ».

**Effets à arbitrer avant toute annulation :**
- la journée et la mission : la réalisation est immuable en base (`mission_days`, `missions.actual_end_time`) ; la rouvrir suppose une nouvelle règle d'écriture, tracée ;
- la mission globale d'une période complète : annuler une journée rend la mission « non réalisée » alors que les autres journées restent confirmées ; le forfait n'est pas divisible ;
- les évaluations déjà déposées (immuables, admissibles car le travail était confirmé) : conservées, invalidées ou réexaminées ;
- la réputation : rejouée depuis les données, elle retirerait l'unité de mission du candidat et, le cas échéant, l'unité d'offre de l'entreprise, avec une notification de baisse ;
- le futur versement : une annulation après versement relève du lot paiement (récupération, compensation) ;
- l'information des parties et leur recours.

**Statut :** ⏳ Décision produit ouverte. Aucune annulation n'est possible ; les protections d'immuabilité ne sont pas contournées.

---

## 12. Hors périmètre MVP

Les éléments suivants ne seront pas développés dans le MVP :

- Application native iOS / Android (React Native ou Flutter).
- Gestion multi-pays (Côte d'Ivoire, Sénégal, etc.).
- Assurance mission automatisée avec intégration assureur.
- Marketplace de formations et certifications.
- Payroll complet (fiche de paie, cotisations sociales).
- Système de parrainage avec récompenses.
- Vérification de casier judiciaire automatisée.
- Messagerie interne en temps réel (WebSocket).
- Géolocalisation en temps réel pendant la mission (seul le GPS domicile est enregistré à l'onboarding).
- Facturation automatique pour les entreprises.
- Intégration avec des logiciels RH tiers (Sage, etc.).
- KYC automatisé via partenaire type Smile Identity — prévu V1.1.
- Embeddings sémantiques pour le matching — prévu V1.1.
- Comptes recruteurs pour particuliers et professionnels non formalisés (décision du 2026-11-11 : reporté ; au lancement, seules les entreprises au dossier vérifié publient).

---

## 13. Critères d'acceptation globaux

Le MVP est considéré comme terminé et prêt pour le lancement si :

- [ ] Un candidat peut s'inscrire, compléter son profil et postuler en moins de 10 minutes.
- [ ] Une entreprise peut publier une offre, effectuer le paiement bloqué et attendre la modération admin.
- [ ] L'admin peut modérer une offre (approuver / rejeter / demander correction) depuis le dashboard.
- [ ] Le paiement bloqué fonctionne de bout en bout (blocage -> libération selon délai profil -> remboursement surplus automatique).
- [ ] Le code de validation de mission fonctionne correctement.
- [ ] Les évaluations sont enregistrées et visibles sur les profils, et impactent le délai de paiement.
- ~~[ ] Le système de niveaux Sandbox est configurable depuis `admin_founder` sans redéploiement.~~ Retiré (lot 9b) : un candidat sans avis peut postuler ; la note et le nombre d'avis sont affichés.
- [ ] Les sanctions (blocage, bannissement) sont déclenchées automatiquement selon les règles.
- [ ] Les documents expirés sont détectés et notifiés automatiquement aux candidats.
- [ ] L'admin peut gérer les utilisateurs, offres et litiges avec les 3 niveaux d'accès distincts.
- [ ] L'application est fonctionnelle en français et en anglais.
- [ ] Les temps de chargement sont conformes aux exigences de performance.
- [ ] Aucune donnée personnelle sensible du candidat n'est exposée côté entreprise.
- [ ] Les RLS Supabase sont actives sur toutes les tables sensibles.
- [ ] Le chatbot IA répond aux questions fréquentes et escalade correctement vers `admin_support`.
- [ ] Les notifications (push + SMS) sont délivrées dans les 60 secondes.

---

*Document vivant — à mettre à jour à chaque décision prise sur les points ambigus.*
*Version suivante : SRS v1.2 après décisions sur les points 11.3, 11.9 et 11.10.*
