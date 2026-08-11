export interface Item {
  id: string;
  title: string;
  type: 'video' | 'image' | string;
  platform: string;
  thumbnail: string;
  size?: string;
  url?: string;
}
