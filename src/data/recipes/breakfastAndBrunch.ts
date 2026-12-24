import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 45 global breakfast and brunch recipes (rec-161 to rec-205)
export const breakfastAndBrunchRecipes: Recipe[] = [
  makeRecipe(
    'rec-161', 'Cinnamon Brioche French Toast',
    'Thick golden slices of brioche soaked in vanilla-cinnamon custard and griddled until caramelized.',
    'French', 'egg-based', 10, 12, 'Easy', 4, '',
    [['Brioche Bread', 8, 'slices'], ['Egg', 3, 'pcs'], ['Milk', 0.75, 'cup'], ['Cinnamon', 1, 'tsp'], ['Butter', 2, 'tbsp']],
    [['Vanilla Extract', 1, 'tsp'], ['Maple Syrup', 3, 'tbsp'], ['Powdered Sugar', 1, 'tbsp']],
    [
      'Whisk eggs, milk, cinnamon, and vanilla extract in a shallow dish.',
      'Dip brioche slices briefly on both sides so they soak up custard without turning soggy.',
      'Melt butter on a skillet over medium heat and cook slices 3 minutes per side until golden.',
      'Dust lightly with powdered sugar and serve warm with maple syrup.',
    ]
  ),
  makeRecipe(
    'rec-162', 'Eggs Benedict',
    'Poached eggs perched over toasted English muffins, crisp ham, and velvety lemon hollandaise.',
    'American', 'non-vegetarian', 15, 20, 'Hard', 2, '',
    [['English Muffin', 2, 'pcs'], ['Egg', 4, 'pcs'], ['Ham', 4, 'slices'], ['Butter', 0.5, 'cup'], ['Lemon Juice', 1, 'tbsp']],
    [['Egg Yolk', 2, 'pcs'], ['Chives', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Whisk egg yolks and lemon juice over gentle steam, slowly drizzling in warm melted butter until thick and glossy.',
      'Poach 4 whole eggs in simmering water for 3 minutes until whites set and yolks stay runny.',
      'Toast split English muffins and briefly warm ham slices in a dry skillet.',
      'Stack muffin, ham, and drained poached egg, spoon hollandaise generously over top, and finish with chives.',
    ]
  ),
  makeRecipe(
    'rec-163', 'Classic Eggs Florentine',
    'Delicate poached eggs layered over garlicky wilted spinach on toasted muffins with silky sauce.',
    'French', 'egg-based', 12, 15, 'Medium', 2, '',
    [['English Muffin', 2, 'pcs'], ['Egg', 4, 'pcs'], ['Spinach', 3, 'cups'], ['Butter', 2, 'tbsp'], ['Garlic', 1, 'clove']],
    [['Lemon Juice', 1, 'tsp'], ['Nutmeg', 1, 'pinch'], ['Salt', 0.5, 'tsp']],
    [
      'Saute minced garlic in butter and wilt fresh spinach with a pinch of nutmeg and salt.',
      'Toast split English muffins until crisp around the edges.',
      'Poach eggs gently in simmering water 3 minutes until whites are firm.',
      'Top toasted muffins with squeezed spinach and poached eggs; finish with a squeeze of lemon.',
    ]
  ),
  makeRecipe(
    'rec-164', 'Savory Breakfast Burrito',
    'Warm flour tortilla wrapped tightly around fluffy scrambled eggs, black beans, cheddar, and salsa.',
    'Mexican', 'egg-based', 10, 12, 'Easy', 2, '',
    [['Flour Tortilla', 2, 'large'], ['Egg', 4, 'pcs'], ['Black Beans', 0.5, 'cup'], ['Cheddar', 0.5, 'cup'], ['Salsa', 0.25, 'cup']],
    [['Avocado', 0.5, 'pc'], ['Butter', 1, 'tbsp'], ['Cilantro', 2, 'tbsp']],
    [
      'Scramble beaten eggs softly in butter with a pinch of salt.',
      'Warm black beans briefly and soften flour tortillas on a dry skillet.',
      'Layer eggs, black beans, shredded cheddar, salsa, and sliced avocado across each tortilla.',
      'Fold in sides and roll tightly; lightly toast seam-side down until crisp and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-165', 'Belgian Golden Waffles',
    'Crisp-edged, light-centered waffles griddled with vanilla and butter for weekend mornings.',
    'International', 'egg-based', 12, 15, 'Easy', 4, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Milk', 1.25, 'cups'], ['Egg', 2, 'pcs'], ['Butter', 0.25, 'cup'], ['Baking Powder', 2, 'tsp']],
    [['Sugar', 2, 'tbsp'], ['Vanilla Extract', 1, 'tsp'], ['Maple Syrup', 3, 'tbsp']],
    [
      'Whisk flour, baking powder, sugar, and salt together in a bowl.',
      'Stir in milk, melted butter, vanilla, and egg yolks until just combined.',
      'Fold in softly whipped egg whites for extra lift and crispness.',
      'Cook batter in a preheated greased waffle iron until deeply golden and serve warm with syrup.',
    ]
  ),
  makeRecipe(
    'rec-166', 'Sweet French Crepes',
    'Paper-thin delicate French pancakes ideal with fresh berries, lemon sugar, or chocolate.',
    'French', 'egg-based', 10, 15, 'Medium', 4, '',
    [['All-Purpose Flour', 1, 'cup'], ['Milk', 1.25, 'cups'], ['Egg', 2, 'pcs'], ['Butter', 2, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [['Vanilla Extract', 1, 'tsp'], ['Salt', 0.25, 'tsp']],
    [
      'Blend flour, milk, eggs, sugar, melted butter, vanilla, and salt until silky; rest 15 minutes.',
      'Heat a lightly buttered nonstick skillet over medium heat.',
      'Pour a scant quarter-cup batter and tilt immediately to coat the pan thinly.',
      'Cook 60 seconds until edges lift, flip 20 seconds, and fold warm with your favorite filling.',
    ]
  ),
  makeRecipe(
    'rec-167', 'Baked Vegetable Frittata',
    'Fluffy oven-baked egg custard loaded with roasted zucchini, cherry tomatoes, spinach, and herbs.',
    'Italian', 'egg-based', 12, 22, 'Easy', 4, '',
    [['Egg', 8, 'pcs'], ['Zucchini', 1, 'medium'], ['Cherry Tomatoes', 1, 'cup'], ['Spinach', 2, 'cups'], ['Milk', 0.25, 'cup']],
    [['Feta Cheese', 0.33, 'cup'], ['Olive Oil', 1, 'tbsp'], ['Basil', 2, 'tbsp']],
    [
      'Saute sliced zucchini and spinach in an oven-safe skillet with olive oil until tender.',
      'Scatter halved cherry tomatoes evenly across the vegetables.',
      'Pour in eggs whisked with milk, salt, and pepper, then dot with feta.',
      'Bake at 190°C (375°F) for 18 to 20 minutes until puffed and just set in the center.',
    ]
  ),
  makeRecipe(
    'rec-168', 'Dutch Baby Pancake',
    'Dramatic puffed oven-baked skillet pancake finished with lemon juice and powdered sugar.',
    'German', 'egg-based', 8, 20, 'Easy', 3, '',
    [['All-Purpose Flour', 0.5, 'cup'], ['Milk', 0.5, 'cup'], ['Egg', 3, 'pcs'], ['Butter', 3, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [['Vanilla Extract', 1, 'tsp'], ['Lemon Juice', 1, 'tbsp'], ['Powdered Sugar', 1, 'tbsp']],
    [
      'Preheat a cast-iron skillet in a 220°C (425°F) oven for 10 minutes.',
      'Blend flour, milk, eggs, sugar, vanilla, and salt until completely smooth.',
      'Melt butter in the hot skillet, pour in batter, and bake 18 minutes until dramatically puffed and golden.',
      'Dust immediately with powdered sugar and a squeeze of fresh lemon juice.',
    ]
  ),
  makeRecipe(
    'rec-169', 'Full English Breakfast',
    'Hearty skillet morning plate of eggs, sausages, bacon, baked beans, roasted tomato, and toast.',
    'British', 'non-vegetarian', 10, 20, 'Easy', 2, '',
    [['Egg', 2, 'pcs'], ['Sausage', 4, 'pcs'], ['Bacon', 4, 'slices'], ['Baked Beans', 1, 'cup'], ['Tomato', 1, 'large']],
    [['Mushroom', 4, 'pcs'], ['Bread', 2, 'slices'], ['Butter', 1, 'tbsp']],
    [
      'Roast or pan-sear sausages, bacon, halved tomato, and mushrooms until nicely browned.',
      'Warm baked beans gently in a small saucepan.',
      'Fry eggs sunny-side up in the skillet until whites set cleanly.',
      'Toast bread with butter and serve everything piping hot on warmed plates.',
    ]
  ),
  makeRecipe(
    'rec-170', 'Savory Chicken Congee',
    'Silky slow-simmered Chinese rice porridge topped with shredded ginger, scallions, and sesame oil.',
    'Chinese', 'non-vegetarian', 10, 45, 'Easy', 4, '',
    [['Rice', 0.75, 'cup'], ['Chicken Breast', 250, 'g'], ['Chicken Broth', 6, 'cups'], ['Ginger', 1, 'tbsp'], ['Scallions', 2, 'stalks']],
    [['Soy Sauce', 1, 'tbsp'], ['Sesame Oil', 1, 'tsp'], ['White Pepper', 0.25, 'tsp']],
    [
      'Rinse rice and simmer gently in chicken broth with sliced ginger for 35 minutes until grains break down creamy.',
      'Poach chicken breast right inside the porridge during the final 12 minutes, then shred with two forks.',
      'Return shredded chicken to the pot and season with soy sauce, white pepper, and salt.',
      'Ladle warm and garnish generously with scallions and a drizzle of sesame oil.',
    ]
  ),
  makeRecipe(
    'rec-171', 'Japanese Tamago Sando',
    'Creamy soft-boiled egg salad tucked between pillowy crustless milk bread slices.',
    'Japanese', 'egg-based', 12, 10, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Mayonnaise', 3, 'tbsp'], ['Bread', 4, 'slices'], ['Salt', 0.25, 'tsp']],
    [['Black Pepper', 0.25, 'tsp'], ['Sugar', 0.25, 'tsp']],
    [
      'Boil eggs 8 minutes for jammy-firm centers; shock in ice water and peel.',
      'Mash eggs coarsely with mayonnaise, salt, pinch of sugar, and black pepper.',
      'Spread generously onto pillowy white bread slices and top with the remaining slices.',
      'Trim crusts cleanly, slice in half, and serve chilled or at room temperature.',
    ]
  ),
  makeRecipe(
    'rec-172', 'Overnight Chia Berry Pudding',
    'Chilled creamy plant-based chia pudding layered with sweet mixed berries and maple syrup.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Chia Seeds', 0.33, 'cup'], ['Almond Milk', 1, 'cup'], ['Mixed Berries', 0.75, 'cup'], ['Maple Syrup', 1.5, 'tbsp']],
    [['Vanilla Extract', 0.5, 'tsp']],
    [
      'Whisk chia seeds, almond milk, maple syrup, and vanilla thoroughly in a jar.',
      'Wait 5 minutes and stir again so seeds do not clump at the bottom.',
      'Refrigerate at least 4 hours or overnight until thick and spoonable.',
      'Crown with fresh mixed berries before serving.',
    ]
  ),
  makeRecipe(
    'rec-173', 'Peanut Butter Overnight Oats',
    'No-cook make-ahead rolled oats steeped with creamy peanut butter, banana slices, and oat milk.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Rolled Oats', 1, 'cup'], ['Oat Milk', 1, 'cup'], ['Peanut Butter', 2, 'tbsp'], ['Banana', 1, 'medium']],
    [['Chia Seeds', 1, 'tbsp'], ['Cinnamon', 0.25, 'tsp'], ['Maple Syrup', 1, 'tbsp']],
    [
      'Stir rolled oats, oat milk, peanut butter, chia seeds, cinnamon, and maple syrup in jars.',
      'Cover and refrigerate overnight so oats soften evenly.',
      'Top with freshly sliced banana and serve chilled.',
    ]
  ),
  makeRecipe(
    'rec-174', 'Berry Acai Smoothie Bowl',
    'Thick frosty berry bowl finished with crisp granola, sliced banana, and toasted coconut flakes.',
    'Brazilian', 'vegan', 10, 0, 'Easy', 2, '',
    [['Frozen Mixed Berries', 2, 'cups'], ['Banana', 1, 'large'], ['Almond Milk', 0.5, 'cup'], ['Granola', 0.33, 'cup']],
    [['Coconut Flakes', 2, 'tbsp'], ['Chia Seeds', 1, 'tsp']],
    [
      'Blend frozen berries, banana, and almond milk until thick and scoopable like soft serve.',
      'Spoon immediately into two chilled bowls.',
      'Top neatly with granola, coconut flakes, and chia seeds.',
    ]
  ),
  makeRecipe(
    'rec-175', 'Greek Yogurt Honey Parfait',
    'Layered thick Greek yogurt, golden honey, toasted walnuts, and fresh seasonal fruit.',
    'Greek', 'vegetarian', 5, 0, 'Easy', 2, '',
    [['Greek Yogurt', 1.5, 'cups'], ['Honey', 2, 'tbsp'], ['Mixed Berries', 1, 'cup'], ['Walnuts', 0.25, 'cup']],
    [['Granola', 0.25, 'cup'], ['Cinnamon', 0.25, 'tsp']],
    [
      'Spoon half the Greek yogurt into two glasses or bowls.',
      'Layer fresh berries, toasted walnuts, and granola.',
      'Top with remaining yogurt, berries, a drizzle of honey, and a light dusting of cinnamon.',
    ]
  ),
  makeRecipe(
    'rec-176', 'Smoked Salmon Bagel',
    'Toasted chewy bagel spread with herb cream cheese, silky smoked salmon, capers, and red onion.',
    'American', 'non-vegetarian', 8, 2, 'Easy', 2, '',
    [['Bagel', 2, 'pcs'], ['Smoked Salmon', 120, 'g'], ['Cream Cheese', 4, 'tbsp'], ['Red Onion', 0.25, 'small'], ['Capers', 1, 'tbsp']],
    [['Dill', 1, 'tbsp'], ['Lemon Juice', 1, 'tsp']],
    [
      'Toast halved bagels lightly until crisp outside.',
      'Spread cream cheese thickly over each warm half.',
      'Fold smoked salmon gracefully over top and scatter thin red onion rings, capers, and fresh dill.',
      'Finish with a squeeze of lemon juice and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-177', 'Tofu Breakfast Scramble',
    'Savory golden crumbled tofu tossed with turmeric, bell pepper, spinach, and black pepper.',
    'American', 'vegan', 10, 10, 'Easy', 2, '',
    [['Firm Tofu', 250, 'g'], ['Bell Pepper', 0.5, 'medium'], ['Spinach', 1.5, 'cups'], ['Turmeric', 0.5, 'tsp'], ['Olive Oil', 1, 'tbsp']],
    [['Nutritional Yeast', 1.5, 'tbsp'], ['Garlic Powder', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Crumble pressed tofu with your fingers into bite-sized curds.',
      'Saute diced bell pepper in olive oil 3 minutes until slightly softened.',
      'Add tofu, turmeric, garlic powder, nutritional yeast, and salt; cook 5 minutes until warm and golden.',
      'Fold in spinach until just wilted and serve hot with toast.',
    ]
  ),
  makeRecipe(
    'rec-178', 'Blueberry Ricotta Pancakes',
    'Ultra-tender skillet pancakes studded with juicy blueberries and creamy ricotta cheese.',
    'Italian', 'egg-based', 10, 15, 'Easy', 4, '',
    [['All-Purpose Flour', 1.25, 'cups'], ['Ricotta', 0.75, 'cup'], ['Milk', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Blueberries', 1, 'cup']],
    [['Baking Powder', 1.5, 'tsp'], ['Lemon Zest', 1, 'tsp'], ['Butter', 2, 'tbsp'], ['Maple Syrup', 3, 'tbsp']],
    [
      'Whisk flour, baking powder, and salt in a bowl.',
      'In another bowl combine ricotta, milk, egg yolks, and lemon zest; stir gently into dry ingredients.',
      'Fold in stiffly whipped egg whites and fresh blueberries.',
      'Griddle small rounds in butter 2 to 3 minutes per side until puffed and golden.',
    ]
  ),
  makeRecipe(
    'rec-179', 'Savory Spinach Egg Muffins',
    'Portable baked egg cups brimming with baby spinach, diced tomato, and sharp cheddar.',
    'American', 'egg-based', 10, 20, 'Easy', 6, '',
    [['Egg', 8, 'pcs'], ['Spinach', 2, 'cups'], ['Cheddar', 0.5, 'cup'], ['Tomato', 1, 'medium']],
    [['Milk', 2, 'tbsp'], ['Black Pepper', 0.25, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Lightly grease a 6- or 12-cup muffin tin and divide chopped spinach and tomato across cups.',
      'Whisk eggs, milk, salt, and pepper, then pour evenly over the vegetables.',
      'Top each cup with shredded cheddar.',
      'Bake at 190°C (375°F) 18 minutes until puffed and set; cool briefly before unmolding.',
    ]
  ),
  makeRecipe(
    'rec-180', 'Crispy Potato Hash Browns',
    'Lacy golden shredded skillet potatoes crisped with onion and flaky salt.',
    'American', 'vegan', 15, 15, 'Medium', 3, '',
    [['Potato', 3, 'large'], ['Onion', 0.5, 'small'], ['Olive Oil', 3, 'tbsp'], ['Salt', 1, 'tsp']],
    [['Black Pepper', 0.5, 'tsp'], ['Paprika', 0.5, 'tsp']],
    [
      'Grate peeled potatoes and onion coarsely, then squeeze completely dry in a clean kitchen towel.',
      'Toss dry shreds with salt, black pepper, and optional paprika.',
      'Spread into a thin even layer in hot olive oil over medium heat.',
      'Cook undisturbed 6 minutes until deeply golden underneath, flip, and crisp the other side.',
    ]
  ),
  makeRecipe(
    'rec-181', 'Classic Breakfast Potatoes',
    'Skillet-roasted cubed potatoes tossed with bell peppers, onions, garlic, and smoky paprika.',
    'American', 'vegan', 10, 22, 'Easy', 4, '',
    [['Potato', 4, 'medium'], ['Bell Pepper', 1, 'medium'], ['Onion', 0.5, 'medium'], ['Olive Oil', 2.5, 'tbsp'], ['Paprika', 1, 'tsp']],
    [['Garlic Powder', 0.5, 'tsp'], ['Parsley', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Cut potatoes into small uniform half-inch cubes for even browning.',
      'Heat olive oil in a wide skillet and sear potatoes 12 minutes, turning occasionally.',
      'Toss in diced onion, bell pepper, paprika, garlic powder, and salt.',
      'Cook 8 more minutes until crisp outside and fluffy inside; top with parsley.',
    ]
  ),
  makeRecipe(
    'rec-182', 'Huevos Divorciados',
    'Two sunny eggs separated by warm refried beans and dressed in vibrant red and green salsas.',
    'Mexican', 'egg-based', 10, 12, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Corn Tortilla', 4, 'pcs'], ['Refried Beans', 0.75, 'cup'], ['Salsa Verde', 0.25, 'cup'], ['Salsa Roja', 0.25, 'cup']],
    [['Avocado', 0.5, 'pc'], ['Cilantro', 2, 'tbsp']],
    [
      'Lightly warm corn tortillas and heat refried beans in a small saucepan.',
      'Fry 4 eggs sunny-side up until whites set and yolks stay runny.',
      'Place two eggs per plate with warm beans dividing the center.',
      'Spoon green salsa over one egg, red salsa over the other, and garnish with cilantro and avocado.',
    ]
  ),
  makeRecipe(
    'rec-183', 'Mushroom Herb Omelette',
    'Tender folded French-style omelette stuffed with buttery garlicky sauteed mushrooms and thyme.',
    'French', 'egg-based', 8, 8, 'Easy', 1, '',
    [['Egg', 3, 'pcs'], ['Mushroom', 1, 'cup'], ['Butter', 1.5, 'tbsp'], ['Thyme', 0.5, 'tsp']],
    [['Garlic', 1, 'clove'], ['Gruyere', 2, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [
      'Saute sliced mushrooms with thyme and minced garlic in half the butter until browned; set aside.',
      'Melt remaining butter in a small skillet and pour in beaten salted eggs.',
      'Stir gently until softly set, spoon mushrooms and cheese down the center, and fold over cleanly.',
      'Slide immediately onto a warm plate and serve.',
    ]
  ),
  makeRecipe(
    'rec-184', 'Baked Oatmeal Berry Crisp',
    'Warm comforting cinnamon oat bake studded with tart berries and crunchy toasted pecans.',
    'American', 'vegan', 10, 35, 'Easy', 6, '',
    [['Rolled Oats', 2, 'cups'], ['Almond Milk', 1.75, 'cups'], ['Mixed Berries', 1.5, 'cups'], ['Maple Syrup', 0.33, 'cup'], ['Cinnamon', 1, 'tsp']],
    [['Pecans', 0.33, 'cup'], ['Baking Powder', 1, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Toss oats, baking powder, cinnamon, salt, and chopped pecans in a greased baking dish.',
      'Whisk almond milk, maple syrup, and vanilla, then pour evenly over the oats.',
      'Scatter mixed berries across the top.',
      'Bake at 180°C (350°F) 35 minutes until golden and set; serve warm.',
    ]
  ),
  makeRecipe(
    'rec-185', 'Savory Cheese Scones',
    'Tender crumbly British baked scones flecked with mature cheddar, chives, and black pepper.',
    'British', 'vegetarian', 15, 18, 'Medium', 6, '',
    [['All-Purpose Flour', 2, 'cups'], ['Butter', 0.25, 'cup'], ['Cheddar', 1, 'cup'], ['Milk', 0.66, 'cup'], ['Baking Powder', 2, 'tsp']],
    [['Chives', 2, 'tbsp'], ['Black Pepper', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Rub cold cubed butter into flour, baking powder, salt, and pepper until coarse crumbs form.',
      'Fold in grated cheddar and chopped chives, then stir in milk just until a soft dough gathers.',
      'Pat into a thick disc, cut into 6 rounds or wedges, and place on a baking tray.',
      'Bake at 210°C (410°F) 15 to 18 minutes until risen and golden.',
    ]
  ),
  makeRecipe(
    'rec-186', 'Banana Oat Pancakes',
    'Naturally sweet fluffy blended oat pancakes powered by ripe banana and a touch of cinnamon.',
    'American', 'egg-based', 8, 12, 'Easy', 2, '',
    [['Rolled Oats', 1, 'cup'], ['Banana', 1, 'large'], ['Egg', 2, 'pcs'], ['Baking Powder', 1, 'tsp'], ['Cinnamon', 0.5, 'tsp']],
    [['Vanilla Extract', 0.5, 'tsp'], ['Butter', 1, 'tbsp']],
    [
      'Blend oats, ripe banana, eggs, baking powder, cinnamon, and vanilla until smooth; rest 3 minutes.',
      'Lightly butter a skillet over medium-low heat.',
      'Pour small ladlefuls and cook 2 to 3 minutes until bubbles appear, flip, and finish 1 minute.',
      'Serve warm with fruit or maple syrup.',
    ]
  ),
  makeRecipe(
    'rec-187', 'Vegan Chickpea Flour Omelette',
    'Savory golden plant-based gram flour omelette packed with fresh herbs, onion, and tomato.',
    'Mediterranean', 'vegan', 8, 10, 'Easy', 2, '',
    [['Gram Flour', 0.75, 'cup'], ['Water', 0.75, 'cup'], ['Onion', 0.25, 'medium'], ['Tomato', 1, 'small'], ['Spinach', 1, 'cup']],
    [['Turmeric', 0.25, 'tsp'], ['Olive Oil', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Whisk gram flour, water, turmeric, and salt until completely lump-free.',
      'Saute finely chopped onion, tomato, and spinach briefly in olive oil.',
      'Pour batter evenly over vegetables, cover, and cook 4 minutes until set underneath.',
      'Flip carefully and cook 2 more minutes until golden; fold and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-188', 'Sweet Potato Hash with Eggs',
    'Caramelized diced sweet potatoes, bell pepper, and onion crowned with jammy skillet eggs.',
    'American', 'egg-based', 12, 22, 'Easy', 3, '',
    [['Sweet Potato', 2, 'medium'], ['Egg', 3, 'pcs'], ['Bell Pepper', 1, 'medium'], ['Onion', 0.5, 'medium'], ['Olive Oil', 2, 'tbsp']],
    [['Smoked Paprika', 0.5, 'tsp'], ['Thyme', 0.5, 'tsp'], ['Salt', 0.75, 'tsp']],
    [
      'Dice sweet potatoes small and saute in olive oil 10 minutes until lightly caramelized.',
      'Add chopped bell pepper, onion, smoked paprika, thyme, and salt; cook until tender.',
      'Make 3 shallow wells in the hash, crack in eggs, cover, and cook 5 minutes until whites set.',
      'Serve straight from the skillet.',
    ]
  ),
  makeRecipe(
    'rec-189', 'Apple Cinnamon Baked Pancakes',
    'Caramelized skillet pancake studded with tender cinnamon-spiced apple slices.',
    'German', 'egg-based', 10, 18, 'Easy', 4, '',
    [['Apple', 2, 'medium'], ['All-Purpose Flour', 0.75, 'cup'], ['Milk', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Butter', 2, 'tbsp']],
    [['Cinnamon', 1, 'tsp'], ['Brown Sugar', 2, 'tbsp']],
    [
      'Saute thinly sliced apples in butter with brown sugar and cinnamon 5 minutes until glossy.',
      'Whisk flour, milk, eggs, and a pinch of salt smoothly.',
      'Pour batter over the warm apples in an oven-safe skillet.',
      'Bake at 200°C (400°F) 16 minutes until puffed and golden; slice into wedges.',
    ]
  ),
  makeRecipe(
    'rec-190', 'Avocado Egg Salad Toast',
    'Bright smashed avocado folded with chopped hard-boiled eggs, lemon, and fresh dill on crusty bread.',
    'American', 'egg-based', 10, 10, 'Easy', 2, '',
    [['Avocado', 1, 'ripe'], ['Egg', 3, 'pcs'], ['Bread', 4, 'slices'], ['Lemon Juice', 1, 'tbsp']],
    [['Dill', 1, 'tbsp'], ['Red Pepper Flakes', 0.25, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Hard-boil eggs 9 minutes, cool in cold water, peel, and chop.',
      'Mash ripe avocado with lemon juice and salt, then gently fold in chopped eggs and dill.',
      'Toast crusty bread slices until golden.',
      'Heap generously with avocado egg salad and finish with red pepper flakes.',
    ]
  ),
  makeRecipe(
    'rec-191', 'Savory Oat Porridge with Poached Egg',
    'Warm comforting oats cooked in savory vegetable broth topped with mushrooms, scallions, and egg.',
    'International', 'egg-based', 8, 12, 'Easy', 2, '',
    [['Rolled Oats', 1, 'cup'], ['Vegetable Broth', 2, 'cups'], ['Egg', 2, 'pcs'], ['Mushroom', 1, 'cup']],
    [['Soy Sauce', 1, 'tsp'], ['Scallions', 1, 'stalk'], ['Black Pepper', 0.25, 'tsp']],
    [
      'Simmer rolled oats in vegetable broth 7 minutes until creamy and thick.',
      'Saute sliced mushrooms in a splash of oil and soy sauce until golden.',
      'Poach or fry two eggs gently until yolks remain runny.',
      'Top bowls of hot savory oats with mushrooms, egg, scallions, and black pepper.',
    ]
  ),
  makeRecipe(
    'rec-192', 'Mediterranean Baked Eggs',
    'Creamy eggs nestled inside roasted red pepper, spinach, olives, and crumbled feta.',
    'Mediterranean', 'egg-based', 10, 18, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Spinach', 2, 'cups'], ['Bell Pepper', 1, 'large'], ['Feta Cheese', 0.33, 'cup'], ['Olive Oil', 1, 'tbsp']],
    [['Olives', 2, 'tbsp'], ['Oregano', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Saute sliced bell pepper and spinach in olive oil with oregano until tender.',
      'Transfer to two small baking dishes, nestle olives, and crack two eggs into each.',
      'Scatter crumbled feta over the top.',
      'Bake at 190°C (375°F) 12 to 14 minutes until egg whites set cleanly.',
    ]
  ),
  makeRecipe(
    'rec-193', 'Croque Madame',
    'Toasted French ham-and-gruyere sandwich draped in creamy bechamel and topped with a fried egg.',
    'French', 'non-vegetarian', 12, 15, 'Medium', 2, '',
    [['Bread', 4, 'slices'], ['Ham', 4, 'slices'], ['Gruyere', 1, 'cup'], ['Egg', 2, 'pcs'], ['Butter', 2, 'tbsp']],
    [['All-Purpose Flour', 1.5, 'tbsp'], ['Milk', 0.75, 'cup'], ['Dijon Mustard', 1, 'tbsp']],
    [
      'Make a quick bechamel by whisking flour into melted butter, then slowly adding milk until thickened.',
      'Spread Dijon on bread, layer ham and half the gruyere, close sandwiches, and toast lightly.',
      'Spoon bechamel and remaining gruyere on top; broil 3 minutes until bubbling golden.',
      'Crown each sandwich with a sunny-side-up fried egg and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-194', 'Homemade Honey Granola',
    'Crisp cluster-filled toasted rolled oats baked with golden honey, almonds, pumpkin seeds, and cinnamon.',
    'American', 'vegetarian', 10, 25, 'Easy', 8, '',
    [['Rolled Oats', 3, 'cups'], ['Honey', 0.33, 'cup'], ['Almonds', 0.5, 'cup'], ['Olive Oil', 0.25, 'cup'], ['Cinnamon', 1, 'tsp']],
    [['Pumpkin Seeds', 0.33, 'cup'], ['Vanilla Extract', 1, 'tsp'], ['Salt', 0.25, 'tsp']],
    [
      'Toss oats, chopped almonds, pumpkin seeds, cinnamon, and salt in a wide bowl.',
      'Warm honey, olive oil, and vanilla slightly, then coat the oat mixture thoroughly.',
      'Press flat onto a parchment-lined baking sheet.',
      'Bake at 165°C (325°F) 22 to 25 minutes until golden; cool untouched so crisp clusters form.',
    ]
  ),
  makeRecipe(
    'rec-195', 'Maple Nut Vegan Granola',
    'Plant-based crunchy toasted granola sweetened purely with maple syrup, coconut oil, and walnuts.',
    'American', 'vegan', 10, 25, 'Easy', 8, '',
    [['Rolled Oats', 3, 'cups'], ['Maple Syrup', 0.33, 'cup'], ['Coconut Oil', 0.25, 'cup'], ['Walnuts', 0.5, 'cup'], ['Cinnamon', 1, 'tsp']],
    [['Coconut Flakes', 0.33, 'cup'], ['Salt', 0.25, 'tsp']],
    [
      'Combine oats, chopped walnuts, cinnamon, and salt.',
      'Drizzle melted coconut oil and maple syrup over top and toss evenly.',
      'Spread onto a lined baking tray and bake at 165°C (325°F) 20 minutes.',
      'Scatter coconut flakes for the last 5 minutes, then cool completely before storing.',
    ]
  ),
  makeRecipe(
    'rec-196', 'Cottage Cheese Berry Bowl',
    'Protein-rich creamy cottage cheese crowned with juicy peaches, berries, and toasted almonds.',
    'American', 'vegetarian', 5, 0, 'Easy', 2, '',
    [['Cottage Cheese', 1.5, 'cups'], ['Mixed Berries', 0.75, 'cup'], ['Almonds', 2, 'tbsp'], ['Honey', 1, 'tbsp']],
    [['Mint', 4, 'leaves']],
    [
      'Divide chilled cottage cheese between two shallow bowls.',
      'Arrange fresh berries neatly across one side.',
      'Scatter sliced toasted almonds, drizzle honey, and garnish with fresh mint.',
    ]
  ),
  makeRecipe(
    'rec-197', 'Savory Herb Dutch Pancake',
    'Puffed oven-baked skillet pancake finished with sauteed leeks, goat cheese, and black pepper.',
    'French', 'egg-based', 10, 22, 'Medium', 3, '',
    [['All-Purpose Flour', 0.5, 'cup'], ['Milk', 0.5, 'cup'], ['Egg', 3, 'pcs'], ['Butter', 2, 'tbsp'], ['Goat Cheese', 0.25, 'cup']],
    [['Thyme', 0.5, 'tsp'], ['Black Pepper', 0.25, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Preheat a greased cast-iron skillet in a 220°C (425°F) oven.',
      'Blend flour, milk, eggs, salt, and thyme smoothly.',
      'Pour into the hot buttered skillet and bake 18 minutes until golden and tall.',
      'Dot with crumbled goat cheese and freshly cracked black pepper; serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-198', 'Breakfast Quesadilla',
    'Crisp folded tortilla filled with softly scrambled eggs, spinach, salsa, and melted Monterey Jack.',
    'Mexican', 'egg-based', 8, 10, 'Easy', 2, '',
    [['Flour Tortilla', 2, 'large'], ['Egg', 3, 'pcs'], ['Spinach', 1, 'cup'], ['Cheese', 0.5, 'cup'], ['Salsa', 2, 'tbsp']],
    [['Butter', 1, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [
      'Scramble eggs with spinach and salt until softly set.',
      'Scatter half of each tortilla with cheese, eggs, and salsa, then fold in half.',
      'Toast in a lightly buttered skillet 2 minutes per side until crisp and melted inside.',
      'Cut into wedges and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-199', 'Shaved Apple Peanut Toast',
    'Warm sourdough layered with creamy peanut butter, crisp thin apple slices, and toasted flax.',
    'American', 'vegan', 5, 3, 'Easy', 2, '',
    [['Bread', 2, 'slices'], ['Peanut Butter', 2, 'tbsp'], ['Apple', 1, 'small'], ['Cinnamon', 0.25, 'tsp']],
    [['Chia Seeds', 1, 'tsp'], ['Maple Syrup', 1, 'tsp']],
    [
      'Toast crusty bread slices until crisp and warm.',
      'Spread peanut butter evenly to the edges.',
      'Fan crisp thin apple slices across the top, dust with cinnamon, and drizzle maple syrup.',
    ]
  ),
  makeRecipe(
    'rec-200', 'Turkish Simit Style Breakfast Plate',
    'Fresh cucumber, ripe tomato, olives, feta, soft-boiled egg, and crusty sesame bread.',
    'Turkish', 'egg-based', 10, 8, 'Easy', 2, '',
    [['Egg', 2, 'pcs'], ['Feta Cheese', 80, 'g'], ['Cucumber', 1, 'small'], ['Tomato', 1, 'medium'], ['Olives', 0.33, 'cup']],
    [['Bread', 2, 'slices'], ['Olive Oil', 1, 'tbsp'], ['Oregano', 0.25, 'tsp']],
    [
      'Soft-boil eggs 7 minutes, cool briefly under water, and peel.',
      'Slice cucumber and tomato cleanly onto a wide wooden board.',
      'Arrange feta drizzled with olive oil and oregano alongside olives, warm eggs, and crusty bread.',
      'Serve immediately family-style.',
    ]
  ),
  makeRecipe(
    'rec-201', 'Japanese Miso Breakfast Plate',
    'Steamed short-grain rice paired with broiled salmon, pickles, and comforting tofu-scallion soup.',
    'Japanese', 'non-vegetarian', 10, 15, 'Easy', 2, '',
    [['Salmon', 200, 'g'], ['Cooked Rice', 2, 'cups'], ['Miso Paste', 1.5, 'tbsp'], ['Firm Tofu', 100, 'g'], ['Scallions', 1, 'stalk']],
    [['Soy Sauce', 1, 'tsp'], ['Salt', 0.25, 'tsp']],
    [
      'Season salmon lightly with salt and broil 8 minutes until flaky and golden.',
      'Warm 2 cups water gently, add cubed tofu, remove from heat, and whisk in miso paste.',
      'Scatter sliced scallions over the miso soup.',
      'Serve hot rice alongside broiled salmon and steaming soup.',
    ]
  ),
  makeRecipe(
    'rec-202', 'Rice Cake Almond Berry Stack',
    'Crisp whole-grain rice cakes topped with smooth almond butter, strawberries, and hemp seeds.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Rice Cakes', 4, 'pcs'], ['Almond Butter', 3, 'tbsp'], ['Strawberries', 0.75, 'cup']],
    [['Cinnamon', 0.25, 'tsp'], ['Chia Seeds', 1, 'tsp']],
    [
      'Spread smooth almond butter generously across each rice cake.',
      'Top with thinly sliced fresh strawberries.',
      'Dust lightly with cinnamon and chia seeds; enjoy immediately while crisp.',
    ]
  ),
  makeRecipe(
    'rec-203', 'Herb Scrambled Tofu Bagel',
    'Toasted whole-wheat bagel stacked with savory turmeric tofu scramble, tomato, and arugula.',
    'American', 'vegan', 8, 8, 'Easy', 2, '',
    [['Bagel', 2, 'pcs'], ['Firm Tofu', 180, 'g'], ['Tomato', 1, 'small'], ['Arugula', 1, 'cup'], ['Turmeric', 0.25, 'tsp']],
    [['Olive Oil', 1, 'tbsp'], ['Garlic Powder', 0.25, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Toast halved bagels lightly.',
      'Crumble tofu into hot olive oil with turmeric, garlic powder, and salt; cook 5 minutes.',
      'Layer arugula, juicy tomato slices, and warm tofu scramble inside each bagel.',
      'Serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-204', 'Cardamom Pear Oatmeal',
    'Creamy stovetop oats gently simmered with juicy ripe pear cubes, green cardamom, and walnuts.',
    'International', 'vegan', 5, 12, 'Easy', 2, '',
    [['Rolled Oats', 1, 'cup'], ['Pear', 1, 'large'], ['Almond Milk', 1.5, 'cups'], ['Cardamom', 0.25, 'tsp'], ['Walnuts', 2, 'tbsp']],
    [['Maple Syrup', 1, 'tbsp'], ['Salt', 1, 'pinch']],
    [
      'Bring almond milk, half a cup water, pinch of salt, and cardamom to a simmer.',
      'Stir in rolled oats and half the diced pear; cook gently 8 minutes until creamy.',
      'Spoon into bowls and crown with remaining fresh pear, toasted walnuts, and maple syrup.',
    ]
  ),
  makeRecipe(
    'rec-205', 'Warm Polenta with Honey and Figs',
    'Velvety soft cornmeal porridge swirled with butter, sweet honey, fresh figs, and pistachios.',
    'Italian', 'vegetarian', 5, 18, 'Easy', 2, '',
    [['Cornmeal', 0.5, 'cup'], ['Milk', 2, 'cups'], ['Honey', 2, 'tbsp'], ['Butter', 1, 'tbsp'], ['Figs', 4, 'pcs']],
    [['Pistachios', 2, 'tbsp'], ['Vanilla Extract', 0.5, 'tsp']],
    [
      'Bring milk and a pinch of salt to a gentle simmer.',
      'Whisk cornmeal in a thin steady stream and stir over low heat 12 to 15 minutes until plush and smooth.',
      'Remove from heat and swirl in butter and vanilla.',
      'Top bowls with quartered fresh figs, crushed pistachios, and warm honey.',
    ]
  ),
];
