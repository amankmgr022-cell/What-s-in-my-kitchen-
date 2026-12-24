import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 65 Asian classic recipes: Chinese, Japanese, Korean, Thai, Vietnamese, Indonesian, Malaysian, Filipino (rec-346 to rec-410)
export const asianExtraRecipes: Recipe[] = [
  makeRecipe(
    'rec-346', 'Steamed Pork Dumplings',
    'Juicy hand-pleated Chinese dumplings filled with ginger-scallion pork and crisp cabbage.',
    'Chinese', 'non-vegetarian', 35, 15, 'Hard', 4, '',
    [['Dumpling Wrappers', 30, 'pcs'], ['Ground Pork', 350, 'g'], ['Cabbage', 1.5, 'cups'], ['Ginger', 1, 'tbsp'], ['Soy Sauce', 2, 'tbsp']],
    [['Scallions', 3, 'stalks'], ['Sesame Oil', 1, 'tbsp'], ['Garlic', 2, 'cloves']],
    [
      'Mix ground pork, finely minced salted squeezed cabbage, ginger, scallions, garlic, soy sauce, and sesame oil.',
      'Place a spoonful in each wrapper, wet the rim, fold, and pleat tightly shut.',
      'Steam over brisk boiling water 10 minutes or pan-sear bottoms crisp then splash water to steam.',
      'Serve warm with soy-vinegar dipping sauce.',
    ]
  ),
  makeRecipe(
    'rec-347', 'Chinese Hot and Sour Soup',
    'Bold glossy Sichuan-style broth balancing tangy black vinegar, white pepper, mushrooms, and tofu.',
    'Chinese', 'non-vegetarian', 15, 18, 'Medium', 4, '',
    [['Chicken Broth', 5, 'cups'], ['Firm Tofu', 180, 'g'], ['Mushroom', 1.5, 'cups'], ['Rice Vinegar', 3, 'tbsp'], ['Soy Sauce', 2, 'tbsp']],
    [['Cornstarch', 2.5, 'tbsp'], ['Egg', 1, 'pc'], ['White Pepper', 1, 'tsp'], ['Sesame Oil', 1, 'tsp']],
    [
      'Simmer sliced mushrooms and julienned tofu in chicken broth with soy sauce and white pepper 8 minutes.',
      'Stir in cornstarch slurry until broth turns lightly glossy.',
      'Drizzle beaten egg slowly in fine ribbons while stirring gently.',
      'Remove from heat and finish with vinegar, sesame oil, and scallions.',
    ]
  ),
  makeRecipe(
    'rec-348', 'Sichuan Dan Dan Noodles',
    'Springy wheat noodles tossed in savory sesame-chili oil sauce crowned with crispy spiced pork.',
    'Chinese', 'non-vegetarian', 15, 18, 'Medium', 4, '',
    [['Wheat Noodles', 350, 'g'], ['Ground Pork', 300, 'g'], ['Tahini', 3, 'tbsp'], ['Chili Oil', 2, 'tbsp'], ['Soy Sauce', 3, 'tbsp']],
    [['Garlic', 3, 'cloves'], ['Bok Choy', 2, 'cups'], ['Scallions', 2, 'stalks'], ['Rice Vinegar', 1, 'tbsp']],
    [
      'Brown ground pork deeply crisp with minced garlic and 1 tbsp soy sauce.',
      'Whisk tahini, remaining soy sauce, chili oil, vinegar, and 0.33 cup warm noodle water into a silky sauce.',
      'Boil noodles and baby bok choy together until tender; drain cleanly.',
      'Toss noodles in the sesame-chili sauce, top with crispy pork, and scatter scallions.',
    ]
  ),
  makeRecipe(
    'rec-349', 'Chicken Chow Mein',
    'Wok-charred crisp-tender egg noodles tossed fast with sliced chicken, cabbage, carrot, and savory sauce.',
    'Chinese', 'non-vegetarian', 15, 12, 'Easy', 4, '',
    [['Egg Noodles', 300, 'g'], ['Chicken Breast', 350, 'g'], ['Cabbage', 2, 'cups'], ['Soy Sauce', 3, 'tbsp'], ['Oyster Sauce', 1.5, 'tbsp']],
    [['Carrot', 1, 'medium'], ['Garlic', 3, 'cloves'], ['Sesame Oil', 1, 'tsp'], ['Oil', 2, 'tbsp']],
    [
      'Parboil egg noodles briefly, rinse cool, and drain dry.',
      'Stir-fry sliced chicken in hot oil until golden; remove briefly.',
      'Toss shredded cabbage, julienned carrot, and garlic over high heat 3 minutes.',
      'Return noodles and chicken with soy sauce, oyster sauce, and sesame oil; toss vigorously until glossy.',
    ]
  ),
  makeRecipe(
    'rec-350', 'Crispy Vegetable Spring Rolls',
    'Golden crackly wrapped rolls packed tightly with ginger-tossed cabbage, carrot, and mushrooms.',
    'Chinese', 'vegan', 25, 15, 'Medium', 6, '',
    [['Spring Roll Wrappers', 12, 'pcs'], ['Cabbage', 2, 'cups'], ['Carrot', 1, 'large'], ['Mushroom', 1, 'cup'], ['Soy Sauce', 2, 'tbsp']],
    [['Ginger', 1, 'tsp'], ['Sesame Oil', 1, 'tsp'], ['Oil', 2, 'cups']],
    [
      'Stir-fry shredded cabbage, carrot, mushrooms, and ginger with soy sauce 3 minutes; cool completely dry.',
      'Spoon filling near wrapper corner, tuck sides neatly, and roll tightly sealing edges with water paste.',
      'Fry in hot oil until crisp and golden brown.',
      'Drain upright on paper towels and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-351', 'Chinese Char Siu Pork',
    'Sweet smoky Cantonese barbecued pork shoulder lacquered in glossy hoisin, honey, and five-spice.',
    'Chinese', 'non-vegetarian', 20, 40, 'Medium', 4, '',
    [['Pork Shoulder', 700, 'g'], ['Hoisin Sauce', 3, 'tbsp'], ['Honey', 3, 'tbsp'], ['Soy Sauce', 2, 'tbsp'], ['Five Spice Powder', 1, 'tsp']],
    [['Garlic', 3, 'cloves'], ['Sesame Oil', 1, 'tsp']],
    [
      'Whisk hoisin, honey, soy sauce, five-spice, garlic, and sesame oil into a sticky glaze.',
      'Marinate sliced pork strips at least 2 hours in the refrigerator.',
      'Roast on a rack over a lined pan at 200°C (400°F) 35 minutes, basting twice with glaze.',
      'Broil 2 minutes for charred caramelized edges, rest 10 minutes, and slice thinly.',
    ]
  ),
  makeRecipe(
    'rec-352', 'Scallion Ginger Steamed Fish',
    'Delicate Cantonese steamed white fish bathed in aromatic hot sesame oil, soy, ginger, and scallions.',
    'Chinese', 'non-vegetarian', 10, 12, 'Medium', 4, '',
    [['Fish', 550, 'g'], ['Ginger', 2, 'tbsp'], ['Scallions', 4, 'stalks'], ['Soy Sauce', 2.5, 'tbsp'], ['Sesame Oil', 2, 'tbsp']],
    [['Cilantro', 2, 'tbsp']],
    [
      'Lay firm fish fillets on a heatproof plate draped with half the julienned ginger.',
      'Steam tightly covered 10 minutes until just flaky and opaque.',
      'Drain excess steaming water, pile raw scallion threads and remaining ginger on top, and drizzle soy sauce.',
      'Pour smoking hot oil directly over the scallions to release vivid fragrance and serve.',
    ]
  ),
  makeRecipe(
    'rec-353', 'Smashed Cucumber Garlic Salad',
    'Crisp refreshing chilled Chinese salad dressed in black vinegar, toasted sesame oil, garlic, and chili.',
    'Chinese', 'vegan', 10, 0, 'Easy', 4, '',
    [['Cucumber', 2, 'large'], ['Garlic', 3, 'cloves'], ['Rice Vinegar', 2, 'tbsp'], ['Soy Sauce', 1.5, 'tbsp'], ['Sesame Oil', 1.5, 'tsp']],
    [['Chili Oil', 1, 'tsp'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Whack washed cucumbers gently with a rolling pin until cracked, then tear into craggy bite pieces.',
      'Toss with half a tsp salt and drain 5 minutes to stay extra crisp.',
      'Whisk vinegar, soy sauce, minced garlic, sesame oil, and chili oil.',
      'Dress cucumbers immediately and finish with toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-354', 'Chinese Tomato Egg Stir-Fry',
    'Beloved home-cooked comfort dish marrying pillowy soft scrambled eggs with juicy sweet-savory tomatoes.',
    'Chinese', 'egg-based', 8, 8, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Tomato', 3, 'medium'], ['Scallions', 2, 'stalks'], ['Sugar', 1, 'tsp'], ['Oil', 2, 'tbsp']],
    [['Salt', 0.75, 'tsp'], ['Sesame Oil', 0.5, 'tsp']],
    [
      'Scramble lightly salted eggs in hot oil until barely set and silky; transfer out.',
      'Cook wedged ripe tomatoes with salt and sugar 3 minutes until glossy juices release.',
      'Return soft egg curds and fold gently through the warm tomato glaze.',
      'Garnish with chopped scallions and a drop of sesame oil; serve over rice.',
    ]
  ),
  makeRecipe(
    'rec-355', 'Ginger Scallion Bok Choy',
    'Crisp bright jade baby bok choy glossed swiftly in garlicky ginger soy-sesame sauce.',
    'Chinese', 'vegan', 8, 6, 'Easy', 4, '',
    [['Bok Choy', 4, 'pcs'], ['Garlic', 3, 'cloves'], ['Ginger', 1, 'tbsp'], ['Soy Sauce', 1.5, 'tbsp'], ['Sesame Oil', 1, 'tsp']],
    [['Oil', 1.5, 'tbsp'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Halve baby bok choy lengthwise and rinse grit cleanly between stems.',
      'Sear cut-side down in hot oil 2 minutes until vibrant green and lightly charred.',
      'Toss in garlic, ginger, soy sauce, and a splash of water; cover 2 minutes until crisp-tender.',
      'Drizzle sesame oil and scatter sesame seeds to serve.',
    ]
  ),
  makeRecipe(
    'rec-356', 'Japanese Gyudon Beef Bowl',
    'Savory thinly sliced beef and sweet simmered onions piled steaming over fluffy short-grain rice.',
    'Japanese', 'non-vegetarian', 12, 18, 'Easy', 3, '',
    [['Beef', 350, 'g'], ['Onion', 1, 'large'], ['Cooked Rice', 3, 'cups'], ['Soy Sauce', 3, 'tbsp'], ['Mirin', 2, 'tbsp']],
    [['Sugar', 1, 'tbsp'], ['Ginger', 1, 'tsp'], ['Scallions', 2, 'stalks']],
    [
      'Simmer soy sauce, mirin, sugar, ginger, and 0.75 cup water in a wide skillet.',
      'Soften thinly sliced onion 5 minutes in the savory broth.',
      'Add shaved beef in ribbons and simmer just 4 minutes until tender and glazed.',
      'Spoon generously with pan sauce over hot bowls of rice and top with scallions.',
    ]
  ),
  makeRecipe(
    'rec-357', 'Chicken Katsudon',
    'Crisp breaded cutlet simmered briefly with sweet onions and soft egg draped over warm rice.',
    'Japanese', 'non-vegetarian', 20, 20, 'Medium', 2, '',
    [['Chicken Breast', 300, 'g'], ['Egg', 2, 'pcs'], ['Onion', 0.5, 'medium'], ['Breadcrumbs', 0.75, 'cup'], ['Cooked Rice', 2, 'cups']],
    [['Soy Sauce', 2, 'tbsp'], ['Mirin', 1.5, 'tbsp'], ['Scallions', 1, 'stalk']],
    [
      'Bread pounded chicken in flour, egg, and panko; fry crisp golden and slice neatly into strips.',
      'Simmer sliced onion in soy sauce, mirin, and 0.5 cup water 4 minutes.',
      'Lay crispy cutlet slices on top, pour softly beaten eggs over everything, and cover 2 minutes until custardy.',
      'Slide cleanly onto warm bowls of rice and garnish with scallions.',
    ]
  ),
  makeRecipe(
    'rec-358', 'Savory Japanese Okonomiyaki',
    'Griddle-crisp shredded cabbage pancake laced with scallions, tangy glaze, and creamy mayonnaise.',
    'Japanese', 'egg-based', 15, 12, 'Medium', 2, '',
    [['Cabbage', 3, 'cups'], ['All-Purpose Flour', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Scallions', 2, 'stalks'], ['Mayonnaise', 2, 'tbsp']],
    [['Soy Sauce', 1, 'tbsp'], ['Honey', 1, 'tsp'], ['Oil', 1.5, 'tbsp']],
    [
      'Whisk flour, 0.5 cup water, and eggs smoothly; fold in finely shredded cabbage and scallions.',
      'Press into thick rounds in a lightly oiled skillet over medium heat.',
      'Cook 5 minutes until golden underneath, flip, and cook covered 5 more minutes.',
      'Zigzag savory soy-honey glaze and creamy mayonnaise across the top.',
    ]
  ),
  makeRecipe(
    'rec-359', 'Comforting Kitsune Udon',
    'Thick chewy Japanese udon noodles floating in delicate savory broth with sweet braised tofu.',
    'Japanese', 'vegan', 10, 15, 'Easy', 2, '',
    [['Udon Noodles', 350, 'g'], ['Firm Tofu', 150, 'g'], ['Vegetable Broth', 4, 'cups'], ['Soy Sauce', 2.5, 'tbsp'], ['Mirin', 1.5, 'tbsp']],
    [['Scallions', 2, 'stalks'], ['Sugar', 1, 'tbsp']],
    [
      'Slice tofu thin, pan-sear lightly golden, and braise briefly in 1 tbsp soy sauce, sugar, and mirin.',
      'Simmer vegetable broth with remaining soy sauce and mirin as clean clear noodle soup.',
      'Warm chewy udon noodles inside the broth 3 minutes.',
      'Ladle into deep bowls topped with sweet glazed tofu and sliced scallions.',
    ]
  ),
  makeRecipe(
    'rec-360', 'Japanese Sesame Onigiri',
    'Hand-shaped warm salted rice triangles wrapped crisply with nori and toasted sesame seeds.',
    'Japanese', 'vegan', 15, 0, 'Easy', 4, '',
    [['Short-Grain Rice', 2, 'cups'], ['Nori Sheets', 2, 'pcs'], ['Sesame Seeds', 1.5, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [['Pickled Plum', 2, 'pcs']],
    [
      'Cook short-grain rice until sticky and warm enough to shape comfortably.',
      'Fold toasted sesame seeds gently into rice.',
      'With lightly salted damp palms press rice firmly into neat compact triangles.',
      'Wrap base of each triangle crisply in strips of nori.',
    ]
  ),
  makeRecipe(
    'rec-361', 'Crisp Pork Tonkatsu',
    'Golden panko-crusted Japanese pork cutlet served over shredded cabbage with tangy dark sauce.',
    'Japanese', 'non-vegetarian', 15, 12, 'Medium', 2, '',
    [['Pork', 350, 'g'], ['Breadcrumbs', 1, 'cup'], ['Egg', 1, 'pc'], ['All-Purpose Flour', 0.33, 'cup'], ['Cabbage', 2, 'cups']],
    [['Oil', 1.5, 'cups'], ['Salt', 0.5, 'tsp']],
    [
      'Score edges of pork loin chops lightly so they stay flat; season with salt and pepper.',
      'Dredge in flour, beaten egg, and coarse panko breadcrumbs pressing firmly.',
      'Fry gently at 175°C (350°F) 5 to 6 minutes until deeply golden and cooked through.',
      'Rest 3 minutes, slice cleanly, and serve atop crisp finely shredded cabbage.',
    ]
  ),
  makeRecipe(
    'rec-362', 'Japanese Potato Salad',
    'Creamy gently mashed golden potato salad brightened with crisp cucumber, carrot, and sweet corn.',
    'Japanese', 'egg-based', 15, 15, 'Easy', 4, '',
    [['Potato', 3, 'large'], ['Cucumber', 0.5, 'medium'], ['Carrot', 0.5, 'medium'], ['Mayonnaise', 0.33, 'cup'], ['Rice Vinegar', 1, 'tsp']],
    [['Corn', 0.33, 'cup'], ['Egg', 1, 'pc'], ['Salt', 0.5, 'tsp']],
    [
      'Boil cubed potatoes and carrot until tender; drain dry and mash roughly with vinegar while warm.',
      'Salt thinly sliced cucumber 5 minutes and squeeze dry.',
      'Fold cucumber, drained corn, chopped boiled egg, and mayonnaise into cooled potatoes.',
      'Chill lightly and serve.',
    ]
  ),
  makeRecipe(
    'rec-363', 'Japanese Curry Rice',
    'Cozy mild thick curry brimming with tender carrots, potatoes, onion, and chicken over rice.',
    'Japanese', 'non-vegetarian', 15, 30, 'Easy', 4, '',
    [['Chicken Thigh', 500, 'g'], ['Potato', 2, 'medium'], ['Carrot', 2, 'medium'], ['Onion', 1, 'large'], ['Curry Powder', 2, 'tbsp']],
    [['All-Purpose Flour', 2, 'tbsp'], ['Butter', 2, 'tbsp'], ['Soy Sauce', 1, 'tbsp'], ['Chicken Broth', 3, 'cups']],
    [
      'Saute sliced onion, carrot, potato, and chicken until lightly browned.',
      'Pour in chicken broth and simmer covered 20 minutes until vegetables turn fork-tender.',
      'Whisk melted butter, flour, and curry powder into a dark aromatic roux; stir into simmering pot until glossy thick.',
      'Season with soy sauce and spoon alongside steaming short-grain rice.',
    ]
  ),
  makeRecipe(
    'rec-364', 'Seaweed Cucumber Sunomono',
    'Clean refreshing Japanese quick-pickled cucumber ribbon salad dressed in sweet rice vinegar.',
    'Japanese', 'vegan', 10, 0, 'Easy', 3, '',
    [['Cucumber', 2, 'medium'], ['Rice Vinegar', 3, 'tbsp'], ['Sugar', 1, 'tbsp'], ['Sesame Seeds', 1, 'tsp']],
    [['Soy Sauce', 1, 'tsp'], ['Salt', 0.25, 'tsp']],
    [
      'Slice cucumbers paper-thin, toss with salt 5 minutes, and squeeze dry gently.',
      'Whisk rice vinegar, sugar, and soy sauce until completely dissolved.',
      'Fold chilled cucumber ribbons with dressing and scatter toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-365', 'Teriyaki Glazed Eggplant',
    'Silky tender roasted eggplant halves lacquered brightly in sweet glossy ginger-soy glaze.',
    'Japanese', 'vegan', 10, 22, 'Easy', 2, '',
    [['Eggplant', 2, 'medium'], ['Soy Sauce', 2.5, 'tbsp'], ['Mirin', 2, 'tbsp'], ['Sugar', 1, 'tbsp'], ['Sesame Oil', 1, 'tbsp']],
    [['Sesame Seeds', 1, 'tsp'], ['Scallions', 1, 'stalk']],
    [
      'Halve eggplants lengthwise, cross-hatch the cut flesh, and brush with sesame oil.',
      'Roast cut-side down at 210°C (410°F) 16 minutes until silky soft.',
      'Simmer soy sauce, mirin, and sugar until thick and glossy; brush thickly onto flipped eggplant.',
      'Broil 3 minutes until caramelized and finish with sesame seeds and scallions.',
    ]
  ),
  makeRecipe(
    'rec-366', 'Kimchi Fried Rice',
    'Savory fiery fermented kimchi fried rice topped crisply with scallions, nori, and fried egg.',
    'Korean', 'egg-based', 10, 12, 'Easy', 2, '',
    [['Cooked Rice', 2.5, 'cups'], ['Kimchi', 1, 'cup'], ['Gochujang', 1, 'tbsp'], ['Egg', 2, 'pcs'], ['Sesame Oil', 1, 'tbsp']],
    [['Scallions', 2, 'stalks'], ['Nori Sheets', 1, 'pc']],
    [
      'Saute chopped kimchi with a splash of its juice in sesame oil 3 minutes until aromatic.',
      'Toss in chilled day-old rice and gochujang, frying briskly until grains crisp lightly.',
      'Slide rice into warm bowls and crown each with a crispy-edged fried egg.',
      'Scatter scallions and crumbled nori on top.',
    ]
  ),
  makeRecipe(
    'rec-367', 'Korean Japchae Glass Noodles',
    'Glossy chewy sweet potato starch noodles tossed with spinach, mushrooms, carrot, and toasted sesame.',
    'Korean', 'vegan', 20, 15, 'Medium', 4, '',
    [['Glass Noodles', 250, 'g'], ['Spinach', 3, 'cups'], ['Carrot', 1, 'medium'], ['Mushroom', 1.5, 'cups'], ['Soy Sauce', 3, 'tbsp']],
    [['Sesame Oil', 2, 'tbsp'], ['Sugar', 1.5, 'tbsp'], ['Garlic', 2, 'cloves'], ['Sesame Seeds', 1, 'tbsp']],
    [
      'Boil glass noodles 6 minutes, rinse cool, drain well, and snip shorter.',
      'Blanch spinach swiftly and squeeze dry; stir-fry julienned carrot and mushrooms briefly.',
      'Toss warm noodles in soy sauce, sugar, minced garlic, and sesame oil over medium heat 2 minutes.',
      'Fold in vegetables and top generously with toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-368', 'Spicy Korean Tteokbokki',
    'Chewy cylindrical rice cakes simmered thick in vibrant sweet-spicy gochujang sauce.',
    'Korean', 'vegan', 10, 18, 'Easy', 3, '',
    [['Rice Cakes', 400, 'g'], ['Gochujang', 2.5, 'tbsp'], ['Soy Sauce', 1.5, 'tbsp'], ['Sugar', 1.5, 'tbsp'], ['Vegetable Broth', 2.5, 'cups']],
    [['Scallions', 2, 'stalks'], ['Garlic', 2, 'cloves'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Whisk gochujang, soy sauce, sugar, and minced garlic directly into vegetable broth.',
      'Bring to a lively simmer, add soaked rice cakes, and stir regularly 12 minutes.',
      'Cook until rice cakes soften chewy and sauce turns glossy and thick.',
      'Finish with chopped scallions and toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-369', 'Sundubu Jjigae Soft Tofu Stew',
    'Bubbling fiery comforting Korean stew loaded with silken tofu, mushrooms, zucchini, and scallions.',
    'Korean', 'egg-based', 12, 18, 'Easy', 2, '',
    [['Silken Tofu', 350, 'g'], ['Gochugaru', 1.5, 'tbsp'], ['Mushroom', 1, 'cup'], ['Zucchini', 0.5, 'medium'], ['Egg', 1, 'pc']],
    [['Vegetable Broth', 2.5, 'cups'], ['Garlic', 3, 'cloves'], ['Sesame Oil', 1, 'tbsp'], ['Soy Sauce', 1, 'tbsp']],
    [
      'Warm sesame oil gently with garlic, scallions, and gochugaru chili flakes to create fragrant chili base.',
      'Pour in broth, soy sauce, zucchini, and mushrooms; simmer 8 minutes.',
      'Spoon large silky clouds of tofu right into the bubbling stew.',
      'Crack an egg softly on top during the final 2 minutes and serve piping hot.',
    ]
  ),
  makeRecipe(
    'rec-370', 'Korean Scallion Pancakes',
    'Crisp lacy savory pajeon packed generously with long green onion stalks and dipping sauce.',
    'Korean', 'vegan', 12, 12, 'Easy', 3, '',
    [['Scallions', 1, 'bunch'], ['All-Purpose Flour', 0.75, 'cup'], ['Rice Flour', 0.25, 'cup'], ['Water', 0.75, 'cup'], ['Oil', 3, 'tbsp']],
    [['Soy Sauce', 2, 'tbsp'], ['Rice Vinegar', 1, 'tbsp']],
    [
      'Whisk all-purpose flour, rice flour, cold water, and pinch of salt thinly.',
      'Lay trimmed whole scallions flat in a hot oiled skillet and ladle batter over to bind.',
      'Pan-fry 4 minutes until deeply golden and crisp underneath, flip, and crisp the other side.',
      'Slice into wedges and serve with soy-vinegar dip.',
    ]
  ),
  makeRecipe(
    'rec-371', 'Korean Cucumber Kimchi',
    'Crisp quick-pickled spicy crunchy cucumbers tossed with gochugaru, garlic, ginger, and sesame.',
    'Korean', 'vegan', 15, 0, 'Easy', 4, '',
    [['Cucumber', 3, 'medium'], ['Gochugaru', 1.5, 'tbsp'], ['Garlic', 2, 'cloves'], ['Rice Vinegar', 1.5, 'tbsp'], ['Sugar', 1, 'tsp']],
    [['Scallions', 2, 'stalks'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Quarter cucumbers into bite batons, toss with 1 tsp salt 15 minutes, then rinse lightly and drain.',
      'Whisk gochugaru, garlic, vinegar, sugar, and scallions into a vibrant paste.',
      'Toss thoroughly with crisp cucumbers and scatter sesame seeds.',
      'Enjoy fresh or chilled overnight.',
    ]
  ),
  makeRecipe(
    'rec-372', 'Gochujang Crispy Baked Tofu',
    'Sweet fiery sticky oven-crisped tofu cubes glossed boldly in Korean gochujang sauce.',
    'Korean', 'vegan', 15, 25, 'Easy', 4, '',
    [['Firm Tofu', 400, 'g'], ['Gochujang', 2, 'tbsp'], ['Soy Sauce', 2, 'tbsp'], ['Maple Syrup', 2, 'tbsp'], ['Cornstarch', 2, 'tbsp']],
    [['Sesame Oil', 1, 'tsp'], ['Sesame Seeds', 1, 'tsp'], ['Scallions', 2, 'stalks']],
    [
      'Press tofu firmly, cube, toss with cornstarch and a drizzle of oil, and bake at 210°C (410°F) 22 minutes until crisp.',
      'Simmer gochujang, soy sauce, maple syrup, garlic, and sesame oil 2 minutes until glossy.',
      'Toss hot crispy tofu evenly through the sticky glaze.',
      'Serve over rice topped with scallions and sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-373', 'Thai Green Curry Chicken',
    'Fragrant emerald coconut curry simmered with juicy chicken, crisp bell pepper, zucchini, and sweet basil.',
    'Thai', 'non-vegetarian', 15, 22, 'Easy', 4, '',
    [['Chicken Thigh', 600, 'g'], ['Coconut Milk', 1.5, 'cups'], ['Green Curry Paste', 3, 'tbsp'], ['Zucchini', 1, 'medium'], ['Bell Pepper', 1, 'medium']],
    [['Basil', 0.33, 'cup'], ['Lime Juice', 1, 'tbsp'], ['Fish Sauce', 1, 'tbsp']],
    [
      'Saute green curry paste gently in 2 tbsp thick coconut cream until vivid and fragrant.',
      'Add sliced chicken and sear briefly before pouring in remaining coconut milk.',
      'Simmer 12 minutes, add zucchini and bell pepper, and cook 5 minutes until tender.',
      'Finish off heat with fish sauce, lime juice, and generous Thai basil.',
    ]
  ),
  makeRecipe(
    'rec-374', 'Thai Massaman Curry',
    'Richly comforting southern Thai coconut curry braised with potatoes, roasted peanuts, and warm spices.',
    'Thai', 'non-vegetarian', 15, 45, 'Medium', 4, '',
    [['Beef', 600, 'g'], ['Coconut Milk', 1.5, 'cups'], ['Massaman Curry Paste', 3, 'tbsp'], ['Potato', 2, 'large'], ['Roasted Peanuts', 0.33, 'cup']],
    [['Tamarind Paste', 1, 'tbsp'], ['Sugar', 1, 'tbsp'], ['Fish Sauce', 1, 'tbsp']],
    [
      'Bloom massaman curry paste in thick coconut cream until aromatic.',
      'Stir in cubed beef and remaining coconut milk; simmer gently covered 30 minutes.',
      'Add cubed potato and peanuts; cook 15 minutes until fork-tender.',
      'Balance cleanly with tamarind paste, sugar, and fish sauce.',
    ]
  ),
  makeRecipe(
    'rec-375', 'Thai Panang Tofu Curry',
    'Velvety rich nutty red curry blanketing seared golden tofu, snap peas, and sweet red pepper.',
    'Thai', 'vegan', 12, 18, 'Easy', 4, '',
    [['Firm Tofu', 400, 'g'], ['Coconut Milk', 1.5, 'cups'], ['Red Curry Paste', 2.5, 'tbsp'], ['Peanut Butter', 2, 'tbsp'], ['Bell Pepper', 1, 'medium']],
    [['Snap Peas', 1, 'cup'], ['Lime Juice', 1.5, 'tbsp'], ['Soy Sauce', 1, 'tbsp']],
    [
      'Pan-sear cubed tofu until golden; set aside.',
      'Cook red curry paste in thick coconut cream 2 minutes, then whisk in remaining milk and peanut butter.',
      'Simmer bell pepper, snap peas, and tofu gently 7 minutes.',
      'Brighten with soy sauce and fresh lime juice before serving over jasmine rice.',
    ]
  ),
  makeRecipe(
    'rec-376', 'Thai Green Papaya Salad',
    'Crunchy electric Som Tum pounding crisp shredded green papaya, cherry tomatoes, peanuts, and lime.',
    'Thai', 'vegan', 15, 0, 'Easy', 3, '',
    [['Green Papaya', 3, 'cups'], ['Cherry Tomatoes', 0.75, 'cup'], ['Roasted Peanuts', 0.25, 'cup'], ['Lime Juice', 3, 'tbsp'], ['Garlic', 2, 'cloves']],
    [['Green Chili', 1, 'pc'], ['Soy Sauce', 1.5, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [
      'Pound garlic and chili lightly with sugar in a wide mortar or bowl.',
      'Dissolve lime juice and soy sauce into the fragrant base.',
      'Toss shredded green papaya and halved cherry tomatoes gently, bruising slightly to absorb flavor.',
      'Top with crushed roasted peanuts and serve immediately crisp.',
    ]
  ),
  makeRecipe(
    'rec-377', 'Thai Tom Yum Shrimp Soup',
    'Iconic fiery-sour translucent broth infused with lemongrass, lime leaves, mushrooms, and plump shrimp.',
    'Thai', 'non-vegetarian', 15, 18, 'Medium', 4, '',
    [['Shrimp', 400, 'g'], ['Lemongrass', 2, 'stalks'], ['Mushroom', 1.5, 'cups'], ['Lime Juice', 3, 'tbsp'], ['Fish Sauce', 2, 'tbsp']],
    [['Ginger', 1, 'tbsp'], ['Chili Paste', 1.5, 'tbsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Simmer bruised lemongrass stalks and sliced ginger in 4.5 cups water 10 minutes.',
      'Stir in chili paste and mushrooms; simmer 5 minutes.',
      'Add shrimp and cook 3 minutes until pink and tender.',
      'Turn off heat, season brightly with fish sauce, lime juice, and fresh cilantro.',
    ]
  ),
  makeRecipe(
    'rec-378', 'Thai Crispy Pad See Ew',
    'Wide chewy rice noodles caramelized in dark savory soy sauce with Chinese broccoli and egg.',
    'Thai', 'egg-based', 12, 10, 'Easy', 3, '',
    [['Wide Rice Noodles', 350, 'g'], ['Broccoli', 2, 'cups'], ['Egg', 2, 'pcs'], ['Soy Sauce', 2.5, 'tbsp'], ['Brown Sugar', 1, 'tbsp']],
    [['Garlic', 3, 'cloves'], ['Oil', 2, 'tbsp']],
    [
      'Soften wide rice noodles per package directions and drain dry.',
      'Sear broccoli florets and minced garlic in hot oil 3 minutes.',
      'Push aside, scramble eggs softly, then add noodles, soy sauce, and brown sugar.',
      'Stir-fry briskly over high heat until smoky-charred around noodle edges.',
    ]
  ),
  makeRecipe(
    'rec-379', 'Thai Red Curry Pumpkin Soup',
    'Velvety golden roasted pumpkin blended seamlessly with fiery red curry paste and creamy coconut milk.',
    'Thai', 'vegan', 15, 25, 'Easy', 4, '',
    [['Pumpkin Puree', 2, 'cups'], ['Coconut Milk', 1, 'cup'], ['Vegetable Broth', 2.5, 'cups'], ['Red Curry Paste', 1.5, 'tbsp'], ['Lime Juice', 1.5, 'tbsp']],
    [['Ginger', 1, 'tsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Saute red curry paste and grated ginger gently 2 minutes.',
      'Whisk in pumpkin puree, vegetable broth, and coconut milk; simmer 15 minutes.',
      'Blend completely silky and brighten off heat with lime juice and salt.',
      'Garnish bowls with fresh cilantro.',
    ]
  ),
  makeRecipe(
    'rec-380', 'Vietnamese Beef Pho',
    'Deeply aromatic star-anise and cinnamon beef noodle soup showered with crisp herbs and lime.',
    'Vietnamese', 'non-vegetarian', 20, 45, 'Hard', 4, '',
    [['Rice Noodles', 300, 'g'], ['Beef', 350, 'g'], ['Beef Broth', 6, 'cups'], ['Star Anise', 2, 'pcs'], ['Cinnamon Stick', 1, 'pc']],
    [['Ginger', 2, 'tbsp'], ['Scallions', 3, 'stalks'], ['Cilantro', 0.25, 'cup'], ['Lime', 1, 'pc']],
    [
      'Toast star anise, cinnamon stick, and halved ginger briefly; simmer in beef broth 30 minutes and strain.',
      'Cook flat rice noodles tender and divide across warm deep bowls.',
      'Drape paper-thin raw beef slices directly atop hot noodles.',
      'Ladle boiling fragrant broth straight over beef to cook instantaneously; garnish with herbs and lime.',
    ]
  ),
  makeRecipe(
    'rec-381', 'Vietnamese Crispy Tofu Banh Mi',
    'Crackling baguette stuffed with savory glazed tofu, quick-pickled carrots, cucumber, cilantro, and chili.',
    'Vietnamese', 'vegan', 20, 15, 'Easy', 2, '',
    [['Baguette', 1, 'pc'], ['Firm Tofu', 250, 'g'], ['Carrot', 1, 'medium'], ['Cucumber', 0.5, 'medium'], ['Cilantro', 0.25, 'cup']],
    [['Rice Vinegar', 2, 'tbsp'], ['Soy Sauce', 2, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [
      'Quick-pickle julienned carrot in rice vinegar, sugar, and pinch of salt 15 minutes.',
      'Pan-sear sliced tofu crisp and glaze swiftly with soy sauce.',
      'Split crusty baguette and layer glazed tofu, drained pickled carrots, cucumber ribbons, and cilantro.',
      'Slice in half and serve immediately crunchy.',
    ]
  ),
  makeRecipe(
    'rec-382', 'Fresh Vietnamese Summer Rolls',
    'Translucent chilled rice paper rolls packed neatly with herbs, rice noodles, crisp carrot, and peanut dip.',
    'Vietnamese', 'vegan', 20, 0, 'Medium', 4, '',
    [['Rice Paper Wrappers', 8, 'pcs'], ['Rice Noodles', 100, 'g'], ['Cucumber', 1, 'medium'], ['Carrot', 1, 'medium'], ['Mint', 0.5, 'cup']],
    [['Peanut Butter', 3, 'tbsp'], ['Soy Sauce', 1.5, 'tbsp'], ['Lime Juice', 1, 'tbsp']],
    [
      'Soften thin rice noodles, rinse cool, and slice cucumber and carrot into matchsticks.',
      'Dip a rice paper wrapper briefly in warm water until pliable.',
      'Arrange herbs, noodles, and crisp vegetables near one edge, tuck sides, and roll tightly.',
      'Whisk peanut butter, soy sauce, lime juice, and warm water into silky dipping sauce.',
    ]
  ),
  makeRecipe(
    'rec-383', 'Vietnamese Lemongrass Chicken',
    'Caramelized fragrant grilled chicken thighs steeped bright with minced lemongrass, garlic, and honey.',
    'Vietnamese', 'non-vegetarian', 20, 16, 'Easy', 4, '',
    [['Chicken Thigh', 700, 'g'], ['Lemongrass', 2, 'stalks'], ['Garlic', 4, 'cloves'], ['Fish Sauce', 2, 'tbsp'], ['Honey', 1.5, 'tbsp']],
    [['Oil', 1.5, 'tbsp'], ['Lime', 1, 'pc']],
    [
      'Finely mince tender white lemongrass stalks and garlic; whisk with fish sauce, honey, and oil.',
      'Coat boneless chicken thighs generously and marinate 30 minutes.',
      'Sear or grill 6 to 7 minutes per side until blistered, caramelized, and cooked through.',
      'Slice warm over rice with fresh lime.',
    ]
  ),
  makeRecipe(
    'rec-384', 'Indonesian Nasi Goreng',
    'Smoky sweet-soy spiced Indonesian fried rice crowned traditionally with a crispy fried egg.',
    'Indonesian', 'egg-based', 12, 12, 'Easy', 3, '',
    [['Cooked Rice', 3, 'cups'], ['Soy Sauce', 2.5, 'tbsp'], ['Brown Sugar', 1, 'tbsp'], ['Egg', 3, 'pcs'], ['Shallots', 3, 'pcs']],
    [['Garlic', 3, 'cloves'], ['Cucumber', 0.5, 'medium'], ['Chili Paste', 1, 'tsp']],
    [
      'Stir-fry sliced shallots, garlic, and chili paste until deeply fragrant.',
      'Toss in chilled rice, soy sauce, and brown sugar, frying high heat until caramelized and dry.',
      'Top each steaming bowl with a crispy-laced fried egg.',
      'Serve alongside fresh cool cucumber slices.',
    ]
  ),
  makeRecipe(
    'rec-385', 'Indonesian Vegetable Gado Gado',
    'Vibrant warm platter of blanched green beans, cabbage, tofu, and eggs draped in rich peanut sauce.',
    'Indonesian', 'egg-based', 20, 15, 'Easy', 4, '',
    [['Peanut Butter', 0.5, 'cup'], ['Firm Tofu', 250, 'g'], ['Green Beans', 1.5, 'cups'], ['Cabbage', 2, 'cups'], ['Egg', 2, 'pcs']],
    [['Lime Juice', 2, 'tbsp'], ['Soy Sauce', 2, 'tbsp'], ['Cucumber', 1, 'medium']],
    [
      'Whisk peanut butter, lime juice, soy sauce, pinch of sugar, and warm water into lush pourable dressing.',
      'Blanch green beans and shredded cabbage briefly until bright crisp-tender; pan-sear cubed tofu.',
      'Arrange vegetables, tofu, sliced cucumber, and halved hard-boiled eggs neatly on a platter.',
      'Drizzle thickly with warm peanut dressing.',
    ]
  ),
  makeRecipe(
    'rec-386', 'Indonesian Beef Rendang',
    'Richly caramelized slow-simmered coconut beef stew perfumed deeply with lemongrass, ginger, and spices.',
    'Indonesian', 'non-vegetarian', 25, 110, 'Hard', 6, '',
    [['Beef', 850, 'g'], ['Coconut Milk', 2.5, 'cups'], ['Lemongrass', 2, 'stalks'], ['Ginger', 2, 'tbsp'], ['Garlic', 5, 'cloves']],
    [['Shallots', 4, 'pcs'], ['Turmeric', 0.5, 'tsp'], ['Coriander Powder', 1, 'tbsp'], ['Cinnamon Stick', 1, 'pc']],
    [
      'Blend shallots, garlic, ginger, coriander, turmeric, and chili into a bold aromatic spice paste.',
      'Cook paste with bruised lemongrass and cinnamon in a heavy pot until fragrant.',
      'Add cubed beef and coconut milk; simmer uncovered slowly 90 minutes, stirring frequently toward the end.',
      'Cook until coconut reduces deeply dark, rich, and coats every tender morsel.',
    ]
  ),
  makeRecipe(
    'rec-387', 'Indonesian Chicken Satay Skewers',
    'Smoky golden coconut-turmeric chicken skewers paired with rich sweet-savory peanut dipping sauce.',
    'Indonesian', 'non-vegetarian', 20, 15, 'Easy', 4, '',
    [['Chicken Thigh', 600, 'g'], ['Peanut Butter', 0.5, 'cup'], ['Coconut Milk', 0.5, 'cup'], ['Soy Sauce', 2, 'tbsp'], ['Turmeric', 0.5, 'tsp']],
    [['Lime Juice', 1.5, 'tbsp'], ['Brown Sugar', 1, 'tbsp'], ['Garlic', 2, 'cloves']],
    [
      'Marinate chicken strips in turmeric, 1 tbsp soy sauce, garlic, and half the coconut milk 30 minutes.',
      'Whisk peanut butter, remaining soy sauce, brown sugar, lime juice, and warm water into dipping sauce.',
      'Thread chicken onto soaked skewers and grill 8 to 10 minutes turning once until lightly charred.',
      'Serve piping hot alongside peanut sauce.',
    ]
  ),
  makeRecipe(
    'rec-388', 'Malaysian Coconut Curry Laksa',
    'Fragrant spiced coconut-broth noodle bowl layered with golden tofu puffs, noodles, lime, and herbs.',
    'Malaysian', 'vegan', 15, 25, 'Medium', 4, '',
    [['Coconut Milk', 1.5, 'cups'], ['Vegetable Broth', 3, 'cups'], ['Rice Noodles', 250, 'g'], ['Red Curry Paste', 3, 'tbsp'], ['Firm Tofu', 200, 'g']],
    [['Bean Sprouts', 1, 'cup'], ['Lime', 1, 'pc'], ['Cilantro', 0.25, 'cup']],
    [
      'Saute red curry paste gently 2 minutes until vibrant and aromatic.',
      'Pour in coconut milk and vegetable broth; simmer 15 minutes with browned tofu cubes.',
      'Cook rice noodles cleanly and divide into deep bowls.',
      'Ladle rich golden broth over noodles and garnish with bean sprouts, cilantro, and lime.',
    ]
  ),
  makeRecipe(
    'rec-389', 'Filipino Chicken Adobo',
    'Savory glossy Filipino braised chicken simmered deeply in soy sauce, tangy cane vinegar, garlic, and bay leaves.',
    'Filipino', 'non-vegetarian', 10, 38, 'Easy', 4, '',
    [['Chicken Thigh', 800, 'g'], ['Soy Sauce', 0.33, 'cup'], ['White Vinegar', 0.33, 'cup'], ['Garlic', 6, 'cloves'], ['Bay Leaf', 2, 'pcs']],
    [['Black Pepper', 1, 'tsp'], ['Brown Sugar', 1, 'tsp']],
    [
      'Combine chicken, soy sauce, crushed garlic, bay leaves, and cracked black pepper in a heavy pot.',
      'Simmer covered 20 minutes until chicken releases fragrant juices.',
      'Add vinegar and sugar; simmer uncovered 15 minutes without stirring at first until sauce reduces glossy.',
      'Serve richly spooned over warm jasmine rice.',
    ]
  ),
  makeRecipe(
    'rec-390', 'Filipino Garlic Fried Rice',
    'Crisp fragrant sinangag jasmine rice tossed generously with golden toasted garlic chips.',
    'Filipino', 'vegan', 8, 10, 'Easy', 4, '',
    [['Cooked Rice', 3.5, 'cups'], ['Garlic', 7, 'cloves'], ['Oil', 2.5, 'tbsp'], ['Salt', 0.75, 'tsp']],
    [['Scallions', 2, 'stalks']],
    [
      'Warm oil slowly with thinly sliced garlic until crisp and pale golden; remove half as crunchy garnish.',
      'Turn heat high, add chilled separated rice and salt, and toss briskly 5 minutes until lightly toasted.',
      'Scatter reserved golden garlic chips and scallions on top.',
    ]
  ),
  makeRecipe(
    'rec-391', 'Filipino Sinigang Sour Soup',
    'Bright savory tamarind-soured pork and vegetable soup loaded with bok choy, radish, and tomato.',
    'Filipino', 'non-vegetarian', 15, 45, 'Medium', 4, '',
    [['Pork Shoulder', 600, 'g'], ['Tamarind Paste', 3, 'tbsp'], ['Tomato', 2, 'medium'], ['Bok Choy', 2, 'cups'], ['Onion', 1, 'medium']],
    [['Radish', 1, 'cup'], ['Green Beans', 1, 'cup'], ['Fish Sauce', 1, 'tbsp']],
    [
      'Simmer cubed pork with halved onion and quartered tomatoes 35 minutes until tender.',
      'Dissolve tamarind paste and fish sauce cleanly into the souring broth.',
      'Add sliced radish and green beans; cook 5 minutes until crisp-tender.',
      'Fold in bok choy briefly and ladle piping hot.',
    ]
  ),
  makeRecipe(
    'rec-392', 'Honey Garlic Tofu Stir-Fry',
    'Golden crisp-edged tofu cubes tossed swiftly with broccoli and glossy ginger-garlic honey soy sauce.',
    'Chinese', 'vegetarian', 15, 15, 'Easy', 3, '',
    [['Firm Tofu', 400, 'g'], ['Broccoli', 2.5, 'cups'], ['Honey', 2.5, 'tbsp'], ['Soy Sauce', 2.5, 'tbsp'], ['Garlic', 3, 'cloves']],
    [['Cornstarch', 1.5, 'tbsp'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Toss cubed pressed tofu in cornstarch and sear crisp on all sides in oil.',
      'Whisk soy sauce, honey, minced garlic, and 2 tbsp water.',
      'Stir-fry broccoli briefly until vivid green, return tofu, and pour sauce over to glaze sticky.',
      'Top with sesame seeds and serve warm over rice.',
    ]
  ),
  makeRecipe(
    'rec-393', 'Mongolian Beef Noodles',
    'Caramelized tender strips of beef and springy noodles coated in sweet savory scallion-ginger soy.',
    'Chinese', 'non-vegetarian', 15, 15, 'Easy', 4, '',
    [['Beef', 450, 'g'], ['Egg Noodles', 300, 'g'], ['Soy Sauce', 0.25, 'cup'], ['Brown Sugar', 2.5, 'tbsp'], ['Scallions', 4, 'stalks']],
    [['Garlic', 3, 'cloves'], ['Ginger', 1, 'tbsp'], ['Cornstarch', 2, 'tbsp']],
    [
      'Boil noodles until tender and drain well.',
      'Toss thinly sliced beef in cornstarch and sear rapidly in hot oil until crispy brown.',
      'Add ginger, garlic, soy sauce, brown sugar, and a splash of water to reduce glossy.',
      'Toss noodles and generous green scallions straight through the pan.',
    ]
  ),
  makeRecipe(
    'rec-394', 'Chinese Eggplant with Garlic Sauce',
    'Silky tender braised purple eggplant soaked deeply in glossy savory-sweet vinegar-garlic sauce.',
    'Chinese', 'vegan', 12, 18, 'Easy', 4, '',
    [['Eggplant', 3, 'medium'], ['Garlic', 5, 'cloves'], ['Soy Sauce', 2.5, 'tbsp'], ['Rice Vinegar', 1.5, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [['Ginger', 1, 'tsp'], ['Cornstarch', 1, 'tbsp'], ['Scallions', 2, 'stalks']],
    [
      'Cut eggplants into batons and pan-sear in oil until completely tender and lightly golden.',
      'Whisk soy sauce, vinegar, sugar, cornstarch, and 0.5 cup water.',
      'Saute garlic and ginger 30 seconds, add sauce until bubbling thick, and fold gently around eggplant.',
      'Top with chopped scallions.',
    ]
  ),
  makeRecipe(
    'rec-395', 'Wok-Seared Green Beans with Garlic',
    'Crisp blistered Chinese-style green beans tossed aggressively with charred garlic and soy.',
    'Chinese', 'vegan', 8, 10, 'Easy', 4, '',
    [['Green Beans', 450, 'g'], ['Garlic', 4, 'cloves'], ['Soy Sauce', 1.5, 'tbsp'], ['Sesame Oil', 1, 'tsp'], ['Oil', 2, 'tbsp']],
    [['Red Pepper Flakes', 0.25, 'tsp']],
    [
      'Dry trimmed green beans thoroughly so they blister rather than steam.',
      'Sear undisturbed in smoking hot oil 4 minutes until deeply wrinkled and crisp-charred.',
      'Toss swiftly with minced garlic, chili flakes, and soy sauce for 1 minute.',
      'Finish off heat with toasted sesame oil.',
    ]
  ),
  makeRecipe(
    'rec-396', 'Japanese Chicken Yakitori Skewers',
    'Glossy sweet-soy basted chicken thigh and scallion skewers broiled until smoky-tender.',
    'Japanese', 'non-vegetarian', 15, 14, 'Easy', 4, '',
    [['Chicken Thigh', 600, 'g'], ['Scallions', 6, 'stalks'], ['Soy Sauce', 0.25, 'cup'], ['Mirin', 0.25, 'cup'], ['Sugar', 1.5, 'tbsp']],
    [['Ginger', 0.5, 'tsp']],
    [
      'Simmer soy sauce, mirin, sugar, and ginger 6 minutes until syrupy tare glaze forms.',
      'Alternate bite-sized chicken thigh and scallion lengths onto soaked wooden skewers.',
      'Grill or broil 10 to 12 minutes, brushing repeatedly with tare until lacquered glossy.',
      'Serve steaming hot.',
    ]
  ),
  makeRecipe(
    'rec-397', 'Sesame Soba Noodle Salad',
    'Chilled earthy buckwheat noodles tossed with crisp cucumber, edamame, carrot, and toasted sesame.',
    'Japanese', 'vegan', 12, 6, 'Easy', 4, '',
    [['Soba Noodles', 250, 'g'], ['Cucumber', 1, 'medium'], ['Edamame', 1, 'cup'], ['Soy Sauce', 2.5, 'tbsp'], ['Sesame Oil', 2, 'tbsp']],
    [['Rice Vinegar', 1.5, 'tbsp'], ['Carrot', 1, 'medium'], ['Sesame Seeds', 1, 'tbsp']],
    [
      'Boil soba noodles 5 minutes, rinse immediately in cold water until silky, and drain thoroughly.',
      'Whisk soy sauce, sesame oil, and rice vinegar cleanly.',
      'Toss chilled noodles with shelled edamame, julienned cucumber, and carrot.',
      'Shower generously with toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-398', 'Japanese Roasted Sweet Potato with Miso Butter',
    'Caramelized split sweet potatoes glazed warm with deeply savory melted white miso butter.',
    'Japanese', 'vegetarian', 8, 35, 'Easy', 4, '',
    [['Sweet Potato', 2, 'large'], ['Butter', 3, 'tbsp'], ['Miso Paste', 1.5, 'tbsp'], ['Scallions', 2, 'stalks']],
    [['Sesame Seeds', 1, 'tsp']],
    [
      'Halve sweet potatoes lengthwise and roast cut-side down at 210°C (410°F) 30 minutes until tender.',
      'Blend softened butter smoothly with white miso paste.',
      'Spread savory miso butter over hot flipped potato halves and broil 2 minutes until bubbling.',
      'Top with scallions and sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-399', 'Korean Creamy Gochujang Pasta',
    'Velvety savory fusion pasta marrying fiery Korean gochujang, garlic, cream, and parmesan.',
    'Korean', 'vegetarian', 5, 15, 'Easy', 3, '',
    [['Spaghetti', 280, 'g'], ['Gochujang', 1.5, 'tbsp'], ['Heavy Cream', 0.5, 'cup'], ['Parmesan', 0.33, 'cup'], ['Garlic', 3, 'cloves']],
    [['Butter', 1, 'tbsp'], ['Scallions', 2, 'stalks']],
    [
      'Boil spaghetti al dente reserving 0.5 cup starchy water.',
      'Saute minced garlic in butter 1 minute, melt in gochujang, and pour in heavy cream.',
      'Toss hot pasta through the glossy coral sauce with splashes of pasta water.',
      'Finish with grated parmesan and sliced scallions.',
    ]
  ),
  makeRecipe(
    'rec-400', 'Korean Braised Potatoes',
    'Tender glossy baby potatoes caramelized slowly in sweet savory gamja-jorim soy glaze.',
    'Korean', 'vegan', 8, 22, 'Easy', 4, '',
    [['Baby Potatoes', 500, 'g'], ['Soy Sauce', 3, 'tbsp'], ['Brown Sugar', 1.5, 'tbsp'], ['Garlic', 3, 'cloves'], ['Sesame Oil', 1, 'tsp']],
    [['Sesame Seeds', 1, 'tsp']],
    [
      'Rinse baby potatoes whole and sear gently in oil 4 minutes.',
      'Pour in soy sauce, brown sugar, minced garlic, and 0.75 cup water.',
      'Simmer uncovered 18 minutes, tossing occasionally, until liquid reduces into a shiny coat.',
      'Drizzle sesame oil and top with sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-401', 'Thai Mango Avocado Salad',
    'Vibrant cool salad pairing sweet ripe mango, creamy avocado, crisp herbs, peanuts, and lime.',
    'Thai', 'vegan', 12, 0, 'Easy', 4, '',
    [['Mango', 2, 'ripe'], ['Avocado', 1, 'large'], ['Cucumber', 1, 'medium'], ['Lime Juice', 3, 'tbsp'], ['Mint', 0.25, 'cup']],
    [['Cilantro', 0.25, 'cup'], ['Roasted Peanuts', 0.25, 'cup'], ['Red Onion', 0.25, 'small']],
    [
      'Dice ripe mango, creamy avocado, and cool cucumber into neat cubes.',
      'Toss gently in a wide bowl with thinly sliced red onion, mint, and cilantro.',
      'Drizzle bright fresh lime juice and pinch of salt.',
      'Scatter crunchy roasted peanuts right before serving.',
    ]
  ),
  makeRecipe(
    'rec-402', 'Thai Sweet Chili Glazed Salmon',
    'Flaky oven-roasted salmon lacquered sticky with zesty lime, garlic, and sweet red chili glaze.',
    'Thai', 'non-vegetarian', 8, 15, 'Easy', 4, '',
    [['Salmon', 600, 'g'], ['Sweet Chili Sauce', 0.25, 'cup'], ['Lime Juice', 1.5, 'tbsp'], ['Soy Sauce', 1, 'tbsp']],
    [['Cilantro', 2, 'tbsp'], ['Scallions', 1, 'stalk']],
    [
      'Whisk sweet chili sauce, lime juice, and soy sauce cleanly.',
      'Brush thickly over salmon fillets resting on a lined baking sheet.',
      'Bake at 200°C (400°F) 12 to 15 minutes until caramelized and flaky.',
      'Garnish brightly with fresh cilantro and scallions.',
    ]
  ),
  makeRecipe(
    'rec-403', 'Vietnamese Noodle Salad Bowl',
    'Crisp cool bun chay vermicelli heaped with pickled carrot, herbs, cucumber, crunchy peanuts, and lime.',
    'Vietnamese', 'vegan', 20, 8, 'Easy', 4, '',
    [['Rice Noodles', 250, 'g'], ['Firm Tofu', 250, 'g'], ['Carrot', 1, 'large'], ['Cucumber', 1, 'medium'], ['Mint', 0.5, 'cup']],
    [['Roasted Peanuts', 0.33, 'cup'], ['Soy Sauce', 2, 'tbsp'], ['Lime Juice', 2, 'tbsp']],
    [
      'Soak vermicelli rice noodles tender, rinse cold, and drain dry.',
      'Sear crisp sliced tofu golden and toss with a splash of soy sauce.',
      'Layer noodles, crisp cucumber, carrot ribbons, herbs, and tofu inside four shallow bowls.',
      'Dress with sweet lime-soy dressing and crush roasted peanuts over top.',
    ]
  ),
  makeRecipe(
    'rec-404', 'Vietnamese Caramelized Tofu',
    'Savory-sweet peppery pan-braised tofu squares simmered in deep amber caramelized soy sauce.',
    'Vietnamese', 'vegan', 10, 18, 'Easy', 3, '',
    [['Firm Tofu', 400, 'g'], ['Brown Sugar', 2.5, 'tbsp'], ['Soy Sauce', 2.5, 'tbsp'], ['Black Pepper', 0.75, 'tsp'], ['Garlic', 3, 'cloves']],
    [['Scallions', 2, 'stalks'], ['Water', 0.33, 'cup']],
    [
      'Pan-fry cubed firm tofu until deeply golden crisp on all sides.',
      'Melt brown sugar gently with a splash of water into a dark glossy caramel.',
      'Add garlic, soy sauce, generous cracked pepper, and seared tofu.',
      'Simmer 5 minutes until sticky and dark amber; finish with scallions.',
    ]
  ),
  makeRecipe(
    'rec-405', 'Chinese Honey Walnut Shrimp',
    'Crisp lightly battered shrimp tossed cleanly in creamy sweet citrus glaze with glazed walnuts.',
    'Chinese', 'non-vegetarian', 20, 15, 'Hard', 4, '',
    [['Shrimp', 450, 'g'], ['Walnuts', 0.5, 'cup'], ['Mayonnaise', 3, 'tbsp'], ['Honey', 2.5, 'tbsp'], ['Cornstarch', 0.33, 'cup']],
    [['Condensed Milk', 1, 'tbsp'], ['Lemon Juice', 1, 'tbsp'], ['Oil', 1.5, 'cups']],
    [
      'Toast walnuts gently with 1 tbsp honey until glossy and crisp; cool separately.',
      'Whisk mayonnaise, remaining honey, condensed milk, and lemon juice smoothly.',
      'Coat dry shrimp lightly in cornstarch and fry briskly 3 minutes until crisp golden.',
      'Toss warm shrimp into citrus-honey sauce and fold in candied walnuts immediately.',
    ]
  ),
  makeRecipe(
    'rec-406', 'Cashew Chicken Stir-Fry',
    'Juicy seared chicken, crunchy bell pepper, and toasted cashews cloaked in savory garlic-ginger glaze.',
    'Chinese', 'non-vegetarian', 15, 12, 'Easy', 4, '',
    [['Chicken Breast', 500, 'g'], ['Cashews', 0.66, 'cup'], ['Bell Pepper', 1.5, 'medium'], ['Soy Sauce', 3, 'tbsp'], ['Oyster Sauce', 1, 'tbsp']],
    [['Garlic', 3, 'cloves'], ['Ginger', 1, 'tsp'], ['Scallions', 2, 'stalks']],
    [
      'Sear bite-sized chicken in hot oil until browned; remove briefly.',
      'Stir-fry bell pepper, garlic, and ginger briskly 3 minutes.',
      'Return chicken with roasted cashews, soy sauce, oyster sauce, and a splash of water.',
      'Toss until glossy and thick; finish with scallions.',
    ]
  ),
  makeRecipe(
    'rec-407', 'Ginger Scallion Chicken Rice Bowl',
    'Clean silky poached chicken served warmly over fragrant rice crowned with sizzling ginger-scallion oil.',
    'Chinese', 'non-vegetarian', 10, 22, 'Easy', 4, '',
    [['Chicken Thigh', 600, 'g'], ['Ginger', 3, 'tbsp'], ['Scallions', 5, 'stalks'], ['Cooked Rice', 3, 'cups'], ['Oil', 0.25, 'cup']],
    [['Salt', 1, 'tsp'], ['Soy Sauce', 1, 'tbsp']],
    [
      'Simmer chicken thighs gently in lightly salted water 16 minutes until tender; slice cleanly.',
      'Combine finely grated ginger, minced scallions, and salt in a heatproof bowl.',
      'Pour smoking hot neutral oil straight over the aromatics so they sizzle vivid.',
      'Spoon warm aromatic ginger-scallion oil generously over sliced chicken and rice.',
    ]
  ),
  makeRecipe(
    'rec-408', 'Korean Tofu Kimchi Rice Bowl',
    'Crisp pan-seared tofu squares layered beside tangy sauteed kimchi and sesame spinach over hot rice.',
    'Korean', 'vegan', 12, 12, 'Easy', 2, '',
    [['Firm Tofu', 250, 'g'], ['Kimchi', 0.75, 'cup'], ['Spinach', 2, 'cups'], ['Cooked Rice', 2, 'cups'], ['Sesame Oil', 1.5, 'tbsp']],
    [['Soy Sauce', 1, 'tbsp'], ['Sesame Seeds', 1, 'tsp']],
    [
      'Pan-sear sliced tofu crisp on both sides in oil.',
      'Briefly wilt spinach with sesame oil and pinch of salt; warm chopped kimchi cleanly.',
      'Arrange rice neatly topped with tofu, kimchi, and glossy spinach.',
      'Drizzle soy sauce and scatter toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-409', 'Japanese Corn Butter Ramen',
    'Rich savory miso-style ramen crowned generously with sweet buttery seared corn kernels and scallions.',
    'Japanese', 'vegetarian', 10, 15, 'Easy', 2, '',
    [['Ramen Noodles', 2, 'packs'], ['Miso Paste', 2.5, 'tbsp'], ['Vegetable Broth', 4, 'cups'], ['Corn', 0.75, 'cup'], ['Butter', 1.5, 'tbsp']],
    [['Scallions', 2, 'stalks'], ['Garlic', 2, 'cloves'], ['Soy Sauce', 1, 'tsp']],
    [
      'Saute minced garlic briefly, pour in broth, and dissolve miso paste smoothly off high boil.',
      'Cook ramen noodles cleanly in boiling water and drain.',
      'Sear sweet corn kernels gently in butter until glossy and golden.',
      'Ladle rich broth over noodles topped with buttery corn and scallions.',
    ]
  ),
  makeRecipe(
    'rec-410', 'Indonesian Coconut Corn Fritters',
    'Crisp golden Bakwan Jagung studded with sweet juicy corn kernels, scallions, and fragrant coriander.',
    'Indonesian', 'vegan', 12, 12, 'Easy', 4, '',
    [['Corn', 2, 'cups'], ['All-Purpose Flour', 0.75, 'cup'], ['Rice Flour', 0.25, 'cup'], ['Scallions', 3, 'stalks'], ['Coriander Powder', 0.5, 'tsp']],
    [['Garlic', 2, 'cloves'], ['Oil', 1.5, 'cups'], ['Salt', 0.75, 'tsp']],
    [
      'Mix corn kernels, flours, chopped scallions, minced garlic, coriander, salt, and enough cold water into a thick batter.',
      'Drop flat spoonfuls into medium-hot oil.',
      'Fry 3 to 4 minutes per side until deeply crisp and lacy golden.',
      'Drain well and serve hot.',
    ]
  ),
];
