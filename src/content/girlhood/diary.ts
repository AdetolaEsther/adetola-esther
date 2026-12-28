import { images } from "@/content/images";
import { Book, Track, Watch } from "@/types/content";

export const diary = {
  issue: "personal culture diary · issue 03",
  intro: "A digital scrapbook for books, cinema, music on repeat, cooking, morning runs, 35mm photo dumps, plans in the making, and getting dressed for no particular reason.",
  motto: "“curated, nostalgic & slightly unedited”",
  featured: {
    image: "../girlhood.jpg",
    alt: "Silk ribbon, 35mm film strip, and pearl editorial still life",
    caption: "a little romance, a little nostalgia & My Soft Spot for Old-School Romance",
    // title: "Pretty Woman",
    // body: "My all-time favourite. I don't think I'll ever get tired of Pretty Woman. There's something about the romance, the fashion, the nostalgia and the sheer escapism of it all. A little pop-culture comfort that never gets old.",
    title: "Currently Down the Reality TV Rabbit Hole",
    body: "I accidentally fell into the Bravoverse during one of the toughest periods of my life last year. What started as a little comfort and distraction quickly became a full-blown obsession. From New York to Potomac to Salt Lake City to Beverly Hills to Atlanta and now about to start New Jersey, there's always another reunion, another argument and another episode waiting. These days, it's not just comfort television anymore. I'm genuinely here for the entertainment.",

  },

  currentlyInto: [
    {
      label: "Sipping",
      text: "Black coffee, Teas, Sosa and Cielo's finely carbonated drinks (a Justrite discovery I'm still trying to find elsewhere)",
      accent: "border-dusty-pink",
      tone: "text-burgundy",
    },
    {
      label: "Listening",
      text: "Obongjayar, Sewa, SZA, Tems and KAMAUU on repeat.",
      accent: "border-antique-gold",
      tone: "text-burgundy",
    },
    {
      label: "Always Rewatching",
      text: "Friends, The Office, Modern Family, Abbott Elementary, Sex and the City, Gossip Girl and The Vampire Diaries.",
      accent: "border-burgundy",
      tone: "text-deep-plum",
    },
  ],
  kitchen: {
    title: "In the Kitchen",
    body: "A little collection of things I've made, things I've experimented with and things I'm still trying to get just right. From homemade bakes to comfort food, there's almost always something happening in my kitchen.",
    gallery: [
      {
        name: "Apple Pie",
        image: "/apple-pie.png",
        caption: "A little homemade sweetness.",
        type: "image",
      },
      {
        name: "Banana Bread",
        image: "/banana-bread.jpg",
        caption: "One of my kitchen experiments.",
        type: "image",
      },
      {
        name: "Banana Bread",
        image: "/banana-bread1.jpg",
        caption: "Another look at the banana bread.",
        type: "image",
      },
      {
        name: "Banana Bread",
        image: "/banana-bread3.jpg",
        caption: "The finished bake.",
        type: "image",
      },
      {
        name: "Cinnamon-Spiced Carrot Muffins",
        image: "/carrot-muffin.jpg",
        caption: "Inspired by Pie Express. Homemade, but not quite the same.",
        type: "image",
      },
      {
        name: "Carrot Muffins",
        image: "/carrot-muffin2.jpg",
        caption: "A closer look at the latest obsession.",
        type: "image",
      },
      {
        name: "Coconut Cookies",
        image: "/coconut-cookies.MP4",
        caption: "A little something from the oven.",
        type: "video",
      },
      {
        name: "Graduation Cake",
        image: "/grad-cake.mov",
        caption: "A cake-making moment.",
        type: "video",
      },
      {
        name: "Loaded Fries",
        image: "/loaded-fries.MP4",
        caption: "Comfort food, always.",
        type: "video",
      },
      {
        name: "Homemade Meals",
        image: "/meals1.png",
        caption: "Everyday kitchen moments.",
        type: "image",
      },
      {
        name: "Homemade Meals",
        image: "/meals2.png",
        caption: "Something good on the plate.",
        type: "image",
      },
      {
        name: "Homemade Meals",
        image: "/meals3.JPG",
        caption: "A little food diary entry.",
        type: "image",
      },
      {
        name: "Homemade Meals",
        image: "/meals3.png",
        caption: "Another kitchen creation.",
        type: "image",
      },
      {
        name: "Homemade Meals",
        image: "/meals4.JPG",
        caption: "Made with love, naturally.",
        type: "image",
      },
    ],
  },
  running: {
    title: "Running & Morning Miles", image: images.sneakers, alt: "Running shoes and canvas tote on a morning track",
    body: "Chasing slow 5Ks before the Lagos heat settles in, stretching on the living room rug, and discovering quiet neighborhood coffee stops afterwards.",
    goal: "Current Goal: 10K", note: "no pace pressure",
  },
  style: {
    title: "Linen, Silk & Gold Hoops", image: images.flatlay, alt: "Cream linen shirt, dusty pink silk scarf, and gold hoops flatlay",
    body: "Personal uniform notes: breathable cream linen, vintage tortoiseshell frames, a knotted dusty-pink scarf, and pieces that move easily from desk to dinner.",
    note: "personal archive — not a shop",
  },
  // Placeholders: swap in your real plans. Keep each "when" different.
  plans: {
    title: "Plans in the Making",
    items: [
      { when: "Soon", text: "[Something you're doing this month]" },
      { when: "This year", text: "[A goal for the year]" },
      { when: "Someday", text: "[A dream you're holding onto]" },
    ],
  },
};

export const photos = [
  { src: images.cafe, alt: "Iced matcha, pastry, paperback book, and film camera on a cafe table", caption: "Saturday café pages & matcha", tag: "Lagos" },
  { src: images.promenade, alt: "Coastal palms and sunset promenade in dusty pink light", caption: "golden hour by the water", tag: "6:15 PM" },
  { src: images.sneakers, alt: "Running sneakers and canvas tote on a morning path", caption: "post-5K morning light" },
];

export const extraPhotos = [
  { src: images.flatlay, alt: "Cream linen shirt, silk scarf, and gold hoops flatlay", caption: "packing light for a weekend away" },
  // { src: images.doorKitchen, alt: "Golden cardamom pastry on stoneware plate", caption: "fresh out of the oven before friends arrived" },
];

export const books: Book[] = [
  {
    title: "Something Wonderful",
    author: "Judith McNaught",
    genre: "Historical Romance",
    status: "Favourite",
    note: "I first read this in secondary school, back when I had a physical copy. I've since reread the digital version twice, and somehow, it never loses its magic. The way the characters fall in love, the romance, the storytelling... it was indeed something wonderful. This book has stayed with me for years.",
  },
  {
    title: "Are You Afraid of the Dark?",
    author: "Sidney Sheldon",
    genre: "Thriller",
    status: "Favourite",
    note: "My first Sidney Sheldon book, and the reason I went down the rabbit hole. I remember sitting in the corner of my room, genuinely scared for the women, holding my breath as I turned each page. His storytelling made everything feel so real. I could picture the yellow walls, the hotel room, the bodies, the panic. It felt like I was right there in every scene. Naturally, I went back and started reading everything else he'd written.",
  },
  {
    title: "The Day We Met",
    author: "Roxie Cooper",
    genre: "Contemporary Romance",
    status: "Favourite",
    note: "Another romance I would desperately love to see adapted into a movie. I'm already imagining Blake Lively as the lead. I love the idea of two people who seem destined for each other but keep missing their moment, meeting at the wrong times and living separate lives with other people. And then, somehow, they find their way back to each other. It's such a simple but fascinating take on love. A very interesting read, and one that left me thinking about all the different ways love can happen.",
  },
  {
    title: "My Sister, the Serial Killer",
    author: "Oyinkan Braithwaite",
    genre: "Dark Humour / Thriller",
    status: "Favourite",
    note: "Such an interesting read that it actually inspired me to want to write my own horror thriller. I loved the storytelling, the characters and the entire premise. There's something about the way Oyinkan Braithwaite tells this story that completely drew me in. It made me want to explore that kind of storytelling myself.",
  },
  {
    title: "The Stars Shine Down",
    author: "Sidney Sheldon",
    genre: "Thriller",
    status: "Favourite",
    note: "I loved the main character's determination and her refusal to let everything she'd been through define or defeat her. But what really got me, once again, was Sidney Sheldon's storytelling. The way he described her experiences made me feel like I was travelling alongside her, experiencing the highs, the lows and everything in between. I think that's a big part of why this book stayed with me.",
  },
  {
    title: "Tell Me Your Dreams",
    author: "Sidney Sheldon",
    genre: "Psychological Thriller",
    status: "Favourite",
    note: "I read this back in university, and I remember being completely fascinated by the idea of having multiple personalities. In fact, I was so immersed in the book that I became convinced I might have an alter ego I knew nothing about. I even remember having a conversation about it with my boyfriend at the time, who probably thought I'd lost it. This book introduced me to an entirely new world, expanded my imagination and sent me down another Sidney Sheldon rabbit hole.",
  },
  {
    title: "The Sun Sets in Singapore",
    author: "Kehinde Fadipe",
    genre: "Contemporary Fiction",
    status: "Favourite",
    note: "I loved this book for its storytelling and the way it brought Singapore to life. I've never been to Singapore, but reading this made me feel like I had been transported there. Beyond the setting, I especially loved the story of friendship, girlhood and the beautiful, complicated relationships between women. That's what stayed with me.",
  },
  {
    title: "The Graces",
    author: "Laure Eve",
    genre: "YA Gothic Fiction",
    status: "Finished",
    note: "I had been looking for a good YA Gothic novel for a while, and this was it. I love everything about this book, and that twist at the end was something I never saw coming.",
  },
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    genre: "Fiction",
    status: "Reading",
    note: "Reading this right now. I love how it treats building software and worlds together as an act of friendship.",
  },
  {
    title: "Only Big Bumbum Matters",
    author: "Damilola Kuku",
    genre: "Fiction",
    status: "Reading",
    note: "Currently making my way through this one. Apparently, it's quite a popular read, and I'm looking forward to seeing what all the conversation is about.",
  },
];

export const watchlist: Watch[] = [
  // FILMS
  {
    title: "Verity",
    fullTitle: "Verity (2026)",
    byline: "Michael Showalter · Psychological Thriller",
    type: "Film",
    rating: "9 / 10",
    note: " As if I wasn't already obsessed with Anne Hathaway before watching this movie, it definitely made me appreciate her acting a whole lot more. Absolutely nothing to improve my feelings about Dakota Johnson, though. I love the cinematography, the locations and everything that was captured. Excellent storytelling. I really enjoyed this one. The costume design was another thing I particularly appreciated.",
  },
  {
    title: "Is God Is",
    fullTitle: "Is God Is (2026)",
    byline: "Aleshea Harris · Drama / Thriller",
    type: "Film",
    rating: "8 / 10",
    note: "I honestly didn't want to watch this when my friend suggested it, but I'm so glad I eventually did. The acting, the twist and the storytelling were incredible. Such a unique film. I'm glad I gave it a chance.",
  },
  {
    title: "Avengers: Doomsday",
    fullTitle: "Avengers: Doomsday (2026)",
    byline: "Marvel Studios · Superhero",
    type: "Film",
    rating: "Not rated",
    note: "Watched it. Moving on.",
  },

  // SERIES
  {
    title: "Severance",
    fullTitle: "Severance · Apple TV+",
    byline: "Dan Erickson · Sci-Fi Thriller",
    type: "Series",
    rating: "10 / 10",
    note: "My first Apple TV+ show. Brilliant storytelling, unsettling twists and a concept that keeps you thinking. One of those shows that stays with you long after.",
  },
  {
    title: "Nocturne",
    fullTitle: "Nocturne (2026) · Apple TV+",
    byline: "Crime · Thriller",
    type: "Series",
    rating: "9 / 10",
    note: "Severance and Pluribus introduced me to Apple TV+, but Nocturne might have just sealed the deal. Having to wait a whole week for new episodes was an experience in itself. The anxiety was crazy! I love the twists, the storytelling and the actors. Saga and Jurek are particular favourites. There were moments I genuinely wanted to get into the screen and slap Cal. And am I the only one who still doesn't understand the truth Jurek kept insisting Jonah should tell? Someone, please help! I really hope we get another season.",
  },
  {
    title: "Not Suitable for Work",
    fullTitle: "Not Suitable for Work · Hulu",
    byline: "Mindy Kaling · Comedy",
    type: "Series",
    rating: "8 / 10",
    note: "A series that gave me the Friends feeling. I was enjoying the show and then, sadly, it got cancelled. Still disappointed about that one.",
  },
  {
    title: "The Day of the Jackal",
    fullTitle: "The Day of the Jackal (2024)",
    byline: "Ronan Bennett · Thriller",
    type: "Series",
    rating: "9 / 10",
    note: "A friend recommended this to me, and honestly, I have to thank them for it. I remember binge watching the entire thing in a day because I just couldn't wait to find out what happened next. Now that Season 2 is coming, I'm genuinely excited. Can't wait!",
  },
  {
    title: "The Body",
    fullTitle: "The Body (2026) · Netflix",
    byline: "Quinn Shephard · Drama",
    type: "Series",
    rating: "8 / 10",
    note: "I came across this one on Twitter, and I'm grateful I watched it. Honestly, I don't even know what to say. This was an insane watch.",
  },
  {
    title: "From",
    fullTitle: "From · MGM+",
    byline: "John Griffin · Horror / Mystery",
    type: "Series",
    rating: "9 / 10",
    note: "I particularly don't like horror, and I must confess there were some nights I genuinely couldn't sleep after watching this series. But did that stop me? Absolutely not. I just had to know how it would all end. Excited for the new season!",
  },
  {
    title: "The Rookie",
    fullTitle: "The Rookie · ABC",
    byline: "Alexi Hawley · Crime / Police Drama",
    type: "Series",
    rating: "9 / 10",
    note: "I love the characters, their personalities, the chaos and the dynamics between them. Such a feel good show.",
  },
  {
    title: "St. Denis Medical",
    fullTitle: "St. Denis Medical · NBC",
    byline: "Justin Spitzer · Medical Comedy",
    type: "Series",
    rating: "8 / 10",
    note: "It's so rare to find genuinely good sitcoms these days, so this is another one I'm happy to have found. Funny, chaotic and such an enjoyable watch. Love it.",
  },
  {
    title: "Pluribus",
    fullTitle: "Pluribus · Apple TV+",
    byline: "Vince Gilligan · Sci-Fi Drama",
    type: "Series",
    rating: "9 / 10",
    note: "This one really had me thinking long after I finished watching. Imagine waking up in a world where humanity is connected through a single collective mind. A part of me honestly feels like our world might be better that way. No killing, stealing, scamming, robbing, wickedness, heartbreak or people deliberately making life miserable for others. At least everyone seemed to be getting things done! But seriously, what would it feel like if our world suddenly became that way? I spent a good part of the night thinking about it.",
  },
  {
    title: "The Pitt",
    fullTitle: "The Pitt · Season 2",
    byline: "R. Scott Gemmill · Medical Drama",
    type: "Series",
    rating: "9 / 10",
    note: "I'm still making my way through Season 2, but I absolutely love the chaos. I grew up in a hospital and spent most of my life around one, so watching those scenes feels oddly familiar. There's something about the atmosphere and the everyday madness that really resonates with me. Love, love, love this show.",
  },
  {
    title: "The White Lotus",
    fullTitle: "The White Lotus · HBO",
    byline: "Mike White · Comedy / Drama",
    type: "Series",
    rating: "9 / 10",
    note: "This is another series that has had me obsessed over the years. I love everything about it: the luxury, the travel, the beautiful locations, the hotels and, of course, the drama. There's just something about watching rich people go on vacation and have their lives unravel. I love, love, love it especially knowing someone dies at the end.",
  },
  {
    title: "Oasis",
    fullTitle: "Oasis (2026) · Netflix",
    byline: "Drama · Mystery",
    type: "Series",
    rating: "8 / 10",
    note: "This one reminds me so much of Elite, and I'm already loving it. It brings back that feeling of getting completely invested in all the drama, secrets and complicated relationships. I really hope it doesn't get cancelled. Please, let this one have a proper run!",
  },
];


export const music: Track[] = [
  {
    label: "Album · 01",
    title: "SOS",
    byline: "SZA",
    fullTitle: "SOS — SZA",
    note: "An album I'm keeping in rotation.",
    embedUrl: "https://open.spotify.com/embed/album/07w0rG5TETcyihsEIZR3qG",
    spotifyUrl: "https://open.spotify.com/album/07w0rG5TETcyihsEIZR3qG",
  },
  {
    label: "Playlist · 02",
    title: "Chicken soup",
    byline: "Personal Playlist",
    fullTitle: "Chicken soup",
    note: "A personal collection of songs.",
    embedUrl: "https://open.spotify.com/embed/playlist/6P5ld2QbhSEhONJVcTvand",
    spotifyUrl: "https://open.spotify.com/playlist/6P5ld2QbhSEhONJVcTvand",
  },
  {
    label: "Playlist · 03",
    title: "What's better than chicken soup on a rainy day?",
    byline: "Personal Playlist",
    fullTitle: "What's better than chicken soup on a rainy day?",
    note: "A playlist for rainy days and the little comforts that come with them.",
    embedUrl: "https://open.spotify.com/embed/playlist/4kkKuJVYoGQVbvsZKNisIi",
    spotifyUrl: "https://open.spotify.com/playlist/4kkKuJVYoGQVbvsZKNisIi",
  },
];
