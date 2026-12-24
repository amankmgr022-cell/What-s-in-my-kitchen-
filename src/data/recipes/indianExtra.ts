import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 60 additional authentic Indian recipes (rec-101 to rec-160)
export const indianExtraRecipes: Recipe[] = [
  makeRecipe(
    'rec-101', 'Masala Dosa',
    'Crisp fermented rice and lentil crepe filled with warmly spiced mashed potato masala.',
    'Indian', 'vegan', 20, 20, 'Medium', 4, '',
    [['Dosa Batter', 3, 'cups'], ['Potato', 4, 'medium'], ['Onion', 1, 'medium'], ['Mustard Seeds', 1, 'tsp'], ['Turmeric', 0.5, 'tsp']],
    [['Curry Leaves', 10, 'leaves'], ['Green Chili', 2, 'pcs'], ['Oil', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Boil potatoes until tender, peel, and coarsely mash.',
      'Heat oil in a skillet, crackle mustard seeds and curry leaves, then saute sliced onion and green chili until soft.',
      'Stir in turmeric, mashed potatoes, and salt; cook 3 minutes and set aside.',
      'Spread a thin ladle of dosa batter on a hot lightly greased griddle, drizzle oil around the edges, and cook until crisp and golden.',
      'Spoon spiced potato filling across the center, fold, and serve hot with chutney or sambar.',
    ]
  ),
  makeRecipe(
    'rec-102', 'Steamed Idli',
    'Soft, fluffy South Indian steamed rice and urad dal cakes ideal for breakfast.',
    'Indian', 'vegan', 15, 15, 'Easy', 4, '',
    [['Idli Batter', 3, 'cups'], ['Salt', 0.5, 'tsp']],
    [['Oil', 1, 'tsp']],
    [
      'Stir idli batter gently with salt without deflating the fermented air bubbles.',
      'Lightly grease idli steamer molds with oil and bring water in the steamer base to a rolling boil.',
      'Spoon batter into each cavity until three-quarters full.',
      'Cover and steam on medium heat for 10 to 12 minutes until a toothpick comes out clean.',
      'Rest 2 minutes off the heat, unmold with a wet spoon, and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-103', 'South Indian Sambar',
    'Tangy, aromatic lentil and mixed vegetable stew simmered with tamarind and sambar powder.',
    'Indian', 'vegan', 15, 30, 'Medium', 4, '',
    [['Toor Dal', 1, 'cup'], ['Tamarind Paste', 2, 'tbsp'], ['Sambar Powder', 2, 'tbsp'], ['Carrot', 2, 'cups'], ['Shallots', 8, 'pcs']],
    [['Mustard Seeds', 1, 'tsp'], ['Curry Leaves', 10, 'leaves'], ['Tomato', 1, 'medium'], ['Oil', 1, 'tbsp']],
    [
      'Pressure-cook rinsed toor dal with water and a pinch of turmeric until soft and creamy.',
      'Simmer chopped carrot, tomato, and shallots in water with tamarind paste, sambar powder, and salt for 12 minutes.',
      'Fold in the cooked dal and simmer another 5 minutes until slightly thickened.',
      'Temper mustard seeds and curry leaves in hot oil until fragrant and pour over the stew.',
      'Stir gently and serve hot with idli, dosa, or steamed rice.',
    ]
  ),
  makeRecipe(
    'rec-104', 'Pepper Tomato Rasam',
    'Light, restorative South Indian broth spiced with cracked black pepper, cumin, garlic, and tamarind.',
    'Indian', 'vegan', 10, 20, 'Easy', 4, '',
    [['Tomato', 2, 'medium'], ['Tamarind Paste', 1, 'tbsp'], ['Black Pepper', 1, 'tsp'], ['Cumin Seeds', 1, 'tsp'], ['Garlic', 4, 'cloves']],
    [['Mustard Seeds', 0.5, 'tsp'], ['Curry Leaves', 8, 'leaves'], ['Cilantro', 2, 'tbsp'], ['Oil', 1, 'tbsp']],
    [
      'Coarsely crush black pepper, cumin seeds, and garlic together.',
      'Simmer crushed tomatoes with tamarind paste, salt, water, and the spice paste for 10 minutes.',
      'Reduce heat before it boils vigorously so the broth stays aromatic and clear.',
      'Crack mustard seeds and curry leaves in hot oil and swirl into the rasam.',
      'Top with chopped cilantro and serve warm as soup or over rice.',
    ]
  ),
  makeRecipe(
    'rec-105', 'Rava Upma',
    'Savory roasted semolina breakfast porridge studded with mustard seeds, ginger, and vegetables.',
    'Indian', 'vegan', 10, 15, 'Easy', 3, '',
    [['Semolina', 1, 'cup'], ['Onion', 1, 'small'], ['Mustard Seeds', 1, 'tsp'], ['Green Peas', 0.5, 'cup'], ['Water', 2.5, 'cups']],
    [['Ginger', 1, 'tsp'], ['Curry Leaves', 8, 'leaves'], ['Cashews', 2, 'tbsp'], ['Lemon Juice', 1, 'tbsp']],
    [
      'Dry-roast semolina in a pan over medium-low heat for 3 minutes until fragrant; transfer to a plate.',
      'Saute mustard seeds, curry leaves, cashews, onion, ginger, and peas in oil until softened.',
      'Pour in water with salt and bring to a boil.',
      'Slowly sprinkle in roasted semolina while stirring continuously to prevent lumps.',
      'Cover on low heat for 3 minutes, fluff with lemon juice, and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-106', 'Kanda Poha',
    'Light flattened rice tossed with caramelized onions, turmeric, roasted peanuts, and fresh lime.',
    'Indian', 'vegan', 10, 12, 'Easy', 3, '',
    [['Flattened Rice', 2, 'cups'], ['Onion', 1, 'large'], ['Roasted Peanuts', 0.25, 'cup'], ['Turmeric', 0.5, 'tsp'], ['Mustard Seeds', 1, 'tsp']],
    [['Curry Leaves', 8, 'leaves'], ['Green Chili', 1, 'pc'], ['Cilantro', 2, 'tbsp'], ['Lime Juice', 1, 'tbsp']],
    [
      'Rinse flattened rice in a colander until softened, then drain well for 5 minutes.',
      'Heat oil, pop mustard seeds and curry leaves, then saute sliced onion and green chili until translucent.',
      'Add turmeric, roasted peanuts, and salt, tossing briefly.',
      'Fold in the drained poha, cover, and steam on low heat for 3 minutes.',
      'Finish with fresh lime juice and chopped cilantro before serving.',
    ]
  ),
  makeRecipe(
    'rec-107', 'Ven Pongal',
    'Comforting South Indian savory rice and moong dal porridge tempered with black pepper and ghee.',
    'Indian', 'vegetarian', 10, 25, 'Easy', 4, '',
    [['Rice', 1, 'cup'], ['Yellow Moong Dal', 0.5, 'cup'], ['Ghee', 2, 'tbsp'], ['Black Pepper', 1, 'tsp'], ['Cumin Seeds', 1, 'tsp']],
    [['Ginger', 1, 'tsp'], ['Cashews', 2, 'tbsp'], ['Curry Leaves', 8, 'leaves']],
    [
      'Dry-roast moong dal lightly until aromatic, then combine with rinsed rice, salt, and 4 cups water.',
      'Pressure-cook or simmer until very soft and lightly mash into a creamy porridge.',
      'Heat ghee in a small pan and toast cumin seeds, cracked black pepper, cashews, ginger, and curry leaves.',
      'Pour the fragrant tempering over the hot rice-lentil mixture.',
      'Stir gently and serve immediately while creamy.',
    ]
  ),
  makeRecipe(
    'rec-108', 'Onion Uttapam',
    'Thick savory fermented lentil-rice pancake topped with crisp onions, tomato, and cilantro.',
    'Indian', 'vegan', 10, 15, 'Easy', 3, '',
    [['Dosa Batter', 2.5, 'cups'], ['Onion', 1, 'medium'], ['Tomato', 1, 'small'], ['Cilantro', 3, 'tbsp']],
    [['Green Chili', 1, 'pc'], ['Oil', 1.5, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Mix finely chopped onion, tomato, green chili, cilantro, and a pinch of salt in a bowl.',
      'Ladle a thick round of dosa batter onto a hot lightly greased griddle without spreading thin.',
      'Scatter the vegetable topping generously over the surface and press gently into the batter.',
      'Cover and cook on medium-low heat for 3 minutes until golden underneath, drizzle oil, and flip briefly.',
      'Serve warm with coconut chutney or sambar.',
    ]
  ),
  makeRecipe(
    'rec-109', 'Medu Vada',
    'Crisp golden savory urad dal fritters seasoned with black pepper, ginger, and curry leaves.',
    'Indian', 'vegan', 20, 20, 'Hard', 4, '',
    [['Urad Dal', 1, 'cup'], ['Ginger', 1, 'tbsp'], ['Black Pepper', 0.5, 'tsp'], ['Curry Leaves', 10, 'leaves'], ['Oil', 2, 'cups']],
    [['Green Chili', 1, 'pc'], ['Onion', 1, 'small'], ['Salt', 1, 'tsp']],
    [
      'Soak urad dal 3 hours, drain well, and grind with minimal water into a thick fluffy airy batter.',
      'Fold in grated ginger, crushed pepper, curry leaves, green chili, and salt.',
      'With wet hands, shape small patties and press a hole in the center of each ring.',
      'Slide gently into medium-hot oil and fry until deeply golden and crisp outside.',
      'Drain on paper towels and serve hot with chutney.',
    ]
  ),
  makeRecipe(
    'rec-110', 'Kerala Appam',
    'Lacy fermented rice hoppers with soft pillowy centers and crisp delicate edges.',
    'Indian', 'vegan', 15, 15, 'Medium', 4, '',
    [['Appam Batter', 3, 'cups'], ['Coconut Milk', 0.5, 'cup'], ['Sugar', 1, 'tsp'], ['Salt', 0.5, 'tsp']],
    [['Oil', 1, 'tsp']],
    [
      'Whisk coconut milk, sugar, and salt into the fermented appam batter until pourable.',
      'Heat a rounded appam pan over medium heat and grease lightly.',
      'Pour a ladle of batter into the center and swirl the pan so a thin rim coats the sides.',
      'Cover and cook 2 minutes until edges turn crisp and the center sets soft.',
      'Slide out carefully and serve warm with stew or curry.',
    ]
  ),
  makeRecipe(
    'rec-111', 'Kerala Avial',
    'Mixed seasonal vegetables gently coated in fresh coconut, cumin, yogurt, and curry leaves.',
    'Indian', 'vegetarian', 20, 20, 'Medium', 4, '',
    [['Mixed Vegetables', 4, 'cups'], ['Grated Coconut', 1, 'cup'], ['Yogurt', 0.5, 'cup'], ['Cumin Seeds', 1, 'tsp'], ['Curry Leaves', 10, 'leaves']],
    [['Green Chili', 2, 'pcs'], ['Turmeric', 0.5, 'tsp'], ['Coconut Oil', 1.5, 'tbsp']],
    [
      'Cut carrot, beans, potato, and pumpkin into even batons and simmer with turmeric, salt, and little water until tender.',
      'Grind grated coconut, cumin seeds, and green chilies into a coarse paste.',
      'Fold the coconut paste gently into the vegetables and cook 3 minutes until coated.',
      'Take off the heat and stir in whisked yogurt so it does not curdle.',
      'Drizzle raw coconut oil and scatter fresh curry leaves over the top.',
    ]
  ),
  makeRecipe(
    'rec-112', 'Chole Bhature',
    'Richly spiced Punjabi chickpea curry paired with puffy golden fried leavened flatbread.',
    'Indian', 'vegetarian', 25, 35, 'Hard', 4, '',
    [['Chickpeas', 2, 'cups'], ['All-Purpose Flour', 2, 'cups'], ['Yogurt', 0.5, 'cup'], ['Onion', 2, 'medium'], ['Tomato', 2, 'medium']],
    [['Chole Masala', 2, 'tbsp'], ['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Oil', 2, 'cups']],
    [
      'Knead flour, yogurt, a pinch of salt, baking powder, and warm water into a soft dough; rest 30 minutes.',
      'Saute onion, ginger, and garlic until deep golden, then add pureed tomatoes and chole masala.',
      'Simmer soaked cooked chickpeas in the spiced gravy for 15 minutes, lightly mashing a few to thicken.',
      'Roll dough into discs and deep-fry in hot oil, pressing gently until puffed and golden.',
      'Serve hot bhature immediately alongside thick spiced chole.',
    ]
  ),
  makeRecipe(
    'rec-113', 'Rajma Chawal',
    'Slow-simmered red kidney bean curry in a savory onion-tomato masala served over basmati rice.',
    'Indian', 'vegan', 15, 40, 'Easy', 4, '',
    [['Kidney Beans', 2, 'cups'], ['Tomato', 3, 'medium'], ['Onion', 1, 'large'], ['Basmati Rice', 1.5, 'cups'], ['Garam Masala', 1, 'tsp']],
    [['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Cumin Powder', 1, 'tsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Simmer rinsed basmati rice until fluffy and set aside.',
      'Saute finely chopped onion until golden, then stir in ginger, garlic, and pureed tomatoes.',
      'Add cumin powder, chili powder, turmeric, and salt; cook until oil separates.',
      'Pour in tender cooked kidney beans with their cooking liquid and simmer 15 minutes, mashing slightly.',
      'Finish with garam masala and cilantro; serve spooned over hot rice.',
    ]
  ),
  makeRecipe(
    'rec-114', 'Mumbai Pav Bhaji',
    'Buttery spiced mashed vegetable medley served with toasted soft dinner rolls.',
    'Indian', 'vegetarian', 20, 25, 'Medium', 4, '',
    [['Potato', 3, 'medium'], ['Cauliflower', 1.5, 'cups'], ['Green Peas', 0.75, 'cup'], ['Pav Bhaji Masala', 2, 'tbsp'], ['Butter', 4, 'tbsp']],
    [['Dinner Rolls', 8, 'pcs'], ['Bell Pepper', 1, 'medium'], ['Tomato', 2, 'medium'], ['Lemon Juice', 1, 'tbsp']],
    [
      'Boil potatoes, cauliflower, and peas until very soft; drain and mash thoroughly.',
      'Saute onion, bell pepper, and tomato in butter until softened, then stir in pav bhaji masala.',
      'Fold in the mashed vegetables with water and simmer 10 minutes, mashing until velvety.',
      'Toast halved dinner rolls in a buttered skillet until lightly golden.',
      'Serve bhaji topped with a pat of butter, lemon juice, and warm toasted pav.',
    ]
  ),
  makeRecipe(
    'rec-115', 'Khaman Dhokla',
    'Spongy steamed Gujarati gram flour cakes finished with a sweet-tangy mustard seed tempering.',
    'Indian', 'vegan', 15, 20, 'Medium', 4, '',
    [['Gram Flour', 1.5, 'cups'], ['Lemon Juice', 2, 'tbsp'], ['Sugar', 2, 'tbsp'], ['Mustard Seeds', 1, 'tsp'], ['Turmeric', 0.25, 'tsp']],
    [['Green Chili', 2, 'pcs'], ['Curry Leaves', 8, 'leaves'], ['Cilantro', 2, 'tbsp'], ['Oil', 1.5, 'tbsp']],
    [
      'Whisk gram flour, water, turmeric, salt, half the sugar, and lemon juice into a smooth batter.',
      'Stir in baking soda just before pouring into a greased steaming tin and steam 15 minutes until springy.',
      'Heat oil in a small pan, crackle mustard seeds, curry leaves, and slit green chilies.',
      'Add half a cup water and remaining sugar; simmer 1 minute to form tempering syrup.',
      'Cut cooled dhokla into squares, spoon syrup evenly over top, and garnish with cilantro.',
    ]
  ),
  makeRecipe(
    'rec-116', 'Onion Pakora',
    'Crisp spiced chickpea-flour onion fritters perfect for rainy afternoons with chutney.',
    'Indian', 'vegan', 10, 15, 'Easy', 4, '',
    [['Onion', 2, 'large'], ['Gram Flour', 1, 'cup'], ['Rice Flour', 2, 'tbsp'], ['Cumin Seeds', 0.5, 'tsp'], ['Oil', 2, 'cups']],
    [['Red Chili Powder', 0.5, 'tsp'], ['Turmeric', 0.25, 'tsp'], ['Cilantro', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Toss thinly sliced onions with salt and rest 5 minutes so they release moisture.',
      'Sprinkle in gram flour, rice flour, cumin seeds, turmeric, chili powder, and chopped cilantro.',
      'Mix with just enough water for the batter to lightly coat every onion strand.',
      'Drop small craggy clusters into medium-hot oil and fry until crisp and golden brown.',
      'Drain on paper towels and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-117', 'Punjabi Samosa',
    'Flaky triangular pastry pockets filled with spiced potato and green peas.',
    'Indian', 'vegan', 30, 25, 'Hard', 6, '',
    [['All-Purpose Flour', 2, 'cups'], ['Potato', 4, 'medium'], ['Green Peas', 0.75, 'cup'], ['Cumin Seeds', 1, 'tsp'], ['Oil', 2, 'cups']],
    [['Garam Masala', 1, 'tsp'], ['Coriander Powder', 1, 'tsp'], ['Carom Seeds', 0.5, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Rub 3 tbsp oil into flour with salt and carom seeds, bind with cool water into a stiff dough, and rest 20 minutes.',
      'Saute cumin seeds, boiled cubed potatoes, peas, coriander powder, garam masala, and salt; cool completely.',
      'Divide dough into ovals, cut in half, shape each into a cone, fill with potato masala, and seal edges firmly.',
      'Fry slowly in medium-low oil until blistered, flaky, and evenly golden brown.',
      'Drain well and serve crisp with mint or tamarind chutney.',
    ]
  ),
  makeRecipe(
    'rec-118', 'Moong Dal Khichdi',
    'Wholesome one-pot comfort dish of softly simmered rice, yellow split moong dal, and cumin.',
    'Indian', 'vegetarian', 10, 25, 'Easy', 4, '',
    [['Rice', 0.75, 'cup'], ['Yellow Moong Dal', 0.75, 'cup'], ['Ghee', 2, 'tbsp'], ['Cumin Seeds', 1, 'tsp'], ['Turmeric', 0.5, 'tsp']],
    [['Ginger', 1, 'tsp'], ['Green Peas', 0.5, 'cup'], ['Salt', 1, 'tsp']],
    [
      'Rinse rice and moong dal together until water runs clear.',
      'Warm ghee in a pot, toast cumin seeds and grated ginger, then toss in rice, dal, turmeric, and salt.',
      'Pour in 4 cups water and add green peas.',
      'Simmer covered or pressure-cook until soft, creamy, and lightly porridge-like.',
      'Serve warm with an extra drizzle of ghee.',
    ]
  ),
  makeRecipe(
    'rec-119', 'Punjabi Kadhi Pakora',
    'Tangy simmered yogurt and gram flour curry studded with soft spiced gram flour fritters.',
    'Indian', 'vegetarian', 20, 35, 'Medium', 4, '',
    [['Yogurt', 1.5, 'cups'], ['Gram Flour', 1, 'cup'], ['Onion', 1, 'medium'], ['Turmeric', 0.5, 'tsp'], ['Mustard Seeds', 1, 'tsp']],
    [['Fenugreek Seeds', 0.25, 'tsp'], ['Red Chili Powder', 0.5, 'tsp'], ['Curry Leaves', 8, 'leaves'], ['Oil', 1.5, 'cups']],
    [
      'Mix half the gram flour with sliced onion, spices, salt, and water; fry spoonfuls into golden pakoras.',
      'Whisk yogurt with remaining gram flour, turmeric, salt, and 3 cups water until smooth.',
      'Temper mustard seeds, fenugreek seeds, and curry leaves in a deep pot, then pour in the yogurt mixture.',
      'Simmer gently on low heat 20 minutes, stirring frequently, until thick and glossy.',
      'Nestle pakoras into the hot kadhi 5 minutes before serving.',
    ]
  ),
  makeRecipe(
    'rec-120', 'Matar Paneer',
    'Golden paneer cubes and sweet green peas simmered in a rich spiced tomato-onion gravy.',
    'Indian', 'vegetarian', 15, 25, 'Easy', 4, '',
    [['Paneer', 250, 'g'], ['Green Peas', 1, 'cup'], ['Tomato', 3, 'medium'], ['Onion', 1, 'large'], ['Garam Masala', 1, 'tsp']],
    [['Ginger', 1, 'tbsp'], ['Garlic', 3, 'cloves'], ['Cream', 2, 'tbsp'], ['Oil', 2, 'tbsp']],
    [
      'Lightly sear paneer cubes in oil until pale golden; transfer to a bowl of warm water to stay soft.',
      'Saute onion, ginger, and garlic until golden, then add pureed tomatoes and ground spices.',
      'Cook the masala until thickened and fragrant, add green peas and a splash of water, and simmer 8 minutes.',
      'Fold in paneer cubes, garam masala, and optional cream; simmer 3 more minutes.',
      'Serve hot with roti, naan, or steamed basmati rice.',
    ]
  ),
  makeRecipe(
    'rec-121', 'Kadai Paneer',
    'Semi-dry wok-cooked paneer tossed with crisp bell peppers, onions, and freshly ground coriander-pepper masala.',
    'Indian', 'vegetarian', 15, 20, 'Medium', 4, '',
    [['Paneer', 250, 'g'], ['Bell Pepper', 2, 'medium'], ['Onion', 1, 'large'], ['Tomato', 3, 'medium'], ['Coriander Seeds', 1, 'tbsp']],
    [['Dried Red Chili', 2, 'pcs'], ['Ginger', 1, 'tbsp'], ['Garam Masala', 0.5, 'tsp'], ['Oil', 2, 'tbsp']],
    [
      'Dry-roast coriander seeds and dried red chilies, then coarsely crush into kadai masala.',
      'Stir-fry cubed bell pepper and onion over high heat until lightly blistered; set aside.',
      'Cook grated tomato with ginger, turmeric, and crushed kadai masala until glossy and thick.',
      'Toss in paneer cubes and seared peppers; simmer 3 minutes until well coated.',
      'Finish with garam masala and serve piping hot.',
    ]
  ),
  makeRecipe(
    'rec-122', 'Malai Kofta',
    'Soft golden potato-paneer dumplings nestled in a velvety spiced cashew-tomato cream sauce.',
    'Indian', 'vegetarian', 25, 30, 'Hard', 4, '',
    [['Paneer', 200, 'g'], ['Potato', 2, 'medium'], ['Tomato', 3, 'medium'], ['Cashews', 0.25, 'cup'], ['Heavy Cream', 0.25, 'cup']],
    [['Cornstarch', 2, 'tbsp'], ['Garam Masala', 1, 'tsp'], ['Butter', 2, 'tbsp'], ['Oil', 2, 'cups']],
    [
      'Mash boiled potatoes with crumbled paneer, cornstarch, and salt; shape into smooth ovals.',
      'Fry koftas gently in medium oil until golden brown; drain and keep warm.',
      'Simmer soaked cashews, onion, and tomatoes until soft, then blend smoothly and strain.',
      'Reheat sauce with butter, garam masala, salt, and cream until silky.',
      'Place warm koftas in a serving bowl and spoon hot gravy over just before serving.',
    ]
  ),
  makeRecipe(
    'rec-123', 'Shahi Paneer',
    'Royal North Indian paneer simmered in a mildly sweet, aromatic cashew, cardamom, and saffron cream gravy.',
    'Indian', 'vegetarian', 15, 25, 'Medium', 4, '',
    [['Paneer', 250, 'g'], ['Cashews', 0.33, 'cup'], ['Heavy Cream', 0.33, 'cup'], ['Onion', 1, 'large'], ['Cardamom', 3, 'pods']],
    [['Ghee', 2, 'tbsp'], ['Ginger', 1, 'tsp'], ['Saffron', 1, 'pinch'], ['Salt', 1, 'tsp']],
    [
      'Simmer sliced onion, soaked cashews, ginger, and cardamom in water for 10 minutes; blend into a silky paste.',
      'Cook the paste gently in ghee over low heat for 6 minutes without browning.',
      'Stir in warm water, saffron strands, salt, and cream to create a velvety sauce.',
      'Fold in soft paneer triangles and simmer 4 minutes.',
      'Serve warm with naan or jeera rice.',
    ]
  ),
  makeRecipe(
    'rec-124', 'Baingan Bharta',
    'Smoky fire-roasted mashed eggplant cooked with sweet onions, tomatoes, garlic, and green peas.',
    'Indian', 'vegan', 15, 30, 'Medium', 4, '',
    [['Eggplant', 2, 'large'], ['Tomato', 2, 'medium'], ['Onion', 1, 'large'], ['Garlic', 5, 'cloves'], ['Green Peas', 0.5, 'cup']],
    [['Cumin Seeds', 1, 'tsp'], ['Turmeric', 0.5, 'tsp'], ['Cilantro', 2, 'tbsp'], ['Oil', 2, 'tbsp']],
    [
      'Roast eggplants directly over a flame or under a hot broiler until charred outside and completely soft inside.',
      'Cool briefly, peel off the charred skin, and coarsely mash the smoky flesh.',
      'Saute cumin seeds, onion, and garlic until golden; stir in tomato, turmeric, chili powder, and peas.',
      'Fold in the mashed eggplant and cook 8 minutes until thickened and aromatic.',
      'Garnish with fresh cilantro and serve with flatbread.',
    ]
  ),
  makeRecipe(
    'rec-125', 'Dal Makhani',
    'Luxuriously creamy whole black lentils slow-simmered with butter, tomatoes, ginger, and cream.',
    'Indian', 'vegetarian', 15, 60, 'Medium', 4, '',
    [['Black Lentils', 1, 'cup'], ['Kidney Beans', 0.25, 'cup'], ['Tomato', 3, 'medium'], ['Butter', 4, 'tbsp'], ['Heavy Cream', 0.25, 'cup']],
    [['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Garam Masala', 1, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Soak black lentils and kidney beans overnight, then cook until very soft and creamy.',
      'Melt butter in a heavy pot and cook ginger, garlic, and pureed tomatoes until deep and thick.',
      'Stir in the lentils with cooking water and simmer on low heat 30 minutes, stirring occasionally.',
      'Lightly mash a portion against the pot wall to create a rich body, then add garam masala and cream.',
      'Serve warm with naan or steamed basmati rice.',
    ]
  ),
  makeRecipe(
    'rec-126', 'Dal Palak',
    'Nourishing yellow split lentils folded with fresh spinach leaves and a sizzling garlic-cumin tadka.',
    'Indian', 'vegan', 10, 25, 'Easy', 4, '',
    [['Yellow Lentils', 1, 'cup'], ['Spinach', 3, 'cups'], ['Garlic', 4, 'cloves'], ['Cumin Seeds', 1, 'tsp'], ['Turmeric', 0.5, 'tsp']],
    [['Tomato', 1, 'medium'], ['Red Chili Powder', 0.5, 'tsp'], ['Oil', 1.5, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Simmer rinsed yellow lentils with turmeric and water until tender and creamy.',
      'Stir in chopped fresh spinach and cook 3 minutes until wilted and vibrant.',
      'Heat oil in a small pan, sizzle cumin seeds and sliced garlic until golden, then add tomato and chili powder.',
      'Pour the fragrant garlic tadka over the lentil-spinach pot and simmer 2 minutes.',
      'Serve hot with roti or rice.',
    ]
  ),
  makeRecipe(
    'rec-127', 'Methi Thepla',
    'Soft whole-wheat Gujarati flatbreads flavored with fresh fenugreek leaves, turmeric, and sesame seeds.',
    'Indian', 'vegan', 15, 20, 'Easy', 4, '',
    [['Whole Wheat Flour', 2, 'cups'], ['Fenugreek Leaves', 1, 'cup'], ['Turmeric', 0.5, 'tsp'], ['Sesame Seeds', 1, 'tbsp'], ['Oil', 2, 'tbsp']],
    [['Cumin Powder', 0.5, 'tsp'], ['Red Chili Powder', 0.5, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Mix whole wheat flour, chopped fenugreek leaves, spices, sesame seeds, salt, and 1 tbsp oil.',
      'Bind with warm water into a smooth pliable dough and rest 15 minutes.',
      'Divide into small balls and roll out thin round flatbreads on a floured surface.',
      'Cook on a hot skillet, brushing lightly with oil, until light brown spots appear on both sides.',
      'Stack warm and enjoy with pickle or chutney.',
    ]
  ),
  makeRecipe(
    'rec-128', 'Aloo Paratha',
    'Whole-wheat griddle flatbread generously stuffed with spiced mashed potatoes and fresh herbs.',
    'Indian', 'vegetarian', 20, 20, 'Medium', 4, '',
    [['Whole Wheat Flour', 2, 'cups'], ['Potato', 3, 'medium'], ['Ghee', 2, 'tbsp'], ['Cumin Powder', 1, 'tsp'], ['Cilantro', 3, 'tbsp']],
    [['Green Chili', 1, 'pc'], ['Garam Masala', 0.5, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Knead flour, salt, and water into a soft dough; rest 15 minutes.',
      'Mash boiled potatoes with cumin powder, garam masala, green chili, cilantro, and salt.',
      'Flatten a dough ball, place a portion of spiced potato in the center, seal, and roll gently into a round.',
      'Cook on a hot tawa, brushing both sides with ghee, until golden and crisp in patches.',
      'Serve piping hot with yogurt or pickle.',
    ]
  ),
  makeRecipe(
    'rec-129', 'Gobhi Paratha',
    'Griddle-toasted whole-wheat flatbread packed with finely grated spiced cauliflower.',
    'Indian', 'vegetarian', 20, 20, 'Medium', 4, '',
    [['Whole Wheat Flour', 2, 'cups'], ['Cauliflower', 2.5, 'cups'], ['Ghee', 2, 'tbsp'], ['Ginger', 1, 'tsp'], ['Cilantro', 2, 'tbsp']],
    [['Cumin Powder', 0.5, 'tsp'], ['Red Chili Powder', 0.5, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Knead soft whole-wheat dough and rest 15 minutes.',
      'Finely grate cauliflower and squeeze dry gently; mix with ginger, spices, cilantro, and salt.',
      'Stuff dough rounds with the cauliflower mixture, pinch closed, and carefully roll thin.',
      'Toast on a hot skillet with ghee until golden brown and cooked through.',
      'Serve warm with cooling yogurt.',
    ]
  ),
  makeRecipe(
    'rec-130', 'Garlic Naan',
    'Pillowy blistered Indian leavened flatbread brushed with melted butter, garlic, and cilantro.',
    'Indian', 'vegetarian', 20, 15, 'Medium', 4, '',
    [['All-Purpose Flour', 2, 'cups'], ['Yogurt', 0.5, 'cup'], ['Garlic', 5, 'cloves'], ['Butter', 3, 'tbsp'], ['Cilantro', 2, 'tbsp']],
    [['Baking Powder', 1, 'tsp'], ['Sugar', 1, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Combine flour, yogurt, baking powder, sugar, salt, and warm water into a soft dough; rest 45 minutes.',
      'Divide into 4 balls and roll into teardrops, pressing minced garlic and cilantro into the top.',
      'Cook on a very hot cast-iron skillet until bubbles puff and charred spots form underneath.',
      'Flip briefly over direct flame or under a broiler to blister the garlic side.',
      'Brush generously with melted butter and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-131', 'Jeera Rice',
    'Fragrant fluffy long-grain basmati rice tempered with toasted cumin seeds and whole spices.',
    'Indian', 'vegetarian', 10, 15, 'Easy', 4, '',
    [['Basmati Rice', 1.5, 'cups'], ['Cumin Seeds', 1.5, 'tsp'], ['Ghee', 1.5, 'tbsp'], ['Water', 3, 'cups']],
    [['Bay Leaf', 1, 'pc'], ['Cloves', 2, 'pcs'], ['Cilantro', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Rinse basmati rice gently three times and soak 15 minutes, then drain.',
      'Warm ghee in a saucepan and crackle cumin seeds, bay leaf, and cloves until aromatic.',
      'Add drained rice and salt, stirring carefully for 1 minute without breaking grains.',
      'Pour in water, cover tightly, and simmer on low heat 12 minutes until liquid is absorbed.',
      'Rest 5 minutes, fluff gently with a fork, and garnish with cilantro.',
    ]
  ),
  makeRecipe(
    'rec-132', 'Peas Pulao',
    'Aromatic basmati rice simmered with sweet green peas, whole garam masala, and caramelized onions.',
    'Indian', 'vegan', 10, 20, 'Easy', 4, '',
    [['Basmati Rice', 1.5, 'cups'], ['Green Peas', 1, 'cup'], ['Onion', 1, 'medium'], ['Oil', 2, 'tbsp'], ['Cardamom', 3, 'pods']],
    [['Cinnamon Stick', 1, 'pc'], ['Bay Leaf', 1, 'pc'], ['Cumin Seeds', 1, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Rinse and soak basmati rice 15 minutes, then drain.',
      'Saute cardamom, cinnamon, bay leaf, and cumin in oil, followed by sliced onion until pale golden.',
      'Toss in green peas and drained rice; stir gently for 1 minute.',
      'Add 3 cups water and salt, cover, and simmer on low 12 minutes until tender.',
      'Rest covered 5 minutes, fluff gently, and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-133', 'Lemon Rice',
    'Bright South Indian tempered rice tossed with fresh lemon juice, turmeric, peanuts, and curry leaves.',
    'Indian', 'vegan', 10, 12, 'Easy', 3, '',
    [['Cooked Rice', 3, 'cups'], ['Lemon Juice', 3, 'tbsp'], ['Turmeric', 0.5, 'tsp'], ['Roasted Peanuts', 0.25, 'cup'], ['Mustard Seeds', 1, 'tsp']],
    [['Curry Leaves', 10, 'leaves'], ['Green Chili', 1, 'pc'], ['Oil', 1.5, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Spread cooked rice out slightly so grains cool and separate cleanly.',
      'Heat oil, crackle mustard seeds and curry leaves, then toast peanuts and slit green chili.',
      'Lower heat and stir in turmeric and salt without scorching.',
      'Fold in the rice gently until evenly colored bright yellow.',
      'Remove from heat, drizzle fresh lemon juice throughout, and serve.',
    ]
  ),
  makeRecipe(
    'rec-134', 'Tamarind Rice',
    'Tangy, spicy temple-style South Indian rice coated with glossy tamarind pulp and toasted peanuts.',
    'Indian', 'vegan', 15, 20, 'Medium', 4, '',
    [['Cooked Rice', 3.5, 'cups'], ['Tamarind Paste', 3, 'tbsp'], ['Roasted Peanuts', 0.33, 'cup'], ['Mustard Seeds', 1, 'tsp'], ['Sesame Oil', 2, 'tbsp']],
    [['Curry Leaves', 10, 'leaves'], ['Dried Red Chili', 2, 'pcs'], ['Turmeric', 0.5, 'tsp'], ['Jaggery', 1, 'tsp']],
    [
      'Heat sesame oil and pop mustard seeds, dried red chilies, curry leaves, and peanuts.',
      'Stir in tamarind paste, turmeric, salt, jaggery, and a splash of water; simmer 5 minutes until glossy.',
      'Cool the tamarind reduction slightly and toss through cooked separated rice.',
      'Rest 15 minutes so the grains absorb the tangy spiced coating.',
      'Serve at room temperature or gently warmed.',
    ]
  ),
  makeRecipe(
    'rec-135', 'Vegetable Korma',
    'Mildly spiced mixed vegetables simmered in a fragrant cashew, coconut, and aromatic herb sauce.',
    'Indian', 'vegan', 15, 25, 'Medium', 4, '',
    [['Mixed Vegetables', 4, 'cups'], ['Coconut Milk', 1, 'cup'], ['Cashews', 0.25, 'cup'], ['Onion', 1, 'large'], ['Garam Masala', 1, 'tsp']],
    [['Ginger', 1, 'tbsp'], ['Garlic', 3, 'cloves'], ['Cardamom', 2, 'pods'], ['Oil', 2, 'tbsp']],
    [
      'Blend soaked cashews with half a cup coconut milk until completely smooth.',
      'Saute cardamom, sliced onion, ginger, and garlic until soft and lightly golden.',
      'Add chopped carrots, beans, peas, and potatoes with salt and remaining coconut milk; simmer until tender.',
      'Stir in cashew cream and garam masala; simmer gently 5 minutes until velvety.',
      'Serve warm with paratha or basmati rice.',
    ]
  ),
  makeRecipe(
    'rec-136', 'Aloo Matar',
    'Everyday homestyle curry of tender potatoes and sweet green peas in a tomato-cumin gravy.',
    'Indian', 'vegan', 10, 25, 'Easy', 4, '',
    [['Potato', 4, 'medium'], ['Green Peas', 1, 'cup'], ['Tomato', 2, 'medium'], ['Onion', 1, 'medium'], ['Cumin Seeds', 1, 'tsp']],
    [['Turmeric', 0.5, 'tsp'], ['Coriander Powder', 1, 'tsp'], ['Garam Masala', 0.5, 'tsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Heat oil and crackle cumin seeds, then saute onion until lightly golden.',
      'Add grated tomatoes, turmeric, coriander powder, chili powder, and salt; cook until thickened.',
      'Toss in cubed potatoes and green peas with 1.5 cups water.',
      'Cover and simmer 15 minutes until potatoes are fork-tender.',
      'Sprinkle garam masala and chopped cilantro before serving.',
    ]
  ),
  makeRecipe(
    'rec-137', 'Dum Aloo',
    'Baby potatoes crisped lightly and slow-simmered in a richly spiced Kashmiri yogurt-fennel sauce.',
    'Indian', 'vegetarian', 15, 30, 'Medium', 4, '',
    [['Baby Potatoes', 500, 'g'], ['Yogurt', 0.75, 'cup'], ['Fennel Powder', 1, 'tsp'], ['Kashmiri Chili Powder', 1.5, 'tsp'], ['Mustard Oil', 2, 'tbsp']],
    [['Ginger Powder', 0.5, 'tsp'], ['Cardamom', 3, 'pods'], ['Cinnamon Stick', 1, 'pc'], ['Salt', 1, 'tsp']],
    [
      'Parboil baby potatoes, peel, prick lightly with a fork, and pan-sear until pale golden.',
      'Whisk yogurt with fennel powder, Kashmiri chili powder, ginger powder, and salt.',
      'Heat oil, temper cardamom and cinnamon, lower heat, and stir in seasoned yogurt steadily until smooth.',
      'Nestle potatoes in the gravy, cover tightly, and simmer gently 15 minutes.',
      'Serve warm with steamed rice or flatbread.',
    ]
  ),
  makeRecipe(
    'rec-138', 'Tandoori Chicken',
    'Juicy bone-in chicken marinated in spiced yogurt, ginger, and garlic, roasted until lightly charred.',
    'Indian', 'non-vegetarian', 25, 30, 'Medium', 4, '',
    [['Chicken Thigh', 800, 'g'], ['Yogurt', 0.75, 'cup'], ['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Garam Masala', 1.5, 'tsp']],
    [['Kashmiri Chili Powder', 1.5, 'tsp'], ['Lemon Juice', 2, 'tbsp'], ['Oil', 1, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Score chicken pieces deeply and toss with lemon juice and salt for 10 minutes.',
      'Whisk yogurt, grated ginger, garlic, garam masala, chili powder, and oil into a smooth marinade.',
      'Coat chicken thoroughly and chill at least 2 hours for tender flavor.',
      'Roast at 220°C (425°F) on a rack for 25 minutes, broiling briefly at the end for charred edges.',
      'Rest 5 minutes and serve hot with lemon wedges.',
    ]
  ),
  makeRecipe(
    'rec-139', 'Chicken Tikka Masala',
    'Charred spiced chicken bites simmered in a rich smoky tomato, butter, and cream masala.',
    'Indian', 'non-vegetarian', 25, 30, 'Medium', 4, '',
    [['Chicken Breast', 600, 'g'], ['Yogurt', 0.5, 'cup'], ['Tomato', 4, 'medium'], ['Heavy Cream', 0.33, 'cup'], ['Garam Masala', 1.5, 'tsp']],
    [['Butter', 2, 'tbsp'], ['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Onion', 1, 'large']],
    [
      'Marinate diced chicken in yogurt, half the garam masala, chili powder, and salt for 30 minutes.',
      'Sear or broil chicken pieces until lightly charred and set aside.',
      'Saute onion, ginger, and garlic in butter, add pureed tomatoes and remaining spices, and simmer 12 minutes.',
      'Blend sauce smooth if desired, stir in cream, and fold in cooked chicken.',
      'Simmer 5 minutes until glossy and serve with naan or rice.',
    ]
  ),
  makeRecipe(
    'rec-140', 'Chicken Korma',
    'Delicately spiced tender chicken braised in an aromatic almond, yogurt, and cardamom sauce.',
    'Indian', 'non-vegetarian', 20, 35, 'Medium', 4, '',
    [['Chicken Thigh', 700, 'g'], ['Yogurt', 0.5, 'cup'], ['Almonds', 0.25, 'cup'], ['Onion', 2, 'medium'], ['Cardamom', 4, 'pods']],
    [['Ghee', 2, 'tbsp'], ['Ginger', 1, 'tbsp'], ['Garlic', 4, 'cloves'], ['Garam Masala', 1, 'tsp']],
    [
      'Fry thinly sliced onions in ghee until deep golden, then blend half with blanched almonds and yogurt.',
      'Saute cardamom, ginger, and garlic in the pot, then brown chicken thighs lightly.',
      'Pour in the onion-almond-yogurt paste, salt, and a splash of water.',
      'Cover and braise on low heat 25 minutes until chicken is tender and sauce thickens.',
      'Dust with garam masala and serve warm with rice or naan.',
    ]
  ),
  makeRecipe(
    'rec-141', 'Chettinad Chicken Curry',
    'Bold fiery South Indian chicken simmered with freshly roasted black pepper, fennel, star anise, and coconut.',
    'Indian', 'non-vegetarian', 20, 35, 'Hard', 4, '',
    [['Chicken Thigh', 750, 'g'], ['Grated Coconut', 0.5, 'cup'], ['Black Pepper', 1, 'tbsp'], ['Shallots', 8, 'pcs'], ['Curry Leaves', 12, 'leaves']],
    [['Star Anise', 1, 'pc'], ['Fennel Seeds', 1, 'tsp'], ['Tomato', 2, 'medium'], ['Oil', 2, 'tbsp']],
    [
      'Toast black pepper, fennel seeds, star anise, and grated coconut until golden; grind with water into a paste.',
      'Saute shallots, curry leaves, and chopped tomato until soft.',
      'Add chicken pieces and cook 5 minutes until sealed.',
      'Stir in the freshly ground Chettinad spice paste, salt, and water; simmer covered 25 minutes.',
      'Serve hot with appam, parotta, or steamed rice.',
    ]
  ),
  makeRecipe(
    'rec-142', 'Kashmiri Rogan Josh',
    'Slow-braised lamb curry colored ruby red with Kashmiri chili and perfumed with fennel and cardamom.',
    'Indian', 'non-vegetarian', 20, 65, 'Hard', 4, '',
    [['Lamb', 750, 'g'], ['Yogurt', 0.75, 'cup'], ['Kashmiri Chili Powder', 2, 'tsp'], ['Fennel Powder', 1, 'tsp'], ['Cardamom', 4, 'pods']],
    [['Cinnamon Stick', 1, 'pc'], ['Ginger Powder', 0.5, 'tsp'], ['Mustard Oil', 3, 'tbsp'], ['Salt', 1.5, 'tsp']],
    [
      'Brown cubed lamb in hot oil with cardamom and cinnamon until sealed on all sides.',
      'Stir in whisked yogurt gradually on low heat so the sauce stays silky.',
      'Mix in Kashmiri chili powder, fennel powder, ginger powder, and salt.',
      'Cover and braise gently 50 minutes until lamb turns melt-in-the-mouth tender.',
      'Rest briefly and serve with steamed basmati rice.',
    ]
  ),
  makeRecipe(
    'rec-143', 'Goan Prawn Curry',
    'Coastal tangy-sweet prawn curry simmered in fresh coconut milk, tamarind, turmeric, and Kashmiri chili.',
    'Indian', 'non-vegetarian', 15, 18, 'Medium', 4, '',
    [['Prawns', 500, 'g'], ['Coconut Milk', 1.25, 'cups'], ['Tamarind Paste', 1.5, 'tbsp'], ['Kashmiri Chili Powder', 1, 'tsp'], ['Turmeric', 0.5, 'tsp']],
    [['Onion', 1, 'medium'], ['Garlic', 4, 'cloves'], ['Ginger', 1, 'tsp'], ['Oil', 1.5, 'tbsp']],
    [
      'Saute chopped onion, ginger, and garlic in oil until soft.',
      'Stir in turmeric, Kashmiri chili powder, and salt until aromatic.',
      'Pour in coconut milk and tamarind paste; simmer gently 6 minutes.',
      'Slip in peeled prawns and cook just 4 minutes until pink and tender.',
      'Serve warm with steamed white rice.',
    ]
  ),
  makeRecipe(
    'rec-144', 'Malabar Fish Fry',
    'Crisp pan-seared fish steaks rubbed with spicy red chili, turmeric, ginger, and curry leaves.',
    'Indian', 'non-vegetarian', 15, 15, 'Easy', 4, '',
    [['Fish', 500, 'g'], ['Red Chili Powder', 1.5, 'tsp'], ['Turmeric', 0.5, 'tsp'], ['Lemon Juice', 1.5, 'tbsp'], ['Coconut Oil', 3, 'tbsp']],
    [['Ginger', 1, 'tsp'], ['Garlic', 3, 'cloves'], ['Curry Leaves', 10, 'leaves'], ['Salt', 1, 'tsp']],
    [
      'Blend red chili powder, turmeric, grated ginger, garlic, lemon juice, and salt into a thick paste.',
      'Rub the marinade generously over firm white fish fillets or steaks; rest 20 minutes.',
      'Heat coconut oil in a flat skillet over medium heat with a sprig of curry leaves.',
      'Pan-fry fish 3 to 4 minutes per side until deeply crusted and flaky inside.',
      'Serve immediately with sliced onion and lime.',
    ]
  ),
  makeRecipe(
    'rec-145', 'Chicken 65',
    'Fiery crisp South Indian fried chicken bites tossed with curry leaves, garlic, and red chili.',
    'Indian', 'non-vegetarian', 20, 20, 'Medium', 4, '',
    [['Chicken Thigh', 500, 'g'], ['Yogurt', 3, 'tbsp'], ['Rice Flour', 0.25, 'cup'], ['Curry Leaves', 15, 'leaves'], ['Garlic', 5, 'cloves']],
    [['Red Chili Powder', 1.5, 'tsp'], ['Ginger', 1, 'tsp'], ['Lemon Juice', 1, 'tbsp'], ['Oil', 2, 'cups']],
    [
      'Marinate bite-sized chicken in yogurt, ginger, garlic, chili powder, salt, and rice flour 20 minutes.',
      'Fry in hot oil until deeply crisp and golden brown; drain on paper towels.',
      'In a dry skillet with 1 tsp oil, toss minced garlic and crisp curry leaves briefly.',
      'Add the hot fried chicken back in and toss to perfume every piece.',
      'Finish with a squeeze of lemon juice and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-146', 'Lamb Saag',
    'Tender slow-braised lamb enveloped in a deeply seasoned emerald spinach gravy.',
    'Indian', 'non-vegetarian', 20, 60, 'Medium', 4, '',
    [['Lamb', 650, 'g'], ['Spinach', 400, 'g'], ['Onion', 1, 'large'], ['Garlic', 5, 'cloves'], ['Garam Masala', 1, 'tsp']],
    [['Ginger', 1, 'tbsp'], ['Tomato', 2, 'medium'], ['Ghee', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Blanch spinach leaves briefly and blend into a bright coarse puree.',
      'Saute onion, ginger, and garlic in ghee until golden, then brown cubed lamb.',
      'Add chopped tomato, spices, salt, and water; cover and braise 40 minutes until tender.',
      'Fold in the spinach puree and simmer uncovered 12 minutes until glossy.',
      'Dust with garam masala and serve with naan or rice.',
    ]
  ),
  makeRecipe(
    'rec-147', 'Bengali Mustard Fish Curry',
    'Delicate fish simmered in a pungent golden mustard seed, turmeric, and green chili gravy.',
    'Indian', 'non-vegetarian', 15, 20, 'Medium', 4, '',
    [['Fish', 500, 'g'], ['Mustard Seeds', 2.5, 'tbsp'], ['Mustard Oil', 2.5, 'tbsp'], ['Turmeric', 0.75, 'tsp'], ['Green Chili', 3, 'pcs']],
    [['Nigella Seeds', 0.5, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Soak mustard seeds 15 minutes and grind with a pinch of salt and green chili into a smooth paste.',
      'Rub fish with turmeric and salt; lightly sear in hot mustard oil and set aside.',
      'Crack nigella seeds in remaining oil, stir in diluted mustard paste, turmeric, and water.',
      'Simmer gently 5 minutes, nestle fish pieces back in with slit chilies, and cook 5 more minutes.',
      'Serve hot with plain steamed white rice.',
    ]
  ),
  makeRecipe(
    'rec-148', 'Goan Chicken Vindaloo',
    'Bold tangy Goan chicken braised in a deeply spiced vinegar, chili, garlic, and cinnamon sauce.',
    'Indian', 'non-vegetarian', 25, 40, 'Hard', 4, '',
    [['Chicken Thigh', 750, 'g'], ['White Vinegar', 3, 'tbsp'], ['Kashmiri Chili Powder', 2, 'tsp'], ['Garlic', 6, 'cloves'], ['Onion', 2, 'medium']],
    [['Cinnamon Stick', 1, 'pc'], ['Cloves', 4, 'pcs'], ['Ginger', 1, 'tbsp'], ['Sugar', 1, 'tsp']],
    [
      'Blend garlic, ginger, vinegar, Kashmiri chili powder, cumin, cinnamon, and cloves into a tangy paste.',
      'Marinate chicken in the paste for at least 1 hour.',
      'Saute sliced onions until dark golden brown, then add marinated chicken and sear 5 minutes.',
      'Add a cup of water, salt, and sugar; cover and simmer 30 minutes until rich and tender.',
      'Serve hot with steamed rice or crusty bread.',
    ]
  ),
  makeRecipe(
    'rec-149', 'Egg Bhurji',
    'Vibrant Indian street-style scrambled eggs tossed with onions, tomatoes, green chili, and cilantro.',
    'Indian', 'egg-based', 8, 8, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Onion', 1, 'small'], ['Tomato', 1, 'small'], ['Turmeric', 0.25, 'tsp'], ['Cilantro', 2, 'tbsp']],
    [['Green Chili', 1, 'pc'], ['Garam Masala', 0.25, 'tsp'], ['Butter', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Melt butter in a skillet and saute chopped onion and green chili until softened.',
      'Add tomato, turmeric, salt, and garam masala; cook 2 minutes until juicy.',
      'Pour in lightly beaten eggs and stir gently on medium-low heat into soft spiced curds.',
      'Fold in fresh cilantro right before the eggs finish setting.',
      'Serve hot with toasted bread or warm roti.',
    ]
  ),
  makeRecipe(
    'rec-150', 'Egg Biryani',
    'Fragrant layered basmati rice baked gently with golden spiced boiled eggs, fried onions, and mint.',
    'Indian', 'egg-based', 25, 35, 'Medium', 4, '',
    [['Basmati Rice', 2, 'cups'], ['Egg', 6, 'pcs'], ['Yogurt', 0.5, 'cup'], ['Onion', 2, 'large'], ['Garam Masala', 1.5, 'tsp']],
    [['Mint', 0.25, 'cup'], ['Ghee', 2, 'tbsp'], ['Turmeric', 0.5, 'tsp'], ['Saffron', 1, 'pinch']],
    [
      'Parboil soaked basmati rice with salt until 75 percent cooked, then drain.',
      'Crisp half the sliced onions until golden; sear peeled hard-boiled eggs lightly with turmeric.',
      'Simmer remaining onion with yogurt, garam masala, mint, and salt into a rich gravy; coat eggs.',
      'Layer rice over eggs in a heavy pot, top with crisp onions, ghee, and saffron milk.',
      'Cover tightly and steam on very low heat 15 minutes; fluff gently before serving.',
    ]
  ),
  makeRecipe(
    'rec-151', 'Paneer Tikka Skewers',
    'Smoky grilled cubes of paneer, onion, and bell pepper marinated in spiced yogurt.',
    'Indian', 'vegetarian', 20, 15, 'Easy', 4, '',
    [['Paneer', 300, 'g'], ['Bell Pepper', 2, 'medium'], ['Onion', 1, 'large'], ['Yogurt', 0.5, 'cup'], ['Garam Masala', 1, 'tsp']],
    [['Kashmiri Chili Powder', 1, 'tsp'], ['Lemon Juice', 1, 'tbsp'], ['Oil', 1, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Whisk yogurt, spices, lemon juice, oil, and salt into a thick coating.',
      'Toss paneer cubes, bell pepper squares, and onion petals gently in the marinade; chill 20 minutes.',
      'Thread evenly onto soaked wooden or metal skewers.',
      'Grill or broil 10 to 12 minutes, turning once, until charred along the edges.',
      'Serve hot with mint chutney and lime.',
    ]
  ),
  makeRecipe(
    'rec-152', 'Chana Chaat',
    'Bright spiced chickpea salad tossed with crunchy cucumber, onion, tomato, lime, and chaat masala.',
    'Indian', 'vegan', 10, 0, 'Easy', 3, '',
    [['Chickpeas', 2, 'cups'], ['Cucumber', 1, 'medium'], ['Tomato', 1, 'medium'], ['Onion', 0.5, 'medium'], ['Chaat Masala', 1, 'tsp']],
    [['Lemon Juice', 2, 'tbsp'], ['Cilantro', 3, 'tbsp'], ['Roasted Cumin', 0.5, 'tsp']],
    [
      'Rinse and drain cooked chickpeas thoroughly into a mixing bowl.',
      'Dice cucumber, tomato, and onion into bite-sized pieces and toss with chickpeas.',
      'Sprinkle chaat masala, roasted cumin, and salt evenly.',
      'Drizzle lemon juice and fold in fresh chopped cilantro.',
      'Serve immediately while crisp and vibrant.',
    ]
  ),
  makeRecipe(
    'rec-153', 'Dahi Vada',
    'Soft soaked lentil dumplings crowned with chilled whisked yogurt, tamarind drizzle, and roasted cumin.',
    'Indian', 'vegetarian', 25, 20, 'Hard', 4, '',
    [['Urad Dal', 1, 'cup'], ['Yogurt', 2, 'cups'], ['Tamarind Paste', 2, 'tbsp'], ['Roasted Cumin', 1, 'tsp'], ['Oil', 2, 'cups']],
    [['Chaat Masala', 0.5, 'tsp'], ['Red Chili Powder', 0.25, 'tsp'], ['Sugar', 1, 'tbsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Soak urad dal 3 hours and grind into a light fluffy batter.',
      'Fry small spoonfuls until pale golden, then soak warm dumplings in salted water 10 minutes.',
      'Gently squeeze excess water from each vada and arrange in a serving dish.',
      'Spoon chilled lightly sweetened whisked yogurt thickly over the top.',
      'Drizzle tamarind chutney and dust with roasted cumin, chili powder, and cilantro.',
    ]
  ),
  makeRecipe(
    'rec-154', 'Bhel Puri',
    'Crisp puffed rice street snack tossed with onion, tomato, potato, lime, and tangy-spicy chutneys.',
    'Indian', 'vegan', 12, 0, 'Easy', 3, '',
    [['Puffed Rice', 3, 'cups'], ['Potato', 1, 'medium'], ['Onion', 0.5, 'medium'], ['Tomato', 1, 'small'], ['Tamarind Paste', 2, 'tbsp']],
    [['Chaat Masala', 0.5, 'tsp'], ['Cilantro', 3, 'tbsp'], ['Lime Juice', 1, 'tbsp'], ['Roasted Peanuts', 0.25, 'cup']],
    [
      'Dice boiled potato, onion, and tomato finely.',
      'In a wide bowl combine puffed rice, vegetables, and roasted peanuts.',
      'Drizzle tangy tamarind chutney, lime juice, and sprinkle chaat masala and salt.',
      'Toss swiftly so every puff is lightly glazed yet stays crisp.',
      'Top with cilantro and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-155', 'Rava Kesari',
    'Silky golden South Indian semolina pudding perfumed with cardamom, saffron, ghee, and toasted cashews.',
    'Indian', 'vegetarian', 5, 18, 'Easy', 4, '',
    [['Semolina', 0.75, 'cup'], ['Sugar', 1, 'cup'], ['Ghee', 0.25, 'cup'], ['Cardamom', 3, 'pods'], ['Saffron', 1, 'pinch']],
    [['Cashews', 2, 'tbsp'], ['Raisins', 2, 'tbsp']],
    [
      'Toast cashews and raisins in 1 tbsp ghee until golden; remove and reserve.',
      'Roast semolina gently in remaining ghee 3 minutes until nutty.',
      'Pour in 2 cups boiling water infused with saffron, stirring continuously until absorbed and smooth.',
      'Add sugar and crushed cardamom, stirring until glossy and pulling slightly from the pan.',
      'Fold in toasted cashews and raisins; serve warm.',
    ]
  ),
  makeRecipe(
    'rec-156', 'Rice Kheer',
    'Slow-simmered Indian rice pudding scented with green cardamom, saffron, almonds, and pistachios.',
    'Indian', 'vegetarian', 10, 40, 'Easy', 4, '',
    [['Basmati Rice', 0.33, 'cup'], ['Milk', 4, 'cups'], ['Sugar', 0.33, 'cup'], ['Cardamom', 4, 'pods'], ['Almonds', 2, 'tbsp']],
    [['Pistachios', 2, 'tbsp'], ['Saffron', 1, 'pinch'], ['Raisins', 1.5, 'tbsp']],
    [
      'Rinse basmati rice and soak 20 minutes, then drain.',
      'Bring milk to a gentle simmer in a heavy saucepan and stir in the rice.',
      'Cook slowly 30 minutes, stirring frequently, until rice is very soft and milk thickens.',
      'Stir in sugar, crushed cardamom, and saffron strands; simmer 5 more minutes.',
      'Top with sliced almonds, pistachios, and raisins; serve warm or chilled.',
    ]
  ),
  makeRecipe(
    'rec-157', 'Gulab Jamun',
    'Soft golden milk-solid dumplings steeped in a fragrant warm rosewater and cardamom syrup.',
    'Indian', 'vegetarian', 20, 25, 'Hard', 6, '',
    [['Milk Powder', 1, 'cup'], ['All-Purpose Flour', 0.25, 'cup'], ['Milk', 0.33, 'cup'], ['Sugar', 1.5, 'cups'], ['Cardamom', 4, 'pods']],
    [['Rosewater', 1, 'tsp'], ['Ghee', 2, 'tbsp'], ['Oil', 2, 'cups']],
    [
      'Simmer sugar, 1.5 cups water, and crushed cardamom 8 minutes; stir in rosewater and keep warm.',
      'Mix milk powder, flour, melted ghee, and milk into a soft smooth dough without overworking.',
      'Roll gently into small crack-free balls.',
      'Fry slowly in warm low-medium oil until uniformly deep golden brown.',
      'Submerge warm jamuns into the warm syrup and rest at least 30 minutes before serving.',
    ]
  ),
  makeRecipe(
    'rec-158', 'Gajar ka Halwa',
    'Classic slow-cooked Indian sweet pudding of grated carrots, whole milk, ghee, cardamom, and nuts.',
    'Indian', 'vegetarian', 15, 45, 'Medium', 6, '',
    [['Carrot', 750, 'g'], ['Milk', 3, 'cups'], ['Sugar', 0.5, 'cup'], ['Ghee', 3, 'tbsp'], ['Cardamom', 4, 'pods']],
    [['Cashews', 2, 'tbsp'], ['Almonds', 2, 'tbsp'], ['Raisins', 2, 'tbsp']],
    [
      'Finely grate peeled carrots and simmer directly with whole milk in a wide heavy pot.',
      'Cook uncovered over medium-low heat 30 minutes, stirring occasionally, until milk fully reduces.',
      'Stir in sugar and cook 8 minutes until glossy.',
      'Add ghee, crushed cardamom, toasted nuts, and raisins; cook 5 more minutes until fragrant.',
      'Serve warm as a comforting dessert.',
    ]
  ),
  makeRecipe(
    'rec-159', 'Besan Ladoo',
    'Melt-in-the-mouth golden Indian sweets of slow-toasted chickpea flour, ghee, sugar, and cardamom.',
    'Indian', 'vegetarian', 10, 25, 'Medium', 6, '',
    [['Gram Flour', 2, 'cups'], ['Ghee', 0.5, 'cup'], ['Powdered Sugar', 0.75, 'cup'], ['Cardamom', 3, 'pods']],
    [['Pistachios', 2, 'tbsp']],
    [
      'Slowly roast gram flour in melted ghee over low heat 20 minutes, stirring constantly, until nutty and golden.',
      'Transfer off heat and cool until just warm to the touch.',
      'Fold in powdered sugar and crushed cardamom thoroughly.',
      'Roll tightly between your palms into smooth bite-sized spheres.',
      'Press a sliver of pistachio onto each ladoo and cool completely.',
    ]
  ),
  makeRecipe(
    'rec-160', 'Puran Poli',
    'Traditional sweet Maharashtrian flatbread stuffed with cardamom-spiced split chickpea and jaggery paste.',
    'Indian', 'vegetarian', 25, 35, 'Hard', 6, '',
    [['Chana Dal', 1, 'cup'], ['Jaggery', 1, 'cup'], ['Whole Wheat Flour', 1.5, 'cups'], ['Ghee', 3, 'tbsp'], ['Cardamom', 3, 'pods']],
    [['Nutmeg', 1, 'pinch'], ['Turmeric', 0.25, 'tsp']],
    [
      'Cook chana dal until completely soft, drain well, and simmer with grated jaggery until thick.',
      'Mash smoothly with cardamom and a pinch of nutmeg; cool completely into firm filling.',
      'Knead whole wheat flour with turmeric, oil, and water into a soft pliable dough.',
      'Wrap balls of sweet dal filling inside dough, gently roll flat, and toast on a skillet with ghee.',
      'Serve warm brushed with extra ghee.',
    ]
  ),
];
