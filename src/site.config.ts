// Réglages du site à modifier à la main.

/**
 * Adresse de la version navigateur du jeu, affichée dans le cadre de la page « Jouer » (bouton plein écran).
 * - null : la page « Jouer » annonce que la version arrive bientôt, les boutons restent.
 * - '/play/index.html' : build WebGL copiée dans public/play/ (voir README).
 * - une adresse complète (itch.io…).
 */
export const PLAY_URL: string | null = '/play/index.html';

/** Version actuelle du jeu (Version.json du jeu : Jeu.Alpha.Sous-version, +1 par ADR depuis 0.1.000). */
export const GAME_VERSION = '0.1.000';
