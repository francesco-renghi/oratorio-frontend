# Oratorio PerDiQua

## Riferimento visivo

- Consulta [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) prima di intervenire sull’interfaccia.
- Usa la [homepage attuale](frontend/src/App.js) come riferimento per palette, tipografia, pulsanti, ritmo delle sezioni e tono. Riprendi da `Hero.jsx` l’apertura, da `Activities.jsx` le schede attività e da `Highlights.jsx` i richiami ai progetti.
- Usa [Il Nostro Libro](frontend/src/pages/Libro.jsx) come riferimento per apertura, gerarchia dei titoli, rapporto tra testo e immagini, spaziature e transizioni delle pagine interne. Riusa i componenti esistenti e adatta la composizione alla funzione della pagina. Mantieni compatta l’agenda e lascia spazio a foto, locandine e cast nelle pagine degli spettacoli.
- Per ogni nuova galleria fotografica, segui la [galleria della homepage](frontend/src/components/site/Gallery.jsx) per griglia, ritmo delle immagini, spaziature, cornici, didascalie e animazioni. Posiziona le didascalie sulle foto, applica il comportamento previsto per la pagina e rispetta `prefers-reduced-motion`.

## Testi e materiali

- Scrivi in italiano, con il tono caldo, diretto e concreto di `Hero.jsx` e `Community.jsx`. Quando è pertinente, racconta il ruolo della comunità di Cerbara, dei volontari e delle attività per bambini, ragazzi e famiglie.
- Usa i materiali forniti dall’utente e riprendi solo nomi, date e crediti già verificati. Conserva gli originali. Nelle copie ottimizzate per il web mantieni proporzioni, ritaglio originale e volti. Aggiungi testi alternativi descrittivi alle foto informative.
- Per gli eventi aggiorna `frontend/src/data/events.js` e riusa `Events.jsx`, `Calendario.jsx` e le funzioni per le date in `frontend/src/lib/events.js`. Per il Teatro aggiorna `frontend/src/data/teatro.js` e segui `Teatro.jsx`, `Produzione.jsx` e i componenti condivisi in `Editorial.jsx`.

## Verifica

- Limita le modifiche a quanto richiesto. Controlla su desktop e telefono l’impaginazione, la leggibilità e le interazioni modificate, inclusi tocco e tastiera quando pertinenti.
- Quando modifichi componenti o stili condivisi, verifica che homepage e Il Nostro Libro conservino aspetto e comportamento. Mantieni i testi approvati, le immagini, gli URL e le funzionalità.
- Per mantenere la compatibilità con GitHub Pages, rispetta le rotte di `HashRouter` in `App.js` e usa `asset()` da `frontend/src/lib/content.js` per i file in `frontend/public`. Verifica percorsi e immagini nella build statica. Il comando `npm run build:pages`, eseguito da `frontend/`, genera l’output in `docs/`.
