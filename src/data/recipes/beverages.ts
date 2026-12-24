import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 35 hot and cold beverages, teas, coffees, smoothies, lassis, and mocktails (rec-256 to rec-290)
export const beveragesRecipes: Recipe[] = [
  makeRecipe(
    'rec-256', 'Spiced Masala Chai',
    'Aromatic Indian black tea simmered with milk, crushed cardamom, fresh ginger, cinnamon, and cloves.',
    'Indian', 'vegetarian', 5, 10, 'Easy', 2, '',
    [['Black Tea Leaves', 2, 'tsp'], ['Milk', 1, 'cup'], ['Water', 1, 'cup'], ['Ginger', 1, 'tsp'], ['Cardamom', 3, 'pods']],
    [['Cinnamon Stick', 0.5, 'pc'], ['Cloves', 2, 'pcs'], ['Sugar', 2, 'tsp']],
    [
      'Bring water, crushed cardamom, ginger, cinnamon, and cloves to a gentle boil for 3 minutes.',
      'Add black tea leaves and simmer 2 minutes until deep amber.',
      'Pour in milk and sugar, bring to a frothy rise, and simmer 2 minutes.',
      'Strain into warm mugs and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-257', 'Mango Lassi',
    'Thick chilled Indian yogurt drink blended smoothly with sweet ripe mango and a touch of cardamom.',
    'Indian', 'vegetarian', 5, 0, 'Easy', 2, '',
    [['Mango', 1.5, 'cups'], ['Yogurt', 1, 'cup'], ['Milk', 0.5, 'cup'], ['Sugar', 1, 'tbsp']],
    [['Cardamom', 1, 'pinch'], ['Pistachios', 1, 'tbsp']],
    [
      'Combine diced ripe mango, yogurt, cold milk, sugar, and cardamom in a blender.',
      'Blend until frothy and completely smooth.',
      'Pour into tall chilled glasses and garnish with crushed pistachios.',
    ]
  ),
  makeRecipe(
    'rec-258', 'Iced Matcha Latte',
    'Vibrant earthy Japanese matcha whisked silky over cold milk and crystal ice.',
    'Japanese', 'vegan', 5, 0, 'Easy', 1, '',
    [['Matcha Powder', 1, 'tsp'], ['Oat Milk', 1, 'cup'], ['Water', 3, 'tbsp'], ['Maple Syrup', 1, 'tsp']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Sift matcha powder into a small bowl to eliminate lumps.',
      'Add warm water (not boiling) and whisk briskly until smooth and lightly frothy.',
      'Fill a tall glass with ice, pour in cold oat milk and maple syrup, and float matcha over the top.',
    ]
  ),
  makeRecipe(
    'rec-259', 'Golden Turmeric Milk',
    'Soothing bedtime haldi doodh gently simmered with turmeric, ginger, black pepper, and cinnamon.',
    'Indian', 'vegan', 3, 8, 'Easy', 2, '',
    [['Almond Milk', 2, 'cups'], ['Turmeric', 1, 'tsp'], ['Ginger', 0.5, 'tsp'], ['Black Pepper', 1, 'pinch'], ['Maple Syrup', 1, 'tbsp']],
    [['Cinnamon', 0.25, 'tsp']],
    [
      'Warm almond milk gently in a small saucepan over medium-low heat.',
      'Whisk in turmeric, grated ginger, cinnamon, black pepper, and maple syrup.',
      'Simmer softly 5 minutes without boiling so flavors meld smoothly.',
      'Strain into mugs and serve cozy and warm.',
    ]
  ),
  makeRecipe(
    'rec-260', 'Hibiscus Agua Fresca',
    'Ruby-red floral Mexican iced tea steeped with tart hibiscus petals, lime, and light cane sugar.',
    'Mexican', 'vegan', 5, 10, 'Easy', 4, '',
    [['Dried Hibiscus', 0.5, 'cup'], ['Water', 4, 'cups'], ['Sugar', 0.25, 'cup'], ['Lime Juice', 2, 'tbsp']],
    [['Ice Cubes', 2, 'cups'], ['Mint', 4, 'leaves']],
    [
      'Bring 2 cups water to a boil, remove from heat, and steep dried hibiscus petals 10 minutes.',
      'Strain deeply crimson infusion into a pitcher and dissolve sugar while warm.',
      'Add remaining cold water and fresh lime juice.',
      'Chill well and pour over ice garnished with mint.',
    ]
  ),
  makeRecipe(
    'rec-261', 'Mexican Rice Horchata',
    'Silky chilled cinnamon-vanilla rice drink steeped lightly with toasted almonds.',
    'Mexican', 'vegan', 10, 0, 'Easy', 4, '',
    [['White Rice', 0.5, 'cup'], ['Almonds', 0.25, 'cup'], ['Water', 4, 'cups'], ['Cinnamon Stick', 1, 'pc'], ['Sugar', 0.33, 'cup']],
    [['Vanilla Extract', 1, 'tsp']],
    [
      'Soak rinsed rice, almonds, and broken cinnamon stick in 2 cups warm water at least 4 hours.',
      'Blend thoroughly until finely pulverized.',
      'Strain through a fine mesh cloth into a pitcher, squeezing well.',
      'Stir in remaining cold water, sugar, and vanilla; serve chilled over ice.',
    ]
  ),
  makeRecipe(
    'rec-262', 'Vietnamese Iced Coffee',
    'Bold slow-dripped dark roast coffee swirled generously over sweet condensed milk and ice.',
    'Vietnamese', 'vegetarian', 5, 5, 'Easy', 1, '',
    [['Dark Roast Coffee', 2, 'tbsp'], ['Condensed Milk', 2, 'tbsp'], ['Water', 0.5, 'cup'], ['Ice Cubes', 1, 'cup']],
    [],
    [
      'Spoon sweetened condensed milk into the bottom of a sturdy glass.',
      'Brew strong concentrated coffee using a phin filter or strong drip over hot water.',
      'Stir the hot dark coffee briskly into the condensed milk until caramel-smooth.',
      'Fill the glass generously with ice and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-263', 'Whipped Dalgona Coffee',
    'Cloud-like whipped espresso foam crowned stylishly over icy cold milk.',
    'Korean', 'vegetarian', 5, 0, 'Easy', 1, '',
    [['Instant Coffee', 2, 'tbsp'], ['Sugar', 2, 'tbsp'], ['Water', 2, 'tbsp'], ['Milk', 1, 'cup']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Combine instant coffee, sugar, and hot water in a narrow bowl.',
      'Whip vigorously with a handheld whisk or mixer 3 to 4 minutes until pale glossy peaks hold.',
      'Fill a glass with ice and cold milk.',
      'Spoon the velvety coffee cloud generously on top and serve.',
    ]
  ),
  makeRecipe(
    'rec-264', 'Classic Fresh Lemonade',
    'Bright balanced pitcher lemonade squeezed from fresh lemons with pure simple syrup.',
    'American', 'vegan', 10, 5, 'Easy', 4, '',
    [['Lemon Juice', 1, 'cup'], ['Sugar', 0.5, 'cup'], ['Water', 4, 'cups']],
    [['Ice Cubes', 2, 'cups'], ['Mint', 6, 'leaves']],
    [
      'Simmer sugar and 1 cup water briefly until dissolved; cool completely.',
      'Stir fresh-squeezed lemon juice and remaining cold water into the syrup.',
      'Chill thoroughly and serve poured over ice with fresh mint.',
    ]
  ),
  makeRecipe(
    'rec-265', 'Fresh Mint Lime Mojito Mocktail',
    'Sparkling zero-proof refresher muddled with crushed mint leaves, zesty lime, and soda water.',
    'Caribbean', 'vegan', 5, 0, 'Easy', 2, '',
    [['Lime Juice', 3, 'tbsp'], ['Mint', 16, 'leaves'], ['Sparkling Water', 1.5, 'cups'], ['Sugar', 1.5, 'tbsp']],
    [['Ice Cubes', 1.5, 'cups']],
    [
      'Gently muddle fresh mint leaves, lime juice, and sugar in two glasses to release oils.',
      'Pack glasses tightly with crushed ice.',
      'Top slowly with chilled sparkling water and stir once gently.',
      'Garnish with a lime wheel and mint sprig.',
    ]
  ),
  makeRecipe(
    'rec-266', 'Fresh Ginger Lemon Tea',
    'Bright soothing herbal infusion steeped with sliced fresh ginger root, lemon, and honey.',
    'International', 'vegetarian', 5, 8, 'Easy', 2, '',
    [['Ginger', 2, 'tbsp'], ['Water', 2, 'cups'], ['Lemon Juice', 2, 'tbsp'], ['Honey', 1.5, 'tbsp']],
    [],
    [
      'Simmer thinly sliced fresh ginger in water 8 minutes until deeply aromatic.',
      'Strain into two warm mugs.',
      'Stir in fresh lemon juice and honey to taste; sip hot.',
    ]
  ),
  makeRecipe(
    'rec-267', 'Berry Banana Smoothie',
    'Creamy vibrant morning blend of ripe banana, juicy mixed berries, and cold oat milk.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Mixed Berries', 1.5, 'cups'], ['Banana', 1, 'large'], ['Oat Milk', 1.25, 'cups']],
    [['Chia Seeds', 1, 'tsp'], ['Maple Syrup', 1, 'tsp']],
    [
      'Place berries, sliced banana, oat milk, and optional chia seeds in a blender.',
      'Blend on high 45 seconds until silky and frothy.',
      'Pour straight into chilled glasses and serve.',
    ]
  ),
  makeRecipe(
    'rec-268', 'Rich Stovetop Hot Chocolate',
    'Velvety cozy European-style cocoa melted from real dark chocolate, milk, and vanilla.',
    'French', 'vegetarian', 5, 8, 'Easy', 2, '',
    [['Milk', 2, 'cups'], ['Dark Chocolate', 85, 'g'], ['Sugar', 1, 'tbsp'], ['Vanilla Extract', 0.5, 'tsp']],
    [['Cocoa Powder', 1, 'tbsp'], ['Salt', 1, 'pinch']],
    [
      'Warm milk in a small saucepan with cocoa powder, sugar, and a pinch of salt until steaming.',
      'Take off heat and whisk in finely chopped dark chocolate until completely melted and glossy.',
      'Stir in vanilla extract and pour hot into warmed mugs.',
    ]
  ),
  makeRecipe(
    'rec-269', 'Warm Spiced Apple Cider',
    'Fragrant autumn apple juice gently mulled with cinnamon sticks, orange peel, and whole cloves.',
    'American', 'vegan', 5, 20, 'Easy', 4, '',
    [['Apple Cider', 4, 'cups'], ['Cinnamon Stick', 2, 'pcs'], ['Cloves', 4, 'pcs'], ['Orange', 0.5, 'pc']],
    [['Star Anise', 1, 'pc']],
    [
      'Pour apple cider into a saucepan with sliced orange, cinnamon sticks, cloves, and star anise.',
      'Simmer gently on low heat 20 minutes without boiling.',
      'Strain into sturdy mugs and serve piping hot.',
    ]
  ),
  makeRecipe(
    'rec-270', 'Rose Cardamom Lassi',
    'Cooling fragrant Indian yogurt drink delicately perfumed with rosewater, cardamom, and pistachios.',
    'Indian', 'vegetarian', 5, 0, 'Easy', 2, '',
    [['Yogurt', 1.25, 'cups'], ['Milk', 0.5, 'cup'], ['Rosewater', 1, 'tsp'], ['Sugar', 1.5, 'tbsp']],
    [['Cardamom', 1, 'pinch'], ['Pistachios', 1, 'tbsp']],
    [
      'Blend cold yogurt, milk, rosewater, sugar, and cardamom until frothy.',
      'Pour into tall chilled glasses.',
      'Scatter finely crushed pistachios across the top before serving.',
    ]
  ),
  makeRecipe(
    'rec-271', 'Sweet Salted Mint Chaas',
    'Refreshing thin Indian spiced buttermilk cooled with roasted cumin, fresh mint, and ginger.',
    'Indian', 'vegetarian', 5, 0, 'Easy', 2, '',
    [['Yogurt', 0.75, 'cup'], ['Water', 1.5, 'cups'], ['Mint', 8, 'leaves'], ['Roasted Cumin', 0.5, 'tsp']],
    [['Ginger', 0.25, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Blend yogurt, cold water, mint leaves, grated ginger, roasted cumin, and salt until light and frothy.',
      'Pour chilled over ice if desired.',
      'Garnish with a light pinch of cumin and serve refreshing.',
    ]
  ),
  makeRecipe(
    'rec-272', 'Turkish Mint Ayran',
    'Savory frothy chilled Turkish yogurt drink whisked simply with icy water and sea salt.',
    'Turkish', 'vegetarian', 3, 0, 'Easy', 2, '',
    [['Yogurt', 1, 'cup'], ['Water', 1, 'cup'], ['Salt', 0.5, 'tsp']],
    [['Mint', 4, 'leaves']],
    [
      'Whisk or blend cold thick yogurt, ice water, and sea salt vigorously until deeply foamy.',
      'Pour into chilled glasses.',
      'Float fresh or dried mint lightly on the foam and serve immediately.',
    ]
  ),
  makeRecipe(
    'rec-273', 'Thai Iced Tea',
    'Creamy amber-spiced Thai black tea poured over ice and drizzled with sweet condensed milk.',
    'Thai', 'vegetarian', 5, 10, 'Easy', 2, '',
    [['Black Tea Leaves', 2, 'tbsp'], ['Water', 2, 'cups'], ['Condensed Milk', 3, 'tbsp'], ['Star Anise', 1, 'pc']],
    [['Evaporated Milk', 2, 'tbsp'], ['Sugar', 2, 'tbsp'], ['Ice Cubes', 1.5, 'cups']],
    [
      'Steep black tea leaves and star anise in boiling water 6 minutes; strain and dissolve sugar.',
      'Stir in condensed milk while warm, then cool thoroughly.',
      'Pour over tall glasses packed with ice and float evaporated milk gently over top.',
    ]
  ),
  makeRecipe(
    'rec-274', 'Green Apple Spinach Smoothie',
    'Crisp revitalizing green blend of tart apple, baby spinach, cucumber, ginger, and lime.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Spinach', 2, 'cups'], ['Apple', 1, 'large'], ['Cucumber', 0.5, 'medium'], ['Water', 1, 'cup'], ['Lime Juice', 1, 'tbsp']],
    [['Ginger', 0.5, 'tsp']],
    [
      'Combine spinach, cored apple, cucumber, ginger, lime juice, and cold water in a blender.',
      'Blend on high 60 seconds until ultra-smooth and bright green.',
      'Serve immediately over ice.',
    ]
  ),
  makeRecipe(
    'rec-275', 'Tropical Pineapple Coconut Smoothie',
    'Sunlit creamy dairy-free blend of juicy pineapple chunks, cold coconut milk, and banana.',
    'Caribbean', 'vegan', 5, 0, 'Easy', 2, '',
    [['Pineapple', 1.5, 'cups'], ['Coconut Milk', 1, 'cup'], ['Banana', 1, 'medium']],
    [['Lime Juice', 1, 'tsp']],
    [
      'Blend frozen or chilled pineapple, coconut milk, banana, and lime juice until velvety smooth.',
      'Pour into tall glasses and serve cold.',
    ]
  ),
  makeRecipe(
    'rec-276', 'Watermelon Basil Cooler',
    'Crisp summer juice of sweet crushed watermelon muddled with garden basil and sparkling water.',
    'Italian', 'vegan', 5, 0, 'Easy', 2, '',
    [['Watermelon', 3, 'cups'], ['Basil', 6, 'leaves'], ['Lime Juice', 1, 'tbsp'], ['Sparkling Water', 0.75, 'cup']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Blend watermelon until juicy and strain if desired.',
      'Lightly clap basil leaves and place into ice-filled glasses with lime juice.',
      'Pour in cold watermelon juice and top with sparkling water.',
    ]
  ),
  makeRecipe(
    'rec-277', 'Cucumber Mint Spa Water',
    'Clean zero-calorie infused pitcher water layered with crisp cucumber ribbons and garden mint.',
    'International', 'vegan', 5, 0, 'Easy', 4, '',
    [['Water', 6, 'cups'], ['Cucumber', 0.5, 'large'], ['Mint', 10, 'leaves'], ['Lemon', 0.5, 'pc']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Slice cucumber and lemon very thinly.',
      'Add cucumber, lemon, and gently bruised mint leaves to a clear glass pitcher.',
      'Fill with cold water and chill 1 hour so crisp botanical flavors infuse cleanly.',
    ]
  ),
  makeRecipe(
    'rec-278', 'Peach Iced Black Tea',
    'Refreshing southern-style brewed iced tea sweetened with fresh ripe simmered peach syrup.',
    'American', 'vegan', 10, 12, 'Easy', 4, '',
    [['Black Tea Leaves', 4, 'tsp'], ['Peaches', 2, 'ripe'], ['Sugar', 0.25, 'cup'], ['Water', 5, 'cups']],
    [['Lemon Juice', 1, 'tbsp'], ['Ice Cubes', 2, 'cups']],
    [
      'Simmer chopped peaches, sugar, and 1 cup water 10 minutes; strain syrup cleanly.',
      'Steep black tea leaves in 4 cups boiling water 5 minutes, strain, and chill.',
      'Stir peach syrup and lemon juice into the iced tea and serve over tall glasses of ice.',
    ]
  ),
  makeRecipe(
    'rec-279', 'Iced Caramel Vanilla Latte',
    'Smooth cold espresso swirled with cold milk, vanilla syrup, and a delicate caramel ribbon.',
    'American', 'vegetarian', 5, 2, 'Easy', 1, '',
    [['Espresso', 0.25, 'cup'], ['Milk', 1, 'cup'], ['Caramel Sauce', 1, 'tbsp'], ['Vanilla Extract', 0.25, 'tsp']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Drizzle caramel lightly inside a tall chilled glass.',
      'Add ice, cold milk, and vanilla extract.',
      'Pour freshly pulled espresso gently over top and stir gently before sipping.',
    ]
  ),
  makeRecipe(
    'rec-280', 'Cold Brew Coffee Concentrate',
    'Silky low-acid slow-steeped coffee ready to pour over crystal ice with milk or water.',
    'American', 'vegan', 5, 0, 'Easy', 4, '',
    [['Coarse Coffee Grounds', 0.75, 'cup'], ['Water', 3.5, 'cups']],
    [['Ice Cubes', 2, 'cups']],
    [
      'Stir coarse coffee grounds and cold filtered water together in a jar.',
      'Cover and steep at room temperature or chilled for 14 to 16 hours.',
      'Strain slowly through a fine mesh filter and dilute concentrate over ice to taste.',
    ]
  ),
  makeRecipe(
    'rec-281', 'Warm Moroccan Mint Tea',
    'Classic sweet Maghrebi green tea steeped briskly with generous fresh spearmint bouquets.',
    'Moroccan', 'vegan', 5, 8, 'Easy', 4, '',
    [['Green Tea Leaves', 1, 'tbsp'], ['Mint', 1, 'bunch'], ['Sugar', 2, 'tbsp'], ['Water', 4, 'cups']],
    [],
    [
      'Rinse green tea leaves swiftly with a splash of boiling water and discard rinse water.',
      'Add remaining boiling water and steep 3 minutes.',
      'Tuck fresh spearmint sprigs and sugar into the pot and rest 3 more minutes.',
      'Pour from a height into small glasses to raise a light delicate foam.',
    ]
  ),
  makeRecipe(
    'rec-282', 'Indian Badam Milk',
    'Warm comforting almond-saffron milk lightly sweetened and scented with green cardamom.',
    'Indian', 'vegetarian', 10, 15, 'Easy', 2, '',
    [['Almonds', 0.25, 'cup'], ['Milk', 2, 'cups'], ['Sugar', 1.5, 'tbsp'], ['Cardamom', 2, 'pods'], ['Saffron', 1, 'pinch']],
    [['Pistachios', 1, 'tbsp']],
    [
      'Soak almonds in warm water 15 minutes, peel skins cleanly, and blend smooth with 0.25 cup milk.',
      'Simmer remaining milk with crushed cardamom and saffron 5 minutes.',
      'Stir in almond paste and sugar; cook gently 6 minutes until velvety.',
      'Serve warm or chilled topped with slivered pistachios.',
    ]
  ),
  makeRecipe(
    'rec-283', 'Strawberry Basil Lemonade',
    'Ruby summer pitcher drink marrying sweet pureed strawberries, fragrant basil, and tart lemon.',
    'American', 'vegan', 10, 0, 'Easy', 4, '',
    [['Strawberries', 1.5, 'cups'], ['Lemon Juice', 0.66, 'cup'], ['Sugar', 0.33, 'cup'], ['Water', 3.5, 'cups'], ['Basil', 6, 'leaves']],
    [['Ice Cubes', 2, 'cups']],
    [
      'Blend strawberries, sugar, and half a cup water until smooth.',
      'Strain into a pitcher with lemon juice and remaining cold water.',
      'Lightly bruise basil leaves, stir in, and serve generously over ice.',
    ]
  ),
  makeRecipe(
    'rec-284', 'Peanut Butter Cocoa Shake',
    'Thick indulgent post-workout shake blending banana, cocoa, peanut butter, and cold milk.',
    'American', 'vegan', 5, 0, 'Easy', 2, '',
    [['Banana', 2, 'frozen'], ['Peanut Butter', 2, 'tbsp'], ['Cocoa Powder', 2, 'tbsp'], ['Oat Milk', 1.25, 'cups']],
    [['Maple Syrup', 1, 'tsp']],
    [
      'Place frozen banana slices, peanut butter, cocoa powder, and oat milk in a blender.',
      'Blend on high until thick, frothy, and ice-cold.',
      'Pour straight into glasses and enjoy.',
    ]
  ),
  makeRecipe(
    'rec-285', 'Ginger Honey Citrus Punch',
    'Bright warming pitcher tonic of orange juice, fresh lemon, grated ginger, and raw honey.',
    'International', 'vegetarian', 8, 5, 'Easy', 4, '',
    [['Orange Juice', 2, 'cups'], ['Lemon Juice', 0.25, 'cup'], ['Ginger', 1.5, 'tbsp'], ['Honey', 2, 'tbsp'], ['Water', 2, 'cups']],
    [],
    [
      'Steep grated ginger in hot water 5 minutes, strain, and stir in honey.',
      'Combine with fresh orange juice and lemon juice.',
      'Serve warm as a cozy tonic or chilled over ice.',
    ]
  ),
  makeRecipe(
    'rec-286', 'Iced Hibiscus Berry Tea',
    'Crisp tangy herbal cooler marrying steeped hibiscus blossoms with sweet crushed raspberries.',
    'International', 'vegan', 8, 8, 'Easy', 4, '',
    [['Dried Hibiscus', 0.33, 'cup'], ['Raspberries', 0.75, 'cup'], ['Water', 4, 'cups'], ['Maple Syrup', 2, 'tbsp']],
    [['Ice Cubes', 2, 'cups']],
    [
      'Steep hibiscus petals in 2 cups boiling water 8 minutes and strain.',
      'Muddle raspberries gently with maple syrup in a pitcher.',
      'Add hibiscus infusion and remaining cold water; serve chilled over ice.',
    ]
  ),
  makeRecipe(
    'rec-287', 'Spiced Pear Ginger Fizz',
    'Sparkling autumn mocktail pairing sweet pear nectar, zesty ginger, and bubbly club soda.',
    'International', 'vegan', 5, 0, 'Easy', 2, '',
    [['Pear Juice', 1, 'cup'], ['Sparkling Water', 1, 'cup'], ['Lemon Juice', 1, 'tbsp'], ['Ginger', 0.5, 'tsp']],
    [['Cinnamon Stick', 1, 'pc'], ['Ice Cubes', 1, 'cup']],
    [
      'Muddle grated ginger with lemon juice gently in two glasses.',
      'Fill with ice and pour in cold pear juice.',
      'Top slowly with sparkling water and stir with a cinnamon stick.',
    ]
  ),
  makeRecipe(
    'rec-288', 'Brazilian Limeade',
    'Creamy refreshing Brazilian citrus refresher blended swiftly from whole limes and condensed milk.',
    'Brazilian', 'vegetarian', 5, 0, 'Easy', 4, '',
    [['Lime', 3, 'pcs'], ['Water', 3, 'cups'], ['Condensed Milk', 0.5, 'cup'], ['Ice Cubes', 2, 'cups']],
    [],
    [
      'Quarter washed limes cleanly removing seeds.',
      'Pulse limes with cold water just 4 or 5 times so peels do not turn bitter, then strain firmly.',
      'Blend strained lime juice with condensed milk and ice until frothy and creamy.',
      'Serve immediately while icy cold.',
    ]
  ),
  makeRecipe(
    'rec-289', 'Korean Iced Cinnamon Punch',
    'Traditional sweet spiced Sujeonggwa infused gently with dried ginger, cinnamon sticks, and pine nuts.',
    'Korean', 'vegan', 10, 25, 'Easy', 4, '',
    [['Cinnamon Stick', 3, 'pcs'], ['Ginger', 2, 'tbsp'], ['Brown Sugar', 0.33, 'cup'], ['Water', 5, 'cups']],
    [['Pine Nuts', 1, 'tbsp']],
    [
      'Simmer sliced ginger and cinnamon sticks separately in water 20 minutes to build clear fragrant tea.',
      'Combine both strained infusions with brown sugar and simmer 5 minutes until dissolved.',
      'Chill completely in the refrigerator.',
      'Serve cold floating a few toasted pine nuts on top.',
    ]
  ),
  makeRecipe(
    'rec-290', 'Sparkling Rosemary Grapefruit Cooler',
    'Bright bittersweet citrus mocktail elevated with fragrant rosemary syrup and soda.',
    'Mediterranean', 'vegan', 5, 5, 'Easy', 2, '',
    [['Grapefruit Juice', 1, 'cup'], ['Sparkling Water', 1, 'cup'], ['Rosemary', 2, 'sprigs'], ['Sugar', 1, 'tbsp']],
    [['Ice Cubes', 1, 'cup']],
    [
      'Warm 2 tbsp water, sugar, and 1 rosemary sprig 2 minutes; cool slightly.',
      'Combine strained rosemary syrup with cold grapefruit juice in two ice-filled glasses.',
      'Top cleanly with sparkling water and garnish with the remaining rosemary sprig.',
    ]
  ),
];
