# Design system di Oratorio PerDiQua

La [homepage attuale](frontend/src/App.js) è il riferimento per palette, tipografia, pulsanti, ritmo delle sezioni e tono. Il [hero](frontend/src/components/site/Hero.jsx) e [Community.jsx](frontend/src/components/site/Community.jsx) mostrano il tono caldo e diretto con cui il sito racconta l’Oratorio e la comunità di Cerbara.

[Il Nostro Libro](frontend/src/pages/Libro.jsx) è il riferimento per la composizione delle pagine interne. Riprendi l’apertura con etichetta, titolo, testo e azioni, l’equilibrio tra testo e supporto visivo, le spaziature e le transizioni. Mantieni la densità adatta ai contenuti. Il calendario resta un’agenda compatta e le pagine degli spettacoli lasciano spazio a locandine, fotografie e cast.

Verifica sui contenuti reali a larghezza desktop e telefono. Quando modifichi componenti o stili condivisi, controlla che homepage e Il Nostro Libro conservino aspetto e comportamento.

## Palette e tipografia

| Quando | Cosa riusare | Dove |
| --- | --- | --- |
| Fondo generale e testo | Avorio `#FAF8F5`, antracite `#19191B`, grigio `#5A5960` per testo secondario. | [index.css](frontend/src/index.css), [Hero.jsx](frontend/src/components/site/Hero.jsx), `pageLead` in [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx). |
| Superfici e separatori | `bg-white` per schede in evidenza, `bg-[#F3EFEA]` per superfici tenui, `border-[#E7E2DA]` per separatori. | [Teatro.jsx](frontend/src/pages/Teatro.jsx), [Calendario.jsx](frontend/src/pages/Calendario.jsx), [Editorial.jsx](frontend/src/components/site/Editorial.jsx). |
| Accenti | Fucsia `#D60B52`, arancio `#F39200` e azzurro `#009FE3` riprendono «Per», «Di» e «Qua» nel hero. Per gli spettacoli usa `color` della produzione. Per gli eventi usa `getEventColors()`. | [Hero.jsx](frontend/src/components/site/Hero.jsx), [teatro.js](frontend/src/data/teatro.js), [Events.jsx](frontend/src/components/site/Events.jsx). |
| Accenti tipografici su fondi chiari | Usa gli accenti originali per il filetto e il testo degli eyebrow e per le parole in Instrument Serif nei titoli. Usa `--site-text-orange` (`#A45700`) e `--site-text-blue` (`#006E9B`) per link e altre etichette che richiedono più contrasto. | [App.css](frontend/src/App.css) |
| Sezione fotografica scura | Usa `bg-[#19191B] text-[#FAF8F5]` per la sezione e `bg-[#2a2a2e]` sotto le immagini. | [Gallery.jsx](frontend/src/components/site/Gallery.jsx). |
| Titoli, testo e dettagli | Usa Bricolage Grotesque Variable con `font-display` per i titoli e Instrument Serif con `font-serif italic` per gli accenti. Figtree è il carattere del `body`, mentre `font-mono` usa JetBrains Mono per etichette e date. | Import in [App.js](frontend/src/App.js), classi in [App.css](frontend/src/App.css) e corpo in [index.css](frontend/src/index.css). |
| Gerarchia dei titoli | Nel hero usa la scala esistente `text-[17vw] sm:text-[13vw] lg:text-[8.6vw] xl:text-[132px]`. Nelle pagine interne usa `PageHeading` e `pageTitle` per l’`h1`, `sectionTitle` per gli `h2` e `pageLead` per il testo introduttivo. | [Hero.jsx](frontend/src/components/site/Hero.jsx), [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx). |

## Modelli di intestazione

### Intestazione in evidenza

Usala per aprire una pagina o introdurre una sezione che merita più risalto. Segui «Dall’impegno di tutti, *pagine e sipari*.» nei [progetti della homepage](frontend/src/components/site/Highlights.jsx) e «Momenti *da ricordare*.» nella [galleria della homepage](frontend/src/components/site/Gallery.jsx).

Metti `Eyebrow` con il filetto sopra il titolo. Componi il titolo in Bricolage Grotesque grassetto con `font-display font-extrabold` e riserva a poche parole l’accento colorato in Instrument Serif con `font-serif italic font-normal`. Mantieni l’accento nello stesso titolo, con `h1` per l’apertura di pagina e `h2` per una sezione. Nelle pagine interne riusa `PageHeading` e `PageReveal`. Nelle [pagine degli spettacoli](frontend/src/pages/Produzione.jsx) i dati della produzione indicano la parte del titolo in corsivo e possono specificare un colore più scuro per il testo.

Riserva il punto in evidenza alla hero, a Teatro, a Il Nostro Libro, a CampinoPDQ e alla sezione donazioni. Usa [TitlePeriod](frontend/src/components/site/TitlePeriod.jsx) oppure l’opzione `withPeriod` di `PageHeading`. Il punto è in Bricolage Grotesque grassetto.

### Sezione di approfondimento

Segui «La storia» e «Il progetto» di [Il Nostro Libro](frontend/src/pages/Libro.jsx) per trama, origini e altri blocchi narrativi. Su desktop usa la griglia a dodici colonne di [`TextSection`](frontend/src/components/site/Editorial.jsx). A sinistra disponi l’etichetta con filetto e il titolo breve in grassetto, a destra il testo con eventuali elenchi e statistiche. Su telefono disponi etichetta, titolo e testo in verticale, con il titolo subito sopra il testo.

Nella revisione delle pagine interne scegli il modello in base alla funzione di ogni sezione. Riusa `TextSection` per gli approfondimenti che seguono questa composizione e mantieni le strutture dedicate a date, gallerie e cast.

## Larghezze e spaziature

| Layout | Quando e cosa riusare | Dove |
| --- | --- | --- |
| Homepage | Contenitore `mx-auto max-w-[1400px] px-5 md:px-10`. Il hero passa a `lg:grid-cols-12` con colonne `lg:col-span-7` e `lg:col-span-5`. Le sezioni Attività e Galleria usano `py-24 md:py-36`. | [Hero.jsx](frontend/src/components/site/Hero.jsx), [Activities.jsx](frontend/src/components/site/Activities.jsx), [Gallery.jsx](frontend/src/components/site/Gallery.jsx). |
| Pagina interna | Segui l’apertura del Libro con `pageTop` (`pt-28 md:pt-36`), `PageHeading`, testo introduttivo e azioni prima del supporto visivo nel DOM. `pageContainer` usa `mx-auto w-full max-w-[1400px] px-5 md:px-10`. Per sezioni editoriali con corpo, elenchi o statistiche, riusa `TextSection` con `py-14 md:py-20` e `lg:grid-cols-12`. | [Libro.jsx](frontend/src/pages/Libro.jsx), [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx), [Editorial.jsx](frontend/src/components/site/Editorial.jsx). |
| Agenda e archivio | Mantieni il contenitore più stretto, `max-w-[1040px]`. Riusa `Agenda` e `AgendaRow` nella stessa pagina, con `min-h-20`, `minmax(0,1fr)`, `divide-y divide-[#E7E2DA]` e miniature `w-11 sm:w-14`. I mesi in programma restano sotto la navbar con `sticky top-[var(--site-navbar-height)]`. Nell’archivio si aprono con `details` e `summary`. | [Calendario.jsx](frontend/src/pages/Calendario.jsx). |
| Dettaglio evento | Usa `EventRow` con `detail`. Il titolo in `pageTitle` precede data, orario, luogo e descrizione. La locandina ingrandibile affianca il testo da `lg` e segue il contenuto su telefono. | [Calendario.jsx](frontend/src/pages/Calendario.jsx), [Events.jsx](frontend/src/components/site/Events.jsx). |
| Spettacoli, libro e Campino | Usa il layout a dodici colonne da `lg` per affiancare il testo a locandina, anteprima o scheda prenotazioni. Conserva l’ordine del contenuto nel DOM, con il testo prima del supporto visivo. | [Produzione.jsx](frontend/src/pages/Produzione.jsx), [Libro.jsx](frontend/src/pages/Libro.jsx), [Campino.jsx](frontend/src/pages/Campino.jsx). |

## Pulsanti e link

| Quando | Cosa riusare | Dove |
| --- | --- | --- |
| Azione principale in homepage | Pillola piena con `rounded-full bg-[#D60B52] text-white`, icona in cerchio e transizione al passaggio del puntatore. Il secondo pulsante del hero ha `border-2 border-[#19191B]` e hover azzurro. | [Hero.jsx](frontend/src/components/site/Hero.jsx), azioni «Scopri le attività» e «Prossimi eventi». |
| Azioni nelle pagine interne | Combina `outlineAction` e `controlFocus` per le azioni secondarie. La pillola ha `min-h-11`, bordo antracite e hover azzurro. Per la condivisione di un evento usa la variante compatta `outlineButtonClass` in `EventSharing`. | [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx), [Campino.jsx](frontend/src/pages/Campino.jsx), [Calendario.jsx](frontend/src/pages/Calendario.jsx). |
| Ritorno, recapiti e destinazioni | Usa `PageBackLink` per tornare alla pagina superiore e `ContactLinks` per email e Instagram. Usa `Link` per una rotta interna, `a` per una destinazione esterna e `button` per un’azione. | [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx), [Editorial.jsx](frontend/src/components/site/Editorial.jsx), [Produzione.jsx](frontend/src/pages/Produzione.jsx). |

## Schede e badge

- **Attività e progetti.** Per un richiamo fotografico in homepage segui le schede `rounded-3xl` di [Activities.jsx](frontend/src/components/site/Activities.jsx), con `object-cover` e gradiente antracite dietro il testo. Per collegare un progetto segui [Highlights.jsx](frontend/src/components/site/Highlights.jsx).
- **Spettacoli e prenotazioni.** Per il catalogo riusa il modello di [Teatro.jsx](frontend/src/pages/Teatro.jsx), con `rounded-3xl border-2 border-[#19191B] bg-white`, ombra colorata e locandina `h-auto w-full max-w-[320px]` dopo il testo. La scheda prenotazioni in [Campino.jsx](frontend/src/pages/Campino.jsx) usa lo stesso bordo con `shadow-[12px_12px_0_#F39200]`. Per le repliche usa [ProductionDates.jsx](frontend/src/components/site/ProductionDates.jsx), con `--ticket-color` per la fascia e l’ombra e date raccolte in elementi `time`. Affianca una data singola al titolo della sezione su desktop e usa la larghezza della pagina per le repliche.
- **Etichette e stati.** Usa `Eyebrow` da [Reveal.jsx](frontend/src/components/site/Reveal.jsx) per una piccola etichetta sopra un titolo. Per categorie e filtri riusa `getEventColors()` ed `EventCategoryFilters` da [Events.jsx](frontend/src/components/site/Events.jsx). I badge azzurri e arancioni usano testo antracite. Il filtro usa `aria-pressed`. Nell’agenda il badge «Oggi» è gestito da `EventMetadata`. Per uno stato informativo di progetto, segui «In progetto» in [Campino.jsx](frontend/src/pages/Campino.jsx), una pillola arancio con `font-mono text-xs uppercase`.

## Gallerie e finestre di dialogo

- **Riferimento per ogni nuova galleria fotografica.** Parti dalla [galleria della homepage](frontend/src/components/site/Gallery.jsx). Riprendi la griglia `grid-cols-1 sm:grid-cols-2 md:grid-cols-4` e il ritmo delle immagini su più colonne o righe, come in `GALLERY` di [lib/content.js](frontend/src/lib/content.js). Prendi da lì anche `mt-14 gap-4`, le cornici `rounded-2xl bg-[#2a2a2e]`, il cursore a mano e le didascalie a pillola avorio con testo antracite. Adatta larghezze e ritagli alle immagini della pagina. Posiziona le didascalie dentro la foto, in basso a sinistra, e mantieni i testi alternativi su tutti i dispositivi.
- **Animazioni delle gallerie.** In [Gallery.jsx](frontend/src/components/site/Gallery.jsx) le foto entrano una volta quando raggiungono il 12% di visibilità, con opacità da `0` a `1`, scala da `0.94` a `1` e ritardi sfalsati di `0.07` secondi. Al passaggio del puntatore riacquistano colore e si ingrandiscono leggermente. La didascalia sale e compare in `duration-500`. Riprendi queste transizioni e mostra le didascalie anche con il focus quando previste. Rispetta `prefers-reduced-motion` con `useReducedMotion()` per mostrare subito le foto, `motion-safe` per gli spostamenti delle didascalie e `motion-reduce:transition-none` per i cambi di stato immediati.
- **Gallerie del Teatro.** Mostra le foto a colori e conserva i testi alternativi. Un Viaggio PerDiQua usa `galleryRowBreaks` in [teatro.js](frontend/src/data/teatro.js) per comporre righe a larghezze proporzionali. Le card seguono i bordi delle foto. Re Leone usa il mosaico con `galleryMosaic` e il link «Guarda tutte le foto» da `galleryAlbum`.
- **Album «Sul palco e dietro le quinte».** I nomi sotto le foto sono etichette dei personaggi e dei gruppi. Restano sotto le immagini e affiancano gli eventuali comandi per scorrere le foto della stessa scheda. [ProductionPhotoCards.jsx](frontend/src/components/site/ProductionPhotoCards.jsx)
- **Locandine e immagini singole.** Usa `Zoomable` da [Editorial.jsx](frontend/src/components/site/Editorial.jsx), con la variante `internal` nelle pagine dedicate. Passa le dimensioni disponibili e un testo alternativo descrittivo. Usa `asset()` da [lib/content.js](frontend/src/lib/content.js) per i file in `frontend/public`.
- **Ingrandimento delle foto.** Mantieni come riferimento grafico il visualizzatore scuro della [galleria della homepage](frontend/src/components/site/Gallery.jsx), con `max-w-5xl`, `rounded-2xl` e foto intera in `object-contain`. Per il comportamento riusa `PageDialogContent` da [InternalPage.jsx](frontend/src/components/site/InternalPage.jsx) per chiusura con Esc, controllo `h-11 w-11` e movimento ridotto. Usa `DialogTitle` e `DialogTrigger` per un singolo elemento. In homepage ogni miniatura apre una sola foto anche al tocco. Al focus da tastiera compare la didascalia. Il comando «Chiudi visualizzatore» e il tasto Esc riportano il focus alla miniatura di partenza. Per più miniature, segui `MediaGallery` con i comandi precedente e successiva, `ArrowLeft` e `ArrowRight`, contatore `role="status"` e ritorno al pulsante iniziale con `onCloseAutoFocus`.
- **Libro.** Riusa [BookPreview.jsx](frontend/src/components/site/BookPreview.jsx) per viste e alette, e [BookReader.jsx](frontend/src/components/site/BookReader.jsx) per l’estratto con cambio pagina, testo e zoom. Il lettore usa `.book-reader-dialog` in [App.css](frontend/src/App.css) per rispettare altezza e aree sicure dello schermo.

## Telefono e tastiera

- In [Navbar.jsx](frontend/src/components/site/Navbar.jsx) usa il menu `xl:hidden` con comando `h-11 w-11`, `aria-expanded` e `aria-controls`. Per elementi fissi e intestazioni appiccicate, riusa `--site-safe-top`, `--site-safe-bottom` e `--site-navbar-height` da [App.css](frontend/src/App.css). Il menu scorre con `.site-nav-menu-items`.
- Per testi lunghi e gruppi di azioni riprendi `min-w-0`, `[overflow-wrap:anywhere]` e `flex-wrap` di [Calendario.jsx](frontend/src/pages/Calendario.jsx). Mantieni la locandina intera nei dettagli e nel visualizzatore. Il ritaglio `object-cover` serve alla miniatura dell’agenda. I controlli 3D del libro consentono anche di selezionare fronte, dorso e retro con normali pulsanti.
- Riusa `controlFocus` per i link e i pulsanti interni (`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`), il ring inset di `AgendaRow` per l’intera riga e il ring di [tabs.jsx](frontend/src/components/ui/tabs.jsx) per le schede. Verifica ordine di tabulazione, attivazione, frecce dove previste, chiusura con Esc e ritorno del focus.

## Animazioni

- **Ingressi.** Il [hero](frontend/src/components/site/Hero.jsx) usa Framer Motion per la comparsa del titolo e gli effetti della foto. Per gli ingressi delle sezioni, riusa `Reveal` da [Reveal.jsx](frontend/src/components/site/Reveal.jsx), che entra una sola volta con opacità e traslazione. Per le aperture interne segui [Libro.jsx](frontend/src/pages/Libro.jsx) con `PageHeading` e `PageReveal` per il testo e l’anteprima. `Reveal` e `PageReveal` mostrano subito il contenuto con `prefers-reduced-motion`. Con la stessa preferenza, il hero presenta subito titolo e foto senza parallasse o rotazione e il menu mobile si apre e si chiude subito.
- **Riscontro alle interazioni.** Segui le transizioni brevi di [Calendario.jsx](frontend/src/pages/Calendario.jsx). La selezione delle schede usa `duration-200` e `motion-reduce:transition-none`. Il cambio lista usa `motion-safe:animate-[calendar-list-fade_180ms_ease-out_both]`. Per spostamenti al passaggio del puntatore, prendi come riferimento `motion-safe:hover:-translate-y-1` in [Teatro.jsx](frontend/src/pages/Teatro.jsx).
- **Scorrimento e dialog.** Con movimento ridotto, [App.js](frontend/src/App.js) lascia lo scorrimento al browser e i collegamenti alle sezioni spostano subito alla destinazione. `PageDialogContent` usa `motion-reduce:!animate-none` anche per l’overlay. [book-preview.css](frontend/src/components/site/book-preview.css) disattiva le transizioni della scena, del volume e delle alette con la stessa preferenza.
