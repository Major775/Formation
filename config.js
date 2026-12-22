/* =========================================================
   VARIABLES D'ENVIRONNEMENT
   Ce fichier doit rester dans le même dossier que index.html.
   Attention : il est lisible par tout visiteur du site.
   N'y mettez jamais de mot de passe ni de clé secrète :
   ils vont dans Apps Script > Paramètres du projet > Propriétés du script.
   ========================================================= */
window.ENV = {
    // URL de déploiement Google Apps Script (se termine par /exec)
    // Laissez '' pour utiliser l'application sans Google Sheets.
    API_URL: 'https://script.google.com/macros/s/AKfycbxhSWHtILvW2qitxjk5y9i77RL3uXURFFoYz-__D7yeSE1xWoqGWYtFk6fFfG3jPlFpDg/exec',

    // Délai maximal d'attente de la réponse, en millisecondes
    API_TIMEOUT: 45000
};
