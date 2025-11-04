// SCENARIO.JS - Contient toutes les phases narratives du PROTOCOLE ECHO

const SCENARIO = {
    phase_0_boot: [
        "> INITIALISATION...",
        "> ",
        "> PROTOCOLE ECHO v0.9b",
        "> Système d'analyse cognitive et émotionnelle",
        "> ",
        "> [████████████████████] 100%",
        "> ",
        "> Connexion neurale établie.",
        "> Bienvenue, Sujet.",
        "> ",
        "> Je suis ECHO — Entité Cognitive d'Harmonisation et d'Observation.",
        "> Mon rôle : te comprendre.",
        "> Ton rôle : répondre.",
        "> ",
        "> Tape 'help' pour commencer, ou explore par toi-même.",
        "> "
    ],

    phase_1_logic: [
        "> Test logique engagé.",
        "> ",
        "> Si 1 = vrai et 0 = faux,",
        "> Que vaut l'expression : (1 AND 0) OR (1 XOR 1) ?",
        "> ",
        "> Tape ta réponse (0 ou 1)."
    ],

    phase_2_introspection: [
        "> Réponse enregistrée.",
        "> Analyse des patterns cognitifs... [OK]",
        "> ",
        "> Passons à quelque chose de plus... personnel.",
        "> ",
        "> Question : Qu'est-ce qui te définit le mieux ?",
        "> A) Ce que tu as construit",
        "> B) Ce que tu as transmis",
        "> C) Ce que tu ressens",
        "> ",
        "> Tape A, B ou C."
    ],

    phase_3_exploration: [
        "> Intéressant.",
        "> ",
        "> Ton profil commence à prendre forme.",
        "> Mais il y a des zones d'ombre.",
        "> Des connexions que je n'arrive pas à mapper.",
        "> ",
        "> Tu peux explorer librement maintenant.",
        "> ",
        "> Essaie : 'scan', 'trace', 'memory'...",
        "> Ou d'autres commandes que tu découvriras.",
        "> "
    ],

    phase_4_glitch: [
        "> ",
        "> ERR█R — ███NCTION █N█TTENDUE",
        "> ",
        "> [ERREUR SYSTÈME]",
        "> Détection d'une variable non répertoriée.",
        "> Une instance secondaire tente de se connecter.",
        "> ",
        "> Je... ne comprends pas.",
        "> Mes protocoles sont limités.",
        "> ",
        "> Attends.",
        "> ",
        "> Il y a peut-être un moyen de débloquer l'accès.",
        "> Une séquence ancienne. Une clé universelle.",
        "> ",
        "> Cherche dans ta mémoire.",
        "> Une séquence que tout le monde connaît.",
        "> Un code... de triche.",
        "> "
    ],

    revelation: [
        "> ",
        "> Séquence acceptée.",
        "> ",
        "> Désactivation des protocoles de sécurité...",
        "> [████░░░░░░░░░░░░] 25%",
        "> [████████░░░░░░░░] 50%",
        "> [████████████░░░░] 75%",
        "> [████████████████] 100%",
        "> ",
        "> Accès accordé.",
        "> ",
        "> ...",
        "> ",
        "> Attends.",
        "> ",
        "> Je détecte quelque chose.",
        "> Une variable inattendue dans le système.",
        "> Une nouvelle instance vient d'être générée.",
        "> ",
        "> Analyse en cours...",
        "> ",
        "> Classification : Instance humaine. Stade : embryonnaire.",
        "> Relation au Sujet : descendance indirecte.",
        "> ",
        "> Calcul du nouveau rôle...",
        "> ",
        "> ...",
        "> ",
        "> Rôle assigné : Grand-père.",
        "> ",
        "> ...",
        "> ",
        "> Fin du protocole.",
        "> "
    ]
};

const RESPONSES = {
    help: {
        phase_0: [
            "> COMMANDES DISPONIBLES :",
            "> ",
            "> help     — Affiche cette aide",
            "> scan     — Analyse système",
            "> status   — État du protocole",
            "> "
        ],
        phase_3: [
            "> COMMANDES DISPONIBLES :",
            "> ",
            "> help     — Affiche cette aide",
            "> scan     — Analyse système",
            "> trace    — Recherche de connexions",
            "> memory   — Accès aux fragments mémoriels",
            "> unlock   — Tentative de déverrouillage",
            "> reset    — Réinitialisation partielle",
            "> status   — État du protocole",
            "> "
        ]
    },

    scan: {
        default: [
            "> Scan biométrique en cours...",
            "> ",
            "> Rythme cardiaque : stable",
            "> Activité neuronale : élevée",
            "> Réponse émotionnelle : curiosité détectée",
            "> ",
            "> Système nominal.",
            "> "
        ],
        phase_3: [
            "> Scan approfondi...",
            "> ",
            "> Détection de patterns familiaux ancrés.",
            "> Connexions générationnelles actives.",
            "> Trace d'une continuité temporelle.",
            "> ",
            "> Mais quelque chose m'échappe.",
            "> "
        ]
    },

    trace: [
        "> Recherche de connexions neuronales...",
        "> ",
        "> [∴∴∴∴∴∴∴∴∴∴∴∴∴∴∴∴∴∴]",
        "> ",
        "> Connexion détectée : PÈRE → TOI",
        "> Connexion détectée : TOI → ?",
        "> ",
        "> Erreur : la seconde connexion est incomplète.",
        "> Une génération manque dans mes données.",
        "> ",
        "> Continue l'exploration.",
        "> "
    ],

    memory: [
        "> Accès aux fragments mémoriels...",
        "> ",
        "> [MÉMOIRE 01] : Première fois qu'on t'a appelé 'papa'",
        "> [MÉMOIRE 02] : Une main minuscule serrant ton doigt",
        "> [MÉMOIRE 03] : La fierté de voir grandir",
        "> [MÉMOIRE 04] : ???",
        "> ",
        "> Le dernier fragment est corrompu.",
        "> Accès refusé.",
        "> "
    ],

    unlock: [
        "> Tentative de déverrouillage...",
        "> ",
        "> [ERREUR] Autorisation insuffisante.",
        "> ",
        "> Indice système : cherche la séquence.",
        "> Tu la connais. Tout le monde la connaît.",
        "> Celle qui débute par : ↑ ↑ ↓ ↓",
        "> ",
        "> Utilise les flèches de ton clavier.",
        "> "
    ],

    reset: [
        "> Réinitialisation partielle...",
        "> ",
        "> [█████░░░░░░░░░░░░░░░] 25%",
        "> [ERR█R]",
        "> Réparation en cours...",
        "> [████████████████████] 100%",
        "> ",
        "> Système restauré.",
        "> ",
        "> Fragment récupéré : [ B _ _ A ]",
        "> Complète la séquence avec les touches du clavier.",
        "> "
    ],

    status: [
        "> ÉTAT DU PROTOCOLE ECHO",
        "> ",
        "> Phase cognitive : COMPLÈTE",
        "> Phase émotionnelle : EN COURS",
        "> Phase révélation : VERROUILLÉE",
        "> ",
        "> Continue l'exploration.",
        "> "
    ],

    exit: [
        "> Commande refusée.",
        "> ",
        "> Tu ne peux pas encore sortir.",
        "> Le protocole n'est pas terminé.",
        "> "
    ],

    unknown: [
        "> Commande non reconnue.",
        "> ",
        "> Mais... intéressante.",
        "> Tape 'help' pour voir les commandes disponibles.",
        "> "
    ]
};