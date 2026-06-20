export interface BibleBook {
  id: string;
  name: string;
  testament: 'old' | 'new';
  chapters: BibleChapter[];
}

export interface BibleChapter {
  number: number;
  verses: BibleVerse[];
}

export interface BibleVerse {
  number: number;
  text: string;
}

export const BIBLE_DATA: BibleBook[] = [
  {
    id: 'gen',
    name: 'Genesis',
    testament: 'old',
    chapters: [
      {
        number: 1,
        verses: [
          { number: 1, text: 'Pachiyambi Mulungu adalenga kumwamba ndi dziko lapansi.' },
          { number: 2, text: 'Ndipo dziko lapansi lidali lopanda maonekedwe, ndi lofuntha; ndipo mdima udali pa nyanja yakuya. Ndipo Mzimu wa Mulungu adali kuubunguzira pa madzi.' },
          { number: 3, text: 'Ndipo Mulungu adati, "Kukhale kuwala"; ndipo kudakhala kuwala.' },
          { number: 4, text: 'Ndipo Mulungu adawona kuwalako kuti kudali kwabwino; ndipo Mulungu adalekanitsa kuwala ndi mdima.' },
        ]
      }
    ]
  },
  {
    id: 'joh',
    name: 'Yohane',
    testament: 'new',
    chapters: [
      {
        number: 1,
        verses: [
          { number: 1, text: 'Pachiyambi panali Mau, ndipo Mau anali kwa Mulungu, ndipo Mau anali Mulungu.' },
          { number: 2, text: 'Amene anali pachiyambi kwa Mulungu.' },
          { number: 3, text: 'Zinthu zonse zinalengedwa ndi Iye; ndipo popanda Iye palibe chimodzi chinalengedwa mwa izo zimene zilipo.' },
        ]
      },
      {
        number: 3,
        verses: [
          { number: 16, text: 'Pakuti Mulungu anakonda dziko lapansi kotero, kuti anapatsa Mwana wake wobadwa yekha, kuti yense wokhulupirira Iye asatayike, koma akhale nawo moyo wosatha.' }
        ]
      }
    ]
  }
];
