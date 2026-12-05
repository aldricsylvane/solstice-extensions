// Solstice extension: Open Movies (demo)
// An extension is a plain script that sets module.exports.
// It must have getHome() and getDetails(id). It can also have:
// search(), getEpisodes(id) and getVideo(id, episode).

const BASE = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/';

const MOVIES = [
  { id: 'bbb', file: 'BigBuckBunny', title: 'Big Buck Bunny', year: 2008,
    description: 'A giant rabbit deals with three bullying rodents.' },
  { id: 'sintel', file: 'Sintel', title: 'Sintel', year: 2010,
    description: 'A young woman searches for the dragon she raised.' },
  { id: 'tos', file: 'TearsOfSteel', title: 'Tears of Steel', year: 2012,
    description: 'A group of warriors and scientists try to save the world.' },
  { id: 'ed', file: 'ElephantsDream', title: 'Elephants Dream', year: 2006,
    description: 'Two strange characters explore a surreal machine world.' },
  { id: 'flower', title: 'Flower (test clip)', year: 2020,
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    description: 'A short public-domain clip. Use it to check that the player works.' },
];

function placeholder(text, w, h) {
  return (
    'https://placehold.co/' + w + 'x' + h + '/1A1A1A/FF8A00/png?text=' +
    encodeURIComponent(text)
  );
}

function toItem(m) {
  return {
    id: m.id,
    title: m.title,
    cover: placeholder(m.title, 400, 600),
    banner: placeholder(m.title, 1280, 720),
    format: 'MOVIE',
    year: m.year,
  };
}

function find(id) {
  return MOVIES.find((m) => m.id === id);
}

module.exports = {
  async getHome() {
    return {
      rows: [{ key: 'all', title: 'Open movies', items: MOVIES.map(toItem) }],
    };
  },

  async search({ text } = {}) {
    const q = (text || '').toLowerCase();
    const items = MOVIES.filter((m) => m.title.toLowerCase().includes(q));
    return { items: items.map(toItem), hasNextPage: false };
  },

  async getDetails(id) {
    const m = find(id);
    return {
      ...toItem(m),
      description: m.description,
      genres: ['Short film'],
      episodes: 1,
      status: 'FINISHED',
    };
  },

  async getEpisodes(id) {
    return [{ number: 1, title: 'Full movie' }];
  },

  async getVideo(id, episode) {
    const m = find(id);
    return { url: m.video || BASE + m.file + '.mp4' };
  },
};
