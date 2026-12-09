import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const raw = JSON.parse(fs.readFileSync("_reports/raw-asset-metadata.json", "utf8"));

/**
 * Complete visual mapping of all 324 files in `Digibricks Assets/movie data base (posters year wise)`.
 * Every file index 1..324 from raw.movieMeta is explicitly accounted for.
 * Verified metadata reflects web + Brochure 2026 verification.
 */
const GROUPS = [
  // 2012-2013
  { slug: "matinee", title: "Matinee", year: 2012, lang: "Malayalam", director: "Aneesh Upasana", prod: "AOPL Entertainment", indices: [1, 5], best: 1, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2012)"] },
  { slug: "cinema-company", title: "Cinema Company", year: 2012, lang: "Malayalam", director: "Mamas", prod: "Whitesands Media House", indices: [2, 3, 11], best: 11, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2012)"] },
  { slug: "theevram", title: "Theevram", year: 2012, lang: "Malayalam", director: "Roopesh Peethambaran", prod: "V. C. Ismayil", indices: [4, 7], best: 4, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2012)"] },
  { slug: "dracula-2012", title: "Dracula 2012", year: 2013, lang: "Malayalam", director: "Vinayan", prod: "Akash Films", indices: [6], best: 6, status: "verified-site-year-corrected", siteId: null, notes: "In 2012 folder; released Feb 2013", sources: ["Official Website Historical Archive", "Digibricks Assets (2012)"] },
  { slug: "cherukkanum-pennum", title: "Cherukkanum Pennum", year: 2025, lang: "Malayalam", director: "Pradeep Nair", prod: "Nanthiyattu Films", indices: [8, 9, 10], best: 10, status: "verified-site-year-corrected", siteId: null, notes: "Filmed ~2012 (in 2012 folder); released Oct 2025", sources: ["Official Website Historical Archive", "Digibricks Assets (2012)"] },

  // 2013
  { slug: "zachariayude-garbhinikal", title: "Zachariayude Garbhinikal", year: 2013, lang: "Malayalam", director: "Aneesh Anwar", prod: "Friday Film House", indices: [12, 40], best: 12, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "amen", title: "Amen", year: 2013, lang: "Malayalam", director: "Lijo Jose Pellissery", prod: "Whitesands Media House", indices: [13, 16, 28, 29], best: 16, status: "existing-upgraded", siteId: "amen", sources: ["Official Website", "Times of India", "Digibricks Assets (2013)"] },
  { slug: "paisa-paisa", title: "Paisa Paisa", year: 2013, lang: "Malayalam", director: "Prasanth Murali", prod: "Celebs And Red Carpet", indices: [14, 21], best: 14, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "honey-bee", title: "Honey Bee", year: 2013, lang: "Malayalam", director: "Lal Jr.", prod: "SJM Entertainments", indices: [15, 25], best: 15, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "buddy", title: "Buddy", year: 2013, lang: "Malayalam", director: "Raaj Prabhavathy Menon", prod: "Augustine Jackson", indices: [17, 18, 26], best: 17, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "bicycle-thieves", title: "Bicycle Thieves", year: 2013, lang: "Malayalam", director: "Jis Joy", prod: "Dharmik Films", indices: [19, 27], best: 27, status: "verified-site", siteId: null, notes: "#19 is landscape still; #27 is portrait poster", sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "rebecca-uthup-kizhakkemala", title: "Rebecca Uthup Kizhakkemala", year: 2013, lang: "Malayalam", director: "Sundar Das", prod: "Sreechakra Films", indices: [20, 31], best: 20, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "idukki-gold", title: "Idukki Gold", year: 2013, lang: "Malayalam", director: "Aashiq Abu", prod: "R. R. Films", indices: [22, 23, 24], best: 22, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "3g-third-generation", title: "3G Third Generation", year: 2013, lang: "Malayalam", director: "Jayaprakash", prod: "K. P. Anil Kumar", indices: [30, 32], best: 30, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "punyalan-agarbattis", title: "Punyalan Agarbattis", year: 2013, lang: "Malayalam", director: "Ranjith Sankar", prod: "Dreams N Beyond", indices: [33, 35, 36], best: 35, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },
  { slug: "punyalan-private-limited-unverified", title: "Punyalan Private Limited (Misplaced Sequel)", year: 2017, lang: "Malayalam", director: "Ranjith Sankar", prod: "Dreams N Beyond", indices: [34], best: null, status: "excluded-miscategorized", siteId: null, notes: "2017 sequel poster misplaced in 2013 Punyalan Agarbattis batch; unconfirmed credit", sources: ["Digibricks Assets (2013 folder mismatch)"] },
  { slug: "pathiramanal", title: "Pathiramanal", year: 2013, lang: "Malayalam", director: "M. Padmakumar", prod: "Kaiser Grace", indices: [37, 38, 39], best: 37, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2013)"] },

  // 2014
  { slug: "london-bridge", title: "London Bridge", year: 2014, lang: "Malayalam", director: "Anil C. Menon", prod: "Ordinary Films", indices: [41, 51, 52], best: 41, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "vaayai-moodi-pesavum", title: "Vaayai Moodi Pesavum", year: 2014, lang: "Tamil / Malayalam", director: "Balaji Mohan", prod: "YNOT Studios & Radiance Media", indices: [42, 68, 74], best: 42, status: "existing-upgraded", siteId: "vaayai-moodi-pesavum", notes: "#74 is Malayalam version (Samsaram Aarogyathinu Haanikaram) shown on Brochure p.20; #42 is 1000x1565 Tamil poster", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2014)"] },
  { slug: "ulsaha-committee", title: "Ulsaha Committee", year: 2014, lang: "Malayalam", director: "Akku Akbar", prod: "Chand V Creations", indices: [43, 69, 70], best: 43, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "vellimoonga", title: "Vellimoonga", year: 2014, lang: "Malayalam", director: "Jibu Jacob", prod: "Bhavana Media Vision", indices: [44, 55, 73], best: 55, status: "verified-site", siteId: null, notes: "#44 has Webindia watermark; #55 is clean 480x640", sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "ohm-shanthi-oshaana", title: "Ohm Shanthi Oshaana", year: 2014, lang: "Malayalam", director: "Jude Anthany Joseph", prod: "Ananya Films", indices: [45, 46, 47], best: 45, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "mannar-mathai-speaking-2", title: "Mannar Mathai Speaking 2", year: 2014, lang: "Malayalam", director: "Mamas", prod: "SJM Entertainments", indices: [48, 49, 50], best: 49, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "lingaa", title: "Lingaa", year: 2014, lang: "Tamil", director: "K. S. Ravikumar", prod: "Rockline Entertainments", indices: [53], best: 53, status: "existing-upgraded", siteId: "lingaa", sources: ["Official Website", "Digibricks Assets (2014)"] },
  { slug: "iyobinte-pusthakam", title: "Iyobinte Pusthakam", year: 2014, lang: "Malayalam", director: "Amal Neerad", prod: "Amal Neerad Productions & Fahadh Faasil and Friends", indices: [54], best: 54, status: "existing-upgraded", siteId: "iyobinte-pusthakam", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2014)"] },
  { slug: "how-old-are-you", title: "How Old Are You?", year: 2014, lang: "Malayalam", director: "Rosshan Andrrews", prod: "Magic Frames", indices: [56, 57], best: 56, status: "existing-upgraded", siteId: "how-old-are-you", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2014)"] },
  { slug: "hi-im-tony", title: "Hi I'm Tony", year: 2014, lang: "Malayalam", director: "Lal Jr.", prod: "Ideas Inc.", indices: [58, 59], best: 58, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "happy-journey", title: "Happy Journey", year: 2014, lang: "Malayalam", director: "Boban Samuel", prod: "Milestone Cinemas", indices: [60, 61], best: 60, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "hangover", title: "Hangover", year: 2014, lang: "Malayalam", director: "Sreejith Sukumaran", prod: "AOPL Entertainment", indices: [62, 63], best: 63, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "asha-black", title: "Asha Black", year: 2014, lang: "Malayalam", director: "John Robinson", prod: "Nimita Productions", indices: [64, 65], best: 64, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "vegam", title: "Vegam", year: 2014, lang: "Malayalam", director: "Anil Kumar K. G.", prod: "FXX Movie Makers", indices: [66, 67], best: 66, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },
  { slug: "tamaar-padaar", title: "Tamaar Padaar", year: 2014, lang: "Malayalam", director: "Dileesh Nair", prod: "Rajaputra Visual Media", indices: [71, 72], best: 71, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2014)"] },

  // 2015
  { slug: "chandrettan-evideya", title: "Chandrettan Evideya", year: 2015, lang: "Malayalam", director: "Siddharth Bharathan", prod: "Handmade Films", indices: [75, 79], best: 75, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2015)"] },
  { slug: "saaradhi", title: "Saaradhi", year: 2015, lang: "Malayalam", director: "Gopalan Manoj", prod: "Movies Nest Creations", indices: [76, 88], best: 76, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2015)"] },
  { slug: "charlie", title: "Charlie", year: 2015, lang: "Malayalam", director: "Martin Prakkat", prod: "Finding Cinema", indices: [77, 78], best: 77, status: "existing-upgraded", siteId: "charlie", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2015)"] },
  { slug: "onnam-loka-mahayudham", title: "Onnam Loka Mahayudham", year: 2015, lang: "Malayalam", director: "Sree Varun", prod: "Mehfil Productions", indices: [80, 81], best: 80, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2015)"] },
  { slug: "maari", title: "Maari", year: 2015, lang: "Tamil", director: "Balaji Mohan", prod: "Wunderbar Films & Magic Frames", indices: [82, 83, 84], best: 82, status: "existing-upgraded", siteId: "maari", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2015)"] },
  { slug: "idhu-enna-maayam", title: "Idhu Enna Maayam", year: 2015, lang: "Tamil", director: "A. L. Vijay", prod: "Magic Frames", indices: [85, 86, 87], best: 85, status: "existing-upgraded", siteId: "idhu-enna-maayam", sources: ["Brochure 2026 p.21", "Official Website", "Digibricks Assets (2015)"] },

  // 2016
  { slug: "school-bus", title: "School Bus", year: 2016, lang: "Malayalam", director: "Rosshan Andrrews", prod: "AV Anoop Productions", indices: [89, 92, 100], best: 89, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2016)"] },
  { slug: "kaashmora", title: "Kaashmora", year: 2016, lang: "Tamil", director: "Gokul", prod: "Dream Warrior Pictures", indices: [90, 91, 99], best: 91, status: "existing-upgraded", siteId: "kaashmora", sources: ["Brochure 2026 p.21", "Official Website", "Digibricks Assets (2016)"] },
  { slug: "once-upon-a-time-there-was-a-kallan-unverified", title: "Once Upon a Time There Was a Kallan", year: 2025, lang: "Malayalam", director: "Fazil Mohammed", prod: "Theos Creations", indices: [93, 94, 95], best: null, status: "excluded-unverified", siteId: null, notes: "Placed in 2016 folder; released May 2025; no external/brochure DigiBricks credit confirmed", sources: ["Digibricks Assets (2016 folder mismatch)"] },
  { slug: "king-liar", title: "King Liar", year: 2016, lang: "Malayalam", director: "Lal", prod: "Ouseppachan Movie House", indices: [96, 97, 98], best: 97, status: "existing-upgraded", siteId: "king-liar", sources: ["Official Website", "Digibricks Assets (2016)"] },

  // 2017
  { slug: "ezra", title: "Ezra", year: 2017, lang: "Malayalam", director: "Jay K.", prod: "E4 Entertainment & AVA Productions", indices: [101, 108, 109], best: 101, status: "existing-upgraded", siteId: "ezra", sources: ["Official Website", "Digibricks Assets (2017)"] },
  { slug: "udaharanam-sujatha", title: "Udaharanam Sujatha", year: 2017, lang: "Malayalam", director: "Phantom Praveen", prod: "Martin Prakkat Films & The Scene Studio", indices: [102, 112], best: 112, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2017)"] },
  { slug: "sakhavinte-priyasakhi", title: "Sakhavinte Priyasakhi", year: 2018, lang: "Malayalam", director: "Sidhique Thamarassery", prod: "Janapriya Cinema", indices: [103], best: 103, status: "verified-archive-year-corrected", siteId: null, notes: "In 2017 folder; released Jan 5, 2018", sources: ["Digibricks Assets (2017)"] },
  { slug: "munthirivallikal-thalirkkumbol", title: "Munthirivallikal Thalirkkumbol", year: 2017, lang: "Malayalam", director: "Jibu Jacob", prod: "Weekend Blockbusters", indices: [104, 105], best: 104, status: "existing-upgraded", siteId: "munthirivallikal-thalirkkumbol", sources: ["Official Website", "Digibricks Assets (2017)"] },
  { slug: "gemini", title: "Gemini", year: 2017, lang: "Malayalam", director: "P. K. Baaburaaj", prod: "Richies Cinema", indices: [106, 107], best: 106, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2017)"] },
  { slug: "basheerinte-premalekhanam", title: "Basheerinte Premalekhanam", year: 2017, lang: "Malayalam", director: "Aneesh Anwar", prod: "Fort Entertainment", indices: [110, 111], best: 110, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2017)"] },

  // 2018
  { slug: "neeli", title: "Neeli", year: 2018, lang: "Malayalam", director: "Althaf Rahman", prod: "Sun Ads & Film Productions", indices: [113, 115, 123], best: 113, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2018)"] },
  { slug: "aami", title: "Aami", year: 2018, lang: "Malayalam", director: "Kamal", prod: "Reel & Real Cinema", indices: [114, 122], best: 114, status: "existing-upgraded", siteId: "aami", sources: ["Official Website", "Digibricks Assets (2018)"] },
  { slug: "maari-2", title: "Maari 2", year: 2018, lang: "Tamil", director: "Balaji Mohan", prod: "Wunderbar Films", indices: [116, 117, 118], best: 118, status: "existing-upgraded", siteId: "maari-2", sources: ["Brochure 2026 p.19", "Official YouTube Breakdown", "Digibricks Assets (2018)"] },
  { slug: "kayamkulam-kochunni", title: "Kayamkulam Kochunni", year: 2018, lang: "Malayalam", director: "Rosshan Andrrews", prod: "Sree Gokulam Movies", indices: [119, 120, 121], best: 120, status: "existing-upgraded", siteId: "kayamkulam-kochunni", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2018)"] },

  // 2019
  { slug: "subharathri", title: "Subharathri", year: 2019, lang: "Malayalam", director: "Vyasan K. P.", prod: "Abaam Movies", indices: [124, 135, 148], best: 135, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2019)"] },
  { slug: "madhaveeyam", title: "Madhaveeyam", year: 2019, lang: "Malayalam", director: "Thejas Perumanna", prod: "Nandana Mudra Films", indices: [125, 146, 147], best: 146, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2019)"] },
  { slug: "lucifer", title: "Lucifer", year: 2019, lang: "Malayalam", director: "Prithviraj Sukumaran", prod: "Aashirvad Cinemas", indices: [126, 127], best: 126, status: "existing-upgraded", siteId: "lucifer", sources: ["Brochure 2026 p.19", "Times of India", "Digibricks Assets (2019)"] },
  { slug: "kayattam", title: "Kayattam (A'hr)", year: 2020, lang: "Malayalam", director: "Sanal Kumar Sasidharan", prod: "Niv Art Movies & Manju Warrier Productions", indices: [128, 129], best: 129, status: "verified-archive-year-corrected", siteId: null, notes: "In 2019 folder; premiered 2020 BIFF", sources: ["Digibricks Assets (2019)"] },
  { slug: "isakkinte-ithihasam", title: "Isakkinte Ithihasam", year: 2019, lang: "Malayalam", director: "R. K. Ajayakumar", prod: "UEC Movies", indices: [130, 131], best: 131, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2019)"] },
  { slug: "android-kunjappan", title: "Android Kunjappan Ver 5.25", year: 2019, lang: "Malayalam", director: "Ratheesh Balakrishnan Poduval", prod: "Moonshot Entertainments", indices: [132, 133, 134, 136], best: 132, status: "existing-upgraded", siteId: "android-kunjappan", sources: ["Official Website", "Digibricks Assets (2019)"] },
  { slug: "aadyarathri", title: "Aadyarathri", year: 2019, lang: "Malayalam", director: "Jibu Jacob", prod: "Central Pictures", indices: [137, 138, 139, 140], best: 137, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "Digibricks Assets (2019)"] },
  { slug: "prathi-poovankozhi", title: "Prathi Poovankozhi", year: 2019, lang: "Malayalam", director: "Rosshan Andrrews", prod: "Sree Gokulam Movies", indices: [141, 142], best: 141, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2019)"] },
  { slug: "pailwaan", title: "Pailwaan", year: 2019, lang: "Kannada", director: "S. Krishna", prod: "RRR Motion Pictures", indices: [143, 144, 145], best: 143, status: "verified-site", siteId: null, sources: ["Official Website Historical Archive", "EverybodyWiki", "Digibricks Assets (2019)"] },
  { slug: "halal-love-story", title: "Halal Love Story", year: 2020, lang: "Malayalam", director: "Zakariya Mohammed", prod: "Papaya Films & OPM", indices: [149, 156], best: 149, status: "verified-archive", siteId: null, notes: "#149 in 2019 folder, #156 in 2020 folder; best #149 is 640x935", sources: ["Digibricks Assets (2019 & 2020)"] },

  // 2020
  { slug: "mumbai-saga", title: "Mumbai Saga", year: 2021, lang: "Hindi", director: "Sanjay Gupta", prod: "T-Series Films & White Feather Films", indices: [150, 157], best: 150, status: "existing-upgraded", siteId: "mumbai-saga", notes: "In 2020 folder; theatrical release Mar 2021", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2020)"] },
  { slug: "love", title: "Love", year: 2020, lang: "Malayalam", director: "Khalid Rahman", prod: "Ashiq Usman Productions", indices: [151, 152, 153], best: 153, status: "existing-upgraded", siteId: "love", sources: ["Brochure 2026 p.4 & p.21", "51st Kerala State Film Awards Stage", "Digibricks Assets (2020)"] },
  { slug: "harami-unverified", title: "Harami", year: 2020, lang: "English / Hindi", director: "Shyam Madiraju", prod: "Sunny Khanna / Harami Pictures", indices: [154], best: null, status: "excluded-unverified", siteId: null, notes: "No DigiBricks credit confirmed in Brochure 2026 or external sources", sources: ["Digibricks Assets (2020 folder — unverified)"] },
  { slug: "55-unverified", title: "55 (Shyam P. Madhavan)", year: 2020, lang: "Malayalam", director: "Shyam P. Madhavan", prod: "Unknown", indices: [155], best: null, status: "excluded-unverified", siteId: null, notes: "No commercial theatrical record or DigiBricks credit found", sources: ["Digibricks Assets (2020 folder — unverified)"] },

  // 2021
  { slug: "kanakam-kaamini-kalaham", title: "Kanakam Kaamini Kalaham", year: 2021, lang: "Malayalam", director: "Ratheesh Balakrishnan Poduval", prod: "Pauly Jr. Pictures", indices: [158, 163, 171], best: 171, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2021)"] },
  { slug: "aanum-pennum", title: "Aanum Pennum", year: 2021, lang: "Malayalam", director: "Venu, Aashiq Abu & Jay K.", prod: "C. K. Padmakumar & M. Dileep Kumar", indices: [159, 169, 170], best: 159, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2021)"] },
  { slug: "19-1-a", title: "19(1)(a)", year: 2022, lang: "Malayalam", director: "Indhu V. S.", prod: "Anto Joseph Film Company", indices: [160, 161, 162], best: 161, status: "existing-upgraded", siteId: "19-1-a", notes: "In 2021 folder; released Jul 2022", sources: ["Official Website", "Digibricks Assets (2021)"] },
  { slug: "ellam-sheriyakum", title: "Ellam Sheriyakum", year: 2021, lang: "Malayalam", director: "Jibu Jacob", prod: "Thomas Thiruvalla Films & Dr. Paul's Entertainment", indices: [164, 165], best: 164, status: "existing-upgraded", siteId: "ellam-sheriyakum", sources: ["Official Website", "Digibricks Assets (2021)"] },
  { slug: "aarkkariyam", title: "Aarkkariyam", year: 2021, lang: "Malayalam", director: "Sanu John Varughese", prod: "OPM Dream Mill Cinemas & Moonshot Entertainments", indices: [166, 167, 168], best: 166, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2021)"] },

  // 2022
  { slug: "chathuram", title: "Chathuram", year: 2022, lang: "Malayalam", director: "Sidharth Bharathan", prod: "Greenwich Entertainments & Yellow Bird Productions", indices: [172, 187, 188, 189], best: 172, status: "verified-archive", siteId: null, notes: "#172 in 2021 folder is highest-res (876x1280); others in 2022 folder", sources: ["Digibricks Assets (2021 & 2022)"] },
  { slug: "vazhakku", title: "Vazhakku", year: 2022, lang: "Malayalam", director: "Sanal Kumar Sasidharan", prod: "Parrot Mount Pictures & Tovino Thomas Productions", indices: [173, 184, 212], best: 212, status: "existing-upgraded", siteId: "vazhakku", sources: ["53rd Kerala State Film Awards", "Brochure 2026 p.5 & p.21", "Digibricks Assets (2022)"] },
  { slug: "oru-thekkan-thallu-case", title: "Oru Thekkan Thallu Case", year: 2022, lang: "Malayalam", director: "Sreejith N.", prod: "E4 Entertainment", indices: [174, 175, 176], best: 175, status: "existing-upgraded", siteId: "oru-thekkan-thallu-case", sources: ["Brochure 2026 p.21", "Official Website", "Digibricks Assets (2022)"] },
  { slug: "nna-thaan-case-kodu", title: "Nna Thaan Case Kodu", year: 2022, lang: "Malayalam", director: "Ratheesh Balakrishnan Poduval", prod: "STK Frames", indices: [177, 178, 179, 180], best: 178, status: "existing-upgraded", siteId: "nna-thaan-case-kodu", sources: ["Brochure 2026 p.20", "Official Website", "Digibricks Assets (2022)"] },
  { slug: "mei-hoom-moosa", title: "Mei Hoom Moosa", year: 2022, lang: "Malayalam", director: "Jibu Jacob", prod: "Thomas Thiruvalla Films & Confident Group", indices: [181, 182], best: 182, status: "existing-upgraded", siteId: "mei-hoom-moosa", sources: ["Official Website", "Digibricks Assets (2022)"] },
  { slug: "kochaal", title: "Kochaal", year: 2022, lang: "Malayalam", director: "Shyam Mohan", prod: "Sierra Talkies", indices: [183, 185, 186], best: 183, status: "existing-upgraded", siteId: "kochaal", sources: ["Official Website", "Digibricks Assets (2022)"] },
  { slug: "innale-vare", title: "Innale Vare", year: 2022, lang: "Malayalam", director: "Jis Joy", prod: "Central Advertising Agency", indices: [190, 191], best: 190, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2022)"] },
  { slug: "djinn", title: "Djinn", year: 2023, lang: "Malayalam", director: "Sidharth Bharathan", prod: "Straightline Cinemas", indices: [192, 193, 194, 196], best: 192, status: "existing-upgraded", siteId: "djinn", notes: "#193 & #196 are SHA-256 identical duplicates; released Jan 2023", sources: ["Official Website", "Digibricks Assets (2022)"] },
  { slug: "thallumaala", title: "Thallumaala", year: 2022, lang: "Malayalam", director: "Khalid Rahman", prod: "Ashiq Usman Productions", indices: [195, 206, 207], best: 195, status: "existing-upgraded", siteId: "thallumaala", sources: ["Brochure 2026 p.18", "Times of India", "Digibricks Assets (2022)"] },
  { slug: "cbi-5-the-brain", title: "CBI 5: The Brain", year: 2022, lang: "Malayalam", director: "K. Madhu", prod: "Swargachitra", indices: [197, 198, 199], best: 198, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.19", "Digibricks Assets (2022)"] },
  { slug: "bheeshma-parvam", title: "Bheeshma Parvam", year: 2022, lang: "Malayalam", director: "Amal Neerad", prod: "Amal Neerad Productions", indices: [200, 201, 202], best: 202, status: "existing-upgraded", siteId: "bheeshma-parvam", sources: ["Brochure 2026 p.19", "Official Showreel", "Digibricks Assets (2022)"] },
  { slug: "aaraattu", title: "Aaraattu", year: 2022, lang: "Malayalam", director: "B. Unnikrishnan", prod: "RD Illuminations", indices: [203, 204, 205], best: 205, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.19", "Digibricks Assets (2022)"] },
  { slug: "salute", title: "Salute", year: 2022, lang: "Malayalam", director: "Rosshan Andrrews", prod: "Wayfarer Films", indices: [208, 209, 210, 211], best: 208, status: "existing-upgraded", siteId: "salute", sources: ["Brochure 2026 p.21", "Official Website", "Digibricks Assets (2022)"] },

  // 2023
  { slug: "achhanoru-vazha-vechu", title: "Achhanoru Vazha Vechu", year: 2023, lang: "Malayalam", director: "Saandeep", prod: "AV Anoop Productions", indices: [213, 223], best: 213, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2023)"] },
  { slug: "toby", title: "Toby", year: 2023, lang: "Kannada", director: "Basil Alchalakkal", prod: "Lighter Buddha Films", indices: [214, 225, 234], best: 234, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2023)"] },
  { slug: "mayavanam", title: "Mayavanam", year: 2024, lang: "Malayalam", director: "Dr. Jagath Lal Chandrasekharan", prod: "Saaswarya Films", indices: [215, 216], best: 215, status: "verified-archive-year-corrected", siteId: null, notes: "In 2023 folder; released 2024", sources: ["Digibricks Assets (2023)"] },
  { slug: "kaala-series", title: "Kaala (Series)", year: 2023, lang: "Hindi", director: "Bejoy Nambiar", prod: "T-Series & Getaway Pictures", indices: [217], best: 217, status: "verified-external", siteId: null, sources: ["Bollywood Hungama VFX Credit", "Digibricks Assets (2023)"] },
  { slug: "christopher", title: "Christopher", year: 2023, lang: "Malayalam", director: "B. Unnikrishnan", prod: "RD Illuminations", indices: [218, 219], best: 218, status: "existing-upgraded", siteId: "christopher", sources: ["Brochure 2026 p.19", "Official Website", "Digibricks Assets (2023)"] },
  { slug: "ayalvaashi", title: "Ayalvaashi", year: 2023, lang: "Malayalam", director: "Irshad Parari", prod: "Ashiq Usman Productions", indices: [220, 221, 222], best: 222, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2023)"] },
  { slug: "2018-everyone-is-a-hero", title: "2018 – Everyone Is A Hero", year: 2023, lang: "Malayalam", director: "Jude Anthany Joseph", prod: "Kavya Film Company & PK Prime Production", indices: [224, 226], best: 224, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.6 & p.18", "Digibricks Assets (2023)"] },
  { slug: "shaman-us-unverified", title: "Shaman (2025 International Horror — Wrong Film)", year: 2025, lang: "English", director: "Antonio Negret", prod: "Daniel Crown", indices: [227], best: null, status: "excluded-miscategorized", siteId: null, notes: "Accidental search mismatch in 2023 folder alongside Malayalam film Shaman (#228)", sources: ["Digibricks Assets (2023 folder mismatch)"] },
  { slug: "shaman-malayalam-unverified", title: "Shaman (Malayalam)", year: 2025, lang: "Malayalam", director: "Sharon K. Vipin", prod: "Z Cloud Productions", indices: [228], best: null, status: "excluded-unverified", siteId: null, notes: "In 2023 folder (released 2025); pending direct DigiBricks credit confirmation", sources: ["Digibricks Assets (2023 folder — unverified)"] },
  { slug: "rdx", title: "RDX: Robert Dony Xavier", year: 2023, lang: "Malayalam", director: "Nahas Hidhayath", prod: "Weekend Blockbusters", indices: [229, 230, 231], best: 229, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2023)"] },
  { slug: "queen-elizabeth", title: "Queen Elizabeth", year: 2023, lang: "Malayalam", director: "M. Padmakumar", prod: "Blue Mount Productions", indices: [232, 233], best: 233, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2023)"] },
  { slug: "por-dange", title: "Por / Dange", year: 2024, lang: "Tamil / Hindi", director: "Bejoy Nambiar", prod: "T-Series & Getaway Pictures", indices: [235], best: 235, status: "existing-added-poster", siteId: "por-dange", sources: ["Brochure 2026 p.21", "Digibricks Assets (2023)"] },

  // 2024
  { slug: "secret", title: "Secret", year: 2024, lang: "Malayalam", director: "S. N. Swamy", prod: "Lakshmi Parvathy Vision", indices: [236, 248, 259], best: 236, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2024)"] },
  { slug: "thundu", title: "Thundu", year: 2024, lang: "Malayalam", director: "Riyas Shereef", prod: "Ashiq Usman Productions", indices: [237, 273], best: 237, status: "existing-added-poster", siteId: "thundu", sources: ["Brochure 2026 p.19", "Digibricks Assets (2024)"] },
  { slug: "oru-bharatha-sarkar-ulpannam", title: "Oru Bharatha Sarkar Ulpannam", year: 2024, lang: "Malayalam", director: "T. V. Renjith", prod: "Bhavani Productions", indices: [238, 239], best: 239, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2024)"] },
  { slug: "mr-and-mrs-bachelor", title: "Mr. & Mrs. Bachelor", year: 2025, lang: "Malayalam", director: "Deepu Karunakaran", prod: "Highline Pictures", indices: [240, 241, 242], best: 241, status: "verified-archive-year-corrected", siteId: null, notes: "In 2024 folder; released May 2025", sources: ["Digibricks Assets (2024)"] },
  { slug: "kondal", title: "Kondal", year: 2024, lang: "Malayalam", director: "Ajith Mampally", prod: "Weekend Blockbusters", indices: [243, 244, 245], best: 244, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2024)"] },
  { slug: "grrr", title: "Grrr..", year: 2024, lang: "Malayalam", director: "Jay K.", prod: "August Cinema", indices: [246, 247, 249], best: 247, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2024)"] },
  { slug: "ennu-swantham-punyalan", title: "Ennu Swantham Punyalan", year: 2025, lang: "Malayalam", director: "Mahesh Madhu", prod: "Truth Global Films", indices: [250, 251], best: 250, status: "verified-archive-year-corrected", siteId: null, notes: "In 2024 folder; released Jan 2025", sources: ["Digibricks Assets (2024)"] },
  { slug: "bramayugam", title: "Bramayugam", year: 2024, lang: "Malayalam", director: "Rahul Sadasivan", prod: "Night Shift Studios & YNOT Studios", indices: [252, 253, 254, 255], best: 254, status: "existing-added-poster", siteId: "bramayugam", sources: ["Brochure 2026 p.17", "Times of India / MSIdb", "Digibricks Assets (2024)"] },
  { slug: "bougainvillea", title: "Bougainvillea", year: 2024, lang: "Malayalam", director: "Amal Neerad", prod: "Amal Neerad Productions & Udaya Pictures", indices: [256, 257, 258], best: 258, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2024)"] },
  { slug: "anweshippin-kandethum", title: "Anweshippin Kandethum", year: 2024, lang: "Malayalam", director: "Darwin Kuriakose", prod: "Theatre of Dreams & Yoodlee Films", indices: [260, 261, 262, 263], best: 262, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.19", "Digibricks Assets (2024)"] },
  { slug: "adios-amigo", title: "Adios Amigo", year: 2024, lang: "Malayalam", director: "Nahas Nazar", prod: "Ashiq Usman Productions", indices: [264, 265, 266], best: 264, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2024)"] },
  { slug: "samadhana-pusthakam", title: "Samadhana Pusthakam", year: 2024, lang: "Malayalam", director: "Raveesh Nath", prod: "Sigma Stories", indices: [267, 268, 269], best: 268, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2024)"] },
  { slug: "raayan", title: "Raayan", year: 2024, lang: "Tamil", director: "Dhanush", prod: "Sun Pictures", indices: [270, 271, 272], best: 270, status: "existing-added-poster", siteId: "raayan", sources: ["Times of India", "Digibricks Assets (2024)"] },

  // 2025
  { slug: "identity", title: "Identity", year: 2025, lang: "Malayalam", director: "Akhil Paul & Anas Khan", prod: "Ragam Movies & Confident Group", indices: [274, 276, 277], best: 274, status: "verified-archive", siteId: null, notes: "#274 was in 2024 folder; released Jan 2025", sources: ["Digibricks Assets (2024 & 2025)"] },
  { slug: "odum-kuthira-chaadum-kuthira", title: "Odum Kuthira Chaadum Kuthira", year: 2025, lang: "Malayalam", director: "Althaf Salim", prod: "Ashiq Usman Productions", indices: [275, 286, 297], best: 275, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2025)"] },
  { slug: "dies-irae", title: "Dies Irae", year: 2025, lang: "Malayalam", director: "Rahul Sadasivan", prod: "Night Shift Studios & YNOT Studios", indices: [278, 279, 280, 281], best: 278, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2025)"] },
  { slug: "bromance", title: "Bromance", year: 2025, lang: "Malayalam", director: "Arun D. Jose", prod: "Ashiq Usman Productions", indices: [282, 283, 284, 285], best: 283, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2025)"] },
  { slug: "alappuzha-gymkhana", title: "Alappuzha Gymkhana", year: 2025, lang: "Malayalam", director: "Khalid Rahman", prod: "Plan B Motion Pictures", indices: [287, 288, 289], best: 288, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2025)"] },
  { slug: "nilavuku-en-mel-ennadi-kobam", title: "Nilavuku En Mel Ennadi Kobam", year: 2025, lang: "Tamil", director: "Dhanush", prod: "Wunderbar Films & RK Productions", indices: [290, 291, 292, 293], best: 290, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2025)"] },
  { slug: "kantara-chapter-1-unverified", title: "Kantara: Chapter 1", year: 2025, lang: "Kannada", director: "Rishab Shetty", prod: "Hombale Films", indices: [294, 295, 296], best: null, status: "excluded-unverified", siteId: null, notes: "Not listed in Brochure 2026; external press lists 28-studio pipeline under K V Sanjit without naming DigiBricks — isolate for client credit check", sources: ["Digibricks Assets (2025 folder — pending confirmation)"] },

  // 2026
  { slug: "cosmic-samson", title: "Cosmic Samson", year: 2026, lang: "Malayalam", director: "Abhijith Joseph", prod: "Weekend Blockbusters", indices: [298, 299, 300], best: 299, status: "existing-added-poster", siteId: "cosmic-samson", sources: ["Official DigiBricks Release Slate", "Digibricks Assets (2026)"] },
  { slug: "many-many-happy-returns", title: "Many Many Happy Returns", year: 2026, lang: "Malayalam", director: "Ahammed Khabeer", prod: "Martin Prakkat Films", indices: [301, 307, 308], best: 301, status: "existing-added-poster", siteId: "many-many-happy-returns", sources: ["Official DigiBricks Release Slate", "Digibricks Assets (2026)"] },
  { slug: "hail-mary", title: "Hail Mary", year: 2026, lang: "Malayalam", director: "Vishnu Revikumar", prod: "Martin Prakkat Films & Green Room Cinemas", indices: [302, 303, 304], best: 302, status: "existing-added-poster", siteId: "hail-mary", sources: ["Official DigiBricks Release Slate", "Digibricks Assets (2026)"] },
  { slug: "bachelor-party-deux", title: "Bachelor Party D'eux", year: 2026, lang: "Malayalam", director: "Amal Neerad", prod: "Amal Neerad Productions", indices: [305, 306], best: 305, status: "existing-added-poster", siteId: "bachelor-party-deux", sources: ["Official DigiBricks Release Slate", "Digibricks Assets (2026)"] },
  { slug: "anomie", title: "Anomie", year: 2026, lang: "Malayalam", director: "Riyas Marath", prod: "Bhavana Film Productions & T-Series", indices: [309, 316, 324], best: 316, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2026)"] },
  { slug: "athimanoharam", title: "Athimanoharam", year: 2026, lang: "Malayalam", director: "Tharun Moorthy", prod: "Ashiq Usman Productions", indices: [310, 311], best: 310, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.18", "Digibricks Assets (2026)"] },
  { slug: "mollywood-times", title: "Mollywood Times", year: 2026, lang: "Malayalam", director: "Abhinav Sunder Nayak", prod: "Ashiq Usman Productions", indices: [312, 317, 318, 319], best: 317, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 pp.11-12 Breakdown & p.17", "Digibricks Assets (2026)"] },
  { slug: "moonwalk", title: "Moonwalk", year: 2026, lang: "Tamil", director: "Manoj N. S.", prod: "Behindwoods Productions", indices: [313, 314, 315], best: 313, status: "verified-archive", siteId: null, sources: ["Digibricks Assets (2026)"] },
  { slug: "khalifa", title: "Khalifa", year: 2026, lang: "Malayalam", director: "Vysakh", prod: "Yoodlee Films & Jinu V. Abraham", indices: [320, 321, 322, 323], best: 323, status: "verified-brochure", siteId: null, sources: ["Brochure 2026 p.17", "Digibricks Assets (2026)"] },
];

// Verify coverage of 1..324 with zero omissions or overlaps
const covered = new Set();
for (const g of GROUPS) {
  for (const idx of g.indices) {
    if (covered.has(idx)) throw new Error("Duplicate index in GROUPS: " + idx);
    covered.add(idx);
  }
}
for (let i = 1; i <= raw.movieMeta.length; i++) {
  if (!covered.has(i)) throw new Error("Missing index in GROUPS: " + i);
}
console.log("Verified 100% coverage of all", raw.movieMeta.length, "poster files across", GROUPS.length, "entries.");

async function optimizeImage(src, dest, maxW, maxH, quality) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const origSize = fs.statSync(src).size;
  const info = await sharp(src)
    .rotate()
    .resize(maxW, maxH, { fit: "inside", withoutEnlargement: true })
    .webp({ quality })
    .toFile(dest);
  return {
    src: src.replace(/\\/g, "/"),
    dest: dest.replace(/\\/g, "/"),
    origSize,
    optSize: info.size,
    width: info.width,
    height: info.height,
  };
}

// 1. Founders portraits
const teamOptimizations = [];
teamOptimizations.push(
  await optimizeImage(
    "Digibricks Assets/founders photos/ANISH DAYANANDAN.jpg.jpeg",
    "public/images/team/anish-dayanandan.webp",
    1200,
    1500,
    85
  )
);
teamOptimizations.push(
  await optimizeImage(
    "Digibricks Assets/founders photos/SUMESH GOPAL.jpg.jpeg",
    "public/images/team/sumesh-gopal.webp",
    1200,
    1500,
    85
  )
);

// 2. Award ceremony photographs
const AWARD_SELECTIONS = [
  { index: 2, slug: "2020-love-anish-sumesh-trophies" },
  { index: 6, slug: "2020-love-anish-stage-cm" },
  { index: 15, slug: "2020-love-sumesh-stage-cm" },
  { index: 12, slug: "2020-love-anish-screen-credit" },
  { index: 13, slug: "2020-love-sumesh-screen-credit" },
  { index: 23, slug: "2020-love-team-celebration" },
  { index: 33, slug: "2022-vazhakku-anish-sumesh-trophies" },
  { index: 37, slug: "2022-vazhakku-stage-cm" },
  { index: 30, slug: "2022-vazhakku-stage-closeup" },
  { index: 32, slug: "2022-vazhakku-twin-trophies" },
];
const awardOptimizations = [];
for (const sel of AWARD_SELECTIONS) {
  const item = raw.awardMeta.find((a) => a.index === sel.index);
  if (!item) throw new Error("Missing award index " + sel.index);
  awardOptimizations.push(
    await optimizeImage(
      item.relPath,
      `public/images/awards/${sel.slug}.webp`,
      1920,
      1920,
      84
    )
  );
}

// 3. Movie posters + CSV reconciliation
const movieOptimizations = [];
const shaCounts = new Map();
for (const m of raw.movieMeta) {
  shaCounts.set(m.sha256, (shaCounts.get(m.sha256) || 0) + 1);
}

const csvRows = [
  [
    "Index",
    "Original Filename",
    "Source Directory",
    "Identified Movie Title",
    "Verified Release Year",
    "Language",
    "Existing Website Status",
    "Duplicate Status",
    "Optimized Poster Path",
    "Verification Status",
    "Research Sources",
    "Final Integration Status",
  ].join(","),
];

function csvEsc(v) {
  const s = String(v ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

const byMetaIndex = new Map(raw.movieMeta.map((m) => [m.index, m]));

for (const g of GROUPS) {
  let optimizedPublicPath = "";
  if (g.best !== null) {
    const bestMeta = byMetaIndex.get(g.best);
    const dest = `public/images/movies/${g.year}/${g.slug}.webp`;
    const res = await optimizeImage(bestMeta.relPath, dest, 1000, 1500, 85);
    movieOptimizations.push({ ...res, slug: g.slug, title: g.title, year: g.year });
    optimizedPublicPath = "/" + dest.replace(/^public\//, "");
  }

  for (const idx of g.indices) {
    const m = byMetaIndex.get(idx);
    const isExactDup = shaCounts.get(m.sha256) > 1;
    const isSelected = g.best === idx;
    let dupStatus = "Unique";
    if (isExactDup && !isSelected) dupStatus = "Exact SHA-256 Duplicate";
    else if (!isSelected && g.best !== null) dupStatus = "Poster Variation (Alternate Retained in Source)";

    let existingStatus = "New Addition";
    if (g.status.startsWith("existing-")) existingStatus = "Existing Entry (Upgraded Poster)";
    else if (g.status.startsWith("verified-site")) existingStatus = "Listed in Historical Text Archive (Promoted to Full Entry)";
    else if (g.status.startsWith("excluded-")) existingStatus = "Excluded / Review Queue";

    let finalIntegration = "Included in PROJECTS";
    if (g.status.startsWith("excluded-")) {
      finalIntegration = "Isolated in _reports/unverified-content.md";
    } else if (!isSelected) {
      finalIntegration = `Superseded by Best Poster (#${g.best})`;
    }

    csvRows.push(
      [
        idx,
        path.basename(m.relPath),
        path.dirname(m.relPath).replace("Digibricks Assets/movie data base (posters year wise)/", ""),
        g.title,
        g.year,
        g.lang,
        existingStatus,
        dupStatus,
        isSelected && optimizedPublicPath ? optimizedPublicPath : "",
        g.status,
        g.sources.join(" | "),
        finalIntegration,
      ]
        .map(csvEsc)
        .join(",")
    );
  }
}

fs.writeFileSync("_reports/movie-reconciliation.csv", csvRows.join("\n"));

// 4. Write optimization stats JSON for report + final answer
const stats = {
  teamOptimizations,
  awardOptimizations,
  movieOptimizations,
  summary: {
    teamCount: teamOptimizations.length,
    awardCount: awardOptimizations.length,
    movieSelectedCount: movieOptimizations.length,
    totalSrcBytes:
      teamOptimizations.reduce((s, x) => s + x.origSize, 0) +
      awardOptimizations.reduce((s, x) => s + x.origSize, 0) +
      movieOptimizations.reduce((s, x) => s + x.origSize, 0),
    totalOptBytes:
      teamOptimizations.reduce((s, x) => s + x.optSize, 0) +
      awardOptimizations.reduce((s, x) => s + x.optSize, 0) +
      movieOptimizations.reduce((s, x) => s + x.optSize, 0),
  },
};
fs.writeFileSync("_reports/optimization-stats.json", JSON.stringify(stats, null, 2));
console.log("Optimization complete:", JSON.stringify(stats.summary, null, 2));
