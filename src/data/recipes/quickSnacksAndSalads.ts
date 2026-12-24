import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 35 quick snacks, sandwiches, dips, soups, and fresh salads (rec-466 to rec-500)
export const quickSnacksAndSaladsRecipes: Recipe[] = [
  makeRecipe(
    'rec-466', 'Classic BLT Sandwich',
    'Crisp smoky bacon layered generously with crisp lettuce, juicy salted tomato, and mayo on toasted bread.',
    'American', 'non-vegetarian', 8, 8, 'Easy', 2, '',
    [['Bacon', 6, 'slices'], ['Bread', 4, 'slices'], ['Tomato', 1, 'large'], ['Lettuce', 4, 'leaves'], ['Mayonnaise', 2, 'tbsp']],
    [['Black Pepper', 0.25, 'tsp']],
    [
      'Cook bacon strips crisp and drain cleanly on paper towels.',
      'Toast bread slices lightly golden and spread generously with mayonnaise.',
      'Layer crisp lettuce, salted tomato slices with cracked pepper, and warm bacon.',
      'Slice diagonally and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-467', 'Triple-Decker Club Sandwich',
    'Classic diner stacked toast uniting roasted turkey, crisp bacon, lettuce, tomato, and cheddar.',
    'American', 'non-vegetarian', 12, 6, 'Easy', 2, '',
    [['Bread', 6, 'slices'], ['Turkey', 160, 'g'], ['Bacon', 4, 'slices'], ['Tomato', 1, 'large'], ['Mayonnaise', 3, 'tbsp']],
    [['Lettuce', 4, 'leaves'], ['Cheddar', 2, 'slices']],
    [
      'Toast all bread slices until crisp and lightly golden.',
      'Layer turkey and cheddar on the bottom toast, top with middle toast spread with mayo.',
      'Stack crisp bacon, lettuce, and sliced tomato; finish with final toast, pin corners, and cut into quarters.',
    ]
  ),
  makeRecipe(
    'rec-468', 'Caprese Pressed Panini',
    'Warm blistered Italian sandwich filled with melted fresh mozzarella, juicy tomato, and basil pesto.',
    'Italian', 'vegetarian', 5, 8, 'Easy', 2, '',
    [['Ciabatta Bread', 2, 'rolls'], ['Mozzarella', 150, 'g'], ['Tomato', 1, 'large'], ['Basil Pesto', 2, 'tbsp']],
    [['Olive Oil', 1, 'tbsp'], ['Balsamic Vinegar', 1, 'tsp']],
    [
      'Split crusty rolls and spread basil pesto cleanly inside both halves.',
      'Layer thick tomato slices and sliced fresh mozzarella inside.',
      'Brush outside lightly with olive oil and press in a hot skillet 3 minutes per side until golden and melty.',
    ]
  ),
  makeRecipe(
    'rec-469', 'Grilled Reuben Sandwich',
    'Crisp buttered rye toast stuffed generously with warm corned beef, tangy sauerkraut, and melted Swiss.',
    'American', 'non-vegetarian', 8, 10, 'Easy', 2, '',
    [['Rye Bread', 4, 'slices'], ['Beef', 200, 'g'], ['Sauerkraut', 0.75, 'cup'], ['Swiss Cheese', 4, 'slices'], ['Butter', 2, 'tbsp']],
    [['Mayonnaise', 2, 'tbsp'], ['Ketchup', 1, 'tbsp']],
    [
      'Stir mayonnaise and ketchup into quick tangy dressing and spread onto bread interiors.',
      'Layer sliced beef, squeezed sauerkraut, and Swiss cheese between rye slices.',
      'Butter exteriors and griddle slowly 4 minutes per side until crisp golden and oozing.',
    ]
  ),
  makeRecipe(
    'rec-470', 'Crispy Falafel Wrap',
    'Warm soft flatbread packed with crunchy herb falafel, cucumber, crisp lettuce, tomato, and tahini.',
    'Middle Eastern', 'vegan', 10, 5, 'Easy', 2, '',
    [['Pita Bread', 2, 'pcs'], ['Falafel', 6, 'pcs'], ['Cucumber', 0.5, 'medium'], ['Tomato', 1, 'small'], ['Tahini', 2, 'tbsp']],
    [['Lettuce', 1, 'cup'], ['Lemon Juice', 1, 'tbsp']],
    [
      'Whisk tahini, lemon juice, and warm water into silky pouring sauce.',
      'Warm flatbreads lightly and fill cleanly with crisp lettuce, diced cucumber, tomato, and halved falafel.',
      'Drizzle tahini generously, fold snug, and enjoy right away.',
    ]
  ),
  makeRecipe(
    'rec-471', 'Chicken Caesar Salad',
    'Crisp chilled romaine tossed in tangy creamy parmesan dressing topped with herb chicken and croutons.',
    'American', 'non-vegetarian', 15, 10, 'Easy', 4, '',
    [['Romaine Lettuce', 2, 'heads'], ['Chicken Breast', 400, 'g'], ['Parmesan', 0.5, 'cup'], ['Croutons', 1, 'cup'], ['Mayonnaise', 0.33, 'cup']],
    [['Lemon Juice', 2, 'tbsp'], ['Garlic', 1, 'clove'], ['Dijon Mustard', 1, 'tsp']],
    [
      'Pan-sear seasoned chicken breasts golden and rest before slicing cleanly.',
      'Whisk mayonnaise, lemon juice, minced garlic, Dijon, and half the parmesan into creamy dressing.',
      'Toss crisp chopped romaine thoroughly with dressing, croutons, chicken slices, and remaining parmesan.',
    ]
  ),
  makeRecipe(
    'rec-472', 'Kale Caesar Salad',
    'Massaged tender dinosaur kale tossed bright in lemon-garlic parmesan dressing and crisp toasted crumbs.',
    'American', 'vegetarian', 12, 0, 'Easy', 4, '',
    [['Kale', 1, 'large'], ['Parmesan', 0.5, 'cup'], ['Lemon Juice', 2.5, 'tbsp'], ['Olive Oil', 0.25, 'cup'], ['Croutons', 1, 'cup']],
    [['Garlic', 1, 'clove'], ['Dijon Mustard', 1, 'tsp']],
    [
      'Destem and finely ribbon kale; massage gently with a pinch of salt until glossy dark green.',
      'Whisk olive oil, lemon juice, minced garlic, Dijon, and half the parmesan.',
      'Toss dressed kale generously with crisp croutons and remaining shaved parmesan.',
    ]
  ),
  makeRecipe(
    'rec-473', 'Fresh Pico de Gallo',
    'Bright five-minute chunky Mexican salsa combining juicy tomato, white onion, cilantro, jalapeno, and lime.',
    'Mexican', 'vegan', 10, 0, 'Easy', 6, '',
    [['Tomato', 4, 'ripe'], ['Onion', 0.5, 'medium'], ['Cilantro', 0.5, 'cup'], ['Lime Juice', 3, 'tbsp'], ['Green Chili', 1, 'pc']],
    [['Salt', 0.5, 'tsp']],
    [
      'Finely dice seeded tomatoes, onion, and green chili cleanly.',
      'Fold gently together with chopped cilantro, fresh lime juice, and salt.',
      'Rest 10 minutes before scooping with tortilla chips.',
    ]
  ),
  makeRecipe(
    'rec-474', 'Roasted Tomatillo Salsa Verde',
    'Zesty bright green Mexican table salsa blended cleanly from blistered tomatillos, lime, and cilantro.',
    'Mexican', 'vegan', 10, 12, 'Easy', 6, '',
    [['Tomatillos', 450, 'g'], ['Onion', 0.5, 'medium'], ['Garlic', 2, 'cloves'], ['Cilantro', 0.33, 'cup'], ['Lime Juice', 2, 'tbsp']],
    [['Green Chili', 1, 'pc'], ['Salt', 0.5, 'tsp']],
    [
      'Husk and rinse sticky tomatillos; broil on a sheet pan with onion, chili, and garlic 10 minutes until blistered.',
      'Cool slightly and blend briefly with cilantro, lime juice, and salt until vibrantly textured.',
      'Serve warm or chilled.',
    ]
  ),
  makeRecipe(
    'rec-475', 'Roasted Red Pepper Hummus',
    'Velvety sunset-coral chickpea dip blended silky with sweet roasted red pepper, tahini, and lemon.',
    'Middle Eastern', 'vegan', 10, 0, 'Easy', 6, '',
    [['Chickpeas', 1.5, 'cups'], ['Roasted Red Pepper', 1, 'large'], ['Tahini', 0.25, 'cup'], ['Lemon Juice', 2, 'tbsp'], ['Garlic', 1, 'clove']],
    [['Olive Oil', 2, 'tbsp'], ['Smoked Paprika', 0.5, 'tsp']],
    [
      'Blend rinsed chickpeas, roasted red pepper, tahini, lemon juice, garlic, olive oil, and salt until mirror-smooth.',
      'Swirl cleanly into a serving bowl and dust lightly with smoked paprika.',
    ]
  ),
  makeRecipe(
    'rec-476', 'Edamame Mint Hummus',
    'Vibrant emerald protein-rich dip marrying steamed shelled edamame, tahini, lemon, and crisp mint.',
    'Japanese', 'vegan', 10, 4, 'Easy', 4, '',
    [['Edamame', 1.5, 'cups'], ['Tahini', 2, 'tbsp'], ['Lemon Juice', 2, 'tbsp'], ['Mint', 8, 'leaves'], ['Olive Oil', 2, 'tbsp']],
    [['Garlic', 1, 'clove'], ['Salt', 0.5, 'tsp']],
    [
      'Steam or boil shelled edamame 4 minutes until bright tender; cool slightly.',
      'Pulse with tahini, lemon juice, garlic, mint, olive oil, salt, and a splash of cold water until smooth.',
      'Serve cool with crisp cucumber sticks or crackers.',
    ]
  ),
  makeRecipe(
    'rec-477', 'Classic Deviled Eggs',
    'Creamy velvety retro party bites dusted cleanly with bright smoked paprika and fresh chives.',
    'American', 'egg-based', 15, 10, 'Easy', 6, '',
    [['Egg', 6, 'pcs'], ['Mayonnaise', 3, 'tbsp'], ['Dijon Mustard', 1, 'tsp'], ['Paprika', 0.25, 'tsp']],
    [['Chives', 1, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [
      'Hard-boil eggs 10 minutes, chill briskly in ice water, peel, and halve cleanly lengthwise.',
      'Scoop yolks into a bowl and mash silky with mayonnaise, Dijon, salt, and pepper.',
      'Spoon or pipe filling smoothly back into egg white cups and garnish with paprika and chives.',
    ]
  ),
  makeRecipe(
    'rec-478', 'Crunchy Spiced Roasted Chickpeas',
    'Addictive oven-crisped golden chickpeas tossed warmly with smoked paprika, garlic powder, and cumin.',
    'Mediterranean', 'vegan', 8, 30, 'Easy', 4, '',
    [['Chickpeas', 2, 'cups'], ['Olive Oil', 1.5, 'tbsp'], ['Smoked Paprika', 1, 'tsp'], ['Cumin Powder', 0.5, 'tsp']],
    [['Garlic Powder', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Drain rinsed chickpeas and pat thoroughly dry between clean kitchen towels.',
      'Toss with olive oil and spread evenly on a rimmed sheet pan.',
      'Roast at 205°C (400°F) 28 to 30 minutes until deeply crunchy; toss warm with spices and salt.',
    ]
  ),
  makeRecipe(
    'rec-479', 'Classic Cobb Salad',
    'Iconic composed American salad arranging crisp bacon, egg, chicken, avocado, tomato, and blue cheese.',
    'American', 'non-vegetarian', 18, 12, 'Easy', 4, '',
    [['Romaine Lettuce', 1.5, 'heads'], ['Chicken Breast', 300, 'g'], ['Bacon', 4, 'slices'], ['Egg', 2, 'pcs'], ['Avocado', 1, 'pc']],
    [['Tomato', 1, 'large'], ['Blue Cheese', 0.33, 'cup'], ['Lemon Juice', 2, 'tbsp']],
    [
      'Hard-boil eggs, crisp diced bacon, and sear seasoned chicken breast cleanly.',
      'Arrange chopped crisp romaine across a wide platter.',
      'Line neatly in rows with sliced chicken, bacon, chopped egg, diced avocado, tomato, and crumbled blue cheese.',
      'Serve alongside lemon vinaigrette.',
    ]
  ),
  makeRecipe(
    'rec-480', 'Crisp Apple Waldorf Salad',
    'Crunchy nostalgic salad uniting tart apple cubes, sweet grapes, celery, and toasted walnuts.',
    'American', 'egg-based', 12, 0, 'Easy', 4, '',
    [['Apple', 2, 'large'], ['Celery', 2, 'stalks'], ['Grapes', 1, 'cup'], ['Walnuts', 0.5, 'cup'], ['Mayonnaise', 3, 'tbsp']],
    [['Lemon Juice', 1, 'tbsp'], ['Greek Yogurt', 2, 'tbsp']],
    [
      'Whisk mayonnaise, Greek yogurt, lemon juice, and pinch of salt smoothly.',
      'Toss diced tart apples, thinly sliced celery, halved grapes, and toasted walnuts cleanly into the dressing.',
      'Serve chilled over crisp lettuce leaves.',
    ]
  ),
  makeRecipe(
    'rec-481', 'French Salad Nicoise',
    'Elegant Mediterranean composed plate uniting crisp green beans, baby potatoes, tuna, egg, and olives.',
    'French', 'non-vegetarian', 15, 15, 'Easy', 4, '',
    [['Tuna', 250, 'g'], ['Baby Potatoes', 350, 'g'], ['Green Beans', 200, 'g'], ['Egg', 4, 'pcs'], ['Olives', 0.33, 'cup']],
    [['Tomato', 2, 'medium'], ['Olive Oil', 3, 'tbsp'], ['Lemon Juice', 2, 'tbsp']],
    [
      'Boil halved baby potatoes until tender; blanch green beans 3 minutes bright crisp.',
      'Hard-boil eggs 8 minutes and quarter neatly.',
      'Arrange potatoes, beans, olives, halved tomatoes, flaked tuna, and eggs cleanly on a wide platter.',
      'Drizzle briskly with lemon-olive oil vinaigrette.',
    ]
  ),
  makeRecipe(
    'rec-482', 'Broccoli Cheddar Soup',
    'Rich velvety cozy American soup packed richly with tender broccoli florets and sharp melted cheddar.',
    'American', 'vegetarian', 12, 22, 'Easy', 4, '',
    [['Broccoli', 4, 'cups'], ['Cheddar', 1.75, 'cups'], ['Vegetable Broth', 3, 'cups'], ['Milk', 1.5, 'cups'], ['Butter', 3, 'tbsp']],
    [['Carrot', 1, 'medium'], ['All-Purpose Flour', 3, 'tbsp'], ['Onion', 1, 'small']],
    [
      'Soften diced onion and shredded carrot in butter; whisk in flour 1 minute.',
      'Pour slowly in vegetable broth and milk until smooth and thickened.',
      'Add small broccoli florets and simmer 12 minutes until tender.',
      'Lower heat completely and fold in sharp cheddar gradually until glossy silky.',
    ]
  ),
  makeRecipe(
    'rec-483', 'Roasted Butternut Squash Soup',
    'Silky amber autumn soup blended smoothly from deeply caramelized squash, sage, onion, and garlic.',
    'American', 'vegan', 12, 38, 'Easy', 4, '',
    [['Butternut Squash', 1, 'large'], ['Onion', 1, 'medium'], ['Garlic', 4, 'cloves'], ['Vegetable Broth', 3.5, 'cups'], ['Olive Oil', 2, 'tbsp']],
    [['Sage Leaves', 6, 'leaves'], ['Nutmeg', 1, 'pinch']],
    [
      'Toss peeled cubed squash, wedged onion, garlic, and sage with olive oil and salt.',
      'Roast at 210°C (410°F) 30 minutes until deeply caramelized.',
      'Transfer into a pot with hot vegetable broth and blend silky smooth.',
      'Finish with a pinch of freshly grated nutmeg.',
    ]
  ),
  makeRecipe(
    'rec-484', 'Mexican Chicken Tortilla Soup',
    'Zesty smoky lime-tomato chicken soup crowded warmly with black beans, corn, avocado, and crisp strips.',
    'Mexican', 'non-vegetarian', 12, 25, 'Easy', 4, '',
    [['Chicken Breast', 400, 'g'], ['Tomato', 3, 'medium'], ['Black Beans', 1, 'cup'], ['Corn', 1, 'cup'], ['Chicken Broth', 4, 'cups']],
    [['Tortilla Chips', 1, 'cup'], ['Avocado', 1, 'pc'], ['Lime', 1, 'pc'], ['Cumin Powder', 1, 'tsp']],
    [
      'Simmer chicken breast in broth with crushed tomato, garlic, cumin, and chili powder 16 minutes.',
      'Shred chicken cleanly and return with rinsed black beans and corn for 6 more minutes.',
      'Ladle steaming hot topped with avocado cubes, lime squeeze, and crisp tortilla strips.',
    ]
  ),
  makeRecipe(
    'rec-485', 'Creamy Roasted Tomato Basil Soup',
    'Bright sweet slow-roasted garden tomatoes blended silky with caramelized garlic, cream, and fresh basil.',
    'Italian', 'vegetarian', 10, 35, 'Easy', 4, '',
    [['Tomato', 6, 'large'], ['Garlic', 5, 'cloves'], ['Basil', 0.5, 'cup'], ['Vegetable Broth', 2, 'cups'], ['Heavy Cream', 0.33, 'cup']],
    [['Olive Oil', 2.5, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Roast halved tomatoes and garlic cloves drizzled with olive oil at 210°C (410°F) 30 minutes.',
      'Simmer roasted vegetables with broth and fresh basil 5 minutes.',
      'Blend silky smooth, swirl in cream off heat, and season with black pepper.',
    ]
  ),
  makeRecipe(
    'rec-486', 'Classic Cream of Mushroom Soup',
    'Earthy velvety stovetop soup built cleanly from deeply browned cremini mushrooms, thyme, and butter.',
    'French', 'vegetarian', 12, 25, 'Easy', 4, '',
    [['Mushroom', 500, 'g'], ['Vegetable Broth', 3, 'cups'], ['Heavy Cream', 0.5, 'cup'], ['Butter', 3, 'tbsp'], ['Thyme', 1, 'tsp']],
    [['Garlic', 3, 'cloves'], ['All-Purpose Flour', 2, 'tbsp'], ['Onion', 1, 'small']],
    [
      'Brown sliced mushrooms deeply in butter with onion, garlic, and thyme.',
      'Sprinkle in flour, stir 1 minute, and pour in broth slowly while whisking.',
      'Simmer 12 minutes; blend half until luxuriously thick leaving hearty slices intact.',
      'Swirl in heavy cream gently off heat.',
    ]
  ),
  makeRecipe(
    'rec-487', 'Crisp Watermelon Feta Salad',
    'Refreshing high-contrast summer bowl pairing sweet chilled watermelon, salty feta, lime, and crisp mint.',
    'Mediterranean', 'vegetarian', 10, 0, 'Easy', 4, '',
    [['Watermelon', 4, 'cups'], ['Feta Cheese', 120, 'g'], ['Mint', 0.25, 'cup'], ['Lime Juice', 2, 'tbsp'], ['Olive Oil', 1.5, 'tbsp']],
    [['Cucumber', 0.5, 'medium']],
    [
      'Cut icy chilled watermelon into neat cubes and toss gently with optional diced cucumber.',
      'Drizzle fruity olive oil and bright fresh lime juice.',
      'Scatter crumbled feta cheese and torn mint leaves right before serving.',
    ]
  ),
  makeRecipe(
    'rec-488', 'Honey Mustard Kale Apple Slaw',
    'Crisp tart autumn side salad dressed brightly with tangy golden honey-mustard cider vinaigrette.',
    'American', 'vegetarian', 10, 0, 'Easy', 4, '',
    [['Kale', 4, 'cups'], ['Apple', 1, 'large'], ['Carrot', 1, 'medium'], ['Honey', 1.5, 'tbsp'], ['Dijon Mustard', 1, 'tbsp']],
    [['Apple Cider Vinegar', 2, 'tbsp'], ['Olive Oil', 2, 'tbsp'], ['Pumpkin Seeds', 2, 'tbsp']],
    [
      'Whisk olive oil, cider vinegar, honey, Dijon, and pinch of salt until emulsified.',
      'Toss shredded kale, matchstick apple, and grated carrot cleanly in dressing.',
      'Scatter toasted pumpkin seeds across the top.',
    ]
  ),
  makeRecipe(
    'rec-489', 'Baked Jalapeno Poppers',
    'Crisp panko-topped mild jalapeno halves overflowing with creamy cheddar-herb cream cheese.',
    'American', 'vegetarian', 15, 22, 'Easy', 6, '',
    [['Jalapeno Peppers', 8, 'pcs'], ['Cream Cheese', 180, 'g'], ['Cheddar', 0.75, 'cup'], ['Breadcrumbs', 0.33, 'cup']],
    [['Garlic Powder', 0.5, 'tsp'], ['Butter', 1, 'tbsp']],
    [
      'Halve jalapenos lengthwise and scrape out seeds cleanly wearing gloves.',
      'Mix softened cream cheese, shredded cheddar, and garlic powder; pipe or spoon into pepper halves.',
      'Top each lightly with buttered breadcrumbs.',
      'Bake at 200°C (400°F) 20 minutes until golden bubbling and tender.',
    ]
  ),
  makeRecipe(
    'rec-490', 'Warm Spinach Artichoke Dip',
    'Bubbling creamy comfort party dip loaded warmly with spinach, tender artichokes, garlic, and parmesan.',
    'American', 'vegetarian', 12, 22, 'Easy', 6, '',
    [['Spinach', 250, 'g'], ['Artichoke Hearts', 1, 'cup'], ['Cream Cheese', 180, 'g'], ['Sour Cream', 0.33, 'cup'], ['Parmesan', 0.5, 'cup']],
    [['Mozzarella', 0.5, 'cup'], ['Garlic', 2, 'cloves']],
    [
      'Fold chopped squeezed spinach, diced artichokes, softened cream cheese, sour cream, garlic, and parmesan cleanly.',
      'Spread smoothly into a shallow baking dish and blanket with mozzarella.',
      'Bake at 190°C (375°F) 22 minutes until bubbling golden; serve warm with toasted bread.',
    ]
  ),
  makeRecipe(
    'rec-491', 'Cucumber Avocado Chickpea Salad',
    'Crisp cool protein-packed lunch bowl dressed cleanly in bright lemon, dill, and extra-virgin olive oil.',
    'Mediterranean', 'vegan', 10, 0, 'Easy', 3, '',
    [['Chickpeas', 1.5, 'cups'], ['Cucumber', 1, 'large'], ['Avocado', 1, 'pc'], ['Lemon Juice', 2, 'tbsp'], ['Dill', 2, 'tbsp']],
    [['Olive Oil', 1.5, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Dice crisp cucumber and ripe avocado cleanly into a mixing bowl with rinsed chickpeas.',
      'Toss gently with lemon juice, olive oil, fresh dill, salt, and black pepper.',
      'Serve immediately while crisp and fresh.',
    ]
  ),
  makeRecipe(
    'rec-492', 'Mediterranean Tuna White Bean Salad',
    'Fast protein-dense no-cook lunch marrying flaky olive-oil tuna, creamy cannellini beans, and bright lemon.',
    'Mediterranean', 'non-vegetarian', 8, 0, 'Easy', 3, '',
    [['Tuna', 220, 'g'], ['Cannellini Beans', 1.5, 'cups'], ['Red Onion', 0.25, 'small'], ['Lemon Juice', 2, 'tbsp'], ['Olive Oil', 2, 'tbsp']],
    [['Parsley', 3, 'tbsp'], ['Capers', 1, 'tbsp']],
    [
      'Combine rinsed white beans, drained flaky tuna, finely sliced red onion, capers, and parsley.',
      'Dress brightly with olive oil, fresh lemon juice, and cracked black pepper.',
      'Enjoy cool straight away or spooned over toast.',
    ]
  ),
  makeRecipe(
    'rec-493', 'Savory Roasted Beet Goat Cheese Salad',
    'Jewel-red caramelized roasted beets paired elegantly over peppery arugula with creamy goat cheese.',
    'French', 'vegetarian', 12, 40, 'Easy', 4, '',
    [['Beets', 3, 'medium'], ['Arugula', 4, 'cups'], ['Goat Cheese', 100, 'g'], ['Walnuts', 0.33, 'cup'], ['Balsamic Vinegar', 2, 'tbsp']],
    [['Olive Oil', 2, 'tbsp'], ['Honey', 1, 'tsp']],
    [
      'Roast foil-wrapped beets at 205°C (400°F) 40 minutes until knife-tender; rub skins cleanly off and wedge.',
      'Toss peppery arugula lightly with balsamic, olive oil, and honey.',
      'Arrange warm beets, crumbled goat cheese, and toasted walnuts cleanly over top.',
    ]
  ),
  makeRecipe(
    'rec-494', 'Quick Hummus Veggie Wrap',
    'Fresh crisp five-minute lunch wrap layering generous chickpea hummus, crunchy carrots, cucumber, and spinach.',
    'Mediterranean', 'vegan', 8, 0, 'Easy', 2, '',
    [['Flour Tortilla', 2, 'large'], ['Hummus', 0.5, 'cup'], ['Carrot', 1, 'medium'], ['Cucumber', 0.5, 'medium'], ['Spinach', 1.5, 'cups']],
    [['Bell Pepper', 0.5, 'medium']],
    [
      'Spread generous hummus edge to edge across soft tortillas.',
      'Arrange baby spinach, matchstick carrot, cucumber, and crisp bell pepper down the center.',
      'Roll snugly, slice diagonally, and serve fresh.',
    ]
  ),
  makeRecipe(
    'rec-495', 'Crispy Pita Chips with Zaatar',
    'Fast oven-toasted geometric pita shards brushed golden with olive oil and fragrant zaatar.',
    'Middle Eastern', 'vegan', 5, 10, 'Easy', 4, '',
    [['Pita Bread', 4, 'pcs'], ['Olive Oil', 2.5, 'tbsp'], ['Zaatar', 2, 'tsp'], ['Salt', 0.25, 'tsp']],
    [],
    [
      'Cut pita breads cleanly into triangle wedges.',
      'Toss thoroughly with olive oil, zaatar, and pinch of salt.',
      'Bake single-layer at 195°C (385°F) 9 to 10 minutes until deeply crisp and lightly browned.',
    ]
  ),
  makeRecipe(
    'rec-496', 'Garlic Herb Cheese Pull-Apart Bread',
    'Irresistibly gooey crusty loaf cross-hatched and packed warmly with parsley garlic butter and mozzarella.',
    'American', 'vegetarian', 12, 18, 'Easy', 6, '',
    [['Baguette', 1, 'large'], ['Butter', 0.25, 'cup'], ['Garlic', 4, 'cloves'], ['Mozzarella', 1.5, 'cups'], ['Parsley', 3, 'tbsp']],
    [],
    [
      'Slice deep cross-hatched diamond cuts across the loaf without cutting through the bottom crust.',
      'Melt butter with minced garlic and parsley; spoon cleanly inside every cut.',
      'Tuck grated mozzarella generously into crevices.',
      'Bake wrapped loosely in foil at 190°C (375°F) 14 minutes, then uncovered 4 minutes until bubbly.',
    ]
  ),
  makeRecipe(
    'rec-497', 'Classic Egg Salad Sandwich',
    'Soft creamy hard-boiled egg salad brightened with fresh dill and Dijon inside pillowy whole-wheat bread.',
    'American', 'egg-based', 10, 10, 'Easy', 2, '',
    [['Egg', 4, 'pcs'], ['Mayonnaise', 3, 'tbsp'], ['Dijon Mustard', 1, 'tsp'], ['Bread', 4, 'slices']],
    [['Dill', 1, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [
      'Hard-boil eggs 9 minutes, cool rapidly, peel, and dice cleanly.',
      'Fold gently with mayonnaise, Dijon, fresh dill, salt, and cracked black pepper.',
      'Heap evenly onto soft bread slices and serve chilled.',
    ]
  ),
  makeRecipe(
    'rec-498', 'Quick Avocado Cucumber Gazpacho',
    'Chilled velvety emerald no-cook summer cup blending creamy avocado, crisp cucumber, lime, and herbs.',
    'Spanish', 'vegan', 10, 0, 'Easy', 4, '',
    [['Avocado', 2, 'ripe'], ['Cucumber', 2, 'medium'], ['Lime Juice', 2.5, 'tbsp'], ['Mint', 0.25, 'cup'], ['Water', 1.5, 'cups']],
    [['Olive Oil', 1.5, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Blend ripe avocado, peeled cucumber, fresh mint, lime juice, cold water, and salt silky smooth.',
      'Chill thoroughly 1 hour.',
      'Serve cold drizzled lightly with olive oil.',
    ]
  ),
  makeRecipe(
    'rec-499', 'Sweet Chili Glazed Edamame',
    'Steamed bright green edamame pods tossed sticky in garlicky lime sweet-chili glaze for instant snacking.',
    'Japanese', 'vegan', 5, 6, 'Easy', 4, '',
    [['Edamame', 400, 'g'], ['Sweet Chili Sauce', 2, 'tbsp'], ['Soy Sauce', 1, 'tbsp'], ['Lime Juice', 1, 'tbsp']],
    [['Sesame Seeds', 1, 'tsp']],
    [
      'Steam or boil edamame pods in salted water 5 minutes until vibrant tender; drain well.',
      'Toss hot pods immediately with sweet chili sauce, soy sauce, and fresh lime juice.',
      'Scatter toasted sesame seeds and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-500', 'Tomato Mozzarella Skewers',
    'Fresh effortless bite-sized antipasti skewers alternating juicy cherry tomatoes, mozzarella pearls, and basil.',
    'Italian', 'vegetarian', 10, 0, 'Easy', 6, '',
    [['Cherry Tomatoes', 24, 'pcs'], ['Mozzarella', 200, 'g'], ['Basil', 24, 'leaves'], ['Balsamic Vinegar', 2, 'tbsp']],
    [['Olive Oil', 1.5, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [
      'Thread one cherry tomato, one folded fresh basil leaf, and one mozzarella pearl onto each wooden skewer.',
      'Arrange cleanly across a chilled platter.',
      'Drizzle olive oil and syrupy balsamic lightly with a pinch of flaky salt right before serving.',
    ]
  ),
];
