const recipes = [
  {
    "id": 1,
    "name": "Paneer Butter Masala",
    "description": "A rich and creamy North Indian curry made with paneer, tomatoes, cashews, and aromatic spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🧀",
    "ingredients": [
      "paneer",
      "tomatoes",
      "onions"
    ],
    "spices": [
      "garam masala",
      "turmeric",
      "kashmiri red chili powder",
      "dried fenugreek leaves",
      "salt",
      "cashews",
      "ginger",
      "garlic",
      "butter",
      "heavy cream",
      "oil"
    ],
    "steps": [
      "Soak cashews in warm water for 15 minutes, then blend with chopped tomatoes into a smooth puree.",
      "Heat oil and butter in a pan. Sauté finely chopped onions until golden brown.",
      "Add ginger-garlic paste and sauté for a minute until the raw smell goes away.",
      "Pour in the tomato-cashew puree. Add turmeric, chili powder, and salt. Cook until oil starts to separate.",
      "Add water to adjust consistency and bring to a simmer. Add garam masala and crushed dried fenugreek leaves.",
      "Gently stir in paneer cubes and cook for 2–3 minutes.",
      "Finish with heavy cream and fresh coriander leaves. Serve hot with naan or paratha."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "classic"
    ],
    "nutrition": {
      "calories": 380,
      "protein": "14g",
      "carbs": "12g",
      "fat": "31g"
    }
  },
  {
    "id": 2,
    "name": "Lentil Tempering (Dal Tadka)",
    "description": "Comforting yellow lentils tempered with clarified butter (ghee), cumin, garlic, and red chilies.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥣",
    "ingredients": [
      "yellow lentils",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "mustard seeds",
      "turmeric",
      "asafoetida",
      "dry red chilies",
      "coriander leaves",
      "salt",
      "garlic",
      "ginger",
      "green chilies",
      "clarified butter"
    ],
    "steps": [
      "Pressure cook yellow lentils with turmeric, salt, and water until soft and mushy.",
      "Heat clarified butter in a pan. Add mustard seeds, cumin seeds, and a pinch of asafoetida. Let them crackle.",
      "Add chopped onions, ginger, and garlic. Sauté until onions turn translucent.",
      "Add chopped tomatoes and green chilies. Cook until tomatoes soften.",
      "Pour the cooked lentils into the pan. Mix well and adjust consistency with water. Simmer for 5 minutes.",
      "For the second tempering (optional): Heat clarified butter, add dry red chilies and a bit of red chili powder, and pour over the lentils.",
      "Garnish with fresh coriander and serve with steamed basmati rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "protein-rich",
      "comfort food"
    ],
    "nutrition": {
      "calories": 180,
      "protein": "9g",
      "carbs": "24g",
      "fat": "6g"
    }
  },
  {
    "id": 3,
    "name": "Potato Cauliflower Masala",
    "description": "A classic dry Indian side dish made with potatoes, cauliflower, and a blend of spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🥔",
    "ingredients": [
      "potatoes",
      "cauliflower",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "turmeric",
      "coriander powder",
      "garam masala",
      "dried mango powder",
      "salt",
      "ginger",
      "garlic",
      "oil"
    ],
    "steps": [
      "Cut cauliflower into florets and potatoes into cubes. Parboil or fry them slightly until 70% cooked.",
      "Heat oil in a pan. Add cumin seeds and let them sizzle.",
      "Add chopped onions and sauté until light brown. Add ginger-garlic paste and sauté.",
      "Add chopped tomatoes and cook until they turn mushy.",
      "Add all the dry spices: turmeric, coriander powder, garam masala, and dried mango powder. Mix well.",
      "Add the potatoes and cauliflower. Toss gently to coat with spices.",
      "Cover and cook on low heat for 8–10 minutes until vegetables are tender.",
      "Garnish with coriander and serve with hot rotis."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "vegan",
      "dry-curry"
    ],
    "nutrition": {
      "calories": 150,
      "protein": "3g",
      "carbs": "22g",
      "fat": "7g"
    }
  },
  {
    "id": 4,
    "name": "Vegetable Biryani",
    "description": "Fragrant basmati rice cooked with mixed vegetables, herbs, and aromatic steamed spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "30 mins",
    "cookTime": "40 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍚",
    "ingredients": [
      "basmati rice",
      "carrots",
      "beans",
      "peas",
      "potatoes",
      "onions"
    ],
    "spices": [
      "biryani masala",
      "saffron",
      "mint leaves",
      "coriander leaves",
      "whole spices",
      "salt",
      "yogurt",
      "milk",
      "clarified butter",
      "ginger-garlic paste"
    ],
    "steps": [
      "Wash and soak basmati rice for 30 minutes. Cook rice with whole spices until 70% done. Drain.",
      "Marinate chopped vegetables in yogurt, biryani masala, ginger-garlic paste, and salt for 20 minutes.",
      "Heat clarified butter in a heavy-bottomed pot. Fry sliced onions until crisp and brown. Set aside.",
      "In the same pot, cook the marinated vegetables until they are half-cooked.",
      "Layer the partially cooked rice over the vegetables. Sprinkle mint, coriander, fried onions, and saffron milk.",
      "Seal the pot with a tight lid or dough. Cook on very low heat (dum) for 20 minutes.",
      "Gently fluff the rice and serve hot with yogurt dip (raita)."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "festive",
      "one-pot"
    ],
    "nutrition": {
      "calories": 320,
      "protein": "7g",
      "carbs": "58g",
      "fat": "8g"
    }
  },
  {
    "id": 5,
    "name": "Chickpea Masala",
    "description": "Zesty and flavorful chickpea curry cooked in a spicy onion-tomato gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍲",
    "ingredients": [
      "chickpeas",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "chickpea masala",
      "cumin seeds",
      "dried mango powder",
      "coriander leaves",
      "salt",
      "ginger",
      "garlic",
      "green chilies",
      "tea bags",
      "oil"
    ],
    "steps": [
      "Soak chickpeas overnight. Pressure cook with salt and a tea bag (for dark color) until tender.",
      "Heat oil in a pan. Add cumin seeds. Sauté chopped onions until deep brown.",
      "Add ginger-garlic paste and chopped green chilies.",
      "Add tomato puree and cook until oil separates from the masala.",
      "Stir in chickpea masala, dried mango powder, and salt. Add the cooked chickpeas.",
      "Add some of the chickpea cooking water to adjust the gravy. Simmer for 15 minutes, mashing some chickpeas for thickness.",
      "Garnish with ginger juliennes and coriander. Serve with fried bread (bhatura) or rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "vegan",
      "protein-rich"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "10g",
      "carbs": "38g",
      "fat": "6g"
    }
  },
  {
    "id": 6,
    "name": "Spinach Paneer Curry (Palak Paneer)",
    "description": "Classic North Indian dish consisting of paneer in a thick paste made from pureed spinach.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥬",
    "ingredients": [
      "spinach",
      "paneer",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "garam masala",
      "salt",
      "garlic",
      "ginger",
      "green chilies",
      "fresh cream",
      "butter"
    ],
    "steps": [
      "Blanch spinach leaves in boiling water for 2 minutes, then plunge into ice water to retain green color. Blend into a smooth puree.",
      "Heat butter/oil. Sauté cumin seeds and plenty of finely chopped garlic until golden.",
      "Add chopped onions and sauté until translucent. Add ginger-garlic paste and green chilies.",
      "Add chopped tomatoes and cook until soft. Pour in the spinach puree.",
      "Add salt and garam masala. Cook for 5 minutes on low heat.",
      "Add paneer cubes. Stir gently. Add a splash of cream for richness.",
      "Serve hot with garlic naan."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "healthy",
      "spinach"
    ],
    "nutrition": {
      "calories": 290,
      "protein": "12g",
      "carbs": "10g",
      "fat": "24g"
    }
  },
  {
    "id": 7,
    "name": "Crispy Rice Crepes (Masala Dosa)",
    "description": "Crispy rice crepes filled with a spicy potato mash, served with coconut chutney and lentil soup (sambar).",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 2,
    "difficulty": "Hard",
    "image": "🌯",
    "ingredients": [
      "rice batter",
      "potatoes",
      "onions"
    ],
    "spices": [
      "mustard seeds",
      "black lentils",
      "curry leaves",
      "turmeric",
      "salt",
      "green chilies",
      "ginger",
      "oil",
      "clarified butter"
    ],
    "steps": [
      "Prepare potato filling: Sauté mustard seeds, black lentils, curry leaves, and green chilies in oil.",
      "Add sliced onions and ginger. Sauté until onions are soft. Add turmeric and salt.",
      "Add boiled and mashed potatoes. Mix well and cook for 5 minutes. Set aside.",
      "Heat a non-stick flat pan. Pour a ladle of batter and spread thinly in a circular motion.",
      "Drizzle oil/clarified butter around the edges. Cook until the bottom is golden and crispy.",
      "Place a portion of the potato filling in the center. Fold the crepe and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast"
    ],
    "nutrition": {
      "calories": 350,
      "protein": "6g",
      "carbs": "52g",
      "fat": "12g"
    }
  },
  {
    "id": 8,
    "name": "Roasted Eggplant Mash",
    "description": "Smoky roasted eggplant mashed and cooked with onions, tomatoes, and spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍆",
    "ingredients": [
      "eggplant",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "red chili powder",
      "turmeric",
      "coriander leaves",
      "salt",
      "garlic",
      "green chilies",
      "mustard oil"
    ],
    "steps": [
      "Roast the large eggplant over an open flame until the skin is charred and the inside is soft.",
      "Cool, peel the skin, and mash the pulp thoroughly.",
      "Heat mustard oil in a pan until it smokes. Add cumin seeds and chopped garlic.",
      "Add chopped onions and sauté until brown. Add green chilies and tomatoes.",
      "Cook until tomatoes are soft. Add turmeric, red chili powder, and salt.",
      "Add the mashed eggplant and cook for 10 minutes on medium heat, stirring frequently.",
      "Garnish with lots of fresh coriander and serve with pearl millet flatbread or whole wheat bread."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "smoky",
      "vegan"
    ],
    "nutrition": {
      "calories": 130,
      "protein": "3g",
      "carbs": "16g",
      "fat": "7g"
    }
  },
  {
    "id": 9,
    "name": "Kidney Bean Curry",
    "description": "Red kidney beans simmered in a thick, spicy tomato-based gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "40 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍛",
    "ingredients": [
      "kidney beans",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "garam masala",
      "turmeric",
      "red chili powder",
      "salt",
      "ginger-garlic paste",
      "green chilies",
      "oil",
      "butter"
    ],
    "steps": [
      "Soak kidney beans overnight. Pressure cook with salt until soft.",
      "Heat oil and butter in a pan. Sauté cumin seeds and onions until dark brown.",
      "Add ginger-garlic paste and green chilies. Sauté for 2 minutes.",
      "Add tomato puree and spices (turmeric, chili powder). Cook until oil separates.",
      "Add cooked kidney beans along with their water. Simmer on low heat for 20 minutes to thicken the gravy.",
      "Mash a few beans with the back of a spoon to make it creamier.",
      "Finish with garam masala and coriander. Best served with steamed rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "protein-rich",
      "classic"
    ],
    "nutrition": {
      "calories": 270,
      "protein": "11g",
      "carbs": "41g",
      "fat": "8g"
    }
  },
  {
    "id": 10,
    "name": "Mashed Vegetable Medley (Pav Bhaji)",
    "description": "A spicy blend of mashed vegetables in tomato gravy, served with soft buttered bread rolls.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍞",
    "ingredients": [
      "potatoes",
      "cauliflower",
      "peas",
      "carrots",
      "onions",
      "tomatoes",
      "bell peppers",
      "bread rolls"
    ],
    "spices": [
      "pav bhaji masala",
      "red chili powder",
      "salt",
      "butter",
      "ginger-garlic paste",
      "lemon juice"
    ],
    "steps": [
      "Boil potatoes, cauliflower, peas, and carrots. Mash them into a smooth mixture.",
      "Heat a large amount of butter on a flat griddle or pan. Sauté onions and bell peppers.",
      "Add ginger-garlic paste and chopped tomatoes. Cook until mushy.",
      "Add pav bhaji masala, red chili powder, and salt. Add the mashed vegetable mix.",
      "Add water and mash everything together with a potato masher while cooking.",
      "Add more butter and lemon juice. Simmer for 10 minutes.",
      "Toast bread rolls with butter and serve hot with the vegetable mash, onions, and lemon wedges."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "street-food",
      "popular"
    ],
    "nutrition": {
      "calories": 420,
      "protein": "9g",
      "carbs": "65g",
      "fat": "16g"
    }
  },
  {
    "id": 11,
    "name": "Okra Masala",
    "description": "Okra stir-fried with onions, tomatoes, and a punchy spice mix.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥒",
    "ingredients": [
      "okra",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "turmeric",
      "coriander powder",
      "dried mango powder",
      "red chili powder",
      "salt",
      "oil"
    ],
    "steps": [
      "Wash and completely dry the okra (very important to avoid sliminess). Cut into 1-inch pieces.",
      "Heat oil in a pan. Sauté okra on medium-high heat until slightly browned. Remove and set aside.",
      "In the same pan, add more oil if needed. Sauté cumin seeds and sliced onions until golden.",
      "Add chopped tomatoes and spices. Cook until soft.",
      "Add the sautéed okra back to the pan. Add dried mango powder and salt.",
      "Mix gently and cook uncovered for 5–7 minutes until okra is fully tender.",
      "Serve hot with flatbread."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "vegan",
      "dry-curry"
    ],
    "nutrition": {
      "calories": 140,
      "protein": "3g",
      "carbs": "15g",
      "fat": "8g"
    }
  },
  {
    "id": 12,
    "name": "Vegetable Stir-fry (Jalfrezi)",
    "description": "A colorful semi-dry curry with mixed vegetables in a tangy and spicy tomato sauce.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🥗",
    "ingredients": [
      "bell peppers",
      "carrots",
      "beans",
      "peas",
      "paneer",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "turmeric",
      "garam masala",
      "salt",
      "ginger",
      "vinegar",
      "oil"
    ],
    "steps": [
      "Cut all vegetables into long strips (juliennes).",
      "Heat oil and sauté cumin seeds. Add onions and ginger-garlic paste.",
      "Add tomato puree and spices. Cook for 5 minutes.",
      "Add all the vegetables. Stir-fry on high heat for 3–4 minutes.",
      "Add a splash of vinegar and water. Cover and cook for 10 minutes until veggies are tender but still have a bite.",
      "Add paneer strips at the end. Garnish with coriander.",
      "Serve hot with naan or rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "healthy",
      "colorful"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "8g",
      "carbs": "16g",
      "fat": "14g"
    }
  },
  {
    "id": 13,
    "name": "Fenugreek Flatbread (Methi Thepla)",
    "description": "Flavorful Indian flatbreads made with fresh fenugreek leaves and whole wheat flour.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🫓",
    "ingredients": [
      "whole wheat flour",
      "fenugreek leaves"
    ],
    "spices": [
      "ginger-green chili paste",
      "turmeric",
      "carom seeds",
      "sesame seeds",
      "salt",
      "yogurt",
      "oil"
    ],
    "steps": [
      "In a bowl, mix flour, finely chopped fenugreek leaves, yogurt, and all spices.",
      "Add a little oil and water to knead into a soft dough. Let it rest for 15 minutes.",
      "Divide into small balls and roll into thin circles.",
      "Heat a flat pan and cook each flatbread, applying oil on both sides until golden spots appear.",
      "Stack them to keep them soft. Serve with pickle and curd."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "travel-friendly"
    ],
    "nutrition": {
      "calories": 160,
      "protein": "4g",
      "carbs": "28g",
      "fat": "4g"
    }
  },
  {
    "id": 14,
    "name": "Steamed Savory Cake (Dhokla)",
    "description": "Soft and fluffy steamed savory cakes made from fermented gram flour batter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🟡",
    "ingredients": [
      "gram flour"
    ],
    "spices": [
      "ginger-green chili paste",
      "turmeric",
      "fruit salt",
      "mustard seeds",
      "curry leaves",
      "sugar",
      "salt",
      "lemon juice",
      "green chilies",
      "oil"
    ],
    "steps": [
      "Make a smooth batter with gram flour, water, lemon juice, ginger-chili paste, and turmeric.",
      "Just before steaming, add fruit salt and mix quickly until frothy.",
      "Pour into a greased tin and steam for 15 minutes.",
      "Prepare tempering: Heat oil, add mustard seeds, curry leaves, and green chilies. Add water, sugar, and salt. Bring to a boil.",
      "Cut the steamed cake into squares and pour the tempering over it.",
      "Garnish with coriander and grated coconut. Serve with green chutney."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "snack",
      "steamed",
      "healthy"
    ],
    "nutrition": {
      "calories": 150,
      "protein": "6g",
      "carbs": "22g",
      "fat": "4g"
    }
  },
  {
    "id": 15,
    "name": "Green Pea Paneer Curry",
    "description": "A popular North Indian dish featuring paneer and green peas in a spicy tomato-based gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🟢",
    "ingredients": [
      "paneer",
      "green peas",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "turmeric",
      "coriander powder",
      "garam masala",
      "salt",
      "ginger-garlic paste",
      "cashews",
      "oil"
    ],
    "steps": [
      "Sauté onions and cashews until brown. Blend with tomatoes into a paste.",
      "Heat oil and cook the paste until oil separates. Add spices and salt.",
      "Add green peas and water. Simmer until peas are cooked.",
      "Add paneer cubes and garam masala. Cook for 2 more minutes.",
      "Garnish with coriander and serve with flatbread or rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "peas"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "12g",
      "carbs": "15g",
      "fat": "20g"
    }
  },
  {
    "id": 16,
    "name": "Butter Chicken (Murgh Makhani)",
    "description": "Iconic Punjabi restaurant-style chicken cooked in a rich, velvety tomato butter gravy.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍗",
    "ingredients": [
      "chicken",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "butter",
      "heavy cream",
      "ginger-garlic paste",
      "yogurt",
      "lemon juice",
      "oil",
      "garam masala",
      "kashmiri red chili powder",
      "kasuri methi",
      "salt"
    ],
    "steps": [
      "Marinate chicken with yogurt, lemon juice, ginger-garlic paste, red chili powder, garam masala, and salt. Grill or bake until charred.",
      "Blend boiled tomatoes, onions, and cashews into a super smooth gravy base.",
      "Melt plenty of butter in a pan, add the gravy base, and let it simmer until it bubbles.",
      "Add the grilled chicken pieces to the gravy. Drizzle heavy cream and sprinkle crushed kasuri methi (dried fenugreek).",
      "Simmer for another 5 minutes and finish with another dollop of butter. Serve hot with garlic naan."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "creamy",
      "classic"
    ],
    "nutrition": {
      "calories": 450,
      "protein": "28g",
      "carbs": "11g",
      "fat": "33g"
    }
  },
  {
    "id": 17,
    "name": "Indian Chicken Biryani",
    "description": "Highly aromatic layered rice dish made with marinated chicken, basmati rice, saffron, and fresh herbs.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "30 mins",
    "cookTime": "40 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥘",
    "ingredients": [
      "chicken",
      "basmati rice",
      "onions"
    ],
    "spices": [
      "yogurt",
      "ginger-garlic paste",
      "oil",
      "ghee",
      "biryani masala",
      "mint leaves",
      "coriander leaves",
      "whole spices",
      "saffron",
      "salt"
    ],
    "steps": [
      "Parboil basmati rice with whole spices (cardamom, cinnamon, cloves) until 70% cooked.",
      "Marinate chicken in yogurt, ginger-garlic paste, biryani masala, and salt for 1 hour.",
      "Sauté sliced onions until golden brown and crispy (birista). Set aside.",
      "In a heavy-bottomed pot, layer the marinated chicken, parboiled rice, fried onions, fresh mint, coriander, and saffron-infused milk.",
      "Seal the pot airtight with dough or foil and cook on a very low flame (dum) for 35 minutes.",
      "Gently mix the layers and serve hot with raita (yogurt dip)."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "festive",
      "one-pot"
    ],
    "nutrition": {
      "calories": 480,
      "protein": "26g",
      "carbs": "62g",
      "fat": "14g"
    }
  },
  {
    "id": 18,
    "name": "Kashmiri Mutton Rogan Josh",
    "description": "Classic robust Kashmiri lamb curry cooked in a rich sauce flavored with dry red chilies and fennel.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "50 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍖",
    "ingredients": [
      "mutton",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "yogurt",
      "ginger",
      "garlic",
      "mustard oil",
      "kashmiri red chili powder",
      "fennel powder",
      "ginger powder",
      "whole spices",
      "salt",
      "water"
    ],
    "steps": [
      "Heat mustard oil in a heavy cooker, fry whole aromatic spices and sliced onions until golden.",
      "Add mutton pieces and sear them on high heat until browned.",
      "Add yogurt whisked with Kashmiri red chili powder, fennel powder, ginger powder, and salt.",
      "Stir-fry until oil separates. Pour in water, cover, and pressure cook or slow cook until the mutton is melt-in-the-mouth tender.",
      "Serve warm with steamed basmati rice."
    ],
    "tags": [
      "non-vegetarian",
      "mutton",
      "spicy",
      "Kashmiri"
    ],
    "nutrition": {
      "calories": 410,
      "protein": "32g",
      "carbs": "8g",
      "fat": "28g"
    }
  },
  {
    "id": 19,
    "name": "Dhaba Style Egg Curry",
    "description": "Boiled eggs simmered in a robust, spicy onion-tomato gravy straight from rustic highway dhabas.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "10 mins",
    "cookTime": "25 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥚",
    "ingredients": [
      "eggs",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger-garlic paste",
      "green chilies",
      "oil",
      "turmeric",
      "red chili powder",
      "coriander powder",
      "garam masala",
      "salt",
      "water"
    ],
    "steps": [
      "Boil, peel, and prick the eggs. Shallow fry them with a pinch of turmeric and chili powder until golden and blistered.",
      "Heat oil in the same pan. Sauté finely chopped onions until deep golden brown.",
      "Add ginger-garlic paste, green chilies, and sauté. Stir in pureed tomatoes and all dry spices.",
      "Cook until oil separates. Pour in water to make a medium gravy and bring to a simmer.",
      "Gently add the fried eggs and simmer for 5–10 minutes so they absorb the gravy. Garnish with coriander."
    ],
    "tags": [
      "non-vegetarian",
      "eggs",
      "spicy",
      "dhaba-style"
    ],
    "nutrition": {
      "calories": 250,
      "protein": "14g",
      "carbs": "9g",
      "fat": "17g"
    }
  },
  {
    "id": 20,
    "name": "Goan Fish Curry",
    "description": "A tangy, spicy Goan curry featuring tender fish simmered in a fresh coconut and tamarind gravy.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🐟",
    "ingredients": [
      "fish",
      "coconut milk",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "tamarind paste",
      "ginger",
      "garlic",
      "green chilies",
      "oil",
      "turmeric",
      "kashmiri red chili powder",
      "coriander powder",
      "salt",
      "water"
    ],
    "steps": [
      "Marinate fish chunks with turmeric and salt for 10 minutes.",
      "Heat oil, sauté onions, ginger, garlic, and green chilies.",
      "Stir in tamarind paste, coriander powder, chili powder, coconut milk, and water to form a smooth coastal curry base.",
      "Gently drop the marinated fish chunks into the simmering curry.",
      "Cook on medium heat for 6-8 minutes until the fish is flaky and tender. Serve warm with red parboiled rice."
    ],
    "tags": [
      "non-vegetarian",
      "fish",
      "coastal",
      "spicy"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "22g",
      "carbs": "12g",
      "fat": "20g"
    }
  },
  {
    "id": 21,
    "name": "Chicken Tikka Masala",
    "description": "Marinated grilled chicken tikka chunks simmered in a beautifully spiced onion-tomato creamy gravy.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍢",
    "ingredients": [
      "chicken",
      "bell peppers",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "yogurt",
      "ginger-garlic paste",
      "lemon juice",
      "butter",
      "heavy cream",
      "oil",
      "tikka masala",
      "salt"
    ],
    "steps": [
      "Marinate chicken cubes in yogurt, lemon juice, ginger-garlic paste, tikka spices, and grill until nicely charred.",
      "Heat butter/oil and sauté chopped onions and bell pepper squares.",
      "Add tomato puree, tikka masala spices, and simmer until rich and bubbly.",
      "Stir in the grilled chicken tikka pieces. Pour heavy cream and simmer on low for 5 minutes.",
      "Garnish with fresh cilantro. Delicious with naan."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "spicy",
      "popular"
    ],
    "nutrition": {
      "calories": 420,
      "protein": "29g",
      "carbs": "13g",
      "fat": "28g"
    }
  },
  {
    "id": 22,
    "name": "Slow-Cooked Black Lentils (Dal Makhani)",
    "description": "Creamy, rich black lentils and kidney beans slow-cooked overnight with butter and cream.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "60 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥣",
    "ingredients": [
      "black lentils",
      "kidney beans",
      "tomatoes"
    ],
    "spices": [
      "butter",
      "cream",
      "ginger-garlic paste",
      "kashmiri chili powder",
      "garam masala",
      "salt",
      "kasuri methi",
      "oil"
    ],
    "steps": [
      "Soak black lentils and kidney beans overnight. Boil them until extremely soft.",
      "In a pan, cook ginger-garlic paste and tomato puree in oil and butter until oil separates.",
      "Add the boiled lentils and mash them slightly. Add red chili powder and salt. Simmer on low heat for 45 minutes, adding water as needed.",
      "Stir in cream, butter, garam masala, and crushed dried fenugreek leaves (kasuri methi). Simmer for 10 more minutes.",
      "Serve hot garnishing with a swirl of fresh cream alongside naan."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "slow-cooked"
    ],
    "nutrition": {
      "calories": 340,
      "protein": "12g",
      "carbs": "32g",
      "fat": "18g"
    }
  },
  {
    "id": 23,
    "name": "Wok-Tossed Cottage Cheese (Kadai Paneer)",
    "description": "Cottage cheese stir-fried with bell peppers and onions in a freshly ground spice mix.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥘",
    "ingredients": [
      "paneer",
      "bell peppers",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "coriander seeds",
      "dry red chilies",
      "cumin seeds",
      "garam masala",
      "ginger-garlic paste",
      "kashmiri red chili powder",
      "ghee",
      "salt"
    ],
    "steps": [
      "Dry roast coriander seeds, dry red chilies, and cumin, then grind them into a coarse kadai masala powder.",
      "Heat ghee in a wok. Sauté cubed onions and bell peppers for 3 minutes. Set aside.",
      "In the same wok, fry ginger-garlic paste, then add tomato puree and the ground kadai masala. Cook until fat separates.",
      "Add the sautéed onions, peppers, and paneer cubes. Toss gently.",
      "Add salt, kashmiri chili powder, and a splash of water. Cover and cook on low for 5 minutes. Garnish with coriander."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "spicy",
      "wok-fried"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "13g",
      "carbs": "11g",
      "fat": "25g"
    }
  },
  {
    "id": 24,
    "name": "Royal Cashew Paneer (Shahi Paneer)",
    "description": "An aromatic Mughlai paneer curry cooked in a luscious, mild cashew-nut and onion paste.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "👑",
    "ingredients": [
      "paneer",
      "onions",
      "tomatoes",
      "cashews"
    ],
    "spices": [
      "cardamom",
      "cinnamon",
      "yogurt",
      "ghee",
      "cream",
      "garam masala",
      "turmeric",
      "kashmiri red chili powder",
      "salt",
      "ginger"
    ],
    "steps": [
      "Boil onions, tomatoes, and cashews together in water for 10 minutes. Cool and blend into a fine paste.",
      "Heat ghee in a pan and add whole spices (cardamom, cinnamon).",
      "Pour the blended paste into the pan and cook on medium heat. Whisk in yogurt, turmeric, red chili powder, and salt.",
      "Cook until the gravy starts releasing oil. Add paneer cubes and a small amount of warm water to adjust gravy consistency.",
      "Stir in cream and garam masala. Simmer on low for 3 minutes and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "royal",
      "creamy"
    ],
    "nutrition": {
      "calories": 390,
      "protein": "13g",
      "carbs": "15g",
      "fat": "32g"
    }
  },
  {
    "id": 25,
    "name": "Spiced Scrambled Paneer (Paneer Bhurji)",
    "description": "A quick and spicy preparation of scrambled paneer with onions, tomatoes, and green chilies.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🍳",
    "ingredients": [
      "paneer",
      "onions",
      "tomatoes",
      "green chilies"
    ],
    "spices": [
      "cumin seeds",
      "ginger",
      "turmeric",
      "chili powder",
      "garam masala",
      "salt",
      "butter",
      "oil",
      "coriander leaves"
    ],
    "steps": [
      "Heat oil and butter in a pan. Add cumin seeds and let them splutter.",
      "Add finely chopped onions and green chilies. Sauté until onions are soft and translucent.",
      "Add ginger paste and chopped tomatoes. Sauté until tomatoes are mushy.",
      "Stir in turmeric, chili powder, garam masala, and salt. Cook for a minute.",
      "Crumble paneer and add it to the pan. Mix well and cook for just 2–3 minutes (do not overcook to keep it soft).",
      "Garnish with chopped coriander leaves and serve warm with bread toast or pav."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "quick"
    ],
    "nutrition": {
      "calories": 260,
      "protein": "11g",
      "carbs": "6g",
      "fat": "21g"
    }
  },
  {
    "id": 26,
    "name": "Vegetable Manchurian Dry",
    "description": "Indo-Chinese street-style fried vegetable dumplings tossed in a savory, tangy soy-chili sauce.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "25 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🧆",
    "ingredients": [
      "cabbage",
      "carrots",
      "capsicum",
      "spring onions"
    ],
    "spices": [
      "all purpose flour",
      "cornstarch",
      "ginger",
      "garlic",
      "soy sauce",
      "chili sauce",
      "vinegar",
      "black pepper",
      "salt",
      "oil"
    ],
    "steps": [
      "Grate cabbage and carrots. Mix with all purpose flour, cornstarch, salt, and pepper to form a thick mixture. Roll into small balls.",
      "Deep fry the vegetable balls in hot oil until crispy and golden brown. Drain on paper towels.",
      "In a separate pan, heat oil. Sauté finely chopped garlic, ginger, and green chilies on high heat.",
      "Add chopped capsicum, onions, and spring onion whites. Sauté for 2 minutes.",
      "Add soy sauce, green/red chili sauce, tomato ketchup, vinegar, and salt. Pour a cornstarch slurry to thicken.",
      "Add the fried balls, toss quickly on high heat to coat with sauce. Garnish with spring onion greens and serve."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "Indo-Chinese",
      "street-food"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "5g",
      "carbs": "35g",
      "fat": "14g"
    }
  },
  {
    "id": 27,
    "name": "Veg Hakka Noodles",
    "description": "Classic Chinese-style stir-fried noodles loaded with crunchy vegetables and seasoned with soy sauce.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍜",
    "ingredients": [
      "noodles",
      "cabbage",
      "carrots",
      "capsicum"
    ],
    "spices": [
      "onion",
      "garlic",
      "spring onions",
      "soy sauce",
      "chili sauce",
      "vinegar",
      "black pepper",
      "salt",
      "oil"
    ],
    "steps": [
      "Boil noodles according to package instructions until al dente. Drain, toss with a teaspoon of oil, and set aside.",
      "Heat oil in a large wok on very high heat. Add minced garlic, chopped spring onion whites, and sliced onions.",
      "Add julienned cabbage, carrots, and capsicum. Stir-fry rapidly on high heat for 2-3 minutes so they stay crunchy.",
      "Add the boiled noodles to the wok.",
      "Season with soy sauce, chili sauce, vinegar, black pepper, and salt.",
      "Toss the noodles and vegetables continuously on high heat for 2 minutes until combined. Garnish with spring onion greens."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "Indo-Chinese",
      "quick"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "6g",
      "carbs": "50g",
      "fat": "10g"
    }
  },
  {
    "id": 28,
    "name": "Indo-Chinese Chilli Paneer",
    "description": "Crispy paneer cubes tossed with bell peppers and onions in a fiery soy-garlic-chili sauce.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🌶️",
    "ingredients": [
      "paneer",
      "capsicum",
      "onions",
      "spring onions"
    ],
    "spices": [
      "cornstarch",
      "all purpose flour",
      "garlic",
      "ginger",
      "soy sauce",
      "chili sauce",
      "vinegar",
      "black pepper",
      "salt",
      "oil"
    ],
    "steps": [
      "Coat paneer cubes in a batter of cornstarch, flour, salt, and pepper. Shallow or deep fry until light golden.",
      "In a wok, heat oil. Sauté lots of minced garlic, ginger, and green chilies on high heat.",
      "Add cubed onions and capsicum. Stir-fry for 2 minutes on high heat.",
      "Add soy sauce, green chili sauce, vinegar, and a pinch of sugar. Pour in cornstarch slurry (1 tbsp cornstarch in 3 tbsp water) and cook until thick.",
      "Add fried paneer cubes. Toss quickly to coat. Finish with chopped spring onion greens and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "Indo-Chinese",
      "spicy"
    ],
    "nutrition": {
      "calories": 330,
      "protein": "12g",
      "carbs": "16g",
      "fat": "24g"
    }
  },
  {
    "id": 29,
    "name": "Creamy Dumplings in Tomato Gravy (Malai Kofta)",
    "description": "Soft potato-paneer melt-in-your-mouth dumplings served in a rich, sweet, and creamy tomato onion gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "25 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🧆",
    "ingredients": [
      "paneer",
      "potatoes",
      "tomatoes",
      "onions",
      "cashews"
    ],
    "spices": [
      "cornstarch",
      "raisins",
      "cream",
      "butter",
      "ginger-garlic paste",
      "garam masala",
      "turmeric",
      "chili powder",
      "salt",
      "sugar"
    ],
    "steps": [
      "Make koftas: Mix grated paneer, boiled mashed potatoes, cornstarch, and salt. Stuff with raisins, shape into balls, and fry until golden.",
      "Make gravy: Sauté onions, garlic, ginger, cashews, and tomatoes in butter. Blend to a smooth paste and strain.",
      "Cook the strained gravy base in butter. Add chili powder, turmeric, garam masala, salt, and a pinch of sugar. Simmer for 10 minutes.",
      "Stir in heavy cream.",
      "Place koftas in a serving dish, pour hot gravy over them just before serving (so they do not break), and garnish with cream."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "festive"
    ],
    "nutrition": {
      "calories": 440,
      "protein": "10g",
      "carbs": "28g",
      "fat": "33g"
    }
  },
  {
    "id": 30,
    "name": "Gram Flour Dumplings in Yogurt (Kadhi Pakora)",
    "description": "Spiced gram flour fritters dunked in a tangy yogurt and chickpea flour gravy, tempered with whole spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "35 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🥣",
    "ingredients": [
      "gram flour",
      "yogurt",
      "onions"
    ],
    "spices": [
      "mustard seeds",
      "cumin seeds",
      "fenugreek seeds",
      "asafoetida",
      "turmeric",
      "red chili powder",
      "ginger-garlic paste",
      "green chilies",
      "curry leaves",
      "oil",
      "salt"
    ],
    "steps": [
      "Make pakoras: Whisk gram flour, chopped onions, green chilies, salt, and a pinch of turmeric with water. Spoon batter into hot oil and fry fritters.",
      "Make kadhi base: Whisk yogurt, gram flour, turmeric, red chili powder, salt, and water until smooth. Pour into a pot and cook, stirring constantly until it boils.",
      "Simmer the Kadhi on low heat for 25 minutes until it thickens slightly and loses raw taste. Add the pakoras.",
      "Make tempering: Heat ghee/oil. Crackle mustard seeds, cumin, fenugreek, curry leaves, whole red chilies, ginger-garlic, and asafoetida. Pour over the Kadhi.",
      "Serve steaming hot Kadhi with plain basmati rice (Kadhi Chawal)."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "sour",
      "comfort food"
    ],
    "nutrition": {
      "calories": 260,
      "protein": "9g",
      "carbs": "28g",
      "fat": "12g"
    }
  },
  {
    "id": 31,
    "name": "Potato Peas Curry (Aloo Matar)",
    "description": "A classic homestyle curry made with soft boiled potatoes and sweet green peas in an onion-tomato gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🥔",
    "ingredients": [
      "potatoes",
      "green peas",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "turmeric",
      "red chili powder",
      "coriander powder",
      "garam masala",
      "salt",
      "ginger-garlic paste",
      "oil"
    ],
    "steps": [
      "Heat oil in a pot. Add cumin seeds. Sauté chopped onions until golden.",
      "Add ginger-garlic paste, then chopped tomatoes. Cook until mushy.",
      "Add turmeric, chili powder, coriander powder, and salt. Cook for a minute.",
      "Add cubed potatoes, green peas, and 1.5 cups of water. Bring to a boil.",
      "Cover and simmer for 15 minutes until potatoes are tender.",
      "Mash a few potatoes to thicken the gravy. Stir in garam masala and coriander. Serve with roti or rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "homestyle",
      "easy"
    ],
    "nutrition": {
      "calories": 170,
      "protein": "4g",
      "carbs": "26g",
      "fat": "6g"
    }
  },
  {
    "id": 32,
    "name": "Cumin Spiced Potatoes (Jeera Aloo)",
    "description": "A simple, quick, and highly popular dry side dish of potatoes sautéed with roasted cumin seeds and green chilies.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥔",
    "ingredients": [
      "potatoes"
    ],
    "spices": [
      "cumin seeds",
      "ginger",
      "green chilies",
      "turmeric",
      "red chili powder",
      "coriander powder",
      "dried mango powder",
      "salt",
      "oil"
    ],
    "steps": [
      "Boil potatoes, peel them, and cut them into bite-sized cubes.",
      "Heat oil in a pan. Add a generous amount of cumin seeds. Sauté until fragrant and slightly dark.",
      "Add chopped ginger and green chilies. Sauté for a few seconds.",
      "Add potato cubes. Toss gently.",
      "Sprinkle turmeric, red chili powder, coriander powder, dried mango powder, and salt.",
      "Stir-fry on low-medium heat for 5–7 minutes until the potatoes develop a crispy outer layer. Serve with pooris or rotis."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "vegan",
      "dry-curry",
      "quick"
    ],
    "nutrition": {
      "calories": 140,
      "protein": "2g",
      "carbs": "20g",
      "fat": "6g"
    }
  },
  {
    "id": 33,
    "name": "Crispy Cauliflower Manchurian (Gobi Manchurian)",
    "description": "Crispy fried cauliflower florets tossed in a sweet, spicy, and tangy Indo-Chinese sauce.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥦",
    "ingredients": [
      "cauliflower",
      "spring onions"
    ],
    "spices": [
      "cornstarch",
      "all purpose flour",
      "garlic",
      "ginger",
      "soy sauce",
      "chili sauce",
      "tomato ketchup",
      "vinegar",
      "salt",
      "oil"
    ],
    "steps": [
      "Cut cauliflower into small florets. Blanch them in boiling water for 3 minutes.",
      "Make a batter of all purpose flour, cornstarch, salt, pepper, and water. Dip cauliflower and deep fry until super crispy.",
      "Heat oil in a pan. Sauté minced garlic, ginger, and green chilies.",
      "Add soy sauce, red chili sauce, tomato ketchup, vinegar, and a splash of water.",
      "Add the crispy cauliflower. Toss quickly on high heat to coat. Garnish with spring onions."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "Indo-Chinese",
      "crispy"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "4g",
      "carbs": "30g",
      "fat": "12g"
    }
  },
  {
    "id": 34,
    "name": "Eggplant in Spicy Masala (Baingan Masala)",
    "description": "Rich baby eggplants cooked in a thick, tangy onion-tomato gravy with roasted spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍆",
    "ingredients": [
      "eggplant",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "peanuts",
      "sesame seeds",
      "cumin seeds",
      "ginger-garlic paste",
      "chili powder",
      "turmeric",
      "tamarind paste",
      "salt",
      "oil"
    ],
    "steps": [
      "Make 4 slits in baby eggplants. Shallow fry them in oil until soft. Set aside.",
      "Dry roast peanuts, sesame seeds, and cumin. Blend into a paste with water.",
      "Heat oil. Sauté onions and ginger-garlic paste. Add tomatoes and cook until mushy.",
      "Add the peanut-sesame paste, turmeric, chili powder, and tamarind. Sauté until oil separates.",
      "Add fried eggplants, salt, and water. Cover and simmer on low for 10 minutes."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "spicy",
      "eggplant"
    ],
    "nutrition": {
      "calories": 220,
      "protein": "5g",
      "carbs": "18g",
      "fat": "15g"
    }
  },
  {
    "id": 35,
    "name": "Bottle Gourd Curry (Lauki Ki Sabzi)",
    "description": "A light, healthy, and cooling curry made with bottle gourd cooked in a simple spiced gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥒",
    "ingredients": [
      "bottle gourd",
      "tomatoes"
    ],
    "spices": [
      "cumin seeds",
      "ginger",
      "green chilies",
      "turmeric",
      "coriander powder",
      "salt",
      "oil",
      "coriander leaves"
    ],
    "steps": [
      "Peel bottle gourd and chop it into small cubes.",
      "Heat oil in a pressure cooker. Sauté cumin seeds, ginger, and green chilies.",
      "Add chopped tomatoes and cook until soft. Add turmeric, coriander powder, and salt.",
      "Add bottle gourd cubes. Mix well. Do not add water (bottle gourd releases its own water).",
      "Pressure cook for 2 whistles on medium heat.",
      "Open, mash a few pieces slightly, garnish with fresh coriander, and serve with chapati."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "healthy",
      "diet-friendly"
    ],
    "nutrition": {
      "calories": 90,
      "protein": "2g",
      "carbs": "10g",
      "fat": "5g"
    }
  },
  {
    "id": 36,
    "name": "Spiced Okra and Onions (Bhindi Do Pyaza)",
    "description": "Okra cooked with double the amount of caramelized onions and aromatic spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥒",
    "ingredients": [
      "okra",
      "onions"
    ],
    "spices": [
      "cumin seeds",
      "ginger-garlic paste",
      "turmeric",
      "chili powder",
      "coriander powder",
      "garam masala",
      "salt",
      "oil",
      "lemon juice"
    ],
    "steps": [
      "Cut okra into 1-inch pieces. Cut onions into two styles: finely chopped, and large cubes/petals.",
      "Sauté okra in 1 tbsp oil until lightly cooked and non-sticky. Set aside.",
      "In the same pan, sauté onion petals until pink and crunchy. Set aside.",
      "Heat remaining oil. Add cumin seeds. Sauté finely chopped onions and ginger-garlic paste.",
      "Add turmeric, chili powder, coriander powder, and salt. Cook.",
      "Add okra and onion petals. Mix gently. Cook uncovered for 5 minutes. Finish with lemon juice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "dry-curry",
      "onions"
    ],
    "nutrition": {
      "calories": 160,
      "protein": "3g",
      "carbs": "16g",
      "fat": "9g"
    }
  },
  {
    "id": 37,
    "name": "Goan Cabbage Stir-fry (Cabbage Foogath)",
    "description": "A light, coastal Goan dry cabbage stir-fry finished with grated coconut and green chilies.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥬",
    "ingredients": [
      "cabbage",
      "coconut"
    ],
    "spices": [
      "mustard seeds",
      "curry leaves",
      "green chilies",
      "onion",
      "asafoetida",
      "salt",
      "coconut oil"
    ],
    "steps": [
      "Finely shred cabbage. Chop onions and green chilies.",
      "Heat coconut oil in a pan. Sauté mustard seeds, curry leaves, green chilies, and a pinch of asafoetida.",
      "Add chopped onions and sauté until translucent.",
      "Add shredded cabbage and salt. Toss well. Cover and steam cook on low for 6–8 minutes (no water).",
      "Turn off heat. Add fresh grated coconut, mix well, and serve hot as a side dish."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "coastal",
      "vegan"
    ],
    "nutrition": {
      "calories": 110,
      "protein": "2g",
      "carbs": "10g",
      "fat": "7g"
    }
  },
  {
    "id": 38,
    "name": "Gujarati Mixed Vegetables (Undhiyu)",
    "description": "A classic winter Gujarati vegetable delicacy featuring slow-cooked root vegetables and fenugreek dumplings.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "30 mins",
    "cookTime": "45 mins",
    "servings": 6,
    "difficulty": "Hard",
    "image": "🥘",
    "ingredients": [
      "sweet potatoes",
      "potatoes",
      "eggplant",
      "raw banana",
      "beans"
    ],
    "spices": [
      "coconut",
      "peanuts",
      "sesame seeds",
      "coriander leaves",
      "green chilies",
      "ginger",
      "garam masala",
      "salt",
      "oil",
      "sugar"
    ],
    "steps": [
      "Prepare muthias (dumplings): Mix fenugreek leaves, gram flour, spices, and deep fry. Set aside.",
      "Make stuffing masala: Grind coconut, roasted peanuts, sesame seeds, coriander, ginger, chili, and sugar.",
      "Slit eggplant, potatoes, and raw banana and stuff them with the masala paste.",
      "Heat oil in a heavy pot. Add carom seeds and flat beans (surti papdi). Sauté.",
      "Layer the stuffed vegetables and root vegetables (sweet potato, yam). Add remaining masala and a little water.",
      "Cover and slow cook for 30 minutes. Gently mix in fried muthias. Cook for 5 more minutes."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "winter-special",
      "traditional"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "8g",
      "carbs": "45g",
      "fat": "12g"
    }
  },
  {
    "id": 39,
    "name": "Crispy Gram-Flour Okra (Kurkuri Bhindi)",
    "description": "Thinly sliced okra coated in spiced gram flour and deep-fried until super crispy and crunch.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🌶️",
    "ingredients": [
      "okra",
      "gram flour"
    ],
    "spices": [
      "turmeric",
      "chili powder",
      "chaat masala",
      "carom seeds",
      "lemon juice",
      "salt",
      "oil"
    ],
    "steps": [
      "Wash and thoroughly dry okras. Cut them vertically into thin strips.",
      "In a bowl, toss okra with lemon juice, a pinch of salt, turmeric, chili powder, carom seeds, and gram flour until coated.",
      "Do not let it sit, or okra will release moisture and become soggy.",
      "Heat oil in a deep frying pan.",
      "Drop the coated okra in batches and fry on medium-high heat until golden brown and crispy.",
      "Drain, sprinkle with chaat masala, and serve immediately as a crunchy snack."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "crispy",
      "snack"
    ],
    "nutrition": {
      "calories": 190,
      "protein": "4g",
      "carbs": "16g",
      "fat": "13g"
    }
  },
  {
    "id": 40,
    "name": "Spiced Stuffed Eggplant (Bharwan Baingan)",
    "description": "Baby eggplants stuffed with a rich, roasted peanut-spice mix and slow-cooked to perfection.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍆",
    "ingredients": [
      "eggplant",
      "peanuts"
    ],
    "spices": [
      "cumin seeds",
      "coriander seeds",
      "sesame seeds",
      "turmeric",
      "chili powder",
      "salt",
      "oil",
      "garlic"
    ],
    "steps": [
      "Dry roast peanuts, sesame seeds, coriander seeds, and cumin. Grind with garlic and salt into a coarse powder.",
      "Slit baby eggplants into cross shape, keeping the stalk intact. Stuff the peanut mixture inside them.",
      "Heat oil in a flat pan. Add cumin seeds.",
      "Place stuffed eggplants in the pan. Cover and cook on low heat.",
      "Turn them occasionally so they cook evenly on all sides. Spray a little water if they dry out.",
      "Cook for 20 minutes until eggplants are completely tender and soft."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "peanut-gravy",
      "homestyle"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "6g",
      "carbs": "15g",
      "fat": "15g"
    }
  },
  {
    "id": 41,
    "name": "Fenugreek Peas Cream Curry (Methi Matar Malai)",
    "description": "A sweet, mild, and creamy North Indian curry made with fresh fenugreek leaves, green peas, and heavy cream.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🟢",
    "ingredients": [
      "fenugreek leaves",
      "green peas",
      "heavy cream"
    ],
    "spices": [
      "onions",
      "cashews",
      "ginger",
      "garlic",
      "green chilies",
      "cumin seeds",
      "garam masala",
      "salt",
      "oil"
    ],
    "steps": [
      "Boil onions, green chilies, and cashews, then blend into a smooth white paste.",
      "Chop fenugreek leaves, sprinkle with salt, let sit for 10 minutes, and squeeze out bitter juice.",
      "Sauté fenugreek leaves in a little oil for 3 minutes. Set aside.",
      "Heat oil. Add cumin seeds. Sauté the white cashew-onion paste.",
      "Add green peas, cooked fenugreek, salt, and water. Simmer for 8 minutes.",
      "Add garam masala and stir in heavy cream. Simmer for 2 minutes and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "mild"
    ],
    "nutrition": {
      "calories": 320,
      "protein": "6g",
      "carbs": "18g",
      "fat": "26g"
    }
  },
  {
    "id": 42,
    "name": "Spiced Baby Potatoes (Dum Aloo)",
    "description": "Slow-cooked baby potatoes in a rich, velvety, spiced yogurt gravy flavored with fennel.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🥔",
    "ingredients": [
      "potatoes",
      "yogurt",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "fennel powder",
      "ginger powder",
      "kashmiri red chili powder",
      "garam masala",
      "cardamom",
      "oil",
      "salt"
    ],
    "steps": [
      "Boil baby potatoes until 80% done. Peel them and prick them all over with a toothpick.",
      "Deep fry or shallow fry potatoes in oil until they form a crispy golden crust. Set aside.",
      "In a bowl, whisk yogurt with chili powder, fennel powder, ginger powder, and turmeric.",
      "Heat oil. Fry whole cardamoms. Sauté onion-tomato puree.",
      "Reduce heat, pour in the yogurt-spice mixture, and stir continuously to avoid curdling. Cook until oil separates.",
      "Add the fried potatoes, salt, and water. Seal the pot and cook on low heat (dum) for 15 minutes."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "spicy",
      "potato-special"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "5g",
      "carbs": "32g",
      "fat": "11g"
    }
  },
  {
    "id": 43,
    "name": "Mixed Vegetable Creamy Korma",
    "description": "A medley of colorful vegetables simmered in a mildly sweet, aromatic coconut-cashew gravy.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍛",
    "ingredients": [
      "carrots",
      "beans",
      "green peas",
      "potatoes",
      "coconut milk",
      "cashews"
    ],
    "spices": [
      "onions",
      "ginger-garlic paste",
      "cinnamon",
      "cardamom",
      "turmeric",
      "fennel seeds",
      "green chilies",
      "salt",
      "oil"
    ],
    "steps": [
      "Boil chopped carrots, beans, potatoes, and green peas until tender. Drain.",
      "Blend cashews, coconut, fennel seeds, and green chilies into a smooth paste.",
      "Heat oil in a pan. Add cinnamon and cardamom. Sauté chopped onions and ginger-garlic paste.",
      "Pour in the cashew-coconut paste. Add turmeric and salt. Sauté for 3 minutes.",
      "Add boiled vegetables and coconut milk. Simmer on low heat for 8–10 minutes.",
      "Serve this mild, aromatic curry with parotta or appam."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "creamy",
      "mild",
      "South-Indian"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "5g",
      "carbs": "22g",
      "fat": "20g"
    }
  },
  {
    "id": 44,
    "name": "Spicy Jackfruit Curry (Kathal Masala)",
    "description": "Tender raw jackfruit pieces cooked in a fiery, rich onion-tomato gravy resembling meat curries.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍈",
    "ingredients": [
      "raw jackfruit",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "mustard oil",
      "ginger-garlic paste",
      "cumin seeds",
      "turmeric",
      "chili powder",
      "coriander powder",
      "garam masala",
      "salt"
    ],
    "steps": [
      "Grease your hands and knife with oil. Cut raw jackfruit into cubes. Deep fry until golden.",
      "Heat mustard oil in a cooker. Sauté cumin seeds, then add a lot of chopped onions. Fry until dark brown.",
      "Add ginger-garlic paste and sauté. Add chopped tomatoes and cook until mushy.",
      "Add turmeric, chili powder, coriander powder, and salt. Sauté.",
      "Add fried jackfruit cubes and stir to coat. Pour in water.",
      "Pressure cook for 3 whistles. Finish with garam masala and serve hot with rice."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "vegan",
      "spicy",
      "unique"
    ],
    "nutrition": {
      "calories": 230,
      "protein": "4g",
      "carbs": "28g",
      "fat": "12g"
    }
  },
  {
    "id": 45,
    "name": "Mushrooms in onion tomato sauce (Mushroom Masala)",
    "description": "Plump button mushrooms cooked in a spicy, semi-dry onion-tomato curry base.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍄",
    "ingredients": [
      "mushrooms",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger-garlic paste",
      "green chilies",
      "cumin seeds",
      "coriander powder",
      "turmeric",
      "chili powder",
      "garam masala",
      "salt",
      "oil"
    ],
    "steps": [
      "Clean mushrooms and slice them. Fine-chop onions and tomatoes.",
      "Heat oil. Add cumin seeds. Sauté onions until light brown.",
      "Add ginger-garlic paste and chopped green chilies. Sauté.",
      "Add tomatoes and cook until oil starts separating from the masala.",
      "Add turmeric, chili powder, coriander powder, and salt.",
      "Add mushrooms. They will release water. Cook on medium heat until mushrooms shrink and water evaporates.",
      "Finish with garam masala and coriander. Serve dry curry with naan."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "quick",
      "vegan"
    ],
    "nutrition": {
      "calories": 120,
      "protein": "5g",
      "carbs": "10g",
      "fat": "8g"
    }
  },
  {
    "id": 46,
    "name": "Bitter Gourd Stir-Fry (Karela Fry)",
    "description": "Crispy sliced bitter gourd stir-fried with caramelized onions, fennel seeds, and mango powder to balance bitterness.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥒",
    "ingredients": [
      "bitter gourd",
      "onions"
    ],
    "spices": [
      "fennel seeds",
      "turmeric",
      "chili powder",
      "coriander powder",
      "dried mango powder",
      "jaggery",
      "salt",
      "mustard oil"
    ],
    "steps": [
      "Slice bitter gourd into thin rounds. Toss with salt and let sit for 20 minutes. Squeeze out bitter juices and wash.",
      "Heat mustard oil. Fry bitter gourd slices until golden and slightly crisp. Remove.",
      "In the same oil, add fennel seeds and sliced onions. Sauté onions until light brown.",
      "Add turmeric, chili powder, coriander powder, and dried mango powder.",
      "Add the fried bitter gourd, a small pinch of jaggery, and salt.",
      "Stir-fry on low heat for 5 minutes until fully cooked."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "healthy",
      "vegan"
    ],
    "nutrition": {
      "calories": 110,
      "protein": "2g",
      "carbs": "12g",
      "fat": "7g"
    }
  },
  {
    "id": 47,
    "name": "Royal Mutton Biryani",
    "description": "Layers of fragrant basmati rice and tender, slow-cooked mutton, cooked in dum style with saffron and herbs.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "30 mins",
    "cookTime": "60 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥘",
    "ingredients": [
      "mutton",
      "basmati rice",
      "onions"
    ],
    "spices": [
      "ghee",
      "yogurt",
      "ginger-garlic paste",
      "biryani masala",
      "whole spices",
      "mint",
      "coriander",
      "saffron",
      "milk",
      "salt"
    ],
    "steps": [
      "Marinate mutton in yogurt, ginger-garlic paste, biryani masala, and salt for 2 hours.",
      "Cook mutton in a pressure cooker with a little water until 90% tender.",
      "Boil basmati rice with whole spices until 70% cooked. Drain.",
      "In a heavy pot, layer cooked mutton, cooked rice, fried onions, mint, coriander, and saffron milk.",
      "Cover tightly and cook on low heat (dum) for 25 minutes.",
      "Fluff and serve mutton biryani hot."
    ],
    "tags": [
      "non-vegetarian",
      "mutton",
      "festive",
      "royal"
    ],
    "nutrition": {
      "calories": 540,
      "protein": "34g",
      "carbs": "58g",
      "fat": "18g"
    }
  },
  {
    "id": 48,
    "name": "Egg Biryani",
    "description": "Fragrant basmati rice cooked with spiced boiled eggs, caramelized onions, and fresh mint.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "35 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍳",
    "ingredients": [
      "eggs",
      "basmati rice",
      "onions"
    ],
    "spices": [
      "yogurt",
      "ginger-garlic paste",
      "biryani masala",
      "whole spices",
      "ghee",
      "mint",
      "coriander",
      "salt"
    ],
    "steps": [
      "Boil and peel eggs. Sauté with turmeric and chili powder until golden. Set aside.",
      "Boil rice with whole spices until 70% cooked. Drain.",
      "Sauté chopped onions, ginger-garlic, and tomatoes. Add biryani masala, yogurt, and cook.",
      "Gently fold fried eggs into the spice gravy.",
      "Layer rice over egg curry. Garnish with mint, coriander, and fried onions.",
      "Cover and cook on dum for 15 minutes."
    ],
    "tags": [
      "non-vegetarian",
      "eggs",
      "rice-special",
      "spicy"
    ],
    "nutrition": {
      "calories": 410,
      "protein": "16g",
      "carbs": "60g",
      "fat": "12g"
    }
  },
  {
    "id": 49,
    "name": "Fragrant Cumin Rice (Jeera Rice)",
    "description": "Simple, aromatic basmati rice tempered with whole cumin seeds and clarified butter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍚",
    "ingredients": [
      "basmati rice"
    ],
    "spices": [
      "cumin seeds",
      "ghee",
      "cloves",
      "cardamom",
      "salt",
      "water",
      "coriander leaves"
    ],
    "steps": [
      "Wash and soak basmati rice for 20 minutes.",
      "Heat ghee in a pot. Add cumin seeds and whole spices (cloves, cardamom). Let them crackle.",
      "Add soaked and drained rice. Sauté gently in ghee for 2 minutes without breaking grains.",
      "Add water (double the volume of rice) and salt. Bring to a rolling boil.",
      "Cover with a tight lid, reduce heat to absolute minimum, and cook for 10 minutes.",
      "Turn off heat. Let rest covered for 5 minutes. Fluff with a fork and garnish with coriander."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "rice-side",
      "quick"
    ],
    "nutrition": {
      "calories": 190,
      "protein": "4g",
      "carbs": "38g",
      "fat": "3g"
    }
  },
  {
    "id": 50,
    "name": "Tangy Lemon Rice",
    "description": "A classic South Indian breakfast dish made with cooked rice, lemon juice, roasted peanuts, and a tempered spice mix.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🍋",
    "ingredients": [
      "cooked rice",
      "peanuts",
      "lemon"
    ],
    "spices": [
      "mustard seeds",
      "black lentils",
      "bengal gram",
      "curry leaves",
      "turmeric",
      "green chilies",
      "ginger",
      "salt",
      "oil"
    ],
    "steps": [
      "Cool down cooked rice and spread it on a plate.",
      "Heat oil. Fry peanuts until crunchy. Set aside.",
      "In the same oil, add mustard seeds, black lentils, bengal gram, ginger, green chilies, and curry leaves.",
      "Once lentils turn golden, add turmeric powder and turn off the heat.",
      "Add the warm tempering, fried peanuts, fresh lemon juice, and salt to the cooled rice.",
      "Mix gently until the rice turns bright yellow. Serve warm."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast",
      "tangy"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "6g",
      "carbs": "44g",
      "fat": "9g"
    }
  },
  {
    "id": 51,
    "name": "South Indian Tamarind Rice (Pulihora)",
    "description": "Tangy and spiced South Indian temple-style rice flavored with cooked tamarind pulp and roasted nuts.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍛",
    "ingredients": [
      "cooked rice",
      "peanuts",
      "tamarind"
    ],
    "spices": [
      "mustard seeds",
      "sesame seeds",
      "curry leaves",
      "red chilies",
      "turmeric",
      "asafoetida",
      "jaggery",
      "salt",
      "oil"
    ],
    "steps": [
      "Extract thick juice from tamarind. Boil it with turmeric, salt, a little jaggery, and sesame powder until it forms a thick paste (Pulikachal).",
      "Cool down cooked rice. Add 1 tbsp oil to the rice.",
      "Heat oil in a pan. Fry peanuts, cashew nuts, mustard seeds, dry red chilies, and curry leaves.",
      "Add the tamarind paste to the rice, pour the tempering over it, and mix well.",
      "Let it rest for at least 1 hour for flavors to absorb before serving."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "tangy"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "5g",
      "carbs": "52g",
      "fat": "9g"
    }
  },
  {
    "id": 52,
    "name": "Temple Style Curd Rice",
    "description": "Soft mashed rice mixed with fresh yogurt and tempered with mustard seeds, curry leaves, and green chilies.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🍚",
    "ingredients": [
      "cooked rice",
      "yogurt",
      "milk"
    ],
    "spices": [
      "mustard seeds",
      "curry leaves",
      "green chilies",
      "ginger",
      "salt",
      "asafoetida",
      "oil",
      "coriander leaves",
      "pomegranate seeds"
    ],
    "steps": [
      "Mash the warm cooked rice slightly with a spoon.",
      "Let the rice cool, then add milk, yogurt, and salt. Mix well to form a creamy mixture.",
      "Heat oil. Add mustard seeds, ginger, green chilies, and curry leaves. Let them sizzle.",
      "Pour the tempering over the rice. Garnish with fresh coriander and pomegranate seeds.",
      "Serve chilled."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "cooling",
      "digestive"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "5g",
      "carbs": "34g",
      "fat": "6g"
    }
  },
  {
    "id": 53,
    "name": "Spiced Tomato Rice (Tomato Bath)",
    "description": "Fragrant basmati rice cooked with fresh tomatoes, onions, mint, and South Indian spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍅",
    "ingredients": [
      "basmati rice",
      "tomatoes",
      "onions"
    ],
    "spices": [
      "mustard seeds",
      "green chilies",
      "ginger-garlic paste",
      "turmeric",
      "sambar powder",
      "mint",
      "oil",
      "salt"
    ],
    "steps": [
      "Wash and soak basmati rice for 20 minutes.",
      "Heat oil. Add mustard seeds, green chilies, and sliced onions. Sauté until translucent.",
      "Add ginger-garlic paste, chopped tomatoes, mint leaves, sambar powder, and turmeric. Cook until tomatoes are mushy.",
      "Add soaked rice and sauté gently. Add 2 cups of water and salt.",
      "Cover and cook on low heat for 12 minutes until water is absorbed. Serve with raita."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "one-pot",
      "South-Indian"
    ],
    "nutrition": {
      "calories": 250,
      "protein": "5g",
      "carbs": "48g",
      "fat": "5g"
    }
  },
  {
    "id": 54,
    "name": "Lentil and Rice Porridge (Khichdi)",
    "description": "The ultimate Indian comfort food — a simple, nutritious one-pot dish of rice and yellow mung lentils cooked with turmeric and ghee.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥣",
    "ingredients": [
      "basmati rice",
      "yellow lentils"
    ],
    "spices": [
      "ghee",
      "cumin seeds",
      "asafoetida",
      "turmeric",
      "ginger",
      "salt",
      "water"
    ],
    "steps": [
      "Wash rice and yellow lentils together, soak for 15 minutes.",
      "Heat ghee in a pressure cooker. Add cumin seeds and a pinch of asafoetida.",
      "Add grated ginger and sauté. Add the soaked rice and lentils.",
      "Add turmeric, salt, and 4 cups of water (for a mushy consistency).",
      "Pressure cook for 3-4 whistles.",
      "Drizzle with hot ghee and serve warm with pickle, papad, and yogurt."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "comfort food",
      "healthy",
      "easy"
    ],
    "nutrition": {
      "calories": 190,
      "protein": "7g",
      "carbs": "36g",
      "fat": "3g"
    }
  },
  {
    "id": 55,
    "name": "Vegetable Peas Pulao",
    "description": "Mild and fragrant basmati rice cooked with sweet green peas and whole spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍚",
    "ingredients": [
      "basmati rice",
      "green peas"
    ],
    "spices": [
      "ghee",
      "cumin seeds",
      "cinnamon",
      "cloves",
      "bay leaf",
      "green chilies",
      "ginger",
      "salt"
    ],
    "steps": [
      "Soak rice for 20 minutes.",
      "Heat ghee in a pot. Add cumin and whole aromatic spices.",
      "Add sliced onions, green chilies, and ginger. Sauté.",
      "Add green peas and soaked rice. Sauté gently.",
      "Pour in water and salt. Cover and cook on low heat until cooked. Fluff and serve."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "rice-dish",
      "easy"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "5g",
      "carbs": "42g",
      "fat": "4g"
    }
  },
  {
    "id": 56,
    "name": "Kashmiri Sweet Saffron Rice (Kashmiri Pulao)",
    "description": "A premium, sweet pulao made with saffron-infused basmati rice, dry fruits, fresh apples, and grapes.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍎",
    "ingredients": [
      "basmati rice",
      "apples",
      "grapes",
      "pomegranate seeds",
      "cashews"
    ],
    "spices": [
      "ghee",
      "saffron",
      "milk",
      "cinnamon",
      "cloves",
      "cardamom",
      "sugar",
      "salt",
      "almonds",
      "raisins"
    ],
    "steps": [
      "Soak basmati rice. Warm saffron in milk to release color.",
      "Fry almonds, cashews, and raisins in ghee until golden. Set aside.",
      "In the same ghee, sauté whole spices and rice. Add saffron milk, water, a pinch of sugar, and salt.",
      "Cover and cook rice on low. Once cooked, gently fold in chopped apples, grapes, pomegranate, and fried nuts.",
      "Serve hot as a festive side."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "festive",
      "sweet",
      "Kashmiri"
    ],
    "nutrition": {
      "calories": 340,
      "protein": "6g",
      "carbs": "58g",
      "fat": "10g"
    }
  },
  {
    "id": 57,
    "name": "Fragrant Coconut Rice",
    "description": "A popular South Indian dish made with fluffy rice, freshly grated coconut, curry leaves, and mustard seeds.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥥",
    "ingredients": [
      "cooked rice",
      "coconut"
    ],
    "spices": [
      "coconut oil",
      "mustard seeds",
      "black lentils",
      "green chilies",
      "curry leaves",
      "salt"
    ],
    "steps": [
      "Heat coconut oil in a pan. Add mustard seeds, black lentils, green chilies, and curry leaves.",
      "Add fresh grated coconut and stir-fry on low heat for 2 minutes until aromatic.",
      "Add the cooled cooked rice and salt. Toss gently until well combined."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "coconut"
    ],
    "nutrition": {
      "calories": 270,
      "protein": "4g",
      "carbs": "38g",
      "fat": "11g"
    }
  },
  {
    "id": 58,
    "name": "Steamed Rice Cakes (Idli)",
    "description": "Soft, fluffy, and spongy steamed savory cakes made from fermented rice and lentil batter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "⚪",
    "ingredients": [
      "rice batter"
    ],
    "spices": [
      "water",
      "salt",
      "oil"
    ],
    "steps": [
      "Grease idli steamer plates with a drop of oil.",
      "Stir the fermented rice-lentil batter and pour spoonfuls into the molds.",
      "Steam in an idli pot or cooker (without weight) for 10-12 minutes.",
      "Cool slightly, scoop out soft idlis, and serve warm with sambar and coconut chutney."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast",
      "healthy"
    ],
    "nutrition": {
      "calories": 160,
      "protein": "4g",
      "carbs": "34g",
      "fat": "1g"
    }
  },
  {
    "id": 59,
    "name": "Savory Lentil Donuts (Medu Vada)",
    "description": "Crispy on the outside, soft on the inside donut-shaped black lentil fritters, served with chutney.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Hard",
    "image": "🍩",
    "ingredients": [
      "white lentils"
    ],
    "spices": [
      "green chilies",
      "ginger",
      "black pepper",
      "curry leaves",
      "salt",
      "oil"
    ],
    "steps": [
      "Soak white skinless lentils (urad dal) for 4 hours. Grind to a thick, fluffy batter using very little water.",
      "Beat batter with hands to incorporate air. Add green chilies, ginger, pepper, curry leaves, and salt.",
      "Wet hands, shape batter into a ball, make a hole in the center, and slide into hot oil.",
      "Deep fry on medium heat until golden brown and crispy. Serve fresh."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast",
      "crispy"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "7g",
      "carbs": "28g",
      "fat": "11g"
    }
  },
  {
    "id": 60,
    "name": "Onion Tomato Uttapam",
    "description": "Thick savory rice pancakes topped with onions, tomatoes, green chilies, and fresh herbs.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥞",
    "ingredients": [
      "rice batter",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "green chilies",
      "coriander",
      "oil",
      "salt"
    ],
    "steps": [
      "Heat a flat griddle. Pour a ladle of batter and spread into a thick circle.",
      "Generously sprinkle chopped onions, tomatoes, green chilies, and coriander on top.",
      "Press toppings gently. Drizzle oil. Flip and cook toppings side down until caramelized."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast"
    ],
    "nutrition": {
      "calories": 230,
      "protein": "5g",
      "carbs": "38g",
      "fat": "6g"
    }
  },
  {
    "id": 61,
    "name": "Instant Semolina Crepes (Rava Dosa)",
    "description": "Lacy, crispy crepes made instantly with a thin batter of semolina, rice flour, and spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 2,
    "difficulty": "Medium",
    "image": "🌯",
    "ingredients": [
      "semolina",
      "rice flour"
    ],
    "spices": [
      "green chilies",
      "ginger",
      "black pepper",
      "cumin seeds",
      "onions",
      "oil",
      "salt"
    ],
    "steps": [
      "Whisk semolina, rice flour, all-purpose flour, water, cumin seeds, black pepper, ginger, chilies, and salt into a watery thin batter.",
      "Heat a flat pan. Splash batter onto the pan to form a lacy, hole-filled crepe.",
      "Drizzle oil and cook until super crisp. Fold and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast",
      "instant"
    ],
    "nutrition": {
      "calories": 290,
      "protein": "6g",
      "carbs": "48g",
      "fat": "8g"
    }
  },
  {
    "id": 62,
    "name": "South Indian Vegetable Soup (Sambar)",
    "description": "A tangy, spicy South Indian lentil soup cooked with tamarind, mixed vegetables, and unique sambar spice mix.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🥣",
    "ingredients": [
      "yellow lentils",
      "drumsticks",
      "pumpkin",
      "carrots",
      "tomatoes",
      "tamarind"
    ],
    "spices": [
      "sambar powder",
      "mustard seeds",
      "asafoetida",
      "curry leaves",
      "dry red chilies",
      "salt",
      "oil"
    ],
    "steps": [
      "Boil yellow lentils until mushy. Cook chopped vegetables in tamarind water.",
      "Mix cooked lentils and vegetables. Add sambar powder and salt. Simmer for 10 minutes.",
      "Temper with mustard seeds, curry leaves, red chilies, and asafoetida in oil. Pour into sambar."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "tangy",
      "healthy"
    ],
    "nutrition": {
      "calories": 140,
      "protein": "6g",
      "carbs": "20g",
      "fat": "4g"
    }
  },
  {
    "id": 63,
    "name": "Classic Coconut Chutney",
    "description": "An essential South Indian accompaniment made from blended fresh coconut, ginger, and roasted gram.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "5 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥥",
    "ingredients": [
      "coconut",
      "roasted gram"
    ],
    "spices": [
      "green chilies",
      "ginger",
      "mustard seeds",
      "curry leaves",
      "oil",
      "salt"
    ],
    "steps": [
      "Blend fresh coconut, roasted gram, green chilies, ginger, salt, and water into a smooth paste.",
      "Temper with mustard seeds and curry leaves in oil and stir in."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "dip",
      "easy"
    ],
    "nutrition": {
      "calories": 120,
      "protein": "2g",
      "carbs": "6g",
      "fat": "10g"
    }
  },
  {
    "id": 64,
    "name": "Spicy Tomato Onion Chutney",
    "description": "A tangy, fiery chutney made by cooking tomatoes, onions, garlic, and red chilies, then blending.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍅",
    "ingredients": [
      "tomatoes",
      "onions"
    ],
    "spices": [
      "dry red chilies",
      "garlic",
      "mustard seeds",
      "curry leaves",
      "salt",
      "oil"
    ],
    "steps": [
      "Sauté onions, garlic, red chilies, and tomatoes in oil until soft. Cool and blend with salt.",
      "Temper with mustard seeds and curry leaves in oil. Serve with dosa."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "spicy",
      "dip"
    ],
    "nutrition": {
      "calories": 80,
      "protein": "1g",
      "carbs": "8g",
      "fat": "5g"
    }
  },
  {
    "id": 65,
    "name": "Savory Semolina Porridge (Upma)",
    "description": "A quick and healthy South Indian breakfast made from roasted semolina cooked with onions and tempered spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🥣",
    "ingredients": [
      "semolina",
      "onions"
    ],
    "spices": [
      "mustard seeds",
      "green chilies",
      "curry leaves",
      "ginger",
      "cashews",
      "ghee",
      "water",
      "salt"
    ],
    "steps": [
      "Dry roast semolina until fragrant. Set aside.",
      "Heat ghee. Fry mustard seeds, green chilies, curry leaves, and ginger.",
      "Sauté onions until soft. Add water and salt, bring to a boil.",
      "Slowly pour semolina, stirring constantly to avoid lumps. Cook covered on low for 3 minutes."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "quick",
      "South-Indian"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "5g",
      "carbs": "32g",
      "fat": "7g"
    }
  },
  {
    "id": 66,
    "name": "Lacy Rice Pancakes (Appam)",
    "description": "Lacy, bowl-shaped thin rice pancakes with a soft, spongy coconut-infused center.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Hard",
    "image": "🥞",
    "ingredients": [
      "rice batter",
      "coconut milk"
    ],
    "spices": [
      "sugar",
      "yeast",
      "salt"
    ],
    "steps": [
      "Ferment rice batter overnight with yeast, sugar, and coconut milk.",
      "Pour batter into a curved appam pan, swirl to coat edges, steam covered until center is cooked and edges are brown."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "South-Indian",
      "breakfast"
    ],
    "nutrition": {
      "calories": 180,
      "protein": "3g",
      "carbs": "36g",
      "fat": "3g"
    }
  },
  {
    "id": 67,
    "name": "Chicken Korma",
    "description": "A rich Mughlai style chicken curry cooked in an incredibly smooth, aromatic cashew-coconut cream gravy.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍗",
    "ingredients": [
      "chicken",
      "yogurt",
      "onions",
      "cashews"
    ],
    "spices": [
      "cardamom",
      "cloves",
      "ginger-garlic paste",
      "coriander powder",
      "cream",
      "ghee",
      "salt"
    ],
    "steps": [
      "Boil onions and cashews, then blend to a smooth paste.",
      "Heat ghee, sauté whole spices, and add chicken. Sear.",
      "Add onion-cashew paste, whisked yogurt, ginger-garlic paste, coriander powder, and salt.",
      "Simmer covered until chicken is tender. Drizzle cream."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "creamy",
      "royal"
    ],
    "nutrition": {
      "calories": 420,
      "protein": "26g",
      "carbs": "10g",
      "fat": "30g"
    }
  },
  {
    "id": 68,
    "name": "Kadai Chicken",
    "description": "Spicy and flavorful chicken curry cooked in a wok with fresh bell peppers and freshly ground kadai spices.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🥘",
    "ingredients": [
      "chicken",
      "bell peppers",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "kadai masala",
      "ginger-garlic paste",
      "dry red chilies",
      "coriander leaves",
      "oil",
      "salt"
    ],
    "steps": [
      "Sear chicken cubes in wok with oil. Set aside.",
      "Sauté onion and bell pepper squares in same wok. Remove.",
      "Cook tomato-onion gravy with ginger-garlic and freshly ground spices. Add chicken and vegetables, cook until tender."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "spicy",
      "wok-fried"
    ],
    "nutrition": {
      "calories": 370,
      "protein": "28g",
      "carbs": "12g",
      "fat": "22g"
    }
  },
  {
    "id": 69,
    "name": "Spicy Chicken Chettinad",
    "description": "A fiery and highly aromatic South Indian chicken curry featuring freshly roasted coconut and spices.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥘",
    "ingredients": [
      "chicken",
      "coconut",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "chettinad masala",
      "poppy seeds",
      "curry leaves",
      "ginger-garlic",
      "fennel seeds",
      "oil",
      "salt"
    ],
    "steps": [
      "Dry roast coconut, red chilies, fennel, poppy seeds, and grind to paste.",
      "Heat oil. Add curry leaves and onions. Sauté. Add chicken and sear.",
      "Add tomatoes, chettinad paste, salt, and water. Cook until chicken is tender."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "spicy",
      "South-Indian"
    ],
    "nutrition": {
      "calories": 390,
      "protein": "28g",
      "carbs": "14g",
      "fat": "24g"
    }
  },
  {
    "id": 70,
    "name": "Spinach Chicken (Chicken Saagwala)",
    "description": "Tender chicken chunks cooked in a healthy, mildly spiced creamed spinach sauce.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥬",
    "ingredients": [
      "chicken",
      "spinach",
      "onions"
    ],
    "spices": [
      "ginger-garlic",
      "cumin seeds",
      "garam masala",
      "turmeric",
      "cream",
      "salt",
      "oil"
    ],
    "steps": [
      "Blanch and puree spinach. Sauté onions and ginger-garlic paste in oil.",
      "Add chicken cubes and sear. Cook with turmeric and chili powder.",
      "Pour in spinach puree and salt. Simmer for 15 minutes. Finish with cream."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "healthy",
      "spinach"
    ],
    "nutrition": {
      "calories": 340,
      "protein": "30g",
      "carbs": "8g",
      "fat": "20g"
    }
  },
  {
    "id": 71,
    "name": "Goan Chicken Vindaloo",
    "description": "A super fiery Goan chicken curry marinated in a sweet, sour, and spicy red vinegar masala.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🌶️",
    "ingredients": [
      "chicken",
      "potatoes",
      "vinegar"
    ],
    "spices": [
      "kashmiri paste",
      "garlic",
      "ginger",
      "cinnamon",
      "cloves",
      "oil",
      "salt"
    ],
    "steps": [
      "Marinate chicken in paste of red chilies, garlic, ginger, and vinegar overnight.",
      "Sauté onions in oil. Add marinated chicken and cubed potatoes. Sauté.",
      "Add water, cover, and cook until chicken and potatoes are tender."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "spicy",
      "coastal"
    ],
    "nutrition": {
      "calories": 380,
      "protein": "26g",
      "carbs": "18g",
      "fat": "22g"
    }
  },
  {
    "id": 72,
    "name": "Chicken Do Pyaza",
    "description": "Spiced chicken curry cooked with double the quantity of onions, added in two different stages.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🧅",
    "ingredients": [
      "chicken",
      "onions"
    ],
    "spices": [
      "ginger-garlic paste",
      "tomatoes",
      "garam masala",
      "turmeric",
      "chili powder",
      "oil",
      "salt"
    ],
    "steps": [
      "Sauté cubed onions in oil until pink. Set aside.",
      "In same oil, cook chopped onions, ginger-garlic, tomatoes, and spices.",
      "Add chicken and cook until half done. Toss in cubed onions. Simmer until tender."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "easy",
      "onions"
    ],
    "nutrition": {
      "calories": 330,
      "protein": "28g",
      "carbs": "12g",
      "fat": "18g"
    }
  },
  {
    "id": 73,
    "name": "Tandoori Grilled Chicken",
    "description": "Chicken quarters marinated in spiced yogurt and red chilies, grilled in a clay oven or hot oven.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "30 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍗",
    "ingredients": [
      "chicken",
      "yogurt"
    ],
    "spices": [
      "ginger-garlic paste",
      "lemon juice",
      "tandoori masala",
      "mustard oil",
      "kashmiri chili",
      "salt"
    ],
    "steps": [
      "Make slits in chicken. Marinate with lemon juice and salt for 15 minutes.",
      "Marinate again with thick yogurt, mustard oil, ginger-garlic, and tandoori spices for 4 hours.",
      "Bake or grill at high heat (400F/200C) until charred and cooked through."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "grilled",
      "classic"
    ],
    "nutrition": {
      "calories": 290,
      "protein": "32g",
      "carbs": "4g",
      "fat": "16g"
    }
  },
  {
    "id": 74,
    "name": "Chicken Madras",
    "description": "A hot and spicy South Indian chicken curry cooked with coconut milk, curry leaves, and red chili.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍛",
    "ingredients": [
      "chicken",
      "coconut milk",
      "tomatoes"
    ],
    "spices": [
      "madras curry powder",
      "mustard seeds",
      "curry leaves",
      "onions",
      "ginger-garlic",
      "chili",
      "oil",
      "salt"
    ],
    "steps": [
      "Heat oil. Add mustard seeds and curry leaves. Sauté onions and ginger-garlic.",
      "Add tomatoes, madras curry powder, chicken, and sear.",
      "Pour coconut milk and simmer until chicken is fully tender and curry is thick."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "spicy",
      "South-Indian"
    ],
    "nutrition": {
      "calories": 380,
      "protein": "27g",
      "carbs": "10g",
      "fat": "25g"
    }
  },
  {
    "id": 75,
    "name": "Chicken Jalfrezi",
    "description": "Tender chicken stir-fried with bell peppers, onions, and green chilies in a thick, tangy sauce.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Easy",
    "image": "🥗",
    "ingredients": [
      "chicken",
      "bell peppers",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger",
      "garlic",
      "chili powder",
      "turmeric",
      "garam masala",
      "vinegar",
      "oil",
      "salt"
    ],
    "steps": [
      "Sauté chicken strips in oil until white. Set aside.",
      "Sauté onion and bell pepper strips. Add tomatoes, spices, vinegar, and chicken.",
      "Stir-fry on high heat until the gravy coats the chicken."
    ],
    "tags": [
      "non-vegetarian",
      "chicken",
      "quick",
      "easy"
    ],
    "nutrition": {
      "calories": 310,
      "protein": "26g",
      "carbs": "14g",
      "fat": "16g"
    }
  },
  {
    "id": 76,
    "name": "Mutton Korma",
    "description": "Rich and velvety lamb curry cooked in a sweet, mild paste of caramelized onions and roasted cashews.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "45 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍖",
    "ingredients": [
      "mutton",
      "yogurt",
      "onions",
      "cashews"
    ],
    "spices": [
      "ghee",
      "ginger-garlic",
      "cardamom",
      "coriander powder",
      "kewra water",
      "salt"
    ],
    "steps": [
      "Sauté mutton in ghee. Grind fried onions and cashews into a paste.",
      "Cook mutton with yogurt, ginger-garlic, onion-cashew paste, and spices.",
      "Slow cook or pressure cook until meat is tender. Add a drop of kewra water."
    ],
    "tags": [
      "non-vegetarian",
      "mutton",
      "creamy",
      "royal"
    ],
    "nutrition": {
      "calories": 480,
      "protein": "28g",
      "carbs": "12g",
      "fat": "36g"
    }
  },
  {
    "id": 77,
    "name": "Slow-Cooked Mutton Bhuna",
    "description": "Lamb slow-cooked in its own juices with spices, onions, and tomatoes until the sauce is rich and dry.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "50 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍖",
    "ingredients": [
      "mutton",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger-garlic",
      "chili powder",
      "coriander powder",
      "garam masala",
      "oil",
      "salt"
    ],
    "steps": [
      "Sauté onions and ginger-garlic paste. Add mutton. Fry on high heat to sear.",
      "Add tomatoes, dry spices, and salt. Cover and cook on slow heat.",
      "Stir frequently until the mutton is cooked and the gravy is thick and clings to the meat."
    ],
    "tags": [
      "non-vegetarian",
      "mutton",
      "spicy",
      "slow-cooked"
    ],
    "nutrition": {
      "calories": 430,
      "protein": "30g",
      "carbs": "10g",
      "fat": "29g"
    }
  },
  {
    "id": 78,
    "name": "Minced Mutton and Peas (Keema Matar)",
    "description": "Spiced minced lamb cooked with sweet green peas, onions, tomatoes, and aromatic spices.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "25 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🍛",
    "ingredients": [
      "minced mutton",
      "green peas",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger-garlic",
      "green chilies",
      "cumin seeds",
      "garam masala",
      "chili powder",
      "oil",
      "salt"
    ],
    "steps": [
      "Sauté cumin, onions, green chilies, and ginger-garlic. Add tomatoes and spices.",
      "Add minced mutton and sauté on high heat until browned. Add peas, salt, and water.",
      "Simmer covered for 15 minutes. Serve with pav or paratha."
    ],
    "tags": [
      "non-vegetarian",
      "mutton",
      "classic",
      "minced-meat"
    ],
    "nutrition": {
      "calories": 380,
      "protein": "26g",
      "carbs": "12g",
      "fat": "24g"
    }
  },
  {
    "id": 79,
    "name": "Baked Tandoori Fish Tikka",
    "description": "Tender fish chunks marinated in garlic, ginger, yogurt, and spices, baked until charred.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🐟",
    "ingredients": [
      "fish",
      "yogurt"
    ],
    "spices": [
      "ginger-garlic",
      "lemon juice",
      "mustard oil",
      "tikka masala",
      "salt"
    ],
    "steps": [
      "Marinate fish cubes in yogurt, ginger-garlic, lemon, mustard oil, and spices for 1 hour.",
      "Thread onto skewers. Bake at 400F/200C for 12-15 minutes until charred at edges."
    ],
    "tags": [
      "non-vegetarian",
      "fish",
      "tikka",
      "grilled"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "24g",
      "carbs": "4g",
      "fat": "11g"
    }
  },
  {
    "id": 80,
    "name": "Spicy Prawn Masala",
    "description": "Prawns cooked in a semi-dry, highly spiced onion-tomato curry base.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🍤",
    "ingredients": [
      "prawns",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "ginger-garlic",
      "green chilies",
      "turmeric",
      "chili powder",
      "garam masala",
      "salt",
      "oil"
    ],
    "steps": [
      "Sauté onions and green chilies. Add ginger-garlic and tomato puree. Cook.",
      "Add spices and salt. Sauté. Add prawns.",
      "Cook prawns for 5-6 minutes on medium heat until they turn pink and curl (do not overcook)."
    ],
    "tags": [
      "non-vegetarian",
      "seafood",
      "prawns",
      "spicy"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "18g",
      "carbs": "10g",
      "fat": "14g"
    }
  },
  {
    "id": 81,
    "name": "Malabar Coconut Fish Curry",
    "description": "A mild, creamy Kerala Malabar style fish curry cooked in coconut milk and flavored with raw mango and curry leaves.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🐟",
    "ingredients": [
      "fish",
      "coconut milk",
      "tamarind"
    ],
    "spices": [
      "ginger",
      "shallots",
      "curry leaves",
      "turmeric",
      "green chilies",
      "coconut oil",
      "salt"
    ],
    "steps": [
      "Sauté shallots, ginger, green chilies, and curry leaves in coconut oil.",
      "Add turmeric, coconut milk, tamarind juice, and bring to a gentle simmer.",
      "Add fish pieces and cook for 8 minutes. Serve hot with red rice."
    ],
    "tags": [
      "non-vegetarian",
      "fish",
      "coastal",
      "creamy",
      "Kerala"
    ],
    "nutrition": {
      "calories": 320,
      "protein": "21g",
      "carbs": "12g",
      "fat": "21g"
    }
  },
  {
    "id": 82,
    "name": "Indian Scrambled Eggs (Egg Bhurji)",
    "description": "Eggs scrambled with chopped onions, tomatoes, green chilies, and spices.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "5 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🍳",
    "ingredients": [
      "eggs",
      "onions",
      "tomatoes",
      "green chilies"
    ],
    "spices": [
      "ginger",
      "turmeric",
      "chili powder",
      "coriander leaves",
      "butter",
      "oil",
      "salt"
    ],
    "steps": [
      "Sauté chopped onions, ginger, and green chilies in butter and oil. Add tomatoes.",
      "Cook until soft. Add turmeric and chili powder.",
      "Whisk eggs and pour into the pan. Stir continuously until scrambled and dry. Serve with toast."
    ],
    "tags": [
      "non-vegetarian",
      "eggs",
      "quick",
      "breakfast"
    ],
    "nutrition": {
      "calories": 190,
      "protein": "12g",
      "carbs": "6g",
      "fat": "13g"
    }
  },
  {
    "id": 83,
    "name": "Kerala Style Egg Roast",
    "description": "Hard-boiled eggs simmered in a dark, dry spiced onion caramelized gravy.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "10 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🥚",
    "ingredients": [
      "eggs",
      "onions",
      "tomatoes"
    ],
    "spices": [
      "mustard seeds",
      "curry leaves",
      "ginger-garlic",
      "chili powder",
      "fennel powder",
      "pepper",
      "salt",
      "coconut oil"
    ],
    "steps": [
      "Sauté sliced onions, ginger-garlic, curry leaves in coconut oil until brown.",
      "Add tomatoes, fennel powder, red chili, pepper, salt. Cook until soft.",
      "Add halved boiled eggs. Toss gently in gravy. Simmer for 5 minutes."
    ],
    "tags": [
      "non-vegetarian",
      "eggs",
      "Kerala",
      "spicy"
    ],
    "nutrition": {
      "calories": 210,
      "protein": "12g",
      "carbs": "12g",
      "fat": "13g"
    }
  },
  {
    "id": 84,
    "name": "Lamb Shank Stew (Nihari)",
    "description": "A festive, slow-cooked lamb shank stew thickened with whole wheat flour and spiced with ginger and dry ginger powder.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "90 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🍖",
    "ingredients": [
      "lamb shanks",
      "wheat flour",
      "onions"
    ],
    "spices": [
      "nihari masala",
      "ginger-garlic",
      "ghee",
      "ginger juliennes",
      "salt",
      "lemon"
    ],
    "steps": [
      "Sear lamb shanks in ghee. Add ginger-garlic, nihari spices, and cook.",
      "Add lots of water, slow cook for 1.5 hours until meat falls off bone.",
      "Dissolve wheat flour in water. Pour into stew and simmer to thicken.",
      "Garnish with ginger juliennes and lemon."
    ],
    "tags": [
      "non-vegetarian",
      "lamb",
      "slow-cooked",
      "festive"
    ],
    "nutrition": {
      "calories": 510,
      "protein": "36g",
      "carbs": "18g",
      "fat": "32g"
    }
  },
  {
    "id": 85,
    "name": "Bengal Light Fish Curry (Machher Jhol)",
    "description": "A light and healthy Bengali fish curry cooked with potatoes and seasoned with panch phoron.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🐟",
    "ingredients": [
      "fish",
      "potatoes",
      "tomatoes"
    ],
    "spices": [
      "panch phoron",
      "mustard oil",
      "ginger",
      "turmeric",
      "cumin powder",
      "green chilies",
      "salt"
    ],
    "steps": [
      "Marinate fish with turmeric and salt. Fry in mustard oil. Set aside.",
      "In same oil, add panch phoron seeds. Sauté sliced potatoes.",
      "Add ginger paste, tomato, cumin powder, turmeric. Cook. Add water.",
      "Add fish and green chilies. Simmer for 10 minutes until potatoes are tender."
    ],
    "tags": [
      "non-vegetarian",
      "fish",
      "Bengali",
      "healthy"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "21g",
      "carbs": "16g",
      "fat": "10g"
    }
  },
  {
    "id": 86,
    "name": "Goan Prawn Pickle-Curry (Prawn Balchao)",
    "description": "A spicy, tangy, pickle-like Goan prawn dish cooked in a paste of dried red chilies and vinegar.",
    "category": "Indian",
    "type": "non-vegetarian",
    "prepTime": "20 mins",
    "cookTime": "20 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍤",
    "ingredients": [
      "prawns",
      "onions",
      "vinegar"
    ],
    "spices": [
      "kashmiri red chilies",
      "ginger-garlic",
      "sugar",
      "cloves",
      "oil",
      "salt"
    ],
    "steps": [
      "Blend dry red chilies, garlic, ginger, cloves, and vinegar into paste.",
      "Sauté a lot of onions in oil. Add the red paste. Fry.",
      "Add prawns, salt, a pinch of sugar. Cook for 6 minutes until prawns are tender."
    ],
    "tags": [
      "non-vegetarian",
      "seafood",
      "prawns",
      "tangy",
      "Goan"
    ],
    "nutrition": {
      "calories": 260,
      "protein": "17g",
      "carbs": "14g",
      "fat": "15g"
    }
  },
  {
    "id": 87,
    "name": "Garlic Naan",
    "description": "Soft and bubbly restaurant-style leavened flatbread topped with minced garlic and butter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "10 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🫓",
    "ingredients": [
      "all purpose flour",
      "garlic",
      "yogurt"
    ],
    "spices": [
      "yeast",
      "sugar",
      "butter",
      "nigella seeds",
      "salt",
      "water"
    ],
    "steps": [
      "Knead dough with flour, yeast, sugar, yogurt, and warm water. Rest for 2 hours.",
      "Roll into tear-drop shapes. Top with minced garlic and nigella seeds.",
      "Bake on hot skillet, then flip over open flame to char. Brush with butter."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "bread",
      "classic"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "6g",
      "carbs": "44g",
      "fat": "5g"
    }
  },
  {
    "id": 88,
    "name": "Butter Chapati (Roti)",
    "description": "Everyday Indian whole wheat flatbread, roasted on a griddle and brushed with butter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🫓",
    "ingredients": [
      "whole wheat flour"
    ],
    "spices": [
      "water",
      "butter",
      "salt"
    ],
    "steps": [
      "Knead whole wheat flour, water, and salt into soft dough. Rest for 15 minutes.",
      "Roll into thin circular disks. Cook on hot griddle.",
      "Puff over open flame. Brush with melted butter."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "bread",
      "daily-essential"
    ],
    "nutrition": {
      "calories": 110,
      "protein": "3g",
      "carbs": "22g",
      "fat": "2g"
    }
  },
  {
    "id": 89,
    "name": "Fried Puffed Bread (Poori)",
    "description": "Deep-fried, golden, puffed-up whole wheat flatbreads, perfect with potato bhaji.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🫓",
    "ingredients": [
      "whole wheat flour"
    ],
    "spices": [
      "oil",
      "water",
      "salt"
    ],
    "steps": [
      "Knead flour and water into a stiff dough (harder than roti dough).",
      "Roll into small, thick circles. Do not use dry flour (use oil).",
      "Slide into hot oil, press gently to puff up. Fry until golden."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "bread",
      "fried",
      "breakfast"
    ],
    "nutrition": {
      "calories": 180,
      "protein": "4g",
      "carbs": "24g",
      "fat": "8g"
    }
  },
  {
    "id": 90,
    "name": "Puffed Fried Bread (Bhatura)",
    "description": "Soft, thick, leavened deep-fried flatbread, traditionally served with chickpea curry (Chole).",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🫓",
    "ingredients": [
      "all purpose flour",
      "yogurt"
    ],
    "spices": [
      "baking powder",
      "sugar",
      "semolina",
      "oil",
      "salt",
      "water"
    ],
    "steps": [
      "Mix flour, yogurt, baking powder, sugar, semolina, and knead. Rest for 2 hours.",
      "Roll into large oval sheets. Deep fry in hot oil until fully puffed."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "bread",
      "fried",
      "classic"
    ],
    "nutrition": {
      "calories": 290,
      "protein": "6g",
      "carbs": "42g",
      "fat": "11g"
    }
  },
  {
    "id": 91,
    "name": "Potato Stuffed Flatbread (Aloo Paratha)",
    "description": "Popular North Indian breakfast flatbread stuffed with spiced mashed potato filling.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥞",
    "ingredients": [
      "whole wheat flour",
      "potatoes"
    ],
    "spices": [
      "green chilies",
      "cumin powder",
      "coriander",
      "butter",
      "salt"
    ],
    "steps": [
      "Mix mashed potatoes with salt, chilies, cumin powder, and coriander leaves.",
      "Stuff potato mix inside wheat dough ball. Roll out carefully.",
      "Roast on skillet with butter on both sides until golden spots appear."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "stuffed-bread"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "5g",
      "carbs": "44g",
      "fat": "9g"
    }
  },
  {
    "id": 92,
    "name": "Paneer Stuffed Flatbread (Paneer Paratha)",
    "description": "Whole wheat flatbread stuffed with spiced crumbled paneer, roasted with butter.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥞",
    "ingredients": [
      "whole wheat flour",
      "paneer"
    ],
    "spices": [
      "green chilies",
      "coriander leaves",
      "garam masala",
      "butter",
      "salt"
    ],
    "steps": [
      "Mix crumbled paneer, coriander, chilies, garam masala, and salt.",
      "Stuff paneer mixture inside wheat dough, roll, and roast on skillet with butter."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "stuffed-bread"
    ],
    "nutrition": {
      "calories": 320,
      "protein": "11g",
      "carbs": "38g",
      "fat": "13g"
    }
  },
  {
    "id": 93,
    "name": "Cauliflower Stuffed Flatbread (Gobi Paratha)",
    "description": "Griddled whole wheat flatbread filled with seasoned grated cauliflower.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🥞",
    "ingredients": [
      "whole wheat flour",
      "cauliflower"
    ],
    "spices": [
      "ginger-green chili",
      "coriander",
      "carom seeds",
      "butter",
      "salt"
    ],
    "steps": [
      "Grate cauliflower. Squeeze out excess water. Toss with spices and salt.",
      "Stuff in dough ball, roll thinly, cook on skillet with butter."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "breakfast",
      "stuffed-bread"
    ],
    "nutrition": {
      "calories": 240,
      "protein": "5g",
      "carbs": "36g",
      "fat": "8g"
    }
  },
  {
    "id": 94,
    "name": "Gram Flour Flatbread (Missi Roti)",
    "description": "A savory Punjabi flatbread made from wheat flour, chickpea flour, and fresh herbs.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🫓",
    "ingredients": [
      "whole wheat flour",
      "gram flour"
    ],
    "spices": [
      "onions",
      "green chilies",
      "carom seeds",
      "turmeric",
      "ghee",
      "salt"
    ],
    "steps": [
      "Knead wheat flour, gram flour, chopped onion, carom seeds, turmeric, and salt.",
      "Roll and roast on flat pan. Brush with hot ghee."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "bread",
      "healthy"
    ],
    "nutrition": {
      "calories": 160,
      "protein": "6g",
      "carbs": "26g",
      "fat": "4g"
    }
  },
  {
    "id": 95,
    "name": "Potato Samosa",
    "description": "Crispy fried pastry cones filled with spiced potatoes and green peas, the absolute king of Indian snacks.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "25 mins",
    "cookTime": "15 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🔺",
    "ingredients": [
      "potatoes",
      "green peas",
      "all purpose flour"
    ],
    "spices": [
      "carom seeds",
      "ginger",
      "green chilies",
      "coriander powder",
      "garam masala",
      "salt",
      "oil"
    ],
    "steps": [
      "Knead flour, carom seeds, oil, water. Sauté potatoes, peas, spices.",
      "Roll dough, cut in half, shape into cones, fill with potato, seal edges, deep fry."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "snack",
      "crispy",
      "fried"
    ],
    "nutrition": {
      "calories": 260,
      "protein": "4g",
      "carbs": "32g",
      "fat": "13g"
    }
  },
  {
    "id": 96,
    "name": "Crispy Onion Fritters (Onion Pakoda)",
    "description": "Slices of onions mixed in spiced gram flour batter and fried to crispy golden perfection.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "10 mins",
    "servings": 3,
    "difficulty": "Easy",
    "image": "🧅",
    "ingredients": [
      "onions",
      "gram flour"
    ],
    "spices": [
      "green chilies",
      "carom seeds",
      "turmeric",
      "chili powder",
      "coriander",
      "oil",
      "salt"
    ],
    "steps": [
      "Mix sliced onions with gram flour, spices, salt, and minimal water to form a dry sticky coat.",
      "Drop small portions into hot oil. Deep fry until crispy and golden brown."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "snack",
      "fried",
      "crispy"
    ],
    "nutrition": {
      "calories": 180,
      "protein": "4g",
      "carbs": "18g",
      "fat": "10g"
    }
  },
  {
    "id": 97,
    "name": "Tapioca Pearl Stir-Fry (Sabudana Khichdi)",
    "description": "A light, gluten-free stir-fry of tapioca pearls, potatoes, and peanuts, popular during fasts.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "10 mins",
    "servings": 2,
    "difficulty": "Medium",
    "image": "⚪",
    "ingredients": [
      "tapioca pearls",
      "potatoes",
      "peanuts"
    ],
    "spices": [
      "cumin seeds",
      "green chilies",
      "ghee",
      "curry leaves",
      "lemon juice",
      "salt"
    ],
    "steps": [
      "Soak tapioca pearls for 5 hours. Sauté cumin, chilies, curry leaves, potatoes in ghee.",
      "Add crushed roasted peanuts, tapioca, salt, and stir-fry. Finish with lemon."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "gluten-free",
      "breakfast",
      "fasting"
    ],
    "nutrition": {
      "calories": 320,
      "protein": "5g",
      "carbs": "54g",
      "fat": "10g"
    }
  },
  {
    "id": 98,
    "name": "Lentil Dumplings in Yogurt (Dahi Bhalla)",
    "description": "Soft fried lentil dumplings soaked in sweetened yogurt and topped with tangy chutneys.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "20 mins",
    "cookTime": "15 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥣",
    "ingredients": [
      "white lentils",
      "yogurt"
    ],
    "spices": [
      "cumin seeds",
      "salt",
      "sweet chutney",
      "green chutney",
      "pomegranate",
      "oil"
    ],
    "steps": [
      "Grind soaked lentils, beat fluffy, fry into dumplings. Soak in warm water, squeeze.",
      "Pour sweet thick yogurt over dumplings. Drizzle sweet and spicy chutneys. Sprinkle cumin."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "cold-chaat",
      "snack"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "8g",
      "carbs": "36g",
      "fat": "12g"
    }
  },
  {
    "id": 99,
    "name": "Puffed Rice Snack (Bhel Puri)",
    "description": "A quick, tangy, and crunchy Mumbai street chaat made with puffed rice, veggies, and chutneys.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "10 mins",
    "cookTime": "5 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🍿",
    "ingredients": [
      "puffed rice",
      "potatoes",
      "onions",
      "peanuts"
    ],
    "spices": [
      "sev",
      "tomatoes",
      "sweet chutney",
      "green chutney",
      "lemon juice",
      "coriander",
      "salt"
    ],
    "steps": [
      "In a bowl, mix puffed rice, boiled potatoes, chopped onions, tomatoes, and roasted peanuts.",
      "Add sweet and spicy chutneys, lemon juice, salt, and toss rapidly. Top with sev."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "street-food",
      "quick",
      "snack"
    ],
    "nutrition": {
      "calories": 160,
      "protein": "3g",
      "carbs": "28g",
      "fat": "4g"
    }
  },
  {
    "id": 100,
    "name": "Grilled Paneer Skewers (Paneer Tikka)",
    "description": "Cubes of paneer, bell peppers, and onions marinated in a spiced yogurt mix and grilled.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "15 mins",
    "servings": 3,
    "difficulty": "Medium",
    "image": "🍢",
    "ingredients": [
      "paneer",
      "bell peppers",
      "onions",
      "yogurt"
    ],
    "spices": [
      "ginger-garlic",
      "lemon juice",
      "mustard oil",
      "tikka masala",
      "salt"
    ],
    "steps": [
      "Marinate paneer, onion, and bell pepper squares in spiced yogurt and mustard oil.",
      "Thread onto skewers and bake or grill on hot pan until edges are charred."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "grilled",
      "starter"
    ],
    "nutrition": {
      "calories": 280,
      "protein": "14g",
      "carbs": "8g",
      "fat": "21g"
    }
  },
  {
    "id": 101,
    "name": "Syrup Soaked Milk Balls (Gulab Jamun)",
    "description": "Deep-fried milk solid dumplings soaked in a warm, cardamom-scented sugar syrup.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🔴",
    "ingredients": [
      "milk powder",
      "all purpose flour"
    ],
    "spices": [
      "baking powder",
      "ghee",
      "sugar",
      "cardamom",
      "rose water",
      "water"
    ],
    "steps": [
      "Knead milk powder, flour, baking powder, ghee, milk into soft dough. Roll small balls.",
      "Make sugar syrup with sugar, water, cardamom, rose water. Keep warm.",
      "Deep fry balls on very low heat until dark brown. Soak in warm syrup for 2 hours."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "sweet",
      "festival-classic"
    ],
    "nutrition": {
      "calories": 290,
      "protein": "4g",
      "carbs": "48g",
      "fat": "9g"
    }
  },
  {
    "id": 102,
    "name": "Sweet Carrot Pudding (Carrot Halwa)",
    "description": "Warm, rich pudding made of grated carrots simmered in milk, sugar, and ghee, topped with nuts.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "30 mins",
    "servings": 4,
    "difficulty": "Medium",
    "image": "🥕",
    "ingredients": [
      "carrots",
      "milk"
    ],
    "spices": [
      "sugar",
      "ghee",
      "cardamom",
      "cashews",
      "raisins"
    ],
    "steps": [
      "Grate carrots. Sauté in ghee for 5 minutes.",
      "Add milk and simmer until milk is completely evaporated.",
      "Add sugar and ghee. Stir-fry on medium until deep orange-red. Garnish with nuts."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "sweet",
      "winter-special"
    ],
    "nutrition": {
      "calories": 270,
      "protein": "4g",
      "carbs": "36g",
      "fat": "12g"
    }
  },
  {
    "id": 103,
    "name": "Yellow Lentil Sweet Pudding (Moong Dal Halwa)",
    "description": "A rich, slow-cooked winter dessert made of grounded split yellow lentils sautéed in pure ghee.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "15 mins",
    "cookTime": "40 mins",
    "servings": 4,
    "difficulty": "Hard",
    "image": "🥣",
    "ingredients": [
      "yellow lentils",
      "milk"
    ],
    "spices": [
      "sugar",
      "ghee",
      "cardamom",
      "almonds",
      "pistachios"
    ],
    "steps": [
      "Soak lentils, grind to coarse paste. Sauté paste in ghee on low heat until golden.",
      "Add warm milk, water, sugar, cardamom and stir continuously until thickened and releases ghee."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "sweet",
      "rich"
    ],
    "nutrition": {
      "calories": 390,
      "protein": "6g",
      "carbs": "44g",
      "fat": "21g"
    }
  },
  {
    "id": 104,
    "name": "Mango Yogurt Shake (Mango Lassi)",
    "description": "A cooling, thick beverage made of blended sweet mango pulp, fresh yogurt, and milk.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "2 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "🥭",
    "ingredients": [
      "mango pulp",
      "yogurt"
    ],
    "spices": [
      "milk",
      "sugar",
      "cardamom",
      "ice cubes"
    ],
    "steps": [
      "In a blender, blend mango pulp, yogurt, milk, sugar, and cardamoms until frothy.",
      "Pour into tall glasses and serve chilled."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "beverage",
      "cooling",
      "mango"
    ],
    "nutrition": {
      "calories": 190,
      "protein": "5g",
      "carbs": "32g",
      "fat": "4g"
    }
  },
  {
    "id": 105,
    "name": "Spiced Indian Tea (Masala Chai)",
    "description": "Strong, milky Indian tea brewed with black tea leaves, crushed ginger, cardamom, and spices.",
    "category": "Indian",
    "type": "vegetarian",
    "prepTime": "5 mins",
    "cookTime": "5 mins",
    "servings": 2,
    "difficulty": "Easy",
    "image": "☕",
    "ingredients": [
      "milk",
      "black tea"
    ],
    "spices": [
      "ginger",
      "cardamom",
      "cloves",
      "black pepper",
      "cinnamon",
      "sugar",
      "water"
    ],
    "steps": [
      "Boil water with crushed ginger, cardamom, black pepper, and cinnamon.",
      "Add black tea leaves and simmer for 2 minutes. Add milk and sugar.",
      "Bring to a boil, let it bubble up, strain into cups, and serve hot."
    ],
    "tags": [
      "vegetarian",
      "Indian",
      "beverage",
      "daily-essential"
    ],
    "nutrition": {
      "calories": 90,
      "protein": "3g",
      "carbs": "12g",
      "fat": "3g"
    }
  }
];

module.exports = recipes;
