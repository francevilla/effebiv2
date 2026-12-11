# Jingle natalizio EffeBi — prompt per Yue2-3B-GGUF

## Prompt da incollare nel modello

> Create a short, original **instrumental Christmas-season audio logo/jingle for EffeBi Amministrazioni Condominiali**, an Italian condominium-management studio serving Bologna and nearby towns. It should feel like a warm, welcoming home in winter: calm, trustworthy, transparent, thoughtful, human, and quietly contemporary. The brand promise is “Il condominio, finalmente trasparente” — clarity, reliability, care for shared places, and neighbours living well together.
>
> Write a **12–15 second** piece that can loop smoothly on a website. Start gently and establish a memorable, simple 3–4 note motif in the first two seconds; let it unfold with understated seasonal warmth; finish with a soft, resolved cadence that can connect naturally back to the opening. Keep the arrangement spacious, elegant, intimate, and recognizable at low volume.
>
> Use a small acoustic palette: delicate felt piano or warm upright piano, a few soft celesta/glockenspiel highlights like distant snow sparkle, a restrained pizzicato string or mellow acoustic-guitar detail, and a very subtle warm sustained pad. Natural room tone is welcome. Keep the melody clear and the rhythm gentle, around **76–88 BPM**, with no dramatic build. Make the result feel Italian, sincere, refined, and human — **not** like a generic retail Christmas advert.
>
> **Instrumental only. No voice, no lyrics, no spoken words, no choir, no sound effects, no bells ringing continuously.** Avoid loud sleigh bells, oversized orchestration, frantic or childish melodies, sentimental clichés, synthetic EDM sounds, big cinematic swells, and abrupt ending. No recognizable existing melody or copyrighted tune. Clean, warm mix; soft transients; suitable under a website visit without competing with reading.

## Indicazioni d’uso

- Genera una versione breve, strumentale e senza voce; per il sito è pensata come ascolto facoltativo, non parte in automatico.
- Se il modello accetta prompt negativi separati, usa: `vocals, lyrics, speech, choir, loud sleigh bells, continuous bell ringing, commercial jingle, childish, frantic, EDM, cinematic epic, abrupt ending, recognizable copyrighted melody`.
- Il jingle che mi hai indicato è stato aggiunto al sito come `public/audio/effebi.ogg`; il controllo “Ascolta il jingle” lo riproduce solo dopo un clic. Per sostituirlo con una nuova generazione, mantieni il nome e il formato OGG oppure aggiorna il percorso nel componente.
- Il controllo “Neve: on/off” permette di disattivare subito la nevicata senza modificare il codice. Per rimuovere definitivamente l’iniziativa stagionale, elimina `SeasonalSnow` da `src/App.tsx` e i relativi stili da `src/index.css`.
