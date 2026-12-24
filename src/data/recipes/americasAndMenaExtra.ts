import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 55 Americas, Caribbean, Middle Eastern, and North African recipes (rec-411 to rec-465)
export const americasAndMenaExtraRecipes: Recipe[] = [
  makeRecipe(
    'rec-411', 'Smoky BBQ Pulled Chicken',
    'Juicy shredded chicken simmered effortlessly in tangy smoky sweet homemade barbecue sauce.',
    'American', 'non-vegetarian', 10, 35, 'Easy', 4, '',
    [['Chicken Breast', 650, 'g'], ['Tomato Sauce', 1, 'cup'], ['Brown Sugar', 2, 'tbsp'], ['Apple Cider Vinegar', 2, 'tbsp'], ['Smoked Paprika', 1.5, 'tsp']],
    [['Garlic Powder', 0.5, 'tsp'], ['Dijon Mustard', 1, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Whisk tomato sauce, brown sugar, vinegar, smoked paprika, mustard, garlic powder, and salt inside a heavy pot.',
      'Nestle chicken breasts inside and simmer covered 25 minutes until easily shreddable.',
      'Shred cleanly with two forks and fold back through thickened barbecue sauce.',
      'Serve piled high on warm buns or grain bowls.',
    ]
  ),
  makeRecipe(
    'rec-412', 'New Orleans Chicken Jambalaya',
    'Robust Cajun one-pot rice brimming with browned chicken, smoky sausage, bell pepper, and tomato.',
    'American', 'non-vegetarian', 20, 35, 'Medium', 6, '',
    [['Long-Grain Rice', 1.5, 'cups'], ['Chicken Thigh', 400, 'g'], ['Sausage', 250, 'g'], ['Bell Pepper', 1, 'large'], ['Chicken Broth', 3, 'cups']],
    [['Celery', 2, 'stalks'], ['Tomato', 2, 'medium'], ['Smoked Paprika', 1.5, 'tsp'], ['Thyme', 0.5, 'tsp']],
    [
      'Sear sliced sausage and seasoned chicken thighs until deeply browned; set aside.',
      'Saute diced bell pepper, celery, onion, and garlic with smoked paprika and thyme.',
      'Stir in rice, chopped tomatoes, chicken broth, and meats.',
      'Cover and simmer 22 minutes until liquid absorbs and rice turns tender.',
    ]
  ),
  makeRecipe(
    'rec-413', 'New England Clam Chowder',
    'Rich velvety coastal soup brimming with tender clams, diced potatoes, smoky bacon, and fresh thyme.',
    'American', 'non-vegetarian', 15, 30, 'Medium', 4, '',
    [['Clams', 400, 'g'], ['Potato', 3, 'medium'], ['Bacon', 4, 'slices'], ['Heavy Cream', 1, 'cup'], ['Milk', 1, 'cup']],
    [['Celery', 2, 'stalks'], ['Onion', 1, 'small'], ['Thyme', 0.5, 'tsp'], ['Butter', 2, 'tbsp']],
    [
      'Crisp diced bacon in a heavy pot, remove bits, and soften celery and onion in drippings with butter.',
      'Sprinkle 2 tbsp flour and stir 1 minute before adding milk, clam liquid, thyme, and cubed potatoes.',
      'Simmer 16 minutes until potatoes are fork-tender.',
      'Fold in heavy cream, tender clams, and crisp bacon gently without boiling.',
    ]
  ),
  makeRecipe(
    'rec-414', 'Classic Beef Chili Con Carne',
    'Hearty comforting spiced pot of slow-simmered ground beef, kidney beans, tomatoes, and cumin.',
    'American', 'non-vegetarian', 15, 45, 'Easy', 6, '',
    [['Ground Beef', 550, 'g'], ['Kidney Beans', 2, 'cups'], ['Tomato', 3, 'large'], ['Cumin Powder', 2, 'tsp'], ['Chili Powder', 2, 'tsp']],
    [['Onion', 1, 'large'], ['Bell Pepper', 1, 'medium'], ['Garlic', 3, 'cloves'], ['Beef Broth', 1, 'cup']],
    [
      'Brown ground beef with chopped onion, bell pepper, and garlic; drain excess fat.',
      'Stir in chili powder, cumin, smoked paprika, and salt until aromatic.',
      'Pour in crushed tomatoes, rinsed kidney beans, and beef broth.',
      'Simmer uncovered 30 minutes until deeply thick and rich.',
    ]
  ),
  makeRecipe(
    'rec-415', 'Three-Bean Vegan Chili',
    'Rich smoky plant-based chili packing kidney beans, black beans, pinto beans, and fire-roasted tomatoes.',
    'American', 'vegan', 12, 35, 'Easy', 6, '',
    [['Black Beans', 1.5, 'cups'], ['Kidney Beans', 1.5, 'cups'], ['Pinto Beans', 1.5, 'cups'], ['Tomato', 3, 'large'], ['Chili Powder', 2, 'tsp']],
    [['Cumin Powder', 1.5, 'tsp'], ['Bell Pepper', 1, 'large'], ['Corn', 1, 'cup'], ['Smoked Paprika', 1, 'tsp']],
    [
      'Saute diced onion, bell pepper, and garlic in olive oil 6 minutes.',
      'Stir in chili powder, cumin, smoked paprika, and oregano.',
      'Add crushed tomatoes, all three rinsed beans, corn, and 1 cup water.',
      'Simmer gently 25 minutes until rich, thick, and deeply flavorful.',
    ]
  ),
  makeRecipe(
    'rec-416', 'Golden Skillet Cornbread',
    'Crisp-edged tender Southern-style golden cornmeal bread brushed warmly with melted butter.',
    'American', 'egg-based', 10, 25, 'Easy', 8, '',
    [['Cornmeal', 1, 'cup'], ['All-Purpose Flour', 1, 'cup'], ['Buttermilk', 1, 'cup'], ['Egg', 1, 'pc'], ['Butter', 0.25, 'cup']],
    [['Sugar', 2, 'tbsp'], ['Baking Powder', 2, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Whisk cornmeal, flour, baking powder, sugar, and salt.',
      'Stir in buttermilk, beaten egg, and melted butter just until smooth.',
      'Pour into a preheated greased cast-iron skillet.',
      'Bake at 200°C (400°F) 22 to 25 minutes until crisp-edged and deeply golden.',
    ]
  ),
  makeRecipe(
    'rec-417', 'Crispy Buffalo Cauliflower Bites',
    'Spicy oven-roasted crunchy cauliflower florets glossed cleanly in tangy cayenne butter sauce.',
    'American', 'vegetarian', 12, 28, 'Easy', 4, '',
    [['Cauliflower', 1, 'large'], ['All-Purpose Flour', 0.75, 'cup'], ['Milk', 0.75, 'cup'], ['Hot Sauce', 0.33, 'cup'], ['Butter', 2, 'tbsp']],
    [['Garlic Powder', 0.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Whisk flour, milk, garlic powder, and salt into smooth batter; coat florets cleanly.',
      'Bake spaced apart on a lined sheet at 220°C (425°F) 20 minutes until golden.',
      'Toss gently in melted butter whisked with tangy hot sauce.',
      'Return to the oven 8 more minutes until glossy and slightly charred.',
    ]
  ),
  makeRecipe(
    'rec-418', 'Honey Glazed Roasted Carrots',
    'Tender caramelized rainbow carrots roasted sweetly with thyme, golden honey, and olive oil.',
    'American', 'vegetarian', 8, 28, 'Easy', 4, '',
    [['Carrot', 600, 'g'], ['Honey', 2, 'tbsp'], ['Olive Oil', 2, 'tbsp'], ['Thyme', 1, 'tsp']],
    [['Salt', 0.5, 'tsp'], ['Black Pepper', 0.25, 'tsp']],
    [
      'Halve peeled carrots lengthwise into even spears.',
      'Toss thoroughly with olive oil, honey, thyme, salt, and black pepper.',
      'Spread flat on a sheet pan and roast at 210°C (410°F) 26 minutes until tender and caramelized.',
    ]
  ),
  makeRecipe(
    'rec-419', 'Cajun Blackened Salmon',
    'Flaky seared salmon fillets coated richly in smoky crisp Cajun paprika, thyme, and garlic crust.',
    'American', 'non-vegetarian', 8, 10, 'Easy', 4, '',
    [['Salmon', 600, 'g'], ['Smoked Paprika', 1.5, 'tsp'], ['Garlic Powder', 1, 'tsp'], ['Thyme', 0.5, 'tsp'], ['Butter', 2, 'tbsp']],
    [['Cayenne Pepper', 0.25, 'tsp'], ['Lemon', 1, 'pc'], ['Salt', 0.75, 'tsp']],
    [
      'Combine paprika, garlic powder, thyme, cayenne, salt, and black pepper.',
      'Pat salmon dry and press seasoning firmly across the flesh side.',
      'Sear skin-side up in hot butter 4 minutes until darkly crusted, flip, and cook 4 more minutes.',
      'Finish with fresh lemon juice.',
    ]
  ),
  makeRecipe(
    'rec-420', 'Classic Southern Coleslaw',
    'Crisp shredded green and purple cabbage tossed cleanly in tangy creamy cider-mustard dressing.',
    'American', 'egg-based', 12, 0, 'Easy', 6, '',
    [['Cabbage', 5, 'cups'], ['Carrot', 1, 'large'], ['Mayonnaise', 0.5, 'cup'], ['Apple Cider Vinegar', 2, 'tbsp'], ['Sugar', 1, 'tbsp']],
    [['Dijon Mustard', 1, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Whisk mayonnaise, cider vinegar, sugar, mustard, salt, and black pepper smoothly.',
      'Toss finely shredded cabbage and grated carrot into the dressing.',
      'Chill 20 minutes so flavors marry while cabbage stays crisp.',
    ]
  ),
  makeRecipe(
    'rec-421', 'American Loaded Baked Potatoes',
    'Fluffy crispy-skinned russet potatoes heaped with sharp cheddar, sour cream, chives, and crisp bacon.',
    'American', 'non-vegetarian', 10, 55, 'Easy', 4, '',
    [['Potato', 4, 'large'], ['Cheddar', 1, 'cup'], ['Sour Cream', 0.5, 'cup'], ['Bacon', 4, 'slices'], ['Chives', 2, 'tbsp']],
    [['Butter', 2, 'tbsp'], ['Olive Oil', 1, 'tbsp']],
    [
      'Prick washed potatoes, rub lightly with olive oil and salt, and bake directly on oven rack at 210°C (410°F) 55 minutes.',
      'Crisp diced bacon cleanly while potatoes bake.',
      'Split hot potatoes open, fluff insides with butter, and pile high with cheddar, sour cream, bacon, and chives.',
    ]
  ),
  makeRecipe(
    'rec-422', 'Creamy Garlic Parmesan Asparagus',
    'Crisp-tender spring asparagus spears roasted golden with butter, garlic, lemon, and grated parmesan.',
    'American', 'vegetarian', 5, 14, 'Easy', 4, '',
    [['Asparagus', 450, 'g'], ['Olive Oil', 1.5, 'tbsp'], ['Garlic', 2, 'cloves'], ['Parmesan', 0.33, 'cup']],
    [['Lemon Juice', 1, 'tbsp'], ['Salt', 0.5, 'tsp']],
    [
      'Snap woody ends off asparagus and arrange in a single layer on a baking sheet.',
      'Drizzle with olive oil, minced garlic, salt, and pepper; roast at 210°C (410°F) 12 minutes.',
      'Shower with parmesan and lemon juice, broiling 1 minute to melt lightly.',
    ]
  ),
  makeRecipe(
    'rec-423', 'Mexican Pork Carnitas Tacos',
    'Citrus-braised crispy shredded pork served cleanly inside warm corn tortillas with onion and cilantro.',
    'Mexican', 'non-vegetarian', 15, 95, 'Medium', 6, '',
    [['Pork Shoulder', 900, 'g'], ['Orange Juice', 0.75, 'cup'], ['Lime Juice', 2, 'tbsp'], ['Cumin Powder', 1, 'tsp'], ['Corn Tortilla', 12, 'pcs']],
    [['Garlic', 4, 'cloves'], ['Oregano', 1, 'tsp'], ['Cilantro', 0.33, 'cup'], ['Onion', 0.5, 'medium']],
    [
      'Nestle cubed pork in a Dutch oven with orange juice, lime juice, cumin, oregano, garlic, and salt.',
      'Cover and braise gently 85 minutes until easily shredded.',
      'Shred coarsely and spread onto a sheet pan; broil 6 minutes until edges turn deeply crispy.',
      'Heap into warm corn tortillas topped with raw diced onion and fresh cilantro.',
    ]
  ),
  makeRecipe(
    'rec-424', 'Mexican Red Pozole',
    'Comforting traditional stew of tender hominy corn and pork simmered in smoky dried-chili broth.',
    'Mexican', 'non-vegetarian', 25, 75, 'Hard', 6, '',
    [['Pork Shoulder', 700, 'g'], ['Hominy', 3, 'cups'], ['Dried Red Chili', 4, 'pcs'], ['Garlic', 4, 'cloves'], ['Cabbage', 2, 'cups']],
    [['Oregano', 1, 'tsp'], ['Radish', 4, 'pcs'], ['Lime', 2, 'pcs']],
    [
      'Simmer cubed pork with halved onion, garlic, and salt 55 minutes until tender.',
      'Soak seeded dried chilies in hot water 15 minutes and blend smoothly with garlic and oregano.',
      'Strain chili paste into the pot along with drained hominy; simmer 20 more minutes.',
      'Serve piping hot topped with crisp shredded cabbage, sliced radish, and lime.',
    ]
  ),
  makeRecipe(
    'rec-425', 'Mexican Street Corn Elote',
    'Charred sweet corn cobs brushed warmly with lime crema, chili powder, cilantro, and salty cheese.',
    'Mexican', 'vegetarian', 10, 14, 'Easy', 4, '',
    [['Corn', 4, 'cobs'], ['Mayonnaise', 3, 'tbsp'], ['Feta Cheese', 0.5, 'cup'], ['Lime Juice', 2, 'tbsp'], ['Chili Powder', 0.5, 'tsp']],
    [['Cilantro', 2, 'tbsp']],
    [
      'Grill husked corn cobs directly 10 to 12 minutes, turning until brightly charred.',
      'Brush warm ears immediately with mayonnaise mixed with half the lime juice.',
      'Roll generously in crumbled feta cheese, dust with chili powder, and scatter cilantro.',
    ]
  ),
  makeRecipe(
    'rec-426', 'Chilaquiles Verdes',
    'Crisp corn tortilla chips simmered briefly in bright tomatillo salsa topped with eggs and avocado.',
    'Mexican', 'egg-based', 10, 12, 'Easy', 4, '',
    [['Tortilla Chips', 5, 'cups'], ['Salsa Verde', 1.5, 'cups'], ['Egg', 4, 'pcs'], ['Feta Cheese', 0.33, 'cup'], ['Avocado', 1, 'pc']],
    [['Cilantro', 0.25, 'cup'], ['Sour Cream', 2, 'tbsp']],
    [
      'Simmer tangy salsa verde in a wide skillet 4 minutes until aromatic.',
      'Fold in crisp tortilla chips gently until glazed yet still slightly crunchy.',
      'Fry 4 eggs sunny-side up in another pan.',
      'Plate warm chilaquiles topped with fried eggs, crumbled cheese, avocado, and cilantro.',
    ]
  ),
  makeRecipe(
    'rec-427', 'Mexican Stuffed Poblanos',
    'Roasted mild green poblano peppers overflowing with spiced black beans, corn, tomato rice, and cheddar.',
    'Mexican', 'vegetarian', 20, 30, 'Medium', 4, '',
    [['Poblano Peppers', 4, 'large'], ['Cooked Rice', 1.5, 'cups'], ['Black Beans', 1, 'cup'], ['Corn', 0.75, 'cup'], ['Cheddar', 0.75, 'cup']],
    [['Cumin Powder', 1, 'tsp'], ['Salsa', 0.5, 'cup'], ['Cilantro', 2, 'tbsp']],
    [
      'Halve poblano peppers lengthwise, discard seeds, and roast 10 minutes until slightly tender.',
      'Mix rice, black beans, corn, salsa, cumin, and half the cheddar.',
      'Heap filling generously into each pepper half and blanket with remaining cheese.',
      'Bake at 195°C (385°F) 20 minutes until golden and bubbling.',
    ]
  ),
  makeRecipe(
    'rec-428', 'Chipotle Sweet Potato Tacos',
    'Smoky caramelized sweet potato cubes tucked into warm tortillas with black beans, lime, and avocado.',
    'Mexican', 'vegan', 12, 25, 'Easy', 4, '',
    [['Sweet Potato', 2, 'large'], ['Black Beans', 1, 'cup'], ['Corn Tortilla', 8, 'pcs'], ['Avocado', 1, 'pc'], ['Smoked Paprika', 1.5, 'tsp']],
    [['Lime Juice', 2, 'tbsp'], ['Cilantro', 0.25, 'cup'], ['Olive Oil', 2, 'tbsp']],
    [
      'Toss diced sweet potatoes with olive oil, smoked paprika, cumin, and salt; roast 25 minutes at 210°C (410°F).',
      'Warm black beans and toast corn tortillas cleanly.',
      'Fill each tortilla with crisp sweet potatoes, black beans, sliced avocado, cilantro, and lime.',
    ]
  ),
  makeRecipe(
    'rec-429', 'Mexican Caldo de Res',
    'Comforting homestyle beef and large-cut vegetable soup brightened warmly with fresh lime and cilantro.',
    'Mexican', 'non-vegetarian', 20, 80, 'Medium', 6, '',
    [['Beef', 750, 'g'], ['Potato', 2, 'large'], ['Carrot', 2, 'large'], ['Corn', 2, 'cobs'], ['Cabbage', 2, 'cups']],
    [['Tomato', 2, 'medium'], ['Cilantro', 0.33, 'cup'], ['Lime', 2, 'pcs']],
    [
      'Simmer cubed beef shank or chuck with onion and garlic 55 minutes until tender.',
      'Add chopped tomato, carrot, potato, and halved corn cobs; cook 18 minutes.',
      'Fold in chunky cabbage wedges 8 minutes until sweet and tender.',
      'Serve steaming with fresh lime wedges and cilantro.',
    ]
  ),
  makeRecipe(
    'rec-430', 'Jamaican Jerk Chicken',
    'Vibrant fiery spiced roasted chicken fragrant with allspice, thyme, lime, garlic, and ginger.',
    'Caribbean', 'non-vegetarian', 20, 35, 'Medium', 4, '',
    [['Chicken Thigh', 800, 'g'], ['Allspice', 1.5, 'tsp'], ['Thyme', 1.5, 'tsp'], ['Lime Juice', 3, 'tbsp'], ['Garlic', 4, 'cloves']],
    [['Ginger', 1, 'tbsp'], ['Brown Sugar', 1.5, 'tbsp'], ['Soy Sauce', 2, 'tbsp'], ['Cayenne Pepper', 0.5, 'tsp']],
    [
      'Blend allspice, thyme, garlic, ginger, lime juice, soy sauce, brown sugar, cayenne, and oil into a dark paste.',
      'Rub thickly over chicken thighs and chill at least 1 hour.',
      'Roast or grill at 205°C (400°F) 30 to 35 minutes until deeply charred outside and juicy inside.',
      'Rest 5 minutes before serving.',
    ]
  ),
  makeRecipe(
    'rec-431', 'Caribbean Rice and Peas',
    'Fragrant coconut-infused rice simmered gently with tender kidney beans, thyme sprigs, and scallion.',
    'Caribbean', 'vegan', 10, 28, 'Easy', 4, '',
    [['Long-Grain Rice', 1.5, 'cups'], ['Kidney Beans', 1.5, 'cups'], ['Coconut Milk', 1, 'cup'], ['Thyme', 2, 'sprigs'], ['Scallions', 3, 'stalks']],
    [['Garlic', 2, 'cloves'], ['Allspice', 0.25, 'tsp'], ['Salt', 1, 'tsp']],
    [
      'Combine rinsed rice, kidney beans, coconut milk, 1.5 cups water, thyme, garlic, allspice, and whole bruised scallions.',
      'Bring to a boil, lower heat completely, and cover tightly 18 minutes.',
      'Rest covered 8 minutes off heat, remove thyme sprigs, and fluff gently.',
    ]
  ),
  makeRecipe(
    'rec-432', 'Sweet Fried Plantains',
    'Deeply golden caramelized ripe plantain slices with crisp edges and buttery soft centers.',
    'Caribbean', 'vegan', 8, 10, 'Easy', 4, '',
    [['Plantains', 3, 'ripe'], ['Oil', 3, 'tbsp'], ['Salt', 0.25, 'tsp']],
    [['Lime', 0.5, 'pc']],
    [
      'Peel black-speckled sweet plantains and slice diagonally half an inch thick.',
      'Pan-fry in shimmering hot oil 2 to 3 minutes per side until deeply mahogany caramelized.',
      'Drain briefly on paper towels and finish with a whisper of salt.',
    ]
  ),
  makeRecipe(
    'rec-433', 'Cuban Ropa Vieja',
    'Tender shredded slow-braised beef soaked warmly in colorful bell pepper, olive, and tomato sauce.',
    'Caribbean', 'non-vegetarian', 20, 95, 'Hard', 6, '',
    [['Beef', 800, 'g'], ['Bell Pepper', 2, 'large'], ['Tomato Sauce', 1.5, 'cups'], ['Olives', 0.5, 'cup'], ['Cumin Powder', 1, 'tsp']],
    [['Onion', 1, 'large'], ['Garlic', 4, 'cloves'], ['Oregano', 1, 'tsp']],
    [
      'Simmer flank steak or chuck roast until easily shredded; shred cleanly into long strands.',
      'Saute sliced bell peppers, onion, and garlic until sweet and soft.',
      'Add tomato sauce, olives, cumin, oregano, and shredded beef.',
      'Simmer gently 20 minutes until rich and velvety; serve with white rice.',
    ]
  ),
  makeRecipe(
    'rec-434', 'Cuban Black Bean Soup',
    'Thick smoky savory black bean soup perfumed with cumin, oregano, bay leaf, and bright lime.',
    'Caribbean', 'vegan', 12, 35, 'Easy', 4, '',
    [['Black Beans', 3, 'cups'], ['Bell Pepper', 1, 'medium'], ['Onion', 1, 'large'], ['Cumin Powder', 1.5, 'tsp'], ['Vegetable Broth', 3, 'cups']],
    [['Oregano', 1, 'tsp'], ['Garlic', 3, 'cloves'], ['Lime Juice', 1.5, 'tbsp']],
    [
      'Saute diced onion, green bell pepper, and garlic in olive oil 6 minutes.',
      'Add cumin, oregano, drained black beans, and broth; simmer 20 minutes.',
      'Puree half the soup until thick and velvety, keeping plenty of whole beans intact.',
      'Finish with fresh lime juice and serve hot.',
    ]
  ),
  makeRecipe(
    'rec-435', 'Colombian Cheese Arepas',
    'Crisp golden pan-toasted white cornmeal cakes stuffed warmly with melty shredded mozzarella.',
    'International', 'vegetarian', 12, 14, 'Easy', 4, '',
    [['Masa Harina', 1.5, 'cups'], ['Warm Water', 1.75, 'cups'], ['Mozzarella', 1, 'cup'], ['Butter', 1.5, 'tbsp']],
    [['Salt', 0.75, 'tsp']],
    [
      'Mix masa harina, salt, melted butter, and warm water into a soft pliable dough; rest 5 minutes.',
      'Fold in half the grated mozzarella and shape 6 thick flat discs.',
      'Split and tuck extra cheese inside if desired, then griddle in light butter 5 minutes per side until blistered golden.',
      'Serve warm while melty inside.',
    ]
  ),
  makeRecipe(
    'rec-436', 'Peruvian Classic Fish Ceviche',
    'Vibrant icy raw firm white fish cured instantaneously in fresh lime, red onion, cilantro, and chili.',
    'Peruvian', 'non-vegetarian', 20, 0, 'Medium', 4, '',
    [['Fish', 500, 'g'], ['Lime Juice', 0.75, 'cup'], ['Red Onion', 0.5, 'medium'], ['Cilantro', 0.33, 'cup'], ['Sweet Potato', 1, 'medium']],
    [['Corn', 0.5, 'cup'], ['Salt', 1, 'tsp']],
    [
      'Boil sliced sweet potato until tender and cool separately.',
      'Cut ultra-fresh white fish into neat cubes and toss gently with salt and cold lime juice.',
      'Chill 12 to 15 minutes until fish turns opaque along the edges.',
      'Fold in paper-thin red onion and cilantro; serve chilled beside sweet potato and corn.',
    ]
  ),
  makeRecipe(
    'rec-437', 'Peruvian Lomo Saltado',
    'High-heat stir-fry marrying seared beef strips, juicy tomatoes, red onion, soy sauce, and crisp fries.',
    'Peruvian', 'non-vegetarian', 15, 18, 'Medium', 4, '',
    [['Beef', 500, 'g'], ['Potato', 3, 'large'], ['Tomato', 2, 'medium'], ['Red Onion', 1, 'medium'], ['Soy Sauce', 2.5, 'tbsp']],
    [['White Vinegar', 1.5, 'tbsp'], ['Garlic', 3, 'cloves'], ['Cilantro', 0.25, 'cup']],
    [
      'Roast or fry cut potato batons until crisp golden and keep warm.',
      'Sear seasoned beef strips fiercely over high heat 2 minutes; transfer briefly.',
      'Toss thick wedges of red onion, tomato, and garlic 2 minutes with soy sauce and vinegar.',
      'Return beef and crispy fries immediately; toss briefly with fresh cilantro and serve.',
    ]
  ),
  makeRecipe(
    'rec-438', 'Argentine Chimichurri Steak',
    'Juicy seared steak drizzled boldly with vibrant crushed raw parsley, garlic, oregano, and vinegar sauce.',
    'Argentine', 'non-vegetarian', 15, 12, 'Easy', 4, '',
    [['Beef', 650, 'g'], ['Parsley', 1, 'cup'], ['Garlic', 4, 'cloves'], ['Olive Oil', 0.33, 'cup'], ['Red Wine Vinegar', 2, 'tbsp']],
    [['Oregano', 1, 'tsp'], ['Red Pepper Flakes', 0.5, 'tsp']],
    [
      'Finely chop parsley and garlic; stir together with oregano, chili flakes, vinegar, olive oil, and salt.',
      'Sear seasoned steak cleanly in a smoking hot cast-iron pan 3 to 4 minutes per side for medium-rare.',
      'Rest steak 8 minutes, slice against the grain, and spoon bright chimichurri richly over top.',
    ]
  ),
  makeRecipe(
    'rec-439', 'Argentine Spinach Empanadas',
    'Flaky baked half-moon pastry pockets packed cleanly with garlicky spinach, ricotta, and nutmeg.',
    'Argentine', 'egg-based', 25, 25, 'Medium', 6, '',
    [['Pie Crust', 2, 'pcs'], ['Spinach', 300, 'g'], ['Ricotta', 0.75, 'cup'], ['Egg', 1, 'pc'], ['Parmesan', 0.33, 'cup']],
    [['Onion', 0.5, 'medium'], ['Nutmeg', 1, 'pinch']],
    [
      'Saute minced onion and spinach until wilted, squeeze dry, and cool completely.',
      'Fold in ricotta, parmesan, nutmeg, salt, and pepper.',
      'Stamp dough circles, fill centers, fold cleanly into half-moons, and crimp edges.',
      'Brush lightly with beaten egg and bake at 200°C (400°F) 22 minutes until golden.',
    ]
  ),
  makeRecipe(
    'rec-440', 'Brazilian Pao de Queijo',
    'Naturally gluten-free crisp-outside chewy-inside baked cheese puffs made from tapioca flour.',
    'Brazilian', 'egg-based', 12, 22, 'Easy', 8, '',
    [['Tapioca Flour', 1.5, 'cups'], ['Milk', 0.5, 'cup'], ['Oil', 0.25, 'cup'], ['Egg', 1, 'pc'], ['Parmesan', 0.75, 'cup']],
    [['Salt', 0.5, 'tsp']],
    [
      'Heat milk, oil, and salt just until simmering; pour over tapioca flour and stir smooth.',
      'Cool 3 minutes before beating in egg and finely grated parmesan until sticky.',
      'Scoop small rounds onto a lined baking tray.',
      'Bake at 195°C (385°F) 20 to 22 minutes until puffed, hollow, and golden.',
    ]
  ),
  makeRecipe(
    'rec-441', 'Moroccan Chickpea Tagine',
    'Aromatic sweet-spiced stew of tender chickpeas, squash, dried apricots, cinnamon, and toasted almonds.',
    'Moroccan', 'vegan', 15, 35, 'Easy', 4, '',
    [['Chickpeas', 2, 'cups'], ['Butternut Squash', 3, 'cups'], ['Tomato', 2, 'medium'], ['Dried Apricots', 0.33, 'cup'], ['Cinnamon', 0.5, 'tsp']],
    [['Cumin Powder', 1, 'tsp'], ['Ginger', 1, 'tsp'], ['Vegetable Broth', 2, 'cups'], ['Almonds', 0.25, 'cup']],
    [
      'Saute onion, ginger, cumin, and cinnamon in olive oil 5 minutes.',
      'Add cubed squash, crushed tomatoes, rinsed chickpeas, chopped apricots, and vegetable broth.',
      'Simmer covered 25 minutes until squash turns silky tender.',
      'Serve warm scattered with toasted slivered almonds.',
    ]
  ),
  makeRecipe(
    'rec-442', 'Moroccan Lemon Olive Chicken Tagine',
    'Savory golden braised chicken steeped gently with bright lemon, green olives, saffron, and cilantro.',
    'Moroccan', 'non-vegetarian', 15, 45, 'Medium', 4, '',
    [['Chicken Thigh', 750, 'g'], ['Olives', 0.5, 'cup'], ['Lemon', 1, 'pc'], ['Ginger', 1, 'tsp'], ['Turmeric', 0.5, 'tsp']],
    [['Onion', 1, 'large'], ['Garlic', 3, 'cloves'], ['Cilantro', 0.25, 'cup'], ['Chicken Broth', 1.5, 'cups']],
    [
      'Brown seasoned chicken thighs lightly with onion, garlic, ginger, and turmeric.',
      'Pour in chicken broth, tuck thin lemon wedges and green olives around the chicken.',
      'Cover tightly and braise slowly 35 minutes until deeply aromatic and tender.',
      'Garnish richly with fresh chopped cilantro.',
    ]
  ),
  makeRecipe(
    'rec-443', 'Moroccan Vegetable Couscous',
    'Fluffy steamed semolina couscous heaped with spiced roasted carrots, zucchini, chickpeas, and raisins.',
    'Moroccan', 'vegan', 15, 25, 'Easy', 4, '',
    [['Couscous', 1.5, 'cups'], ['Carrot', 2, 'medium'], ['Zucchini', 1, 'medium'], ['Chickpeas', 1, 'cup'], ['Raisins', 0.25, 'cup']],
    [['Cumin Powder', 1, 'tsp'], ['Cinnamon', 0.25, 'tsp'], ['Olive Oil', 2, 'tbsp']],
    [
      'Toss cubed carrots, zucchini, cumin, cinnamon, and olive oil; roast at 210°C (410°F) 22 minutes.',
      'Steep dry couscous in equal volume hot salted broth covered 5 minutes, then fluff with a fork.',
      'Fold warm roasted vegetables, chickpeas, and plump raisins gently into the couscous.',
    ]
  ),
  makeRecipe(
    'rec-444', 'Moroccan Harira Lentil Soup',
    'Soul-warming spiced tomato broth thick with brown lentils, chickpeas, cilantro, and bright lemon.',
    'Moroccan', 'vegan', 15, 40, 'Easy', 6, '',
    [['Brown Lentils', 0.75, 'cup'], ['Chickpeas', 1.5, 'cups'], ['Tomato', 3, 'medium'], ['Celery', 2, 'stalks'], ['Cilantro', 0.33, 'cup']],
    [['Ginger', 1, 'tsp'], ['Cinnamon', 0.25, 'tsp'], ['Turmeric', 0.5, 'tsp'], ['Lemon Juice', 2, 'tbsp']],
    [
      'Saute chopped onion, celery, ginger, turmeric, and cinnamon 5 minutes.',
      'Add pureed tomatoes, rinsed lentils, chickpeas, and 5 cups vegetable broth.',
      'Simmer gently 32 minutes until lentils soften rich and hearty.',
      'Stir in fresh cilantro and bright lemon juice just before ladling.',
    ]
  ),
  makeRecipe(
    'rec-445', 'Egyptian Ful Medames',
    'Comforting creamy smashed fava bean breakfast drizzled generously with olive oil, cumin, and lemon.',
    'Egyptian', 'vegan', 10, 12, 'Easy', 4, '',
    [['Fava Beans', 2.5, 'cups'], ['Lemon Juice', 3, 'tbsp'], ['Garlic', 2, 'cloves'], ['Cumin Powder', 1, 'tsp'], ['Olive Oil', 3, 'tbsp']],
    [['Parsley', 2, 'tbsp'], ['Tomato', 1, 'small']],
    [
      'Warm rinsed fava beans gently with a splash of water and mash coarsely with a fork.',
      'Stir in minced garlic, cumin, salt, and bright lemon juice.',
      'Spoon shallowly onto a plate, drizzle generously with olive oil, and top with diced tomato and parsley.',
    ]
  ),
  makeRecipe(
    'rec-446', 'Egyptian Koshari',
    'Hearty beloved street-food bowl layering rice, lentils, tiny pasta, chickpeas, spiced tomato sauce, and crisp onions.',
    'Egyptian', 'vegan', 25, 35, 'Medium', 6, '',
    [['Brown Lentils', 1, 'cup'], ['Rice', 1, 'cup'], ['Macaroni', 1, 'cup'], ['Chickpeas', 1, 'cup'], ['Tomato Sauce', 2, 'cups']],
    [['Onion', 2, 'large'], ['Cumin Powder', 1, 'tsp'], ['White Vinegar', 2, 'tbsp'], ['Garlic', 3, 'cloves']],
    [
      'Simmer rice, lentils, and pasta separately until each is tender; drain well.',
      'Slow-fry thinly sliced onions until deeply dark crispy; reserve for crunch.',
      'Simmer tomato sauce with garlic, cumin, and vinegar 12 minutes.',
      'Layer rice, lentils, macaroni, and chickpeas, ladle tomato sauce hot, and crown generously with crisp onions.',
    ]
  ),
  makeRecipe(
    'rec-447', 'Lebanese Labneh Dip with Zaatar',
    'Thick tangy strained yogurt swirled cleanly with fruity olive oil, zaatar spice, and warm pita.',
    'Lebanese', 'vegetarian', 8, 0, 'Easy', 4, '',
    [['Greek Yogurt', 2, 'cups'], ['Olive Oil', 2, 'tbsp'], ['Zaatar', 1.5, 'tsp'], ['Salt', 0.5, 'tsp']],
    [['Mint', 4, 'leaves'], ['Cucumber', 0.5, 'medium']],
    [
      'Season thick Greek yogurt with salt and strain lined in cheesecloth overnight if extra firm.',
      'Swirl thickly onto a chilled shallow plate creating soft ridges.',
      'Pour fruity olive oil into the swirls, dust cleanly with zaatar, and garnish with fresh mint.',
    ]
  ),
  makeRecipe(
    'rec-448', 'Lebanese Zaatar Manakish',
    'Soft blistered flatbread baked fragrant under a generous slick of wild thyme zaatar and olive oil.',
    'Lebanese', 'vegan', 20, 14, 'Medium', 4, '',
    [['All-Purpose Flour', 2, 'cups'], ['Active Dry Yeast', 1.5, 'tsp'], ['Zaatar', 3, 'tbsp'], ['Olive Oil', 0.33, 'cup']],
    [['Salt', 0.75, 'tsp']],
    [
      'Knead flour, yeast, salt, 1 tbsp oil, and warm water into soft dough; rise 45 minutes.',
      'Mix zaatar thoroughly with remaining olive oil into a pourable fragrant paste.',
      'Press dough into 4 thin flat rounds and spread zaatar oil thickly across each center.',
      'Bake on a hot tray at 230°C (450°F) 10 to 12 minutes until puffed and crisp-edged.',
    ]
  ),
  makeRecipe(
    'rec-449', 'Lebanese Baked Kibbeh',
    'Savory spiced bulgur-lamb bake layered inside with caramelized onions, pine nuts, and warm allspice.',
    'Lebanese', 'non-vegetarian', 30, 35, 'Hard', 6, '',
    [['Ground Lamb', 550, 'g'], ['Bulgur Wheat', 1, 'cup'], ['Onion', 2, 'large'], ['Allspice', 1.5, 'tsp'], ['Pine Nuts', 0.33, 'cup']],
    [['Cinnamon', 0.5, 'tsp'], ['Olive Oil', 3, 'tbsp']],
    [
      'Soak fine bulgur 15 minutes and squeeze dry; pulse with half the raw lamb, one grated onion, and half the spices.',
      'Cook remaining lamb with chopped onion, pine nuts, allspice, and cinnamon into savory filling.',
      'Press half the bulgur-lamb shell into an oiled tray, spread filling, and seal cleanly with remaining shell.',
      'Score diamonds, drizzle olive oil, and bake at 195°C (385°F) 35 minutes until golden.',
    ]
  ),
  makeRecipe(
    'rec-450', 'Middle Eastern Herb Halloumi Skewers',
    'Squeaky golden seared grilling cheese stacked with sweet zucchini, red onion, and cherry tomatoes.',
    'Middle Eastern', 'vegetarian', 12, 12, 'Easy', 4, '',
    [['Halloumi', 250, 'g'], ['Zucchini', 1, 'medium'], ['Cherry Tomatoes', 1, 'cup'], ['Red Onion', 1, 'small'], ['Olive Oil', 2, 'tbsp']],
    [['Lemon Juice', 1, 'tbsp'], ['Oregano', 0.5, 'tsp']],
    [
      'Cube firm halloumi, slice zucchini thick, and toss gently with olive oil and oregano.',
      'Thread cheese, zucchini, onion wedges, and cherry tomatoes onto soaked skewers.',
      'Grill or sear 8 to 10 minutes turning until deeply golden charred.',
      'Splash bright fresh lemon juice immediately before serving.',
    ]
  ),
  makeRecipe(
    'rec-451', 'Turkish Lentil Kofte',
    'Vibrant spiced red lentil and fine bulgur lettuce-wrap bites bright with tomato paste and herbs.',
    'Turkish', 'vegan', 20, 20, 'Medium', 6, '',
    [['Red Lentils', 1, 'cup'], ['Bulgur Wheat', 0.75, 'cup'], ['Tomato Paste', 2, 'tbsp'], ['Scallions', 4, 'stalks'], ['Parsley', 0.5, 'cup']],
    [['Cumin Powder', 1, 'tsp'], ['Lemon Juice', 2, 'tbsp'], ['Olive Oil', 2, 'tbsp']],
    [
      'Simmer rinsed red lentils in 2.5 cups water until very soft and creamy.',
      'Remove from heat, stir in fine bulgur, cover 15 minutes until plumped.',
      'Knead in sauteed onion, tomato paste, olive oil, cumin, lemon juice, scallions, and parsley.',
      'Shape neat finger ovals and serve chilled inside crisp lettuce cups.',
    ]
  ),
  makeRecipe(
    'rec-452', 'Turkish Baked Eggplant Imam Bayildi',
    'Tender whole halved eggplants stuffed generously with sweet jammy onion, garlic, tomato, and parsley.',
    'Turkish', 'vegan', 20, 45, 'Medium', 4, '',
    [['Eggplant', 2, 'large'], ['Onion', 2, 'large'], ['Tomato', 3, 'medium'], ['Garlic', 5, 'cloves'], ['Olive Oil', 0.25, 'cup']],
    [['Parsley', 0.33, 'cup'], ['Cinnamon', 1, 'pinch']],
    [
      'Halve eggplants lengthwise, score flesh, brush with oil, and roast 18 minutes until softened.',
      'Slowly soften sliced onions, garlic, diced tomato, parsley, and pinch of cinnamon in olive oil.',
      'Scoop center gently to make pockets, heap richly with aromatic tomato-onion filling.',
      'Bake at 190°C (375°F) 30 minutes until meltingly tender; serve warm or room temp.',
    ]
  ),
  makeRecipe(
    'rec-453', 'Turkish Red Lentil Mint Soup',
    'Silky golden-orange mercimek corbasi brightened with crispy sizzling butter, mint, and paprika oil.',
    'Turkish', 'vegetarian', 10, 28, 'Easy', 4, '',
    [['Red Lentils', 1, 'cup'], ['Potato', 1, 'small'], ['Carrot', 1, 'medium'], ['Butter', 2, 'tbsp'], ['Dried Mint', 1, 'tsp']],
    [['Paprika', 1, 'tsp'], ['Lemon', 1, 'pc'], ['Vegetable Broth', 4, 'cups']],
    [
      'Simmer rinsed red lentils, cubed potato, carrot, and broth 22 minutes until soft.',
      'Blend completely silky smooth.',
      'Sizzle butter gently with paprika and dried mint 30 seconds until deeply fragrant.',
      'Drizzle vibrant mint butter across hot bowls and serve with lemon wedges.',
    ]
  ),
  makeRecipe(
    'rec-454', 'Ethiopian Red Lentil Stew',
    'Deeply fragrant fiery-warm Misir Wat simmered richly with sweet onions, garlic, ginger, and berbere spice.',
    'Ethiopian', 'vegan', 12, 32, 'Easy', 4, '',
    [['Red Lentils', 1, 'cup'], ['Onion', 2, 'large'], ['Berbere Spice', 2, 'tbsp'], ['Garlic', 4, 'cloves'], ['Ginger', 1, 'tbsp']],
    [['Tomato Paste', 1.5, 'tbsp'], ['Oil', 3, 'tbsp']],
    [
      'Cook finely diced onions slowly until sweet and golden brown.',
      'Add garlic, ginger, tomato paste, and berbere spice; cook 3 minutes until rich red.',
      'Stir in rinsed red lentils and 3 cups water.',
      'Simmer gently 22 minutes until creamy thick and aromatic.',
    ]
  ),
  makeRecipe(
    'rec-455', 'Ethiopian Spiced Collard Greens',
    'Tender savory Gomen collard greens braised gently with caramelized onion, garlic, ginger, and cardamom.',
    'Ethiopian', 'vegan', 12, 22, 'Easy', 4, '',
    [['Collard Greens', 1, 'bunch'], ['Onion', 1, 'large'], ['Garlic', 4, 'cloves'], ['Ginger', 1, 'tbsp'], ['Olive Oil', 2, 'tbsp']],
    [['Cardamom', 0.25, 'tsp'], ['Green Chili', 1, 'pc']],
    [
      'Strip tough stems and shred collard greens cleanly.',
      'Saute sliced onion, garlic, ginger, and green chili softly in olive oil.',
      'Fold in greens with a splash of water, salt, and pinch of cardamom.',
      'Cover and braise gently 15 minutes until deeply tender.',
    ]
  ),
  makeRecipe(
    'rec-456', 'Ethiopian Spiced Yellow Split Peas',
    'Comforting creamy mild Kik Alicha simmered golden with turmeric, ginger, garlic, and sweet onion.',
    'Ethiopian', 'vegan', 10, 45, 'Easy', 4, '',
    [['Yellow Split Peas', 1, 'cup'], ['Onion', 1, 'large'], ['Turmeric', 0.75, 'tsp'], ['Ginger', 1, 'tbsp'], ['Garlic', 3, 'cloves']],
    [['Olive Oil', 2, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Soften finely diced onion, garlic, and ginger slowly in olive oil.',
      'Stir in turmeric and rinsed yellow split peas with 3.5 cups water.',
      'Simmer gently 40 minutes, stirring occasionally, until creamy tender and thick.',
      'Season cleanly with salt and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-457', 'Nigerian Jollof Rice',
    'Iconic celebratory smoky West African rice simmered deeply in blended red bell pepper, tomato, and thyme.',
    'Nigerian', 'vegan', 20, 40, 'Medium', 6, '',
    [['Long-Grain Rice', 2, 'cups'], ['Tomato', 3, 'large'], ['Bell Pepper', 2, 'red'], ['Tomato Paste', 2, 'tbsp'], ['Thyme', 1, 'tsp']],
    [['Bay Leaf', 2, 'pcs'], ['Curry Powder', 1, 'tsp'], ['Onion', 1, 'large'], ['Oil', 3, 'tbsp']],
    [
      'Blend ripe tomatoes, red bell peppers, and half an onion until smooth.',
      'Saute remaining sliced onion, tomato paste, thyme, curry powder, and bay leaf in oil; add blended puree and reduce 12 minutes.',
      'Fold in rinsed parboiled rice and vegetable broth; cover tightly with foil and lid.',
      'Steam gently on low heat 25 minutes until smoky, fluffy, and deeply crimson.',
    ]
  ),
  makeRecipe(
    'rec-458', 'Nigerian Peanut Stew',
    'Rich velvety warming groundnut stew marrying creamy roasted peanut butter, sweet potato, greens, and tomato.',
    'Nigerian', 'vegan', 15, 30, 'Easy', 4, '',
    [['Peanut Butter', 0.5, 'cup'], ['Sweet Potato', 2, 'medium'], ['Tomato', 3, 'medium'], ['Spinach', 3, 'cups'], ['Vegetable Broth', 3, 'cups']],
    [['Ginger', 1, 'tbsp'], ['Garlic', 3, 'cloves'], ['Red Pepper Flakes', 0.5, 'tsp']],
    [
      'Saute onion, garlic, ginger, and chili flakes until fragrant.',
      'Blend or whisk tomato puree, peanut butter, and broth into a smooth pot base.',
      'Simmer cubed sweet potatoes 18 minutes until fork-tender and velvety.',
      'Fold in fresh spinach 2 minutes right before serving over rice.',
    ]
  ),
  makeRecipe(
    'rec-459', 'Pomegranate Walnut Chicken Stew',
    'Rich Persian-inspired sweet-tangy braised chicken coated deeply in toasted walnut and pomegranate sauce.',
    'Middle Eastern', 'non-vegetarian', 15, 50, 'Hard', 4, '',
    [['Chicken Thigh', 700, 'g'], ['Walnuts', 1.25, 'cups'], ['Pomegranate Molasses', 0.25, 'cup'], ['Onion', 1, 'large'], ['Turmeric', 0.5, 'tsp']],
    [['Sugar', 1, 'tbsp'], ['Salt', 1, 'tsp']],
    [
      'Pulse toasted walnuts finely into a coarse meal.',
      'Saute onion with turmeric, brown chicken pieces lightly, and stir in ground walnuts and 2 cups water.',
      'Simmer gently 30 minutes until rich and oily sheen appears.',
      'Stir in pomegranate molasses and sugar; cook 15 more minutes until dark glossy sweet-tart.',
    ]
  ),
  makeRecipe(
    'rec-460', 'Spiced Roasted Cauliflower Tahini',
    'Deeply charred golden cauliflower florets finished lavishly with lemon-tahini cream and pomegranate.',
    'Middle Eastern', 'vegan', 10, 28, 'Easy', 4, '',
    [['Cauliflower', 1, 'large'], ['Tahini', 0.33, 'cup'], ['Lemon Juice', 2.5, 'tbsp'], ['Cumin Powder', 1, 'tsp'], ['Olive Oil', 2.5, 'tbsp']],
    [['Garlic', 1, 'clove'], ['Parsley', 2, 'tbsp'], ['Pomegranate Seeds', 3, 'tbsp']],
    [
      'Toss cauliflower florets with olive oil, cumin, and salt; roast at 220°C (425°F) 26 minutes until crisp-charred.',
      'Whisk tahini, lemon juice, minced garlic, and cold water until pale and pourable.',
      'Drizzle tahini generously across hot cauliflower and scatter parsley and pomegranate seeds.',
    ]
  ),
  makeRecipe(
    'rec-461', 'Brazilian Moqueca Fish Stew',
    'Sunlit fragrant coconut fish stew gently poached with colorful bell peppers, tomato, cilantro, and lime.',
    'Brazilian', 'non-vegetarian', 15, 22, 'Easy', 4, '',
    [['Fish', 600, 'g'], ['Coconut Milk', 1, 'cup'], ['Bell Pepper', 2, 'medium'], ['Tomato', 2, 'medium'], ['Lime Juice', 2, 'tbsp']],
    [['Garlic', 3, 'cloves'], ['Cilantro', 0.33, 'cup'], ['Smoked Paprika', 1, 'tsp']],
    [
      'Toss firm fish chunks with half the lime juice and salt.',
      'Layer sliced bell peppers, tomato, onion, and garlic softly in olive oil with smoked paprika.',
      'Pour in coconut milk, simmer 6 minutes, then nestle fish pieces cleanly inside.',
      'Cover and poach gently 8 minutes until flaky; scatter abundant fresh cilantro.',
    ]
  ),
  makeRecipe(
    'rec-462', 'Mexican Black Bean Quinoa Skillet',
    'Quick vibrant one-pan meal combining fluffy quinoa, black beans, sweet corn, salsa, and lime.',
    'Mexican', 'vegan', 10, 22, 'Easy', 4, '',
    [['Quinoa', 1, 'cup'], ['Black Beans', 1.5, 'cups'], ['Corn', 1, 'cup'], ['Salsa', 0.75, 'cup'], ['Vegetable Broth', 1.5, 'cups']],
    [['Cumin Powder', 1, 'tsp'], ['Avocado', 1, 'pc'], ['Cilantro', 2, 'tbsp']],
    [
      'Rinse quinoa well and combine inside a wide skillet with vegetable broth, salsa, and cumin.',
      'Bring to a boil, cover tightly, and simmer 15 minutes until tender.',
      'Fold in rinsed black beans and sweet corn for 3 more minutes.',
      'Finish with diced avocado and chopped cilantro.',
    ]
  ),
  makeRecipe(
    'rec-463', 'Honey Lime Chicken Fajita Sheet Pan',
    'Effortless roasted sheet-pan strips of juicy spiced chicken and crisp sweet bell peppers.',
    'Mexican', 'non-vegetarian', 12, 22, 'Easy', 4, '',
    [['Chicken Breast', 600, 'g'], ['Bell Pepper', 3, 'medium'], ['Onion', 1, 'large'], ['Lime Juice', 2, 'tbsp'], ['Smoked Paprika', 1, 'tsp']],
    [['Honey', 1, 'tbsp'], ['Cumin Powder', 1, 'tsp'], ['Olive Oil', 2, 'tbsp']],
    [
      'Toss sliced chicken, bell peppers, and onion cleanly with oil, honey, lime juice, paprika, cumin, and salt.',
      'Spread flat across a large sheet pan.',
      'Roast at 215°C (420°F) 20 minutes until lightly charred around the edges and juicy.',
    ]
  ),
  makeRecipe(
    'rec-464', 'Cajun Dirty Rice',
    'Savory herb-spiced brown-butter rice loaded with seasoned ground beef, celery, pepper, and scallions.',
    'American', 'non-vegetarian', 12, 25, 'Easy', 4, '',
    [['Long-Grain Rice', 1.25, 'cups'], ['Ground Beef', 300, 'g'], ['Bell Pepper', 1, 'medium'], ['Celery', 2, 'stalks'], ['Chicken Broth', 2.25, 'cups']],
    [['Smoked Paprika', 1, 'tsp'], ['Thyme', 0.5, 'tsp'], ['Scallions', 3, 'stalks']],
    [
      'Brown ground beef cleanly with diced bell pepper, celery, and onion.',
      'Stir in smoked paprika, thyme, garlic powder, and rinsed rice.',
      'Pour in chicken broth, cover, and simmer 18 minutes until fluffy and absorbed.',
      'Fold through chopped scallions before serving.',
    ]
  ),
  makeRecipe(
    'rec-465', 'Roasted Sweet Corn Chowder',
    'Velvety golden comforting American chowder blending sweet seared corn, cubed potato, and cream.',
    'American', 'vegetarian', 12, 28, 'Easy', 4, '',
    [['Corn', 3, 'cups'], ['Potato', 2, 'medium'], ['Vegetable Broth', 3, 'cups'], ['Heavy Cream', 0.5, 'cup'], ['Butter', 2, 'tbsp']],
    [['Onion', 1, 'small'], ['Thyme', 0.5, 'tsp'], ['Chives', 2, 'tbsp']],
    [
      'Soften diced onion and thyme in butter, then char sweet corn lightly 3 minutes.',
      'Add cubed potato and vegetable broth; simmer 18 minutes until soft.',
      'Blend one-third of the soup briefly for thick lush body and return to pot.',
      'Stir in heavy cream off heat and garnish with fresh chives.',
    ]
  ),
];
