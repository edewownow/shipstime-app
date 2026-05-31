/* ShipsTime site — minimal interactions (no frameworks). */
(function () {
    'use strict';

    // Mobile nav toggle
    var toggle = document.querySelector('.nav__toggle');
    var links = document.getElementById('navLinks');
    if (toggle && links) {
        toggle.addEventListener('click', function () {
            var open = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        // Close the menu after tapping a link (mobile).
        links.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') links.classList.remove('open');
        });
    }
})();
