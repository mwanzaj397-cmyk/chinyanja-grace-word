export const translations = {
  ny: {
    nav: {
      home: "Pakhomo",
      bible: "Baibulo",
      quiz: "Quiz",
      prayers: "Mapemphero",
      more: "Zambiri"
    },
    home: {
      title: "GRACE FOR PURPOSE MINISTRIES",
      motto: "Kufalitsa Mau a Mulungu ndi Kupatsa Anthu Chiyembekezo kudzera mwa Yesu Khristu.",
      verse_of_day: "Verse ya Tsiku",
      daily_reading: "Mawerengedwe a Tsiku",
      devotional: "Devotional",
      hymns: "Nyimbo",
      mood_advice: "Momwe Mukumvera"
    },
    bible: {
      title: "Baibulo Lonse",
      old_testament: "Chipangano Chakale",
      new_testament: "Chipangano Chatsopano",
      search: "Fufuzani...",
      favorites: "Zomwendimakonda",
      bookmarks: "Bookmarks"
    },
    quiz: {
      title: "Bible Quiz",
      start: "Yambani Quiz",
      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced"
      }
    },
    prayers: {
      title: "Mapemphero Atsiku ndi Tsiku",
      morning: "Pemphero la M'mawa",
      afternoon: "Pemphero la Masana",
      evening: "Pemphero la Madzulo",
      night: "Pemphero la Usiku",
      family: "Pemphero la Banja",
      children: "Pemphero la Ana",
      youth: "Pemphero la Achinyamata",
      work: "Pemphero la Ntchito",
      healing: "Pemphero la Kuchira",
      protection: "Pemphero la Chitetezo"
    },
    mood: {
      title: "Uthenga Mogwirizana ndi Mmene Mukumvera",
      anxiety: "Nkhawa",
      sadness: "Chisoni",
      joy: "Chimwemwe",
      anger: "Mkwiyo",
      fear: "Mantha",
      faith: "Chikhulupiriro",
      hope: "Chiyembekezo",
      love: "Chikondi"
    },
    hymns: {
      title: "Nyimbo za Chikhristu",
      catholic: "Catholic Hymns",
      protestant: "Protestant Hymns",
      worship: "Worship Songs",
      praise: "Praise Songs"
    },
    admin: {
      title: "Admin Panel",
      add_devotional: "Onjezera Devotional",
      add_quiz: "Onjezera Quiz",
      add_hymn: "Onjezera Nyimbo",
      add_prayer: "Onjezera Pemphero"
    },
    contact: {
      title: "Tithandizeni",
      whatsapp: "WhatsApp",
      facebook: "Facebook",
      youtube: "YouTube",
      email: "Email",
      website: "Website"
    }
  },
  en: {
    nav: {
      home: "Home",
      bible: "Bible",
      quiz: "Quiz",
      prayers: "Prayers",
      more: "More"
    },
    home: {
      title: "GRACE FOR PURPOSE MINISTRIES",
      motto: "Spreading the Word of God and Giving People Hope through Jesus Christ.",
      verse_of_day: "Verse of the Day",
      daily_reading: "Daily Reading",
      devotional: "Devotional",
      hymns: "Hymns",
      mood_advice: "Daily Mood Advice"
    },
    bible: {
      title: "Full Bible",
      old_testament: "Old Testament",
      new_testament: "New Testament",
      search: "Search...",
      favorites: "Favorites",
      bookmarks: "Bookmarks"
    },
    quiz: {
      title: "Bible Quiz",
      start: "Start Quiz",
      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced"
      }
    },
    prayers: {
      title: "Daily Prayers",
      morning: "Morning Prayer",
      afternoon: "Afternoon Prayer",
      evening: "Evening Prayer",
      night: "Night Prayer",
      family: "Family Prayer",
      children: "Children's Prayer",
      youth: "Youth Prayer",
      work: "Work Prayer",
      healing: "Healing Prayer",
      protection: "Protection Prayer"
    },
    mood: {
      title: "Bible Advice for your Mood",
      anxiety: "Anxiety",
      sadness: "Sadness",
      joy: "Joy",
      anger: "Anger",
      fear: "Fear",
      faith: "Faith",
      hope: "Hope",
      love: "Love"
    },
    hymns: {
      title: "Christian Hymns",
      catholic: "Catholic Hymns",
      protestant: "Protestant Hymns",
      worship: "Worship Songs",
      praise: "Praise Songs"
    },
    admin: {
      title: "Admin Panel",
      add_devotional: "Add Devotional",
      add_quiz: "Add Quiz",
      add_hymn: "Add Hymn",
      add_prayer: "Add Prayer"
    },
    contact: {
      title: "Contact Us",
      whatsapp: "WhatsApp",
      facebook: "Facebook",
      youtube: "YouTube",
      email: "Email",
      website: "Website"
    }
  },
  bem: {
    nav: {
      home: "Pa Ng'anda",
      bible: "Icitabo ca kwa Lesa",
      quiz: "Ifipusho fya mu Citabo",
      prayers: "Amapepo",
      more: "Fimbi"
    },
    home: {
      title: "GRACE FOR PURPOSE MINISTRIES",
      motto: "Ukusabankanya Icebo ca kwa Lesa no Kupeela Abantu Isubilo muli Yesu Kristu.",
      verse_of_day: "Icikomo ca bwa Lelo",
      daily_reading: "Ukubelenga kwa bwa Lelo",
      devotional: "Ukusambilila kwa bwa Lelo",
      hymns: "Inyimbo",
      mood_advice: "Ifyo Muleumfwa"
    },
    // Add more Bemba translations as needed
  }
};

export type Language = keyof typeof translations;
