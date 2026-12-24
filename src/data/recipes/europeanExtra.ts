import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 55 European classic recipes (rec-291 to rec-345)
export const europeanExtraRecipes: Recipe[] = [
  makeRecipe(
    'rec-291', 'Classic Beef Lasagna',
    'Bubbling layered Italian pasta baked with slow-simmered meat ragu, creamy bechamel, and mozzarella.',
    'Italian', 'non-vegetarian', 35, 50, 'Hard', 8, '',
    [['Lasagna Sheets', 12, 'pcs'], ['Ground Beef', 600, 'g'], ['Tomato Sauce', 3, 'cups'], ['Mozzarella', 250, 'g'], ['Parmesan', 0.5, 'cup']],
    [['Onion', 1, 'medium'], ['Garlic', 3, 'cloves'], ['Butter', 3, 'tbsp'], ['Milk', 2, 'cups']],
    [
      'Brown ground beef with onion and garlic, stir in tomato sauce, and simmer 20 minutes.',
      'Whisk a smooth bechamel from melted butter, 3 tbsp flour, and warm milk; season with salt and nutmeg.',
      'Layer meat sauce, lasagna sheets, bechamel, and mozzarella inside a deep baking dish.',
      'Top with parmesan and bake covered 30 minutes at 190°C (375°F), then uncovered 15 minutes until bubbling golden.',
    ]
  ),
  makeRecipe(
    'rec-292', 'Potato Gnocchi with Sage Butter',
    'Pillowy Italian potato dumplings glossed in nutty browned butter and crisp fragrant sage leaves.',
    'Italian', 'vegetarian', 10, 12, 'Easy', 4, '',
    [['Potato Gnocchi', 500, 'g'], ['Butter', 4, 'tbsp'], ['Sage Leaves', 12, 'leaves'], ['Parmesan', 0.5, 'cup']],
    [['Garlic', 1, 'clove'], ['Black Pepper', 0.5, 'tsp']],
    [
      'Boil potato gnocchi in salted water until they float cleanly to the surface; drain reserving a splash of water.',
      'Melt butter in a wide skillet until foamy and nutty brown; add sage leaves to crisp.',
      'Toss gnocchi gently in the sage butter with a splash of pasta water.',
      'Serve warm dusted generously with parmesan and cracked black pepper.',
    ]
  ),
  makeRecipe(
    'rec-293', 'Rosemary Garlic Focaccia',
    'Airy dimpled Italian sheet bread golden with extra-virgin olive oil, fresh rosemary, and flaky salt.',
    'Italian', 'vegan', 25, 25, 'Medium', 8, '',
    [['All-Purpose Flour', 3.5, 'cups'], ['Active Dry Yeast', 2, 'tsp'], ['Olive Oil', 0.33, 'cup'], ['Rosemary', 2, 'tbsp'], ['Sea Salt', 1.5, 'tsp']],
    [['Water', 1.5, 'cups'], ['Garlic', 2, 'cloves']],
    [
      'Dissolve yeast in warm water, stir in flour, 1 tsp salt, and half the olive oil; rise until doubled.',
      'Press dough gently into an oiled baking pan and rest 30 minutes.',
      'Dimple deeply with oiled fingertips, drizzle remaining oil, and press in rosemary and flaky salt.',
      'Bake at 220°C (425°F) 22 to 25 minutes until deeply golden and crisp.',
    ]
  ),
  makeRecipe(
    'rec-294', 'Tomato Basil Bruschetta',
    'Crisp garlic-rubbed toasted baguette slices heaped with juicy diced tomatoes, basil, and olive oil.',
    'Italian', 'vegan', 12, 6, 'Easy', 4, '',
    [['Baguette', 1, 'pc'], ['Tomato', 3, 'medium'], ['Basil', 0.33, 'cup'], ['Garlic', 2, 'cloves'], ['Olive Oil', 3, 'tbsp']],
    [['Balsamic Vinegar', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Toss diced ripe tomatoes with torn basil, half the olive oil, balsamic, salt, and minced garlic.',
      'Slice baguette diagonally, brush with remaining oil, and grill or broil until crisp and golden.',
      'Rub warm toast edges lightly with cut garlic.',
      'Spoon juicy tomato topping onto toast immediately before serving.',
    ]
  ),
  makeRecipe(
    'rec-295', 'Creamy Fettuccine Alfredo',
    'Silky Roman-style ribbons of pasta emulsified smoothly with butter, cream, and aged parmesan.',
    'Italian', 'vegetarian', 5, 15, 'Easy', 4, '',
    [['Fettuccine', 350, 'g'], ['Butter', 4, 'tbsp'], ['Heavy Cream', 0.75, 'cup'], ['Parmesan', 1, 'cup']],
    [['Garlic', 1, 'clove'], ['Black Pepper', 0.5, 'tsp'], ['Parsley', 1, 'tbsp']],
    [
      'Cook fettuccine in salted boiling water until al dente; reserve half a cup pasta water.',
      'Warm butter and garlic gently in a wide skillet, stir in heavy cream, and simmer 2 minutes.',
      'Toss drained pasta into the pan with parmesan, adding splashes of pasta water until glossy.',
      'Finish with black pepper and chopped parsley.',
    ]
  ),
  makeRecipe(
    'rec-296', 'Pasta e Fagioli',
    'Hearty rustic Tuscan bean and tiny pasta soup simmered in rosemary-garlic tomato broth.',
    'Italian', 'vegan', 12, 30, 'Easy', 4, '',
    [['Cannellini Beans', 2, 'cups'], ['Ditalini Pasta', 0.75, 'cup'], ['Tomato', 2, 'medium'], ['Vegetable Broth', 4, 'cups'], ['Rosemary', 1, 'sprig']],
    [['Carrot', 1, 'medium'], ['Celery', 1, 'stalk'], ['Garlic', 3, 'cloves'], ['Olive Oil', 2, 'tbsp']],
    [
      'Saute diced carrot, celery, onion, and garlic in olive oil with rosemary 6 minutes.',
      'Add crushed tomatoes, drained beans, and vegetable broth; simmer 15 minutes.',
      'Mash a scoop of beans lightly to enrich the broth, then stir in small pasta.',
      'Cook until pasta is tender and serve drizzled with extra olive oil.',
    ]
  ),
  makeRecipe(
    'rec-297', 'Cacio e Pepe',
    'Minimalist Roman pasta glossed purely with starchy cooking water, cracked black pepper, and sharp cheese.',
    'Italian', 'vegetarian', 5, 12, 'Medium', 2, '',
    [['Spaghetti', 220, 'g'], ['Parmesan', 0.75, 'cup'], ['Black Pepper', 1.5, 'tsp']],
    [['Butter', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Boil spaghetti in lightly salted water until just shy of al dente; save 1 cup starchy cooking water.',
      'Toast freshly cracked black pepper in butter in a wide skillet 1 minute.',
      'Add hot pasta and half a cup pasta water, tossing off heat as you shower in finely grated cheese.',
      'Swirl vigorously until silky and clinging without clumping.',
    ]
  ),
  makeRecipe(
    'rec-298', 'Chicken Cacciatore',
    'Rustic hunter-style Italian chicken braised with tomatoes, bell peppers, olives, mushrooms, and herbs.',
    'Italian', 'non-vegetarian', 15, 45, 'Medium', 4, '',
    [['Chicken Thigh', 750, 'g'], ['Tomato', 4, 'medium'], ['Bell Pepper', 1, 'large'], ['Mushroom', 1.5, 'cups'], ['Olives', 0.5, 'cup']],
    [['Garlic', 4, 'cloves'], ['Onion', 1, 'medium'], ['Oregano', 1, 'tsp'], ['Olive Oil', 2, 'tbsp']],
    [
      'Sear seasoned chicken thighs in olive oil until golden; remove briefly.',
      'Saute sliced onion, bell pepper, mushrooms, and garlic until softened.',
      'Add crushed tomatoes, olives, oregano, and salt; nestle chicken back into the sauce.',
      'Simmer covered 30 minutes until tender and rich; serve with crusty bread or polenta.',
    ]
  ),
  makeRecipe(
    'rec-299', 'Ribollita Tuscan Bread Soup',
    'Thick peasant vegetable and kale soup enriched with cannellini beans and rustic country bread.',
    'Italian', 'vegan', 15, 40, 'Easy', 6, '',
    [['Cannellini Beans', 2, 'cups'], ['Kale', 4, 'cups'], ['Bread', 4, 'slices'], ['Vegetable Broth', 5, 'cups'], ['Tomato', 2, 'medium']],
    [['Carrot', 1, 'large'], ['Celery', 2, 'stalks'], ['Garlic', 3, 'cloves'], ['Olive Oil', 2, 'tbsp']],
    [
      'Saute carrot, celery, onion, and garlic in olive oil until soft.',
      'Add chopped tomatoes, beans, broth, and torn kale; simmer 20 minutes.',
      'Stir in torn day-old crusty bread chunks and simmer 10 minutes until thick and comforting.',
      'Finish each bowl with a generous drizzle of olive oil.',
    ]
  ),
  makeRecipe(
    'rec-300', 'Milanese Risotto alla Zafferano',
    'Velvety golden Italian saffron arborio rice finished with butter and sharp aged parmesan.',
    'Italian', 'vegetarian', 10, 28, 'Medium', 4, '',
    [['Arborio Rice', 1.5, 'cups'], ['Vegetable Broth', 5, 'cups'], ['Saffron', 1, 'pinch'], ['Butter', 3, 'tbsp'], ['Parmesan', 0.5, 'cup']],
    [['Shallots', 2, 'pcs'], ['Olive Oil', 1, 'tbsp']],
    [
      'Steep saffron strands in half a cup warm broth.',
      'Saute minced shallots gently in oil and 1 tbsp butter, then toast arborio rice 2 minutes.',
      'Ladle in hot broth gradually, stirring steadily until each addition absorbs and rice turns tender.',
      'Stir in saffron broth, remaining butter, and parmesan off heat until luminous and creamy.',
    ]
  ),
  makeRecipe(
    'rec-301', 'Baked Ziti',
    'Comforting oven-baked pasta tubes smothered in marinara, creamy ricotta, and melted mozzarella.',
    'Italian', 'vegetarian', 15, 30, 'Easy', 6, '',
    [['Ziti Pasta', 400, 'g'], ['Tomato Sauce', 3, 'cups'], ['Ricotta', 1, 'cup'], ['Mozzarella', 200, 'g'], ['Parmesan', 0.33, 'cup']],
    [['Basil', 0.25, 'cup'], ['Garlic Powder', 0.5, 'tsp']],
    [
      'Boil ziti 2 minutes short of al dente and drain well.',
      'Toss pasta with marinara sauce, chopped basil, and dollops of ricotta.',
      'Transfer to a baking dish and blanket generously with mozzarella and parmesan.',
      'Bake at 190°C (375°F) 25 minutes until bubbling and lightly browned.',
    ]
  ),
  makeRecipe(
    'rec-302', 'French Onion Soup',
    'Deeply caramelized sweet onions simmered in savory broth under toasted baguette and melted gruyere.',
    'French', 'non-vegetarian', 20, 60, 'Medium', 4, '',
    [['Onion', 4, 'large'], ['Beef Broth', 5, 'cups'], ['Butter', 3, 'tbsp'], ['Baguette', 8, 'slices'], ['Gruyere', 1.25, 'cups']],
    [['Thyme', 1, 'tsp'], ['Garlic', 2, 'cloves'], ['Black Pepper', 0.5, 'tsp']],
    [
      'Cook thinly sliced onions slowly in butter with salt 35 minutes until deeply jammy and mahogany brown.',
      'Add garlic and thyme, pour in beef broth, and simmer gently 20 minutes.',
      'Ladle soup into ovenproof bowls and float crisp toasted baguette slices over top.',
      'Blanket with grated gruyere and broil until blistered and molten.',
    ]
  ),
  makeRecipe(
    'rec-303', 'Classic Coq au Vin',
    'Traditional French chicken braised slowly with mushrooms, pearl onions, garlic, and fragrant herbs.',
    'French', 'non-vegetarian', 20, 55, 'Hard', 4, '',
    [['Chicken Thigh', 800, 'g'], ['Mushroom', 2, 'cups'], ['Pearl Onions', 1, 'cup'], ['Chicken Broth', 2, 'cups'], ['Tomato Paste', 1, 'tbsp']],
    [['Garlic', 4, 'cloves'], ['Thyme', 1, 'tsp'], ['Bay Leaf', 1, 'pc'], ['Butter', 2, 'tbsp']],
    [
      'Brown seasoned chicken thighs in butter until deeply golden; set aside.',
      'Saute mushrooms, pearl onions, and garlic until caramelized.',
      'Stir in tomato paste, thyme, bay leaf, and chicken broth; return chicken to the pot.',
      'Cover and braise gently 40 minutes until sauce turns glossy and chicken is fork-tender.',
    ]
  ),
  makeRecipe(
    'rec-304', 'Beef Bourguignon Stew',
    'Rich comforting French braised beef simmered with carrots, mushrooms, onions, and fresh thyme.',
    'French', 'non-vegetarian', 25, 110, 'Hard', 6, '',
    [['Beef', 900, 'g'], ['Carrot', 3, 'medium'], ['Mushroom', 2, 'cups'], ['Beef Broth', 3, 'cups'], ['Tomato Paste', 2, 'tbsp']],
    [['Onion', 1, 'large'], ['Garlic', 4, 'cloves'], ['Thyme', 1, 'tsp'], ['All-Purpose Flour', 2, 'tbsp']],
    [
      'Brown cubed beef in batches inside a heavy Dutch oven; remove briefly.',
      'Saute onion, carrot, and garlic, dust with flour, and stir in tomato paste.',
      'Pour in beef broth, thyme, and bay leaf; return beef and braise gently 90 minutes until tender.',
      'Fold in buttery seared mushrooms during the final 15 minutes and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-305', 'Quiche Lorraine',
    'Flaky savory French custard tart baked with smoky crisp bacon, caramelized onion, and gruyere.',
    'French', 'non-vegetarian', 20, 40, 'Medium', 6, '',
    [['Pie Crust', 1, 'pc'], ['Bacon', 6, 'slices'], ['Egg', 4, 'pcs'], ['Heavy Cream', 1, 'cup'], ['Gruyere', 1, 'cup']],
    [['Onion', 0.5, 'medium'], ['Nutmeg', 1, 'pinch'], ['Salt', 0.5, 'tsp']],
    [
      'Line a tart tin with pie crust, chill 15 minutes, and blind-bake lightly 12 minutes.',
      'Crisp diced bacon and soften sliced onion in the drippings; scatter with cheese over the crust.',
      'Whisk eggs, cream, nutmeg, and salt smoothly and pour over the filling.',
      'Bake at 190°C (375°F) 32 minutes until puffed and pale golden; rest 10 minutes before slicing.',
    ]
  ),
  makeRecipe(
    'rec-306', 'Lentil Soup with Dijon',
    'Earthy French green lentils simmered with carrots, celery, bay leaf, and bright Dijon mustard.',
    'French', 'vegan', 12, 35, 'Easy', 4, '',
    [['French Green Lentils', 1, 'cup'], ['Carrot', 2, 'medium'], ['Celery', 2, 'stalks'], ['Vegetable Broth', 5, 'cups'], ['Dijon Mustard', 1.5, 'tbsp']],
    [['Onion', 1, 'medium'], ['Garlic', 3, 'cloves'], ['Thyme', 1, 'tsp'], ['Olive Oil', 1.5, 'tbsp']],
    [
      'Saute diced onion, carrot, celery, and garlic in olive oil with thyme 6 minutes.',
      'Add rinsed green lentils and vegetable broth; simmer gently 28 minutes until tender.',
      'Whisk in Dijon mustard and season with salt and cracked black pepper.',
      'Serve steaming hot with crusty baguette.',
    ]
  ),
  makeRecipe(
    'rec-307', 'Potato Leek Soup',
    'Silky velvety French potage blended smoothly from sweet softened leeks, Yukon potatoes, and cream.',
    'French', 'vegetarian', 15, 28, 'Easy', 4, '',
    [['Leeks', 3, 'large'], ['Potato', 3, 'large'], ['Vegetable Broth', 4, 'cups'], ['Butter', 2, 'tbsp'], ['Heavy Cream', 0.25, 'cup']],
    [['Garlic', 2, 'cloves'], ['Chives', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Wash sliced white and pale green leeks well and soften slowly in butter with garlic 8 minutes.',
      'Add peeled cubed potatoes and vegetable broth; simmer 18 minutes until very soft.',
      'Blend until completely velvety and swirl in cream off heat.',
      'Top bowls with snipped fresh chives and black pepper.',
    ]
  ),
  makeRecipe(
    'rec-308', 'Garlic Herb Baked Chicken Breasts',
    'Juicy tender French bistro chicken roasted with lemon, butter, Dijon, and Herbes de Provence.',
    'French', 'non-vegetarian', 10, 25, 'Easy', 4, '',
    [['Chicken Breast', 4, 'pcs'], ['Butter', 2, 'tbsp'], ['Dijon Mustard', 1, 'tbsp'], ['Lemon Juice', 2, 'tbsp'], ['Thyme', 1, 'tsp']],
    [['Garlic', 3, 'cloves'], ['Olive Oil', 1, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Whisk melted butter, Dijon, minced garlic, lemon juice, thyme, and salt.',
      'Brush chicken breasts generously on both sides and place in a baking dish.',
      'Roast at 200°C (400°F) 22 to 25 minutes until juicy and cooked through.',
      'Rest 5 minutes and spoon pan juices cleanly over each slice.',
    ]
  ),
  makeRecipe(
    'rec-309', 'Spanish Seafood Paella',
    'Festive saffron-tinted Valencia-style skillet rice loaded with prawns, mussels, peas, and smoky paprika.',
    'Spanish', 'non-vegetarian', 20, 35, 'Hard', 6, '',
    [['Short-Grain Rice', 2, 'cups'], ['Prawns', 300, 'g'], ['Mussels', 300, 'g'], ['Chicken Broth', 4, 'cups'], ['Smoked Paprika', 1.5, 'tsp']],
    [['Bell Pepper', 1, 'large'], ['Green Peas', 0.75, 'cup'], ['Saffron', 1, 'pinch'], ['Olive Oil', 3, 'tbsp']],
    [
      'Saute diced bell pepper, onion, and garlic in olive oil with smoked paprika.',
      'Stir in rice and toast briefly before pouring in saffron-infused hot broth.',
      'Simmer uncovered without stirring 18 minutes until rice is almost tender.',
      'Nestle prawns, cleaned mussels, and peas across the top; cover 8 minutes until shells open and rice crisps lightly underneath.',
    ]
  ),
  makeRecipe(
    'rec-310', 'Andalusian Gazpacho',
    'Chilled silky raw Spanish soup blended from ripe summer tomatoes, cucumber, bell pepper, and olive oil.',
    'Spanish', 'vegan', 15, 0, 'Easy', 4, '',
    [['Tomato', 5, 'ripe'], ['Cucumber', 1, 'medium'], ['Bell Pepper', 1, 'medium'], ['Olive Oil', 0.25, 'cup'], ['Garlic', 1, 'clove']],
    [['Sherry Vinegar', 1.5, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Roughly chop tomatoes, peeled cucumber, red bell pepper, and garlic.',
      'Blend thoroughly with olive oil, vinegar, and salt until smooth and pale coral.',
      'Chill at least 2 hours until icy cold.',
      'Serve drizzled with extra olive oil and finely diced crunchy veggies.',
    ]
  ),
  makeRecipe(
    'rec-311', 'Patatas Bravas',
    'Crisp golden Spanish potato cubes drizzled with smoky spicy tomato brava sauce.',
    'Spanish', 'vegan', 15, 30, 'Easy', 4, '',
    [['Potato', 4, 'large'], ['Tomato Sauce', 1, 'cup'], ['Smoked Paprika', 1.5, 'tsp'], ['Olive Oil', 3, 'tbsp'], ['Garlic', 2, 'cloves']],
    [['Red Pepper Flakes', 0.5, 'tsp'], ['Vinegar', 1, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Toss cubed potatoes with olive oil and salt; roast at 220°C (425°F) 30 minutes until deeply crisp.',
      'Simmer garlic, smoked paprika, chili flakes, tomato sauce, and vinegar 8 minutes until thick.',
      'Heap golden potatoes on a warm plate and spoon warm brava sauce generously over top.',
    ]
  ),
  makeRecipe(
    'rec-312', 'Gambas al Ajillo',
    'Sizzling Spanish tapas shrimp cooked quickly in abundant golden garlic, olive oil, and chili.',
    'Spanish', 'non-vegetarian', 10, 8, 'Easy', 3, '',
    [['Shrimp', 450, 'g'], ['Garlic', 6, 'cloves'], ['Olive Oil', 0.33, 'cup'], ['Red Pepper Flakes', 0.5, 'tsp'], ['Lemon Juice', 1, 'tbsp']],
    [['Parsley', 2, 'tbsp'], ['Smoked Paprika', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Pat peeled shrimp completely dry and season with salt and smoked paprika.',
      'Warm olive oil with thinly sliced garlic and red pepper flakes until fragrant and barely golden.',
      'Add shrimp in one layer and cook 3 minutes until pink and curled.',
      'Finish immediately with lemon juice and chopped parsley; serve with crusty bread.',
    ]
  ),
  makeRecipe(
    'rec-313', 'Spanish Chickpea and Spinach Stew',
    'Quick earthy Andalusian skillet of tender chickpeas, spinach, smoked paprika, cumin, and garlic.',
    'Spanish', 'vegan', 10, 18, 'Easy', 4, '',
    [['Chickpeas', 2, 'cups'], ['Spinach', 4, 'cups'], ['Garlic', 4, 'cloves'], ['Smoked Paprika', 1.5, 'tsp'], ['Olive Oil', 2, 'tbsp']],
    [['Cumin Powder', 0.5, 'tsp'], ['Tomato Paste', 1, 'tbsp'], ['Vinegar', 1, 'tsp']],
    [
      'Saute sliced garlic gently in olive oil until pale golden.',
      'Stir in smoked paprika, cumin, and tomato paste until aromatic.',
      'Toss in chickpeas and a splash of water; simmer 8 minutes, mashing a few to thicken.',
      'Fold in spinach until wilted, splash with vinegar, and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-314', 'Greek Moussaka',
    'Richly baked Greek casserole layering spiced eggplant, savory lamb sauce, and velvety bechamel.',
    'Greek', 'non-vegetarian', 35, 55, 'Hard', 6, '',
    [['Eggplant', 2, 'large'], ['Ground Lamb', 500, 'g'], ['Tomato Sauce', 1.5, 'cups'], ['Milk', 2, 'cups'], ['Parmesan', 0.5, 'cup']],
    [['Cinnamon', 0.25, 'tsp'], ['Oregano', 1, 'tsp'], ['Butter', 3, 'tbsp'], ['All-Purpose Flour', 3, 'tbsp']],
    [
      'Slice eggplant lengthwise, brush with olive oil, and roast until tender and golden.',
      'Brown lamb with onion, oregano, cinnamon, and tomato sauce; simmer 15 minutes.',
      'Whisk smooth bechamel from butter, flour, milk, and half the cheese.',
      'Layer eggplant and meat sauce in a baking dish, spread bechamel thickly over top, and bake 40 minutes at 190°C (375°F).',
    ]
  ),
  makeRecipe(
    'rec-315', 'Spanakopita Spinach Pie',
    'Crisp flaky Greek phyllo triangles or bake packed with spinach, feta, scallions, and fresh dill.',
    'Greek', 'egg-based', 25, 35, 'Medium', 8, '',
    [['Phyllo Dough', 1, 'pack'], ['Spinach', 500, 'g'], ['Feta Cheese', 220, 'g'], ['Egg', 2, 'pcs'], ['Dill', 0.25, 'cup']],
    [['Scallions', 3, 'stalks'], ['Olive Oil', 0.25, 'cup'], ['Nutmeg', 1, 'pinch']],
    [
      'Wilt spinach cleanly, cool, and squeeze completely dry before chopping.',
      'Fold spinach together with crumbled feta, scallions, dill, eggs, and nutmeg.',
      'Layer olive-oiled phyllo sheets inside a baking pan, add filling, and fold remaining brushed sheets over top.',
      'Score squares cleanly and bake at 180°C (350°F) 35 minutes until golden and crisp.',
    ]
  ),
  makeRecipe(
    'rec-316', 'Lemon Chicken Souvlaki Skewers',
    'Juicy Mediterranean grilled chicken skewers marinated brightly with lemon, garlic, olive oil, and oregano.',
    'Greek', 'non-vegetarian', 15, 14, 'Easy', 4, '',
    [['Chicken Breast', 650, 'g'], ['Lemon Juice', 3, 'tbsp'], ['Olive Oil', 3, 'tbsp'], ['Garlic', 4, 'cloves'], ['Oregano', 1.5, 'tsp']],
    [['Salt', 1, 'tsp'], ['Black Pepper', 0.5, 'tsp']],
    [
      'Whisk olive oil, lemon juice, minced garlic, oregano, salt, and pepper.',
      'Toss cubed chicken in marinade and chill 30 minutes.',
      'Thread onto soaked skewers and grill or broil 10 to 12 minutes, turning once, until charred and juicy.',
      'Serve warm with pita and tzatziki.',
    ]
  ),
  makeRecipe(
    'rec-317', 'Greek Gigantes Baked Beans',
    'Tender giant white beans baked slowly in garlicky tomato, dill, oregano, and olive oil sauce.',
    'Greek', 'vegan', 15, 50, 'Easy', 6, '',
    [['Butter Beans', 3, 'cups'], ['Tomato', 3, 'medium'], ['Olive Oil', 0.25, 'cup'], ['Onion', 1, 'large'], ['Oregano', 1, 'tsp']],
    [['Garlic', 3, 'cloves'], ['Dill', 2, 'tbsp'], ['Parsley', 2, 'tbsp']],
    [
      'Saute chopped onion and garlic in olive oil until sweet and translucent.',
      'Add pureed tomatoes, oregano, salt, and drained giant white beans.',
      'Transfer to a baking dish and bake at 190°C (375°F) 45 minutes until rich and caramelized on top.',
      'Scatter fresh dill and parsley before serving.',
    ]
  ),
  makeRecipe(
    'rec-318', 'Avgolemono Lemon Chicken Soup',
    'Velvety golden Greek chicken-rice soup brightened with silky whipped lemon-egg emulsion.',
    'Greek', 'non-vegetarian', 10, 28, 'Medium', 4, '',
    [['Chicken Broth', 5, 'cups'], ['Chicken Breast', 250, 'g'], ['Rice', 0.5, 'cup'], ['Egg', 2, 'pcs'], ['Lemon Juice', 0.33, 'cup']],
    [['Dill', 2, 'tbsp'], ['Salt', 0.75, 'tsp']],
    [
      'Simmer rice and diced chicken in broth 18 minutes until completely tender.',
      'Whisk eggs and fresh lemon juice vigorously in a heatproof bowl.',
      'Temper slowly by drizzling in 1 cup hot broth while whisking steadily.',
      'Remove soup pot from heat, swirl in the lemon-egg mixture until velvety, and top with dill.',
    ]
  ),
  makeRecipe(
    'rec-319', 'German Pork Schnitzel',
    'Thin tender golden breaded cutlets crisped quickly in butter and served brightly with lemon.',
    'German', 'non-vegetarian', 15, 12, 'Medium', 4, '',
    [['Pork', 600, 'g'], ['All-Purpose Flour', 0.5, 'cup'], ['Egg', 2, 'pcs'], ['Breadcrumbs', 1.25, 'cups'], ['Butter', 3, 'tbsp']],
    [['Lemon', 1, 'pc'], ['Oil', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Pound pork cutlets thinly between parchment and season well with salt and pepper.',
      'Dredge each piece in flour, dip in beaten eggs, and coat lightly in breadcrumbs.',
      'Shallow-fry in hot butter and oil 2 to 3 minutes per side until blistered and golden.',
      'Drain briefly and serve immediately with fresh lemon wedges.',
    ]
  ),
  makeRecipe(
    'rec-320', 'German Potato Pancakes',
    'Crisp lacy grated potato-onion kartoffelpuffer traditionally eaten with applesauce.',
    'German', 'egg-based', 15, 15, 'Easy', 4, '',
    [['Potato', 4, 'large'], ['Onion', 1, 'small'], ['Egg', 2, 'pcs'], ['All-Purpose Flour', 3, 'tbsp'], ['Oil', 4, 'tbsp']],
    [['Salt', 1, 'tsp'], ['Black Pepper', 0.5, 'tsp']],
    [
      'Grate peeled potatoes and onion, then wring dry thoroughly inside a clean towel.',
      'Fold in eggs, flour, salt, and black pepper.',
      'Flatten scoopfuls into thin patties in shimmering hot oil.',
      'Fry 3 to 4 minutes per side until deeply crisp and golden brown.',
    ]
  ),
  makeRecipe(
    'rec-321', 'Warm German Potato Salad',
    'Tangy Bavarian-style sliced Yukon potatoes tossed warm in crisp bacon-mustard vinegar dressing.',
    'German', 'non-vegetarian', 15, 25, 'Easy', 4, '',
    [['Potato', 750, 'g'], ['Bacon', 4, 'slices'], ['Onion', 0.5, 'medium'], ['Apple Cider Vinegar', 3, 'tbsp'], ['Dijon Mustard', 1, 'tbsp']],
    [['Chives', 2, 'tbsp'], ['Sugar', 1, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Boil potatoes until fork-tender, drain, and slice warm into coins.',
      'Crisp diced bacon in a skillet, remove bits, and soften minced onion in drippings.',
      'Whisk in vinegar, mustard, sugar, and 3 tbsp warm water.',
      'Toss warm potatoes gently with dressing, crisp bacon, and fresh chives.',
    ]
  ),
  makeRecipe(
    'rec-322', 'Bratwurst with Tangy Sauerkraut',
    'Savory browned German sausages braised gently alongside sweet-tart apple and caraway sauerkraut.',
    'German', 'non-vegetarian', 10, 25, 'Easy', 4, '',
    [['Sausage', 4, 'pcs'], ['Sauerkraut', 3, 'cups'], ['Apple', 1, 'medium'], ['Onion', 1, 'medium'], ['Caraway Seeds', 0.5, 'tsp']],
    [['Mustard', 2, 'tbsp'], ['Oil', 1, 'tbsp']],
    [
      'Brown bratwurst sausages evenly in a wide skillet; remove briefly.',
      'Saute sliced onion and diced apple 5 minutes until softened.',
      'Stir in rinsed sauerkraut and caraway seeds; nestle sausages back in.',
      'Cover and simmer gently 12 minutes; serve hot with sharp mustard.',
    ]
  ),
  makeRecipe(
    'rec-323', 'Classic British Shepherd Pie',
    'Savory minced lamb and vegetable gravy crowned with golden ridged creamy mashed potatoes.',
    'British', 'non-vegetarian', 25, 35, 'Medium', 6, '',
    [['Ground Lamb', 650, 'g'], ['Potato', 4, 'large'], ['Green Peas', 1, 'cup'], ['Carrot', 2, 'medium'], ['Butter', 3, 'tbsp']],
    [['Beef Broth', 1, 'cup'], ['Tomato Paste', 1.5, 'tbsp'], ['Milk', 0.33, 'cup'], ['Thyme', 1, 'tsp']],
    [
      'Boil peeled potatoes until soft; mash smoothly with butter, milk, and salt.',
      'Brown lamb with diced carrot and onion; stir in tomato paste, thyme, broth, and peas and simmer 12 minutes.',
      'Spread meat mixture evenly in a baking dish and pipe or spoon mashed potato across the top.',
      'Bake at 200°C (400°F) 25 minutes until deeply golden and bubbling.',
    ]
  ),
  makeRecipe(
    'rec-324', 'Crispy Fish and Chips',
    'Lightly battered golden white fish fillets served piping hot with thick double-cooked potato chips.',
    'British', 'non-vegetarian', 20, 25, 'Hard', 4, '',
    [['Cod', 600, 'g'], ['Potato', 4, 'large'], ['All-Purpose Flour', 1, 'cup'], ['Sparkling Water', 1, 'cup'], ['Oil', 3, 'cups']],
    [['Baking Powder', 1, 'tsp'], ['Lemon', 1, 'pc'], ['Salt', 1, 'tsp']],
    [
      'Cut potatoes into chunky batons, soak 15 minutes, pat dry, and fry until tender then crisp golden.',
      'Whisk flour, baking powder, salt, and icy sparkling water into a smooth light batter.',
      'Pat cod fillets dry, dust lightly with flour, dip into batter, and slide immediately into hot oil.',
      'Fry 5 minutes until puffy and crisp; drain well and serve with chips and lemon.',
    ]
  ),
  makeRecipe(
    'rec-325', 'British Bangers and Mash',
    'Caramelized pork sausages draped in rich savory onion gravy atop buttery mashed potatoes.',
    'British', 'non-vegetarian', 15, 30, 'Easy', 4, '',
    [['Sausage', 8, 'pcs'], ['Potato', 4, 'large'], ['Onion', 2, 'large'], ['Beef Broth', 1.5, 'cups'], ['Butter', 3, 'tbsp']],
    [['All-Purpose Flour', 1.5, 'tbsp'], ['Milk', 0.33, 'cup'], ['Thyme', 0.5, 'tsp']],
    [
      'Boil potatoes tender and mash smoothly with 2 tbsp butter and milk.',
      'Pan-brown sausages evenly in a skillet; remove and keep warm.',
      'Caramelize thinly sliced onions slowly in remaining butter, stir in flour, thyme, and broth to form rich gravy.',
      'Serve sausages nestled over mash drenched in onion gravy.',
    ]
  ),
  makeRecipe(
    'rec-326', 'Vegetable Cottage Pie',
    'Cozy plant-based lentil and mushroom ragu topped with creamy olive-oil mashed potatoes.',
    'British', 'vegan', 20, 35, 'Easy', 6, '',
    [['Brown Lentils', 1, 'cup'], ['Mushroom', 2, 'cups'], ['Potato', 4, 'large'], ['Carrot', 2, 'medium'], ['Vegetable Broth', 2, 'cups']],
    [['Green Peas', 0.75, 'cup'], ['Tomato Paste', 1.5, 'tbsp'], ['Olive Oil', 2, 'tbsp'], ['Thyme', 1, 'tsp']],
    [
      'Boil cubed potatoes tender and mash with olive oil, salt, and black pepper.',
      'Saute chopped mushrooms, carrot, onion, and thyme; stir in tomato paste, lentils, and broth.',
      'Simmer 22 minutes until thick and savory, then fold in green peas.',
      'Spoon into a baking dish, spread mash on top, and bake at 200°C (400°F) 25 minutes until golden.',
    ]
  ),
  makeRecipe(
    'rec-327', 'Polish Potato Cheese Pierogi',
    'Tender boiled dumplings stuffed with savory mashed potato and sharp cheese, finished in buttered onions.',
    'Polish', 'egg-based', 35, 20, 'Hard', 4, '',
    [['All-Purpose Flour', 2, 'cups'], ['Potato', 3, 'medium'], ['Cheddar', 1, 'cup'], ['Egg', 1, 'pc'], ['Butter', 3, 'tbsp']],
    [['Onion', 1, 'large'], ['Sour Cream', 0.25, 'cup'], ['Salt', 1, 'tsp']],
    [
      'Mix flour, egg, salt, and warm water into a smooth dough; rest 20 minutes.',
      'Mash boiled potatoes with sharp cheddar and black pepper into firm savory filling.',
      'Roll dough thin, cut circles, fill each with potato mixture, and pinch seams closed firmly.',
      'Boil until dumplings float, then pan-toss warmly in caramelized buttered onions.',
    ]
  ),
  makeRecipe(
    'rec-328', 'Hungarian Paprika Beef Goulash',
    'Rich warming stew of tender beef, potatoes, sweet bell pepper, and abundant Hungarian paprika.',
    'Hungarian', 'non-vegetarian', 20, 75, 'Medium', 6, '',
    [['Beef', 800, 'g'], ['Sweet Paprika', 2.5, 'tbsp'], ['Onion', 2, 'large'], ['Potato', 3, 'medium'], ['Beef Broth', 4, 'cups']],
    [['Bell Pepper', 1, 'large'], ['Caraway Seeds', 0.5, 'tsp'], ['Garlic', 3, 'cloves'], ['Tomato Paste', 1, 'tbsp']],
    [
      'Saute diced onions softly in oil until golden brown; remove from heat briefly to stir in paprika without scorching.',
      'Return to heat, add cubed beef, garlic, tomato paste, caraway, and salt; sear 4 minutes.',
      'Pour in beef broth and simmer covered 50 minutes until beef starts turning tender.',
      'Add cubed potato and bell pepper; simmer 20 more minutes until lush and hearty.',
    ]
  ),
  makeRecipe(
    'rec-329', 'Hungarian Chicken Paprikash',
    'Tender chicken thighs simmered in sweet velvety paprika sauce swirled cleanly with sour cream.',
    'Hungarian', 'non-vegetarian', 15, 35, 'Medium', 4, '',
    [['Chicken Thigh', 750, 'g'], ['Sweet Paprika', 2, 'tbsp'], ['Onion', 1, 'large'], ['Sour Cream', 0.5, 'cup'], ['Chicken Broth', 1.5, 'cups']],
    [['All-Purpose Flour', 1.5, 'tbsp'], ['Garlic', 2, 'cloves'], ['Butter', 2, 'tbsp']],
    [
      'Brown seasoned chicken thighs in butter and remove briefly.',
      'Soften chopped onion and garlic, take off heat, and stir in sweet paprika.',
      'Pour in chicken broth, return chicken, and simmer covered 25 minutes until juicy.',
      'Whisk flour smoothly into sour cream, fold gently into the pot off heat, and warm slightly until velvety.',
    ]
  ),
  makeRecipe(
    'rec-330', 'Portuguese Caldo Verde',
    'Soul-warming green kale and silky potato soup finished with smoky sliced chorizo and olive oil.',
    'Portuguese', 'non-vegetarian', 15, 25, 'Easy', 4, '',
    [['Potato', 4, 'large'], ['Kale', 4, 'cups'], ['Sausage', 200, 'g'], ['Garlic', 3, 'cloves'], ['Olive Oil', 2, 'tbsp']],
    [['Onion', 1, 'medium'], ['Vegetable Broth', 4, 'cups'], ['Salt', 1, 'tsp']],
    [
      'Saute chopped onion and garlic in olive oil, add peeled cubed potatoes and broth, and simmer 18 minutes.',
      'Blend soup completely silky smooth.',
      'Stir in paper-thin ribbons of dark kale and lightly browned sausage slices.',
      'Simmer 5 minutes until kale softens bright green; drizzle olive oil to serve.',
    ]
  ),
  makeRecipe(
    'rec-331', 'Swedish Meatballs in Cream Gravy',
    'Tender spiced beef meatballs glossed in silky comforting broth and sour-cream gravy.',
    'Swedish', 'non-vegetarian', 20, 25, 'Medium', 4, '',
    [['Ground Beef', 500, 'g'], ['Breadcrumbs', 0.5, 'cup'], ['Egg', 1, 'pc'], ['Beef Broth', 1.5, 'cups'], ['Heavy Cream', 0.33, 'cup']],
    [['Butter', 2, 'tbsp'], ['All-Purpose Flour', 2, 'tbsp'], ['Nutmeg', 1, 'pinch'], ['Salt', 1, 'tsp']],
    [
      'Combine beef, breadcrumbs, egg, grated onion, nutmeg, salt, and pepper; roll into small meatballs.',
      'Brown meatballs all over in butter inside a wide skillet; remove briefly.',
      'Whisk flour into drippings, pour in beef broth, and simmer until lightly thickened.',
      'Swirl in cream, return meatballs, and simmer gently 6 minutes.',
    ]
  ),
  makeRecipe(
    'rec-332', 'Beetroot Borscht',
    'Jewel-toned Eastern European vegetable soup rich with sweet beets, cabbage, carrot, and fresh dill.',
    'Russian', 'vegetarian', 20, 40, 'Easy', 6, '',
    [['Beets', 3, 'large'], ['Cabbage', 2, 'cups'], ['Potato', 2, 'medium'], ['Carrot', 1, 'large'], ['Vegetable Broth', 5, 'cups']],
    [['Tomato Paste', 1, 'tbsp'], ['Vinegar', 1, 'tbsp'], ['Sour Cream', 0.25, 'cup'], ['Dill', 2, 'tbsp']],
    [
      'Saute grated beets, carrot, and onion with tomato paste 6 minutes.',
      'Pour in vegetable broth, diced potato, and shredded cabbage; simmer 25 minutes until tender.',
      'Brighten with a splash of vinegar, salt, and cracked black pepper.',
      'Serve ruby hot crowned with a swirl of sour cream and fresh dill.',
    ]
  ),
  makeRecipe(
    'rec-333', 'Classic Beef Stroganoff',
    'Seared tender beef strips and browned mushrooms folded into a tangy sour cream noodle sauce.',
    'Russian', 'non-vegetarian', 15, 22, 'Medium', 4, '',
    [['Beef', 500, 'g'], ['Mushroom', 2.5, 'cups'], ['Sour Cream', 0.5, 'cup'], ['Beef Broth', 1, 'cup'], ['Egg Noodles', 300, 'g']],
    [['Onion', 1, 'medium'], ['Dijon Mustard', 1, 'tbsp'], ['Butter', 2, 'tbsp']],
    [
      'Boil egg noodles until tender and drain well.',
      'Sear thinly sliced beef quickly in hot butter; transfer to a plate.',
      'Brown mushrooms and onion in the same pan, add broth and Dijon, and simmer 6 minutes.',
      'Lower heat, stir in sour cream and beef gently, and spoon over hot egg noodles.',
    ]
  ),
  makeRecipe(
    'rec-334', 'Creamy Mushroom Stroganoff',
    'Savory vegetarian twist combining deeply seared mixed mushrooms with tangy cream sauce over noodles.',
    'Russian', 'vegetarian', 12, 20, 'Easy', 4, '',
    [['Mushroom', 500, 'g'], ['Sour Cream', 0.5, 'cup'], ['Vegetable Broth', 1, 'cup'], ['Onion', 1, 'medium'], ['Paprika', 1, 'tsp']],
    [['Dijon Mustard', 1, 'tsp'], ['Butter', 2, 'tbsp'], ['Parsley', 2, 'tbsp']],
    [
      'Saute sliced mushrooms undisturbed in butter until deeply golden brown.',
      'Add chopped onion, garlic, paprika, and salt; cook 4 minutes.',
      'Pour in vegetable broth and Dijon; simmer until slightly reduced.',
      'Remove from heat, fold in sour cream smoothly, and finish with chopped parsley.',
    ]
  ),
  makeRecipe(
    'rec-335', 'Italian Caponata',
    'Sweet-and-sour Sicilian roasted eggplant relish tossed with tomatoes, olives, celery, and capers.',
    'Italian', 'vegan', 20, 30, 'Easy', 6, '',
    [['Eggplant', 2, 'medium'], ['Tomato', 3, 'medium'], ['Celery', 2, 'stalks'], ['Olives', 0.33, 'cup'], ['Capers', 2, 'tbsp']],
    [['Olive Oil', 3, 'tbsp'], ['Red Wine Vinegar', 2, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [
      'Roast or pan-sear cubed eggplant in olive oil until deeply soft and browned.',
      'Saute sliced celery and onion until tender, then add crushed tomatoes, olives, and capers.',
      'Fold in eggplant with vinegar and sugar; simmer 10 minutes until glossy and balanced.',
      'Cool to room temperature before spooning onto crusty toast.',
    ]
  ),
  makeRecipe(
    'rec-336', 'White Bean Pesto Orzo',
    'Quick creamy one-pan Mediterranean pasta pairing tender orzo, cannellini beans, spinach, and basil pesto.',
    'Italian', 'vegetarian', 8, 15, 'Easy', 4, '',
    [['Orzo Pasta', 1.25, 'cups'], ['Cannellini Beans', 1.5, 'cups'], ['Basil Pesto', 0.33, 'cup'], ['Spinach', 2, 'cups'], ['Vegetable Broth', 2.5, 'cups']],
    [['Parmesan', 0.25, 'cup'], ['Lemon Juice', 1, 'tbsp']],
    [
      'Toast orzo lightly in a wide skillet 1 minute, then pour in vegetable broth.',
      'Simmer gently 10 minutes, stirring often, until tender and creamy.',
      'Fold in drained beans and spinach until wilted.',
      'Remove from heat, swirl in pesto and lemon juice, and dust with parmesan.',
    ]
  ),
  makeRecipe(
    'rec-337', 'Roasted Garlic White Bean Dip',
    'Silky lemon-scented Tuscan cannellini bean puree crowned with golden garlic olive oil and herbs.',
    'Italian', 'vegan', 10, 35, 'Easy', 6, '',
    [['Cannellini Beans', 2, 'cups'], ['Garlic', 1, 'head'], ['Olive Oil', 3, 'tbsp'], ['Lemon Juice', 2, 'tbsp'], ['Rosemary', 1, 'sprig']],
    [['Salt', 0.75, 'tsp'], ['Black Pepper', 0.25, 'tsp']],
    [
      'Roast whole foil-wrapped garlic bulb drizzled with olive oil at 200°C (400°F) 35 minutes until jammy.',
      'Squeeze soft roasted cloves into a food processor with drained white beans, lemon juice, oil, and salt.',
      'Blend completely silky and adjust seasoning.',
      'Swirl onto a shallow plate topped with rosemary-infused olive oil.',
    ]
  ),
  makeRecipe(
    'rec-338', 'Italian Lemon Ricotta Pasta',
    'Bright silky 15-minute weeknight spaghetti coated lightly with whipped ricotta, lemon zest, and peas.',
    'Italian', 'vegetarian', 5, 12, 'Easy', 4, '',
    [['Spaghetti', 350, 'g'], ['Ricotta', 1, 'cup'], ['Lemon Zest', 1, 'tbsp'], ['Lemon Juice', 2, 'tbsp'], ['Green Peas', 1, 'cup']],
    [['Parmesan', 0.33, 'cup'], ['Black Pepper', 0.5, 'tsp']],
    [
      'Boil spaghetti until al dente, adding green peas during the final 2 minutes; reserve 1 cup pasta water.',
      'Whisk ricotta, lemon zest, lemon juice, parmesan, and black pepper in a warm serving bowl.',
      'Add hot drained pasta and splashes of pasta water, tossing until glossy and velvety.',
      'Serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-339', 'Greek Stuffed Bell Peppers',
    'Sweet oven-baked peppers brimming with herb-scented rice, tomato, pine nuts, and crumbled feta.',
    'Greek', 'vegetarian', 20, 45, 'Medium', 4, '',
    [['Bell Pepper', 4, 'large'], ['Rice', 1, 'cup'], ['Tomato', 2, 'medium'], ['Feta Cheese', 120, 'g'], ['Olive Oil', 3, 'tbsp']],
    [['Mint', 2, 'tbsp'], ['Oregano', 1, 'tsp'], ['Onion', 1, 'small']],
    [
      'Slice tops off bell peppers and hollow cleanly.',
      'Saute onion, diced tomato, oregano, and raw rinsed rice in olive oil; fold in mint and crumbled feta.',
      'Spoon filling loosely into peppers, drizzle with olive oil, and nestle in a baking dish with a splash of water.',
      'Cover and bake at 190°C (375°F) 35 minutes, then uncover 10 minutes until tender and caramelized.',
    ]
  ),
  makeRecipe(
    'rec-340', 'Garlic Butter Herb Mussels',
    'Steamed plump mussels swimming in a luminous broth of garlic, butter, parsley, and bright lemon.',
    'French', 'non-vegetarian', 15, 10, 'Easy', 4, '',
    [['Mussels', 1, 'kg'], ['Butter', 3, 'tbsp'], ['Garlic', 5, 'cloves'], ['Lemon Juice', 2, 'tbsp'], ['Parsley', 0.25, 'cup']],
    [['Vegetable Broth', 0.75, 'cup'], ['Shallots', 2, 'pcs']],
    [
      'Scrub mussels cleanly and discard any that stay open before cooking.',
      'Saute minced shallots and garlic in butter until soft and fragrant.',
      'Pour in broth and lemon juice; bring to a lively boil, add mussels, and cover tightly 5 minutes.',
      'Discard any unopened shells, toss in parsley, and serve hot with crusty bread.',
    ]
  ),
  makeRecipe(
    'rec-341', 'Creamy Tuscan Chickpeas',
    'Sun-dried tomatoes, baby spinach, and tender chickpeas simmered fast in a garlicky herb cream sauce.',
    'Italian', 'vegetarian', 8, 15, 'Easy', 4, '',
    [['Chickpeas', 2, 'cups'], ['Spinach', 3, 'cups'], ['Sun-Dried Tomatoes', 0.33, 'cup'], ['Heavy Cream', 0.5, 'cup'], ['Parmesan', 0.33, 'cup']],
    [['Garlic', 3, 'cloves'], ['Olive Oil', 1, 'tbsp'], ['Oregano', 0.5, 'tsp']],
    [
      'Saute minced garlic and chopped sun-dried tomatoes in olive oil 2 minutes.',
      'Stir in chickpeas, oregano, cream, and a splash of water; simmer 6 minutes.',
      'Fold in spinach until bright and wilted, then stir through grated parmesan.',
      'Serve hot with toasted sourdough.',
    ]
  ),
  makeRecipe(
    'rec-342', 'Mediterranean Baked Cod',
    'Flaky tender white fish roasted gently over cherry tomatoes, olives, capers, and lemon slices.',
    'Greek', 'non-vegetarian', 10, 18, 'Easy', 4, '',
    [['Cod', 600, 'g'], ['Cherry Tomatoes', 1.5, 'cups'], ['Olives', 0.33, 'cup'], ['Lemon', 1, 'pc'], ['Olive Oil', 2, 'tbsp']],
    [['Capers', 1, 'tbsp'], ['Oregano', 1, 'tsp'], ['Garlic', 2, 'cloves']],
    [
      'Toss cherry tomatoes, olives, capers, garlic, and olive oil inside a baking dish.',
      'Nestle seasoned cod fillets into the mixture and top with thin lemon slices and oregano.',
      'Bake at 200°C (400°F) 15 to 18 minutes until cod flakes effortlessly.',
      'Spoon bright roasting juices cleanly over every piece.',
    ]
  ),
  makeRecipe(
    'rec-343', 'Spanish Garlic Mushroom Tapas',
    'Earthy seared mushrooms sizzling with sweet sherry vinegar, garlic, smoked paprika, and parsley.',
    'Spanish', 'vegan', 8, 12, 'Easy', 4, '',
    [['Mushroom', 450, 'g'], ['Garlic', 4, 'cloves'], ['Olive Oil', 3, 'tbsp'], ['Smoked Paprika', 0.5, 'tsp'], ['Parsley', 3, 'tbsp']],
    [['Sherry Vinegar', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Sear quartered mushrooms in hot olive oil without crowding until deeply golden.',
      'Lower heat and toss in minced garlic and smoked paprika 1 minute.',
      'Splash with sherry vinegar, fold in fresh parsley, and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-344', 'British Creamy Leek Gratin',
    'Sweet buttery braised leeks tucked under bubbling golden cheddar-breadcrumb topping.',
    'British', 'vegetarian', 15, 25, 'Easy', 4, '',
    [['Leeks', 4, 'large'], ['Heavy Cream', 0.5, 'cup'], ['Cheddar', 0.75, 'cup'], ['Breadcrumbs', 0.33, 'cup'], ['Butter', 2, 'tbsp']],
    [['Thyme', 0.5, 'tsp'], ['Nutmeg', 1, 'pinch']],
    [
      'Trim and slice leeks thickly, rinse thoroughly, and soften in butter 8 minutes.',
      'Transfer to a baking dish with thyme, nutmeg, cream, and salt.',
      'Scatter grated cheddar and breadcrumbs evenly over the surface.',
      'Bake at 200°C (400°F) 20 minutes until golden brown and bubbling.',
    ]
  ),
  makeRecipe(
    'rec-345', 'Italian Polenta Fries',
    'Crisp oven-baked parmesan cornmeal sticks golden outside and luxuriously creamy within.',
    'Italian', 'vegetarian', 15, 30, 'Easy', 4, '',
    [['Cornmeal', 1, 'cup'], ['Vegetable Broth', 3.5, 'cups'], ['Parmesan', 0.5, 'cup'], ['Olive Oil', 2, 'tbsp']],
    [['Rosemary', 1, 'tsp'], ['Garlic Powder', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Simmer broth, whisk in cornmeal gradually, and cook 12 minutes until thick and smooth.',
      'Stir in parmesan, rosemary, and garlic powder; spread flat in a lined baking dish and chill 1 hour.',
      'Cut firm polenta into thick sticks, brush lightly with olive oil, and arrange spaced on a tray.',
      'Bake at 220°C (425°F) 25 minutes until deeply crisp and golden.',
    ]
  ),
];
