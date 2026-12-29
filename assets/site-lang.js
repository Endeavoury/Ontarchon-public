const siteRoot = new URL('./', document.currentScript.src).pathname;
const language = document.documentElement.lang;
const languageRoot = siteRoot + language + '/';
localStorage.setItem('ontarchon-language', language);
