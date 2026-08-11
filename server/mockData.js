const items = [
  {
    id: '1',
    title: 'Ocean Timelapse - 4K Video',
    type: 'video',
    platform: 'Vimeo',
    thumbnail: 'https://picsum.photos/id/1018/400/240',
    size: '120 MB',
    url: 'https://example.com/video/1'
  },
  {
    id: '2',
    title: 'Mountain Sunrise - Photo',
    type: 'image',
    platform: 'Unsplash',
    thumbnail: 'https://picsum.photos/id/1025/400/240',
    size: '6.4 MB',
    url: 'https://example.com/image/2'
  },
  {
    id: '3',
    title: 'Funny Cat Clip',
    type: 'video',
    platform: 'YouTube',
    thumbnail: 'https://picsum.photos/id/1027/400/240',
    size: '22 MB',
    url: 'https://example.com/video/3'
  },
  {
    id: '4',
    title: 'Design Mockups Pack',
    type: 'image',
    platform: 'Dribbble',
    thumbnail: 'https://picsum.photos/id/1035/400/240',
    size: '48 MB',
    url: 'https://example.com/image/4'
  }
];

const stats = {
  totalDownloads: 1242,
  activeTasks: 3,
  savedBandwidth: '12.4 GB'
};

const recent = [
  { id: '3', title: 'Funny Cat Clip', when: '2026-08-10T12:10:00Z', status: 'completed' },
  { id: '1', title: 'Ocean Timelapse - 4K Video', when: '2026-08-10T10:32:00Z', status: 'completed' },
  { id: '4', title: 'Design Mockups Pack', when: '2026-08-09T20:05:00Z', status: 'in-progress' }
];

module.exports = { items, stats, recent };
