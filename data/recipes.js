const recipes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    description: "A rich and creamy North Indian curry made with paneer, tomatoes, cashews, and aromatic spices.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🧀",
    ingredients: [
      "paneer", "tomatoes", "onions"
    ],
    spices: ["garam masala", "turmeric", "kashmiri red chili powder", "dried fenugreek leaves", "salt", "cashews", "ginger", "garlic", "butter", "heavy cream", "oil"],
    steps: [
      "Soak cashews in warm water for 15 minutes, then blend with chopped tomatoes into a smooth puree.",
      "Heat oil and butter in a pan. Sauté finely chopped onions until golden brown.",
      "Add ginger-garlic paste and sauté for a minute until the raw smell goes away.",
      "Pour in the tomato-cashew puree. Add turmeric, chili powder, and salt. Cook until oil starts to separate.",
      "Add water to adjust consistency and bring to a simmer. Add garam masala and crushed dried fenugreek leaves.",
      "Gently stir in paneer cubes and cook for 2–3 minutes.",
      "Finish with heavy cream and fresh coriander leaves. Serve hot with naan or paratha."
    ],
    tags: ["vegetarian", "Indian", "creamy", "classic"]
  },
  {
    id: 2,
    name: "Lentil Tempering (Dal Tadka)",
    description: "Comforting yellow lentils tempered with clarified butter (ghee), cumin, garlic, and red chilies.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    difficulty: "Easy",
    image: "🥣",
    ingredients: [
      "yellow lentils", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "mustard seeds", "turmeric", "asafoetida", "dry red chilies", "coriander leaves", "salt", "garlic", "ginger", "green chilies", "clarified butter"],
    steps: [
      "Pressure cook yellow lentils with turmeric, salt, and water until soft and mushy.",
      "Heat clarified butter in a pan. Add mustard seeds, cumin seeds, and a pinch of asafoetida. Let them crackle.",
      "Add chopped onions, ginger, and garlic. Sauté until onions turn translucent.",
      "Add chopped tomatoes and green chilies. Cook until tomatoes soften.",
      "Pour the cooked lentils into the pan. Mix well and adjust consistency with water. Simmer for 5 minutes.",
      "For the second tempering (optional): Heat clarified butter, add dry red chilies and a bit of red chili powder, and pour over the lentils.",
      "Garnish with fresh coriander and serve with steamed basmati rice."
    ],
    tags: ["vegetarian", "Indian", "protein-rich", "comfort food"]
  },
  {
    id: 3,
    name: "Potato Cauliflower Masala",
    description: "A classic dry Indian side dish made with potatoes, cauliflower, and a blend of spices.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    difficulty: "Easy",
    image: "🥔",
    ingredients: [
      "potatoes", "cauliflower", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "turmeric", "coriander powder", "garam masala", "dried mango powder", "salt", "ginger", "garlic", "oil"],
    steps: [
      "Cut cauliflower into florets and potatoes into cubes. Parboil or fry them slightly until 70% cooked.",
      "Heat oil in a pan. Add cumin seeds and let them sizzle.",
      "Add chopped onions and sauté until light brown. Add ginger-garlic paste and sauté.",
      "Add chopped tomatoes and cook until they turn mushy.",
      "Add all the dry spices: turmeric, coriander powder, garam masala, and dried mango powder. Mix well.",
      "Add the potatoes and cauliflower. Toss gently to coat with spices.",
      "Cover and cook on low heat for 8–10 minutes until vegetables are tender.",
      "Garnish with coriander and serve with hot rotis."
    ],
    tags: ["vegetarian", "Indian", "vegan", "dry-curry"]
  },
  {
    id: 4,
    name: "Vegetable Biryani",
    description: "Fragrant basmati rice cooked with mixed vegetables, herbs, and aromatic steamed spices.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "30 mins",
    cookTime: "40 mins",
    servings: 4,
    difficulty: "Hard",
    image: "🍚",
    ingredients: [
      "basmati rice", "carrots", "beans", "peas", "potatoes", "onions"
    ],
    spices: ["biryani masala", "saffron", "mint leaves", "coriander leaves", "whole spices", "salt", "yogurt", "milk", "clarified butter", "ginger-garlic paste"],
    steps: [
      "Wash and soak basmati rice for 30 minutes. Cook rice with whole spices until 70% done. Drain.",
      "Marinate chopped vegetables in yogurt, biryani masala, ginger-garlic paste, and salt for 20 minutes.",
      "Heat clarified butter in a heavy-bottomed pot. Fry sliced onions until crisp and brown. Set aside.",
      "In the same pot, cook the marinated vegetables until they are half-cooked.",
      "Layer the partially cooked rice over the vegetables. Sprinkle mint, coriander, fried onions, and saffron milk.",
      "Seal the pot with a tight lid or dough. Cook on very low heat (dum) for 20 minutes.",
      "Gently fluff the rice and serve hot with yogurt dip (raita)."
    ],
    tags: ["vegetarian", "Indian", "festive", "one-pot"]
  },
  {
    id: 5,
    name: "Chickpea Masala",
    description: "Zesty and flavorful chickpea curry cooked in a spicy onion-tomato gravy.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "10 mins",
    cookTime: "30 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🍲",
    ingredients: [
      "chickpeas", "onions", "tomatoes"
    ],
    spices: ["chickpea masala", "cumin seeds", "dried mango powder", "coriander leaves", "salt", "ginger", "garlic", "green chilies", "tea bags", "oil"],
    steps: [
      "Soak chickpeas overnight. Pressure cook with salt and a tea bag (for dark color) until tender.",
      "Heat oil in a pan. Add cumin seeds. Sauté chopped onions until deep brown.",
      "Add ginger-garlic paste and chopped green chilies.",
      "Add tomato puree and cook until oil separates from the masala.",
      "Stir in chickpea masala, dried mango powder, and salt. Add the cooked chickpeas.",
      "Add some of the chickpea cooking water to adjust the gravy. Simmer for 15 minutes, mashing some chickpeas for thickness.",
      "Garnish with ginger juliennes and coriander. Serve with fried bread (bhatura) or rice."
    ],
    tags: ["vegetarian", "Indian", "vegan", "protein-rich"]
  },
  {
    id: 6,
    name: "Spinach Paneer Curry (Palak Paneer)",
    description: "Classic North Indian dish consisting of paneer in a thick paste made from pureed spinach.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "20 mins",
    cookTime: "20 mins",
    servings: 3,
    difficulty: "Medium",
    image: "🥬",
    ingredients: [
      "spinach", "paneer", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "garam masala", "salt", "garlic", "ginger", "green chilies", "fresh cream", "butter"],
    steps: [
      "Blanch spinach leaves in boiling water for 2 minutes, then plunge into ice water to retain green color. Blend into a smooth puree.",
      "Heat butter/oil. Sauté cumin seeds and plenty of finely chopped garlic until golden.",
      "Add chopped onions and sauté until translucent. Add ginger-garlic paste and green chilies.",
      "Add chopped tomatoes and cook until soft. Pour in the spinach puree.",
      "Add salt and garam masala. Cook for 5 minutes on low heat.",
      "Add paneer cubes. Stir gently. Add a splash of cream for richness.",
      "Serve hot with garlic naan."
    ],
    tags: ["vegetarian", "Indian", "healthy", "spinach"]
  },
  {
    id: 7,
    name: "Crispy Rice Crepes (Masala Dosa)",
    description: "Crispy rice crepes filled with a spicy potato mash, served with coconut chutney and lentil soup (sambar).",
    category: "Indian",
    type: "vegetarian",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: 2,
    difficulty: "Hard",
    image: "🌯",
    ingredients: [
      "rice batter", "potatoes", "onions"
    ],
    spices: ["mustard seeds", "black lentils", "curry leaves", "turmeric", "salt", "green chilies", "ginger", "oil", "clarified butter"],
    steps: [
      "Prepare potato filling: Sauté mustard seeds, black lentils, curry leaves, and green chilies in oil.",
      "Add sliced onions and ginger. Sauté until onions are soft. Add turmeric and salt.",
      "Add boiled and mashed potatoes. Mix well and cook for 5 minutes. Set aside.",
      "Heat a non-stick flat pan. Pour a ladle of batter and spread thinly in a circular motion.",
      "Drizzle oil/clarified butter around the edges. Cook until the bottom is golden and crispy.",
      "Place a portion of the potato filling in the center. Fold the crepe and serve hot."
    ],
    tags: ["vegetarian", "Indian", "South-Indian", "breakfast"]
  },
  {
    id: 8,
    name: "Roasted Eggplant Mash",
    description: "Smoky roasted eggplant mashed and cooked with onions, tomatoes, and spices.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 3,
    difficulty: "Medium",
    image: "🍆",
    ingredients: [
      "eggplant", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "red chili powder", "turmeric", "coriander leaves", "salt", "garlic", "green chilies", "mustard oil"],
    steps: [
      "Roast the large eggplant over an open flame until the skin is charred and the inside is soft.",
      "Cool, peel the skin, and mash the pulp thoroughly.",
      "Heat mustard oil in a pan until it smokes. Add cumin seeds and chopped garlic.",
      "Add chopped onions and sauté until brown. Add green chilies and tomatoes.",
      "Cook until tomatoes are soft. Add turmeric, red chili powder, and salt.",
      "Add the mashed eggplant and cook for 10 minutes on medium heat, stirring frequently.",
      "Garnish with lots of fresh coriander and serve with pearl millet flatbread or whole wheat bread."
    ],
    tags: ["vegetarian", "Indian", "smoky", "vegan"]
  },
  {
    id: 9,
    name: "Kidney Bean Curry",
    description: "Red kidney beans simmered in a thick, spicy tomato-based gravy.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "40 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🍛",
    ingredients: [
      "kidney beans", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "garam masala", "turmeric", "red chili powder", "salt", "ginger-garlic paste", "green chilies", "oil", "butter"],
    steps: [
      "Soak kidney beans overnight. Pressure cook with salt until soft.",
      "Heat oil and butter in a pan. Sauté cumin seeds and onions until dark brown.",
      "Add ginger-garlic paste and green chilies. Sauté for 2 minutes.",
      "Add tomato puree and spices (turmeric, chili powder). Cook until oil separates.",
      "Add cooked kidney beans along with their water. Simmer on low heat for 20 minutes to thicken the gravy.",
      "Mash a few beans with the back of a spoon to make it creamier.",
      "Finish with garam masala and coriander. Best served with steamed rice."
    ],
    tags: ["vegetarian", "Indian", "protein-rich", "classic"]
  },
  {
    id: 10,
    name: "Mashed Vegetable Medley (Pav Bhaji)",
    description: "A spicy blend of mashed vegetables in tomato gravy, served with soft buttered bread rolls.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🍞",
    ingredients: [
      "potatoes", "cauliflower", "peas", "carrots", "onions", "tomatoes", "bell peppers", "bread rolls"
    ],
    spices: ["pav bhaji masala", "red chili powder", "salt", "butter", "ginger-garlic paste", "lemon juice"],
    steps: [
      "Boil potatoes, cauliflower, peas, and carrots. Mash them into a smooth mixture.",
      "Heat a large amount of butter on a flat griddle or pan. Sauté onions and bell peppers.",
      "Add ginger-garlic paste and chopped tomatoes. Cook until mushy.",
      "Add pav bhaji masala, red chili powder, and salt. Add the mashed vegetable mix.",
      "Add water and mash everything together with a potato masher while cooking.",
      "Add more butter and lemon juice. Simmer for 10 minutes.",
      "Toast bread rolls with butter and serve hot with the vegetable mash, onions, and lemon wedges."
    ],
    tags: ["vegetarian", "Indian", "street-food", "popular"]
  },
  {
    id: 11,
    name: "Okra Masala",
    description: "Okra stir-fried with onions, tomatoes, and a punchy spice mix.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 3,
    difficulty: "Easy",
    image: "🥒",
    ingredients: [
      "okra", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "turmeric", "coriander powder", "dried mango powder", "red chili powder", "salt", "oil"],
    steps: [
      "Wash and completely dry the okra (very important to avoid sliminess). Cut into 1-inch pieces.",
      "Heat oil in a pan. Sauté okra on medium-high heat until slightly browned. Remove and set aside.",
      "In the same pan, add more oil if needed. Sauté cumin seeds and sliced onions until golden.",
      "Add chopped tomatoes and spices. Cook until soft.",
      "Add the sautéed okra back to the pan. Add dried mango powder and salt.",
      "Mix gently and cook uncovered for 5–7 minutes until okra is fully tender.",
      "Serve hot with flatbread."
    ],
    tags: ["vegetarian", "Indian", "vegan", "dry-curry"]
  },
  {
    id: 12,
    name: "Vegetable Stir-fry (Jalfrezi)",
    description: "A colorful semi-dry curry with mixed vegetables in a tangy and spicy tomato sauce.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    difficulty: "Easy",
    image: "🥗",
    ingredients: [
      "bell peppers", "carrots", "beans", "peas", "paneer", "onions", "tomatoes"
    ],
    spices: ["cumin seeds", "turmeric", "garam masala", "salt", "ginger", "vinegar", "oil"],
    steps: [
      "Cut all vegetables into long strips (juliennes).",
      "Heat oil and sauté cumin seeds. Add onions and ginger-garlic paste.",
      "Add tomato puree and spices. Cook for 5 minutes.",
      "Add all the vegetables. Stir-fry on high heat for 3–4 minutes.",
      "Add a splash of vinegar and water. Cover and cook for 10 minutes until veggies are tender but still have a bite.",
      "Add paneer strips at the end. Garnish with coriander.",
      "Serve hot with naan or rice."
    ],
    tags: ["vegetarian", "Indian", "healthy", "colorful"]
  },
  {
    id: 13,
    name: "Fenugreek Flatbread (Methi Thepla)",
    description: "Flavorful Indian flatbreads made with fresh fenugreek leaves and whole wheat flour.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "20 mins",
    cookTime: "20 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🫓",
    ingredients: [
      "whole wheat flour", "fenugreek leaves"
    ],
    spices: ["ginger-green chili paste", "turmeric", "carom seeds", "sesame seeds", "salt", "yogurt", "oil"],
    steps: [
      "In a bowl, mix flour, finely chopped fenugreek leaves, yogurt, and all spices.",
      "Add a little oil and water to knead into a soft dough. Let it rest for 15 minutes.",
      "Divide into small balls and roll into thin circles.",
      "Heat a flat pan and cook each flatbread, applying oil on both sides until golden spots appear.",
      "Stack them to keep them soft. Serve with pickle and curd."
    ],
    tags: ["vegetarian", "Indian", "breakfast", "travel-friendly"]
  },
  {
    id: 14,
    name: "Steamed Savory Cake (Dhokla)",
    description: "Soft and fluffy steamed savory cakes made from fermented gram flour batter.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🟡",
    ingredients: [
      "gram flour"
    ],
    spices: ["ginger-green chili paste", "turmeric", "fruit salt", "mustard seeds", "curry leaves", "sugar", "salt", "lemon juice", "green chilies", "oil"],
    steps: [
      "Make a smooth batter with gram flour, water, lemon juice, ginger-chili paste, and turmeric.",
      "Just before steaming, add fruit salt and mix quickly until frothy.",
      "Pour into a greased tin and steam for 15 minutes.",
      "Prepare tempering: Heat oil, add mustard seeds, curry leaves, and green chilies. Add water, sugar, and salt. Bring to a boil.",
      "Cut the steamed cake into squares and pour the tempering over it.",
      "Garnish with coriander and grated coconut. Serve with green chutney."
    ],
    tags: ["vegetarian", "Indian", "snack", "steamed", "healthy"]
  },
  {
    id: 15,
    name: "Green Pea Paneer Curry",
    description: "A popular North Indian dish featuring paneer and green peas in a spicy tomato-based gravy.",
    category: "Indian",
    type: "vegetarian",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 4,
    difficulty: "Easy",
    image: "🟢",
    ingredients: [
      "paneer", "green peas", "onions", "tomatoes"
    ],
    spices: ["turmeric", "coriander powder", "garam masala", "salt", "ginger-garlic paste", "cashews", "oil"],
    steps: [
      "Sauté onions and cashews until brown. Blend with tomatoes into a paste.",
      "Heat oil and cook the paste until oil separates. Add spices and salt.",
      "Add green peas and water. Simmer until peas are cooked.",
      "Add paneer cubes and garam masala. Cook for 2 more minutes.",
      "Garnish with coriander and serve with flatbread or rice."
    ],
    tags: ["vegetarian", "Indian", "creamy", "peas"]
  },
  {
    id: 16,
    name: "Butter Chicken (Murgh Makhani)",
    description: "Iconic Punjabi restaurant-style chicken cooked in a rich, velvety tomato butter gravy.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "20 mins",
    cookTime: "25 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🍗",
    ingredients: [
      "chicken"
    ],
    spices: ["butter", "heavy cream", "ginger-garlic paste", "yogurt", "lemon juice", "oil", "garam masala", "kashmiri red chili powder", "kasuri methi", "salt", "onions", "tomatoes"],
    steps: [
      "Marinate chicken with yogurt, lemon juice, ginger-garlic paste, red chili powder, garam masala, and salt. Grill or bake until charred.",
      "Blend boiled tomatoes, onions, and cashews into a super smooth gravy base.",
      "Melt plenty of butter in a pan, add the gravy base, and let it simmer until it bubbles.",
      "Add the grilled chicken pieces to the gravy. Drizzle heavy cream and sprinkle crushed kasuri methi (dried fenugreek).",
      "Simmer for another 5 minutes and finish with another dollop of butter. Serve hot with garlic naan."
    ],
    tags: ["non-vegetarian", "chicken", "creamy", "classic"]
  },
  {
    id: 17,
    name: "Indian Chicken Biryani",
    description: "Highly aromatic layered rice dish made with marinated chicken, basmati rice, saffron, and fresh herbs.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "30 mins",
    cookTime: "40 mins",
    servings: 4,
    difficulty: "Hard",
    image: "🥘",
    ingredients: [
      "chicken", "basmati rice"
    ],
    spices: ["yogurt", "ginger-garlic paste", "oil", "ghee", "biryani masala", "mint leaves", "coriander leaves", "whole spices", "saffron", "salt", "onions"],
    steps: [
      "Parboil basmati rice with whole spices (cardamom, cinnamon, cloves) until 70% cooked.",
      "Marinate chicken in yogurt, ginger-garlic paste, biryani masala, and salt for 1 hour.",
      "Sauté sliced onions until golden brown and crispy (birista). Set aside.",
      "In a heavy-bottomed pot, layer the marinated chicken, parboiled rice, fried onions, fresh mint, coriander, and saffron-infused milk.",
      "Seal the pot airtight with dough or foil and cook on a very low flame (dum) for 35 minutes.",
      "Gently mix the layers and serve hot with raita (yogurt dip)."
    ],
    tags: ["non-vegetarian", "chicken", "festive", "one-pot"]
  },
  {
    id: 18,
    name: "Kashmiri Mutton Rogan Josh",
    description: "Classic robust Kashmiri lamb curry cooked in a rich sauce flavored with dry red chilies and fennel.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "15 mins",
    cookTime: "50 mins",
    servings: 4,
    difficulty: "Hard",
    image: "🍖",
    ingredients: [
      "mutton"
    ],
    spices: ["yogurt", "ginger", "garlic", "mustard oil", "kashmiri red chili powder", "fennel powder", "ginger powder", "whole spices", "salt", "water", "onions"],
    steps: [
      "Heat mustard oil in a heavy cooker, fry whole aromatic spices and sliced onions until golden.",
      "Add mutton pieces and sear them on high heat until browned.",
      "Add yogurt whisked with Kashmiri red chili powder, fennel powder, ginger powder, and salt.",
      "Stir-fry until oil separates. Pour in water, cover, and pressure cook or slow cook until the mutton is melt-in-the-mouth tender.",
      "Serve warm with steamed basmati rice."
    ],
    tags: ["non-vegetarian", "mutton", "spicy", "Kashmiri"]
  },
  {
    id: 19,
    name: "Dhaba Style Egg Curry",
    description: "Boiled eggs simmered in a robust, spicy onion-tomato gravy straight from rustic highway dhabas.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "10 mins",
    cookTime: "25 mins",
    servings: 3,
    difficulty: "Easy",
    image: "🥚",
    ingredients: [
      "eggs"
    ],
    spices: ["ginger-garlic paste", "green chilies", "oil", "turmeric", "red chili powder", "coriander powder", "garam masala", "salt", "water", "onions", "tomatoes"],
    steps: [
      "Boil, peel, and prick the eggs. Shallow fry them with a pinch of turmeric and chili powder until golden and blistered.",
      "Heat oil in the same pan. Sauté finely chopped onions until deep golden brown.",
      "Add ginger-garlic paste, green chilies, and sauté. Stir in pureed tomatoes and all dry spices.",
      "Cook until oil separates. Pour in water to make a medium gravy and bring to a simmer.",
      "Gently add the fried eggs and simmer for 5–10 minutes so they absorb the gravy. Garnish with coriander."
    ],
    tags: ["non-vegetarian", "eggs", "spicy", "dhaba-style"]
  },
  {
    id: 20,
    name: "Goan Fish Curry",
    description: "A tangy, spicy Goan curry featuring tender fish simmered in a fresh coconut and tamarind gravy.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 3,
    difficulty: "Medium",
    image: "🐟",
    ingredients: [
      "fish"
    ],
    spices: ["coconut milk", "tamarind paste", "ginger", "garlic", "green chilies", "oil", "turmeric", "kashmiri red chili powder", "coriander powder", "salt", "water", "onions", "tomatoes"],
    steps: [
      "Marinate fish chunks with turmeric and salt for 10 minutes.",
      "Heat oil, sauté onions, ginger, garlic, and green chilies.",
      "Stir in tamarind paste, coriander powder, chili powder, coconut milk, and water to form a smooth coastal curry base.",
      "Gently drop the marinated fish chunks into the simmering curry.",
      "Cook on medium heat for 6-8 minutes until the fish is flaky and tender. Serve warm with red parboiled rice."
    ],
    tags: ["non-vegetarian", "fish", "coastal", "spicy"]
  },
  {
    id: 21,
    name: "Chicken Tikka Masala",
    description: "Marinated grilled chicken tikka chunks simmered in a beautifully spiced onion-tomato creamy gravy.",
    category: "Indian",
    type: "non-vegetarian",
    prepTime: "20 mins",
    cookTime: "25 mins",
    servings: 4,
    difficulty: "Medium",
    image: "🍢",
    ingredients: [
      "chicken", "bell peppers"
    ],
    spices: ["yogurt", "ginger-garlic paste", "lemon juice", "butter", "heavy cream", "oil", "tikka masala", "salt", "onions", "tomatoes"],
    steps: [
      "Marinate chicken cubes in yogurt, lemon juice, ginger-garlic paste, tikka spices, and grill until nicely charred.",
      "Heat butter/oil and sauté chopped onions and bell pepper squares.",
      "Add tomato puree, tikka masala spices, and simmer until rich and bubbly.",
      "Stir in the grilled chicken tikka pieces. Pour heavy cream and simmer on low for 5 minutes.",
      "Garnish with fresh cilantro. Delicious with naan."
    ],
    tags: ["non-vegetarian", "chicken", "spicy", "popular"]
  }
];

module.exports = recipes;
