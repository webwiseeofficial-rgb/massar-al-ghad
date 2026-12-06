# مدرسة مسار الغد للتكوين والتدريب
Static site, FR/AR (Plus Jakarta Sans + Almarai), ready for Vercel. Pages: `index.html` (public), `admin.html` (admin).
1. Supabase: run `supabase.sql` (set YOUR admin e-mail), create that user in Authentication, put URL + anon key in `config.js`.
2. Vercel: import the folder (framework "Other", no build).
3. Without Supabase, the form opens WhatsApp and admin.html shows demo data.
Courses in `common.js` are samples: edit them or use the `courses` table.

## Pages (public)
`index.html` (accueil) · `apropos.html` · `formations.html` · `acces.html` · `inscription.html` · `contact.html`, plus `admin.html`.
Header/footer menu is shared: edit `layout.js`. Courses: `common.js`. Layout width: `--gx` and `.wrap` in `style.css`.

## Admin (admin.html)
Full-screen dashboard (`admin.html`, `admin.css`, `admin.js`): dashboard, registrations (search, status filter, course filter, CSV export, call/WhatsApp, delete), courses.
Courses can be added, edited, hidden or deleted from the Formations tab (image upload goes to the `course-images` Storage bucket). Works with Supabase (login + live updates) or in demo mode when `config.js` is empty. Run `supabase.sql` once (set your admin e-mail on line 6): it works on a new or an existing project and can be re-run safely. On first use, click "Importer les formations d'exemple" in the Formations tab.

## Page d'une formation (formation.html)
Each course card opens `formation.html?c=<id>`: promo video, description, registration form (course pre-filled) and 3 other courses.
Description (FR/AR) and video (YouTube, Vimeo, Facebook link, or MP4 upload up to 50 MB) are edited from Admin > Formations > edit. Re-run `supabase.sql` once to add the columns and the `course-videos` bucket.

Home page: tick "Afficher sur la page d'accueil" in Admin > Formations > edit to choose the courses shown in "Les formations les plus demandées" (up to 8; none ticked = one per domain, as before). Needs the `featured` column (re-run `supabase.sql`).

## Brand
Logo = graduation cap + name. Files: `logo.svg` (full lockup, dark text), `logo-light.svg` (for dark backgrounds, used in the footer), `logo-compact.svg` (no tagline, used in the header), `logo-mark.svg` / `logo-mark-light.svg` (cap only), `favicon.svg/png`. All text is converted to outlines (no font needed). Same files in `brand/`, plus ready-to-upload Facebook/Instagram profile pictures (`profile-blue.png`, `profile-white.png`). Palette: blue `#2F5BEA`, navy `#0B1F4D`, gold `#F5A524` (site accent `#3B63F5`).
Footer social links (Facebook, Instagram) are in `layout.js`.

## Mode de formation, période, encaissement, contact (v2)
- **Mode** : chaque formation peut être « En ligne », « Présentiel à Hussein Dey, Alger » et/ou « Présentiel à Boumerdès » (cases à cocher dans Admin > Formations > modifier). Affiché sur les cartes et la page de la formation ; l'étudiant choisit son mode dans le formulaire (colonne `registrations.mode`).
- **Tableau de bord / Inscriptions** : date du jour, boutons Tout / Aujourd'hui / 7 jours / 30 jours / Ce mois, et choix « Du … Au … » (statistiques, graphique et liste suivent la période). Filtres par mode et par paiement.
- **Encaissé** : bouton dans chaque inscription (colonnes `paid`, `paid_at`), compteur « Encaissées » et export CSV.
- **Contact du site** (Admin > Contact du site) : téléphone, WhatsApp, e-mail, réseaux, adresses Hussein Dey et Boumerdès (table `settings`). L'école de Boumerdès n'apparaît sur le site que si son adresse est remplie.
- **Important** : relancer `supabase.sql` une fois (il ajoute les nouvelles colonnes et la table `settings`).

## Encaissements et logo (v3)
- **Encaissements** (Admin > Encaissements) : total encaissé sur la période (filtrée par date d'encaissement), nombre de paiements, encaissé aujourd'hui, reste à encaisser. Deux listes : « Encaissés » (montant, moyen : espèces, CCP, BaridiMob, virement, autre ; modifier ou annuler) et « À encaisser » (bouton Encaisser). Export CSV de chaque liste.
- Le bouton « Encaissé » des inscriptions ouvre maintenant une fenêtre : montant (pré-rempli avec le prix de la formation), moyen de paiement, date.
- **Prix** : champ « Prix (DA) » dans Admin > Formations > modifier (colonne `courses.price`). Sert au montant par défaut et au « reste à encaisser ». Les anciens encaissements sans montant sont comptés au prix de la formation.
- **Logo** (Admin > Contact du site > Logo du site) : changer le logo de l'en-tête (fond clair) et, séparément, celui du pied de page (fond sombre). PNG, JPG, WebP ou SVG, 5 Mo max, enregistré tout de suite dans le bucket `site-assets`. « Rétablir l'original » revient au logo d'origine.
- **Important** : relancer `supabase.sql` une fois (colonnes `amount`, `pay_method`, `price` et bucket `site-assets`).


## Logos des deux écoles
Accueil (section « Nos deux écoles ») et Accès affichent un logo par école : Hussein Dey (par défaut le logo du site) et Boumerdès (img/ecole-leadership-boumerdes.png). Les deux se changent dans Admin > Contact du site > Logo (clés logo_hd, logo_bm).
