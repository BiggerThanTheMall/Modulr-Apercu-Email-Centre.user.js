// ==UserScript==
// @name         Modulr – Aperçu email centré
// @namespace    https://github.com/BiggerThanTheMall/tampermonkey-ltoa
// @version      1.0.1
// @description  Centre l’aperçu des emails dans Modulr
// @author       LTOA
// @match        https://courtage.modulr.fr/fr/scripts/emails/emails_list.php*
// @run-at       document-idle
// @grant        none

// @updateURL    https://raw.githubusercontent.com/BiggerThanTheMall/Modulr-Apercu-Email-Centre.user.js/main/Modulr-Apercu-Email-Centre.user.js
// @downloadURL  https://raw.githubusercontent.com/BiggerThanTheMall/Modulr-Apercu-Email-Centre.user.js/main/Modulr-Apercu-Email-Centre.user.js
// ==/UserScript==

(function() {
    'use strict';

    const style = document.createElement('style');
    style.textContent = `
        .qtip-preview-centered {
            left: 45% !important;
            transform: translateX(-50%) !important;
            max-width: 550px !important;
            max-height: 50vh !important;
            overflow: auto !important;
            z-index: 99999 !important;
        }
        .qtip-preview-centered .ui-tooltip-tip {
            display: none !important;
        }
    `;
    document.head.appendChild(style);

    const observer = new MutationObserver(() => {
        document.querySelectorAll('.ui-tooltip.qtip').forEach(tip => {
            if (tip.classList.contains('qtip-preview-centered')) return;

            const titleEl = tip.querySelector('.ui-tooltip-title');
            if (!titleEl) return;

            if (titleEl.textContent.trim() === 'Aperçu') {
                tip.classList.add('qtip-preview-centered');
            }
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });
})();
