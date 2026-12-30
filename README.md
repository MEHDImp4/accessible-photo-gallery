# Le Maroc en images — Accessible Photo Gallery

Projet final Coursera : une galerie interactive en HTML, CSS et JavaScript natif.

**Site :** https://mehdimp4.github.io/accessible-photo-gallery/

## Utilisation
- Survoler une figure pour afficher la photo et son texte alternatif.
- Utiliser Tab et Maj+Tab pour parcourir les six figures ; le focus est visible.
- Quitter la figure pour réinitialiser l’aperçu (ou revenir à la figure encore survolée/focalisée).
- Sur écran tactile, toucher une figure.
- Ouvrir `index.html` dans un navigateur ou utiliser GitHub Pages.

## Critères du devoir
- Six photos locales avec textes alternatifs descriptifs.
- `onmouseover`, `onmouseleave`, `onfocus`, `onblur` sur chaque figure.
- `onload="addTabFocus()"` : un message console, une boucle `for` sur les images et ajout dynamique de `tabindex="0"` aux figures.
- Les fonctions `upDate()` et `undo()` reprennent le principe de la galerie interactive du cours. Le code source exact du devoir précédent n'a pas été fourni.
- HTML sémantique, langue déclarée, titre de page, niveaux de titres cohérents, focus visible et mise en page responsive.

## Photographies
Les fichiers sont redimensionnés/compressés. Les licences originales s’appliquent aux photographies, pas au code de la galerie.
- [Chefchaouen](https://commons.wikimedia.org/wiki/File:Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg) — Badr Rachadi, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- [Erg Chebbi](https://commons.wikimedia.org/wiki/File:Merzouga_Dunes_2011.jpg) — Bjørn Christian Tørrissen, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- [Ouzoud Falls](https://commons.wikimedia.org/wiki/File:Ouzoud_waterfalls_from_below.jpeg) — Abderrahman Ait Ali, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0).
- [Aït Benhaddou](https://commons.wikimedia.org/wiki/File:Ksar_A%C3%AFt_Benhaddou,_Marocco_(%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8,_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93).jpg) — Petar Milošević, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- [Essaouira](https://commons.wikimedia.org/wiki/File:%22Ein_bemerkenswertes_historisches_Denkmal%22._16.jpg) — Holger Uwe Schmitt, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- [Toubkal](https://commons.wikimedia.org/wiki/File:My_Toubkal.jpg) — SimonKing74, [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en).

## Validation et tests (30 décembre 2026)
- Nu HTML Checker (moteur W3C) 26.12.22, exécution locale : 0 erreur, 0 message. Le service en ligne redirigeait vers une page d'incident.
- axe-core 4.14.1 en Chromium : 0 violation détectée, 35 règles réussies, 0 règle nécessitant une vérification manuelle dans ce scan (WCAG 2.0/2.1 A et AA et bonnes pratiques).
- Tests Chromium : 6 images chargées, 6 attributs alt et tabindex, 6 survols et sorties réussis, ordre Tab et Maj+Tab, focus visible, réinitialisation après blur, sélection tactile et absence de débordement horizontal sur mobile.
- Ces contrôles automatisés ne constituent pas une certification complète d'accessibilité.
