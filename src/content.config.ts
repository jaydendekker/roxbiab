// De lange teksten van de behandelpagina's staan als Markdown in
// src/content/behandelingen/. De bestandsnaam is gelijk aan de slug in salon.ts.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const behandelingen = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/behandelingen' }),
  schema: z.object({
    /** <title> van de pagina, maximaal 60 tekens. */
    titel: z.string().max(60),
    /** Meta description, maximaal 155 tekens. */
    omschrijving: z.string().max(155),
    /** De grote kop bovenaan (H1). */
    kop: z.string(),
    /** Eén of twee zinnen onder de kop. */
    inleiding: z.string(),
  }),
});

export const collections = { behandelingen };
