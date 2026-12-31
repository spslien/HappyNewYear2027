export interface FlowerMessage {
  id: string;
  name: string;
  meaning: string;
  message: string;
}

export interface LittleWish {
  id: string;
  title: string;
  message: string;
}

export const opening = {
  title: "A Little Something for You",
  subtitle: "A little surprise, made with love.",
  recipient: "For Lilian",
  signature: "With love.",
  openLabel: "Open Your Little Surprise",
  skipLabel: "Skip animation",
};

export const hero = {
  lead: "A New Chapter Begins...",
  title: "Happy New Year 2027",
  salutation: "To Lilian,",
  message:
    "May this year be kinder to your heart, gentler to your soul, and filled with little things that make you smile.",
  signature: "With love.",
  bouquetTitle: "A Bouquet Made Especially for You",
  bouquetCaption: "Four flowers, countless wishes, and a little piece of my heart.",
};

export const flowers: FlowerMessage[] = [
  {
    id: "gerbera",
    name: "Gerbera",
    meaning: "Happiness",
    message:
      "Semoga senyummu kembali menemukan banyak alasan untuk hadir. Semoga kebahagiaan datang dari hal-hal sederhana yang selama ini mungkin terlewatkan.",
  },
  {
    id: "tulip",
    name: "Tulip",
    meaning: "New Beginnings",
    message:
      "Semoga setiap langkah yang kamu ambil di tahun ini membawamu menuju kesempatan baru, pengalaman baru, dan hal-hal yang selama ini kamu impikan.",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    meaning: "Warmth and Hope",
    message:
      "Semoga kamu selalu menemukan cahaya bahkan di hari-hari yang terasa mendung. Jangan pernah kehilangan alasan untuk terus berharap.",
  },
  {
    id: "rose",
    name: "Rose",
    meaning: "Love and Sincerity",
    message:
      "Untuk setiap perasaan yang pernah ada, untuk setiap kenangan yang tetap berarti, dan untuk segala hal baik yang masih ingin didoakan.",
  },
];

export const appreciation = {
  title: "Before We Welcome 2027...",
  paragraphs: [
    "I know 2026 wasn't always kind to you.",
    "Mungkin ada banyak hari ketika semuanya terasa berat. Ada hal-hal yang harus kamu hadapi sendiri, ada harapan yang tidak berjalan sesuai rencana, dan mungkin ada momen ketika kamu hanya ingin semuanya terasa sedikit lebih mudah.",
    "But look at you. You made it through.",
    "Aku harap kamu menyadari bahwa sejauh apa pun perjalanan yang sudah kamu lalui, kamu tetap seseorang yang berharga.",
    "Terima kasih sudah bertahan sejauh ini.",
    "Semoga semua hal yang pernah membuatmu menangis perlahan digantikan oleh sesuatu yang membuatmu tersenyum.",
    "You deserve softer days, happier moments, and a life that feels a little lighter.",
    "And I hope 2027 will be gentle with you.",
  ],
};

export const letter = {
  title: "A Letter from My Heart",
  greeting: "Dear Lilian,",
  paragraphs: [
    "Di penghujung tahun ini, ada satu hal yang ingin aku sampaikan.",
    "Terlepas dari bagaimana perjalanan kita sampai di titik ini, kamu tetap menjadi seseorang yang memiliki tempat tersendiri di hati.",
    "Ada banyak hal yang mungkin tidak selalu bisa diungkapkan melalui kata-kata. Ada kenangan yang masih terasa berarti, ada perasaan yang tidak begitu saja hilang, dan ada doa-doa baik yang masih ingin aku sampaikan untukmu.",
    "Aku tidak tahu seperti apa perjalanan yang akan kita hadapi setelah ini. Aku juga tidak ingin membuatmu merasa harus memberikan jawaban atas apa pun melalui surat ini.",
    "Aku hanya ingin kamu tahu bahwa kamu masih menjadi seseorang yang sangat berarti.",
    "Aku berharap tahun 2027 menjadi tahun yang jauh lebih indah untukmu. Semoga semua hal yang selama ini kamu perjuangkan menemukan jalannya. Semoga kamu mendapatkan kebahagiaan yang tulus, dikelilingi orang-orang yang menyayangimu, dan memiliki lebih banyak alasan untuk tersenyum.",
    "Dan tentang kita, aku masih menyimpan harapan yang baik.",
    "Semoga, apabila memang masih ada jalan yang indah untuk kita berdua, waktu akan mempertemukan kita kembali dalam keadaan yang lebih baik, dengan hati yang lebih dewasa, dan cerita yang jauh lebih indah.",
    "Namun, apa pun yang terjadi, aku tetap berharap kamu bahagia.",
    "Thank you for being someone so special in my life.",
    "Happy New Year.",
  ],
  closing: "With all my love and sincerity,",
  signature: "Lilian.",
  postscript: "Always wishing you beautiful things.",
};

export const wishes: LittleWish[] = [
  {
    id: "smiles",
    title: "More reasons to smile.",
    message: "May little everyday moments bring a smile back to you, again and again.",
  },
  {
    id: "heart",
    title: "A healthier and happier heart.",
    message: "May your heart feel cared for, at ease, and a little lighter.",
  },
  {
    id: "dreams",
    title: "Dreams coming true.",
    message: "May the things you have been working toward find their way to you.",
  },
  {
    id: "memories",
    title: "More beautiful memories.",
    message: "May this year leave you with moments you will love remembering.",
  },
  {
    id: "people",
    title: "People who genuinely care.",
    message: "May kind, sincere people meet you wherever life takes you.",
  },
  {
    id: "mornings",
    title: "Peaceful nights and brighter mornings.",
    message: "May rest come easily and each new morning bring a little hope.",
  },
  {
    id: "courage",
    title: "Courage to start again.",
    message: "May you trust yourself to begin again, whenever you need to.",
  },
  {
    id: "success",
    title: "Success in everything you pursue.",
    message: "May your effort find its way to the things that matter to you.",
  },
  {
    id: "adventures",
    title: "More adventures and new experiences.",
    message: "May new places, ideas, and experiences make your world feel bigger.",
  },
  {
    id: "laughter",
    title: "Less worries, more laughter.",
    message: "May the heavy days grow fewer and the laughter come more often.",
  },
  {
    id: "love",
    title: "Love that feels safe and sincere.",
    message: "May love meet you with honesty, patience, and gentleness.",
  },
  {
    id: "gentleness",
    title: "A year that treats you gently.",
    message: "May 2027 bring you softer days and space to be yourself.",
  },
];

export const closing = {
  title: "A New Year, A Thousand Beautiful Possibilities.",
  paragraphs: [
    "Semoga tahun ini menjadi halaman baru yang dipenuhi kebahagiaan, ketenangan, dan cinta.",
    "Terima kasih sudah menjadi bagian dari cerita yang begitu berarti.",
    "Whatever tomorrow brings, I hope it brings you happiness.",
  ],
  greeting: "Happy New Year 2027, Lilian.",
  wish: "May life bloom beautifully for you.",
  replayLabel: "Replay This Little Surprise",
  footer: "Made with love, sincere wishes, and a little hope.",
};
