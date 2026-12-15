# Mise à jour de la politique de confidentialité — éléments RGPD et lois US

Projet de contenu à valider avant intégration dans les dictionnaires du site
(`app/[lang]/dictionaries/fr.json` et `en.json`). Chaque section indique
l'identifiant d'ancre prévu. Les sections existantes (Pseudonyme, Échanges
sur le réseau local, Données stockées, Conservation et suppression, Sauvegarde
et transfert) restent inchangées sauf amendement explicite ci-dessous.

## Décisions entérinées

- Contact de l'éditeur : eshome.fr@gmail.com
- Public : personnes de 5 ans et plus
- Données circulant pour la découverte réseau : nom technique réseau
  (surnom + nombre aléatoire), surnom du joueur (choisi ou par défaut,
  sauvegardé localement), adresse IP locale
- Rien de tout cela ne permet de cibler précisément une personne physique,
  sauf si l'utilisateur insère lui-même de tels éléments dans son surnom
- Aucune donnée n'est collectée ou transférée hors du téléphone par
  l'application ; aucune vente ni partage ; données entièrement effaçables
  à la demande de l'utilisateur

---

## Nouvelle section 0 — Éditeur et contact (id: `controller`)

### FR

**Éditeur et contact**

Corsaire est édité par esHome33.

Contact : eshome.fr@gmail.com

Ce contact peut être utilisé pour toute question relative à la présente
politique de confidentialité, à vos données ou à l'exercice de vos droits.

### EN

**Publisher and contact**

Corsaire is published by esHome33.

Contact: eshome.fr@gmail.com

This contact can be used for any question about this privacy policy, your
data, or exercising your rights.

---

## Nouvelle section 1 — Données collectées et bases légales (id: `data`)

### FR

**Données collectées et bases légales**

L'application ne collecte que les données strictement nécessaires à son
fonctionnement. Pour la découverte des adversaires sur le réseau local
(Wi-Fi), Corsaire utilise uniquement :

- le nom réseau technique, constitué du surnom du joueur et d'un nombre
  aléatoire ;
- le surnom choisi par le joueur, ou un nom par défaut choisi lors de la
  première utilisation de l'application et sauvegardé localement ;
- l'adresse IP locale de votre appareil sur le réseau.

Ces données servent uniquement à vous permettre de trouver un adversaire et
de jouer. Aucune de ces données n'est collectée ou transférée hors de votre
téléphone par l'application. Rien ne permet de cibler précisément une
personne physique, sauf si vous insérez vous-même de tels éléments dans le
surnom que vous choisissez.

Au sens du RGPD, les traitements ont pour base légale l'exécution du service
que vous demandez en lançant une partie : les échanges sur le réseau local
et le stockage sur votre appareil sont nécessaires au déroulement du jeu.

### EN

**Data collected and legal bases**

The app only collects the data strictly necessary for it to work. For
discovering opponents on the local network (Wi-Fi), Corsaire only uses:

- the technical network name, made of the player's nickname and a random
  number;
- the nickname chosen by the player, or a default name chosen at first use
  of the app and stored locally;
- your device's local IP address on the network.

This data is only used to let you find an opponent and play. None of it is
collected or transferred off your phone by the app. Nothing allows
targeting a specific person, unless you insert such elements yourself in
the nickname you choose.

For the purposes of the GDPR, the legal basis of the processing is the
performance of the service you request by starting a game: the local
network exchanges and the storage on your device are necessary for the game
to run.

---

## Nouvelle section 2 — Vos droits (id: `rights`)

### FR

**Vos droits**

Vous disposez des droits suivants sur les données vous concernant :
accès, rectification, effacement, limitation, opposition et portabilité.

Pour Corsaire, ces droits s'exercent directement dans l'application :

- le surnom peut être modifié à tout moment dans les paramètres ;
- les résultats et les données de reprise peuvent être supprimés à tout
  moment dans les paramètres.

Vos données ne quittant pas votre appareil (hors échanges de jeu sur le
réseau local), elles restent en votre possession permanente.

Vous pouvez également nous écrire à eshome.fr@gmail.com ; nous répondons
dans un délai d'un mois.

Conformément au RGPD, vous avez le droit d'introduire une réclamation
auprès de la CNIL (https://www.cnil.fr).

### EN

**Your rights**

You have the following rights over your data: access, rectification,
erasure, restriction, objection, and portability.

For Corsaire, these rights can be exercised directly in the app:

- the nickname can be changed at any time in the settings;
- the results and the resume data can be deleted at any time in the
  settings.

Since your data never leaves your device (apart from game exchanges on the
local network), it remains permanently in your possession.

You can also write to us at eshome.fr@gmail.com; we reply within one month.

Under the GDPR, you have the right to lodge a complaint with the CNIL,
the French data protection authority (https://www.cnil.fr).

---

## Amendement de la section « Échanges sur le réseau local » (id: `network`)

### FR — liste modifiée

Pour découvrir un adversaire et jouer, Corsaire échange sur le réseau local
les informations nécessaires au jeu :

- le nom réseau technique, constitué du surnom du joueur et d'un nombre
  aléatoire ;
- le surnom choisi par le joueur, ou un nom par défaut choisi lors de la
  première utilisation de l'application et sauvegardé localement ;
- l'adresse IP locale des appareils sur le réseau.

Rien de tout cela ne permet de cibler précisément une personne physique,
sauf si l'utilisateur insère lui-même de tels éléments dans le surnom qu'il
choisit.

### EN — liste modifiée

To find an opponent and play, Corsaire exchanges over the local network the
information needed for the game:

- the technical network name, made of the player's nickname and a random
  number;
- the nickname chosen by the player, or a default name chosen at first use
  of the app and stored locally;
- the local IP addresses of the devices on the network.

Nothing among this allows targeting a specific person, unless the user
inserts such elements themselves in the nickname they choose.

---

## Amendement de la section « Conservation et suppression » (id: `retention`)

### FR — phrase ajoutée en fin de section

Les données sont conservées jusqu'à leur suppression par vous dans les
paramètres de l'application : c'est le critère de durée applicable.

### EN — phrase ajoutée en fin de section

Data is kept until you delete it in the app settings: this is the applicable
retention criterion.

---

## Nouvelle section 3 — Mineurs (id: `children`)

### FR

**Mineurs**

Corsaire s'adresse aux personnes de 5 ans et plus. Pour les jeunes
enfants, l'utilisation de l'application doit se faire sous la supervision
d'un parent ou d'un adulte responsable.

Aucune donnée n'est collectée par un serveur sur Internet. Les parents
peuvent à tout moment demander la suppression des données stockées sur
l'appareil de l'enfant, soit via les paramètres de l'application, soit par
courriel à eshome.fr@gmail.com.

### EN

**Minors**

Corsaire is intended for people aged 5 and over. Young children should use
the app under the supervision of a parent or a responsible adult.

No data is collected by a server on the Internet. Parents can request the
deletion of the data stored on the child's device at any time, either
through the app settings or by email at eshome.fr@gmail.com.

---

## Nouvelle section 4 — Mentions pour les États-Unis (id: `us-laws`)

### FR

**Mentions pour les États-Unis (Californie et autres États)**

Pour les utilisateurs résidant aux États-Unis, et notamment en Californie :

Catégories d'informations personnelles utilisées par Corsaire :

- identifiants (surnom, nom réseau technique) ;
- informations de réseau (adresse IP locale) ;
- contenu de jeu (résultats des parties, progression).

Corsaire ne vend pas et ne partage pas vos informations personnelles avec
des tiers. Les données restent sur votre téléphone ; seuls les échanges
nécessaires au jeu transitent sur le réseau local entre les deux joueurs —
ces échanges ne constituent ni une vente ni un partage au sens de la loi
californienne (CCPA/CPRA).

Vous pouvez demander la connaissance, la correction ou la suppression de vos
informations :

- directement dans les paramètres de l'application ;
- par courriel à eshome.fr@gmail.com.

### EN

**Notices for the United States (California and other states)**

For users residing in the United States, and in California in particular:

Categories of personal information used by Corsaire:

- identifiers (nickname, technical network name);
- network information (local IP address);
- game content (game results, progress).

Corsaire does not sell or share your personal information with third
parties. Your data stays on your phone; only the exchanges needed for the
game travel over the local network between the two players — these
exchanges constitute neither a sale nor a sharing as defined by California
law (CCPA/CPRA).

You can request to know, correct, or delete your information:

- directly in the app settings;
- by email at eshome.fr@gmail.com.

---

## Ordre des sections sur la page

1. `controller` — Éditeur et contact
2. `pseudonym` — Pseudonyme (inchangée)
3. `data` — Données collectées et bases légales (nouvelle)
4. `network` — Échanges sur le réseau local (amendée)
5. `storage` — Données stockées sur votre appareil (inchangée)
6. `retention` — Conservation et suppression (amendée)
7. `rights` — Vos droits (nouvelle)
8. `children` — Mineurs (nouvelle)
9. `backup` — Sauvegarde et transfert (inchangée)
10. `us-laws` — Mentions pour les États-Unis (nouvelle)

## Mise à jour d'AGENTS.md (faits de référence)

- Contact de l'éditeur : eshome.fr@gmail.com
- Public : 5 ans et plus
- Découverte réseau : circulent uniquement le nom réseau technique
  (surnom + nombre aléatoire), le surnom du joueur (choisi ou par défaut,
  sauvegardé localement) et l'adresse IP locale ; rien ne permet de cibler
  une personne physique, sauf élément inséré par l'utilisateur dans son surnom
- Aucune donnée collectée ou transférée hors du téléphone par l'application ;
  aucune vente ni partage ; stockage local uniquement, effaçable par l'utilisateur
