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
];

function toItem(m) {
  const image = BASE + 'images/' + m.file + '.jpg';
  return {
    id: m.id,
    title: m.title,
    cover: image,
    banner: image,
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
    return { url: BASE + find(id).file + '.mp4' };
  },
};
