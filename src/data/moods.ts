export interface MoodAdvice {
  mood: string;
  verses: { reference: string; text: string }[];
  advice: string;
  prayer: string;
}

export const MOODS_DATA: MoodAdvice[] = [
  {
    mood: 'anxiety',
    verses: [
      { reference: 'Afilipi 4:6-7', text: 'Musade nkhawa ndi kanthu kalikonse; koma m’zinthu zonse ndi pemphero ndi pembedzero, pamodzi ndi chiyamiko, zopempha zanu zidziwike kwa Mulungu.' }
    ],
    advice: "Mulungu amasamala za inu. Perekani nkhawa zanu zonse kwa Iye.",
    prayer: "Ambuye, ndidza kwa Inu ndi nkhawa zanga zonse. Ndipatseni mtendere wanu womwe upambana nzeru zonse za anthu. Amen."
  },
  {
    mood: 'sadness',
    verses: [
      { reference: 'Salimo 34:18', text: 'Yehova ali pafupi ndi iwo a mtima wosweka; ndipo apulumutsa iwo a mzimu wolira.' }
    ],
    advice: "Simumayenda nokha. Mulungu ali pafupi nanu panthawi yamaliro kapena chisoni.",
    prayer: "Atate, nditonthozeni mu chisoni changa. Ndikumbutseni kuti Inu muli nane nthawi zonse. Amen."
  }
];
