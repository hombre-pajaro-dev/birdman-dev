import { config, collection, singleton, fields } from '@keystatic/core';

export default config({
  storage: {
    kind: 'github',
    repo: 'hombre-pajaro-dev/birdman-dev',
  },

  ui: {
    brand: { name: 'birdman.dev' },
  },

  collections: {
    writing: collection({
      label: 'Writing',
      slugField: 'title',
      path: 'src/content/writing/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date' }),
        tag: fields.text({ label: 'Tag', description: 'e.g. craft · travel · design' }),
        readingTime: fields.text({ label: 'Reading Time', description: 'e.g. 14 min' }),
        body: fields.mdx({ label: 'Body' }),
      },
    }),

    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        number: fields.text({ label: 'Number', description: 'e.g. ·001' }),
        subtitle: fields.text({ label: 'Subtitle' }),
        blurb: fields.text({ label: 'Blurb', multiline: true }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (p) => p.value,
        }),
        year: fields.text({ label: 'Year' }),
        stars: fields.text({ label: 'Stars', description: 'e.g. 1.2k' }),
        featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
        url: fields.url({ label: 'URL', validation: { isRequired: false } }),
      },
    }),

    releases: collection({
      label: 'Music Releases',
      slugField: 'title',
      path: 'src/content/releases/*',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        number: fields.text({ label: 'Number', description: 'e.g. 04' }),
        meta: fields.text({ label: 'Meta', description: 'e.g. ep · 5 tracks · 18 min' }),
        year: fields.text({ label: 'Year' }),
        active: fields.checkbox({ label: 'Currently active/playing', defaultValue: false }),
        audioUrl: fields.url({ label: 'Audio URL (optional)', validation: { isRequired: false } }),
      },
    }),

    adventures: collection({
      label: 'Adventures',
      slugField: 'place',
      path: 'src/content/adventures/*',
      schema: {
        place: fields.slug({ name: { label: 'Place' } }),
        yearMonth: fields.text({ label: 'Year/Month', description: 'e.g. 2026.04' }),
        note: fields.text({ label: 'Note', description: 'Short italic note' }),
      },
    }),
  },

  singletons: {
    now: singleton({
      label: 'Now',
      path: 'src/content/now',
      schema: {
        coding: fields.text({ label: 'Now Coding' }),
        codingSub: fields.text({ label: 'Coding subtitle' }),
        playing: fields.text({ label: 'Now Playing' }),
        playingSub: fields.text({ label: 'Playing subtitle' }),
        reading: fields.text({ label: 'Now Reading' }),
        readingSub: fields.text({ label: 'Reading subtitle' }),
        wandering: fields.text({ label: 'Now Wandering' }),
        wanderingSub: fields.text({ label: 'Wandering subtitle' }),
      },
    }),

    goals: singleton({
      label: 'Goals',
      path: 'src/content/goals',
      schema: {
        updatedAt: fields.date({ label: 'Last Updated' }),
        items: fields.array(
          fields.object({
            title: fields.text({ label: 'Goal' }),
            progress: fields.integer({
              label: 'Progress %',
              validation: { min: 0, max: 100 },
            }),
            subtitle: fields.text({ label: 'Subtitle' }),
          }),
          {
            label: 'Goals',
            itemLabel: (p) => p.fields.title.value,
          },
        ),
      },
    }),
  },
});
