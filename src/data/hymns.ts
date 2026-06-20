export interface Hymn {
  id: string;
  title: string;
  category: string;
  lyrics: string;
  audioUrl?: string;
}

export const HYMNS_DATA: Hymn[] = [
  {
    id: 'h1',
    category: 'catholic',
    title: "Mbuye Mulungu",
    lyrics: `Mbuye Mulungu, Inu ndinu wamphamvu zonse...
Ndikulambirani ndi mtima wanga wonse.
Inu ndinu thunthu lathu.
Amen.`,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 'h2',
    category: 'protestant',
    title: "Mdalitso wa Ambuye",
    lyrics: `Ambuye titsogolereni,
Mu njira zanu zonse.
Tipatse mwayi lero,
Tiyambe ndi inu.`,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  }
];
