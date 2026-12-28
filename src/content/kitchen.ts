import { images } from "@/content/images";
import type { FoodCategory, FoodEntry } from "@/types/content";

/** SAMPLE entries and recipes from the Stitch design. Recipes are untested placeholders. */
export const foodFilters: { value: FoodCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "nigerian", label: "Nigerian & Rice" },
  { value: "brunch", label: "Breakfast & Brunch" },
  { value: "bakes", label: "Bakes & Desserts" },
  { value: "experiments", label: "Late Night & Experiments" },
];

export const foodEntries: FoodEntry[] = [
  {
    "id": "jollof",
    "category": "nigerian",
    "title": "Smoky Party Jollof & Dodo",
    "height": "h-96",
    "cardText": "“This one deserves a permanent place in my rotation.”",
    "handwritten": true,
    "date": "Sunday Dinner · Lagos",
    "note": "The secret is letting the tomato-pepper base reduce until it practically jams before the stock and washed parboiled rice ever touch the pot.",
    "annotation": "“This one deserves a permanent place in my rotation.”",
    "recipe": {
      "time": "1 hr 20 mins",
      "ingredients": [
        "3 cups long-grain parboiled rice, rinsed",
        "6 plum tomatoes + 3 tatashe + 2 scotch bonnets, blended",
        "2 red onions (1 blended, 1 sliced)",
        "2 tbsp tomato paste + 1 tsp thyme + 1 tsp curry",
        "2½ cups rich chicken stock + 2 bay leaves",
        "2 ripe plantains, sliced & fried"
      ],
      "steps": [
        "Fry sliced onions and tomato paste in neutral oil for 5 minutes until dark red.",
        "Pour in blended pepper mix and reduce on medium heat for 25 minutes until thick.",
        "Stir in spices, bay leaves, and chicken stock, then fold in rinsed rice.",
        "Cover tightly with foil and a lid; steam on low heat for 30 minutes until smoky at the base."
      ],
      "tip": "Tip: Resist stirring halfway through—let the bottom catch just enough for that firewood aroma."
    },
    "image": {
      "src": images.dish1,
      "alt": "Smoky Nigerian party jollof rice with fried plantain and roasted spiced chicken"
    }
  },
  {
    "id": "french-toast",
    "category": "brunch",
    "title": "Brioche French Toast & Figs",
    "height": "h-64",
    "cardText": "Slow Sunday brunch with whipped mascarpone and wildflower honey.",
    "date": "Weekend Brunch",
    "note": "Thick slices of day-old brioche soaked in vanilla-cardamom custard and seared in browned butter until the edges crisp.",
    "annotation": "“Slow Sunday morning before anyone else was awake.”",
    "recipe": {
      "time": "20 mins",
      "ingredients": [
        "4 thick slices day-old brioche",
        "2 eggs + ½ cup whole milk + 1 tsp vanilla",
        "Pinch of ground cardamom & sea salt",
        "2 tbsp unsalted butter for searing",
        "Whipped mascarpone, fresh figs & honey"
      ],
      "steps": [
        "Whisk eggs, milk, vanilla, cardamom, and salt in a shallow dish.",
        "Dip each brioche slice for 15 seconds per side so it stays custardy inside.",
        "Sear in foaming butter over medium-low heat for 3 minutes per side until golden.",
        "Top with mascarpone, quartered figs, and warm honey."
      ],
      "tip": "Tip: Slightly stale brioche holds its shape without turning soggy."
    },
    "image": {
      "src": images.dish2,
      "alt": "Brioche French toast with whipped mascarpone, fresh figs, and honey"
    }
  },
  {
    "id": "small-chops",
    "category": "nigerian",
    "title": "Puff-Puff & Spiced Meat Pies",
    "height": "h-72",
    "cardText": "“First attempt. Definitely not the last.”",
    "handwritten": true,
    "tag": "Small chops",
    "date": "Friends Over · Saturday",
    "note": "Made a double batch for friends coming over—warm nutmeg puff-puff disappeared before I could even plate the second round.",
    "annotation": "“First attempt. Definitely not the last.”",
    "image": {
      "src": images.dish3,
      "alt": "Nigerian puff-puff and baked meat pies on stoneware platter"
    }
  },
  {
    "id": "midnight-pasta",
    "category": "experiments",
    "title": "1 A.M. Chili Garlic Butter Pasta",
    "height": "h-96",
    "cardText": "“Made this at 1 a.m. because apparently I have no home training.”",
    "handwritten": true,
    "accent": true,
    "annotation": "“Made this at 1 a.m. because apparently I have no home training.”",
    "image": {
      "src": images.dish4,
      "alt": "Glossy chili garlic butter pasta in a shallow ceramic bowl"
    }
  },
  {
    "id": "cardamom-buns",
    "category": "bakes",
    "title": "Brown-Butter Cardamom Buns",
    "height": "h-64",
    "cardText": "“I really outdid myself here.”",
    "handwritten": true,
    "date": "Saturday Morning Bake",
    "note": "Freshly mortar-crushed green cardamom seeds folded into laminated brioche dough with brown butter and dark demerara sugar.",
    "annotation": "“I really outdid myself here.”",
    "recipe": {
      "time": "2 hrs (incl. rise)",
      "ingredients": [
        "3½ cups bread flour + ¼ cup sugar + 7g instant yeast",
        "1 cup warm milk + 1 egg",
        "90g browned butter, cooled",
        "2 tsp freshly crushed cardamom seeds + ½ cup brown sugar"
      ],
      "steps": [
        "Knead flour, sugar, yeast, milk, egg, and half the butter into a smooth dough; proof 1 hour.",
        "Roll into a rectangle, spread remaining brown butter, brown sugar, and cardamom.",
        "Fold, slice into strips, twist into knots, and proof 30 minutes.",
        "Bake at 190°C for 16–18 minutes until deeply golden."
      ],
      "tip": "Tip: Brush with simple syrup straight out of the oven for a bakery sheen."
    },
    "image": {
      "src": "../cooking.jpg",
      "alt": "Golden cardamom morning pastry on stoneware plate"
    }
  },
  {
    "id": "suya-bowl",
    "category": "nigerian",
    "title": "Suya Prawn Coconut Rice Bowl",
    "height": "h-80",
    "cardText": "“A little experiment that turned out better than expected.”",
    "handwritten": true,
    "tag": "Weekday",
    "date": "Wednesday Night",
    "note": "Toasted yaji spice rubbed onto king prawns, seared for two minutes, and served over fragrant coconut jasmine rice.",
    "annotation": "“A little experiment that turned out better than expected.”",
    "image": {
      "src": images.dish6,
      "alt": "Coconut rice bowl with suya-spiced prawns, avocado, and pickled onions"
    }
  },
  {
    "id": "pistachio-loaf",
    "category": "bakes",
    "title": "Pistachio & Rosewater Loaf",
    "height": "h-60",
    "cardText": "Crumbly, fragrant, and gone before Monday morning.",
    "date": "Rainy Afternoon Bake",
    "note": "Finely ground roasted pistachios keep the crumb impossibly tender, finished with a whisper of rosewater in the glaze.",
    "annotation": "“Gone before Monday morning.”",
    "recipe": {
      "time": "55 mins",
      "ingredients": [
        "1 cup roasted pistachios, finely ground",
        "1 cup all-purpose flour + 1½ tsp baking powder",
        "3 eggs + ¾ cup sugar + ½ cup olive oil",
        "½ cup Greek yogurt + ½ tsp rosewater"
      ],
      "steps": [
        "Whisk eggs and sugar until pale, then stream in olive oil and yogurt.",
        "Fold in ground pistachios, flour, baking powder, and rosewater.",
        "Bake in a lined loaf tin at 175°C for 42 minutes until a skewer comes out clean."
      ],
      "tip": "Tip: Less is more with rosewater—half a teaspoon is plenty."
    },
    "image": {
      "src": images.dish7,
      "alt": "Slice of pistachio and cardamom loaf cake with cream glaze"
    }
  },
  {
    "id": "chocolate-tart",
    "category": "bakes",
    "title": "Dark Chocolate Sea Salt Tart",
    "height": "h-72",
    "cardText": "“Rich enough to silence the entire dinner table.”",
    "handwritten": true,
    "tag": "Dessert",
    "date": "Dinner Party Dessert",
    "note": "70% dark chocolate ganache poured into a crisp cocoa shortcrust shell and finished with flaky sea salt.",
    "annotation": "“Rich enough to silence the entire dinner table.”",
    "image": {
      "src": images.dish8,
      "alt": "Dark chocolate and sea salt ganache tart on cream stoneware"
    }
  },
];
