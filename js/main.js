// Active UI language code ("en" or "es")
let currentLanguage = "en";


/**
 * Fetches the JSON translation dictionary for the given language code.
 * @param {string} language - Language code matching a file under i18n/ (e.g. "en", "es").
 * @returns {Promise<Record<string, string>>} Key-value map of translation strings.
 */
async function loadTranslations(language) {

    const response = await fetch(`i18n/${language}.json`);

    return response.json();

}


/**
 * Loads translations and updates all DOM elements marked with [data-i18n],
 * along with the document language attribute and toggle button accessibility label.
 * @param {string} language - Target language code ("en" or "es").
 */
async function setLanguage(language) {

    const selectedTranslations = await loadTranslations(language);

    // Replace text content for every element bound to a translation key
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (selectedTranslations[key]) {
            element.textContent = selectedTranslations[key];
        }

    });


    // Keep <html lang="..."> accurate for screen readers and browser tools
    document.documentElement.lang =
        language === "es"
            ? "es-419"
            : "en-US";


    const languageButton =
        document.getElementById("languageButton");


    // Update toggle label and aria-label to reflect the next available language
    if (language === "en") {

        languageButton.textContent = "EN | ES";

        languageButton.setAttribute(
            "aria-label",
            "Change language to Spanish"
        );

    } else {

        languageButton.textContent = "ES | EN";

        languageButton.setAttribute(
            "aria-label",
            "Cambiar idioma a inglés"
        );

    }


    currentLanguage = language;

}


// Toggle between English and Spanish when the header language button is clicked
document
    .getElementById("languageButton")
    .addEventListener("click", () => {

        const nextLanguage =
            currentLanguage === "en"
                ? "es"
                : "en";

        setLanguage(nextLanguage);

    });


// Initialize the landing page in English on first load
setLanguage("en");