// Réglages du site à modifier à la main.

/**
 * Adresse de la version navigateur du jeu, affichée dans le cadre de la page « Jouer » (bouton plein écran).
 * - null : la page « Jouer » annonce que la version arrive bientôt, les boutons restent.
 * - '/play/index.html' : build WebGL copiée dans public/play/ (voir README).
 * - une adresse complète (itch.io…).
 */
export const PLAY_URL: string | null = '/play/index.html';

/** Version actuelle du jeu (Version.json du jeu : Jeu.Alpha.Sous-version, +1 par ADR depuis 0.1.000). */
export const GAME_VERSION = '0.1.020';

/**
 * Mesure d'audience GoatCounter (sans cookie) : visites des pages, clics sur « Jouer » et paliers de temps de jeu.
 * - null : rien n'est chargé ni compté.
 * - le code du compte GoatCounter, ex. 'picness-valley' pour https://picness-valley.goatcounter.com.
 */
export const GOATCOUNTER_CODE: string | null = 'picnessvalley';

/** Paliers de temps de jeu comptés sur la page « Jouer », en minutes (temps où l'onglet est visible). */
export const PLAY_TIME_STEPS = [1, 5, 15, 30, 60];
