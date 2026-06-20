export interface Prayer {
  id: string;
  category: string;
  title: string;
  text: string;
}

export const PRAYERS_DATA: Prayer[] = [
  {
    id: 'morning-1',
    category: 'morning',
    title: "Pemphero la M'mawa",
    text: "Atate wathu wa Kumwamba, zikomo chifukwa cha tulo tabwino ndi m'mawa watsopanowu. Ndikupempherani kuti mupatse mwayi lero, ndipo munditsogolere munjira zanu zonse. Amen."
  },
  {
    id: 'healing-1',
    category: 'healing',
    title: "Pemphero la Kuchira",
    text: "Ambuye Yesu, Inu ndinu mchiritsi wamkulu. Ndikupempherera onse omwe akudwala lero, kuti muwakhudze ndi dzanja lanu la machiritso. Amen."
  },
  {
    id: 'protection-1',
    category: 'protection',
    title: "Pemphero la Chitetezo",
    text: "Ambuye, tikhulupirira kuti Inu ndinu thunthu lathu ndi linga lathu. Titetezeni ku zoyipa zonse za dziko lino. Amen."
  }
];
