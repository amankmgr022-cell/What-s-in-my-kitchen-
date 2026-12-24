import type { Recipe } from '../../types/recipe';
import { makeRecipe } from './recipeBuilder';

// 50 global desserts, pastries, cakes, cookies, and sweet bakes (rec-206 to rec-255)
export const dessertsAndBakingRecipes: Recipe[] = [
  makeRecipe(
    'rec-206', 'Chewy Chocolate Chip Cookies',
    'Golden crisp-edged, soft-centered bakery cookies loaded with dark chocolate chips and brown sugar.',
    'American', 'egg-based', 15, 12, 'Easy', 12, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Butter', 0.5, 'cup'], ['Brown Sugar', 0.75, 'cup'], ['Egg', 1, 'pc'], ['Chocolate Chips', 1, 'cup']],
    [['Sugar', 0.25, 'cup'], ['Baking Soda', 0.5, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Cream softened butter, brown sugar, and white sugar until smooth and light.',
      'Beat in the egg and vanilla extract.',
      'Fold in flour, baking soda, salt, and dark chocolate chips just until combined.',
      'Scoop mounds onto a lined tray and bake at 180°C (350°F) 10 to 12 minutes until edges turn golden.',
    ]
  ),
  makeRecipe(
    'rec-207', 'Fudgy Dark Chocolate Brownies',
    'Rich crackle-topped chocolate brownies with a dense, moist fudgy center.',
    'American', 'egg-based', 12, 25, 'Easy', 9, '',
    [['Dark Chocolate', 170, 'g'], ['Butter', 0.5, 'cup'], ['Sugar', 1, 'cup'], ['Egg', 2, 'pcs'], ['All-Purpose Flour', 0.5, 'cup']],
    [['Cocoa Powder', 2, 'tbsp'], ['Vanilla Extract', 1, 'tsp'], ['Salt', 0.25, 'tsp']],
    [
      'Melt dark chocolate and butter together smoothly; cool slightly.',
      'Whisk sugar, eggs, and vanilla vigorously until glossy, then stir in melted chocolate.',
      'Fold in flour, cocoa powder, and salt just until smooth.',
      'Bake in a lined 8-inch square pan at 175°C (350°F) 22 to 25 minutes; cool before slicing.',
    ]
  ),
  makeRecipe(
    'rec-208', 'Classic Italian Tiramisu',
    'Espresso-soaked ladyfingers layered with silky whipped mascarpone cream and cocoa dust.',
    'Italian', 'egg-based', 25, 0, 'Medium', 8, '',
    [['Mascarpone', 250, 'g'], ['Ladyfingers', 24, 'pcs'], ['Espresso', 1, 'cup'], ['Heavy Cream', 0.75, 'cup'], ['Sugar', 0.33, 'cup']],
    [['Egg Yolk', 2, 'pcs'], ['Cocoa Powder', 2, 'tbsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Whisk egg yolks and sugar until pale and creamy, then beat gently into mascarpone and vanilla.',
      'Whip chilled heavy cream to soft peaks and fold carefully into the mascarpone.',
      'Dip ladyfingers swiftly into cooled espresso and line the base of a rectangular dish.',
      'Spread half the cream, repeat layers, chill 4 hours, and dust thickly with cocoa powder before serving.',
    ]
  ),
  makeRecipe(
    'rec-209', 'Vanilla Bean Panna Cotta',
    'Silky chilled Italian cream custard crowned with fresh bright berry compote.',
    'Italian', 'non-vegetarian', 10, 10, 'Medium', 4, '',
    [['Heavy Cream', 2, 'cups'], ['Sugar', 0.25, 'cup'], ['Gelatin', 1.5, 'tsp'], ['Vanilla Extract', 1.5, 'tsp'], ['Mixed Berries', 1, 'cup']],
    [['Lemon Juice', 1, 'tsp']],
    [
      'Bloom gelatin in 2 tbsp cold water for 5 minutes.',
      'Heat heavy cream and sugar gently until just steaming (do not boil); stir in bloomed gelatin and vanilla until dissolved.',
      'Pour into 4 ramekins and chill at least 4 hours until delicately set.',
      'Top with briefly simmered berries and lemon juice before serving.',
    ]
  ),
  makeRecipe(
    'rec-210', 'Classic Creme Brulee',
    'Velvety French vanilla custard topped with a crisp shatterable caramelized sugar crust.',
    'French', 'egg-based', 15, 35, 'Hard', 4, '',
    [['Heavy Cream', 2, 'cups'], ['Egg Yolk', 4, 'pcs'], ['Sugar', 0.33, 'cup'], ['Vanilla Extract', 1, 'tsp']],
    [['Salt', 1, 'pinch']],
    [
      'Warm cream with vanilla just until steaming.',
      'Whisk egg yolks with half the sugar gently, then temper in warm cream without foaming.',
      'Pour into 4 ramekins set in a hot water bath; bake at 160°C (325°F) 32 minutes until barely jiggly.',
      'Chill 4 hours, sprinkle remaining sugar thinly on top, and caramelize under a torch or hot broiler.',
    ]
  ),
  makeRecipe(
    'rec-211', 'Moist Banana Bread',
    'Tender spiced loaf made with sweet spotty bananas, brown sugar, butter, and cinnamon.',
    'American', 'egg-based', 12, 55, 'Easy', 8, '',
    [['Banana', 3, 'ripe'], ['All-Purpose Flour', 1.5, 'cups'], ['Butter', 0.33, 'cup'], ['Brown Sugar', 0.66, 'cup'], ['Egg', 1, 'pc']],
    [['Baking Soda', 1, 'tsp'], ['Cinnamon', 0.5, 'tsp'], ['Walnuts', 0.33, 'cup']],
    [
      'Mash ripe bananas smoothly with melted butter.',
      'Stir in brown sugar, beaten egg, vanilla, baking soda, salt, and cinnamon.',
      'Fold in flour and optional chopped walnuts just until no dry streaks remain.',
      'Bake in a greased loaf pan at 175°C (350°F) 50 to 55 minutes until a skewer exits clean.',
    ]
  ),
  makeRecipe(
    'rec-212', 'Spiced Carrot Cake',
    'Tender grated-carrot layer cake scented with cinnamon and nutmeg under tangy cream cheese frosting.',
    'American', 'egg-based', 20, 35, 'Medium', 10, '',
    [['Carrot', 2, 'cups'], ['All-Purpose Flour', 1.5, 'cups'], ['Sugar', 1, 'cup'], ['Egg', 2, 'pcs'], ['Cream Cheese', 180, 'g']],
    [['Cinnamon', 1.5, 'tsp'], ['Oil', 0.5, 'cup'], ['Butter', 4, 'tbsp'], ['Powdered Sugar', 1, 'cup']],
    [
      'Whisk oil, sugar, and eggs smoothly, then fold in flour, baking powder, baking soda, cinnamon, and salt.',
      'Stir in finely grated carrots until evenly distributed.',
      'Bake in a greased 8-inch pan at 175°C (350°F) 32 minutes; cool completely.',
      'Beat cream cheese, softened butter, and powdered sugar fluffy and swirl over the cooled cake.',
    ]
  ),
  makeRecipe(
    'rec-213', 'Classic Apple Pie',
    'Flaky golden double-crust pie stuffed with tender cinnamon-spiced tart apples.',
    'American', 'vegetarian', 30, 50, 'Hard', 8, '',
    [['Apple', 5, 'large'], ['All-Purpose Flour', 2, 'cups'], ['Butter', 0.75, 'cup'], ['Sugar', 0.66, 'cup'], ['Cinnamon', 1.5, 'tsp']],
    [['Lemon Juice', 1, 'tbsp'], ['Cornstarch', 2, 'tbsp'], ['Nutmeg', 0.25, 'tsp']],
    [
      'Cut cold butter into flour and salt, bind with ice water into a flaky dough, chill 30 minutes, and split in two.',
      'Toss sliced apples with sugar, lemon juice, cinnamon, nutmeg, and cornstarch.',
      'Line a pie dish with half the dough, mound apples inside, cover with remaining crust, and cut steam vents.',
      'Bake at 195°C (385°F) 45 to 50 minutes until deeply golden and bubbling.',
    ]
  ),
  makeRecipe(
    'rec-214', 'New York Baked Cheesecake',
    'Smooth dense vanilla cheesecake baked atop a crisp buttery graham crumb base.',
    'American', 'egg-based', 20, 55, 'Hard', 10, '',
    [['Cream Cheese', 500, 'g'], ['Sugar', 0.75, 'cup'], ['Egg', 3, 'pcs'], ['Sour Cream', 0.5, 'cup'], ['Graham Crackers', 1.5, 'cups']],
    [['Butter', 4, 'tbsp'], ['Vanilla Extract', 1.5, 'tsp'], ['Lemon Zest', 1, 'tsp']],
    [
      'Press crushed graham crackers mixed with melted butter into a springform pan; bake 8 minutes.',
      'Beat softened cream cheese and sugar silky, then add eggs one at a time.',
      'Blend in sour cream, vanilla, and lemon zest smoothly.',
      'Bake at 160°C (325°F) 50 minutes until outer ring sets and center softly wobbles; chill overnight.',
    ]
  ),
  makeRecipe(
    'rec-215', 'Crispy Spanish Churros',
    'Ridged golden fried pastry batons rolled in cinnamon sugar for dipping in thick chocolate.',
    'Spanish', 'egg-based', 15, 15, 'Medium', 4, '',
    [['All-Purpose Flour', 1, 'cup'], ['Water', 1, 'cup'], ['Butter', 2, 'tbsp'], ['Sugar', 0.5, 'cup'], ['Cinnamon', 1, 'tsp']],
    [['Egg', 1, 'pc'], ['Oil', 2, 'cups']],
    [
      'Boil water, butter, and a pinch of salt; remove from heat and stir in flour until a smooth ball forms.',
      'Cool 3 minutes, beat in egg until glossy, and transfer to a piping bag with a star tip.',
      'Pipe 4-inch strips directly into hot oil and fry until crisp and golden.',
      'Drain briefly and roll immediately in cinnamon sugar.',
    ]
  ),
  makeRecipe(
    'rec-216', 'Walnut Honey Baklava',
    'Crisp flaky layers of buttered phyllo filled with cinnamon-walnuts drenched in fragrant honey syrup.',
    'Turkish', 'vegetarian', 30, 40, 'Hard', 12, '',
    [['Phyllo Dough', 1, 'pack'], ['Walnuts', 2.5, 'cups'], ['Butter', 0.75, 'cup'], ['Honey', 0.75, 'cup'], ['Sugar', 0.5, 'cup']],
    [['Lemon Juice', 1, 'tbsp'], ['Cinnamon', 1, 'tsp']],
    [
      'Simmer honey, sugar, half a cup water, and lemon juice 10 minutes; cool completely.',
      'Toss finely chopped walnuts with cinnamon.',
      'Layer buttered phyllo sheets in a baking tray, spreading nuts across middle layers; score cleanly into diamonds.',
      'Bake at 175°C (350°F) 38 minutes until deeply golden, then spoon cool syrup immediately over the hot pastry.',
    ]
  ),
  makeRecipe(
    'rec-217', 'Cinnamon Rice Pudding',
    'Comforting creamy stovetop rice pudding scented with vanilla, butter, and warm cinnamon.',
    'International', 'vegetarian', 5, 35, 'Easy', 4, '',
    [['Rice', 0.5, 'cup'], ['Milk', 3.5, 'cups'], ['Sugar', 0.33, 'cup'], ['Cinnamon', 0.5, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [['Raisins', 2, 'tbsp'], ['Butter', 1, 'tbsp']],
    [
      'Combine rinsed rice, milk, and a pinch of salt in a heavy saucepan.',
      'Simmer gently over low heat 28 minutes, stirring often, until rice softens and thickens.',
      'Stir in sugar, butter, vanilla, and raisins; cook 5 more minutes.',
      'Dust warm bowls with cinnamon or chill before serving.',
    ]
  ),
  makeRecipe(
    'rec-218', 'Zesty Lemon Bars',
    'Sunny tart lemon curd baked over a buttery melt-away shortbread crust dusted with powdered sugar.',
    'American', 'egg-based', 15, 35, 'Medium', 9, '',
    [['All-Purpose Flour', 1.25, 'cups'], ['Butter', 0.5, 'cup'], ['Sugar', 1, 'cup'], ['Egg', 3, 'pcs'], ['Lemon Juice', 0.5, 'cup']],
    [['Lemon Zest', 1, 'tbsp'], ['Powdered Sugar', 2, 'tbsp']],
    [
      'Press flour, 0.25 cup sugar, and melted butter into a lined 8-inch pan; bake at 175°C (350°F) 16 minutes.',
      'Whisk eggs, remaining sugar, lemon juice, zest, and 2 tbsp flour until smooth.',
      'Pour over warm crust and bake 18 to 20 minutes until set.',
      'Chill completely, dust with powdered sugar, and cut into neat squares.',
    ]
  ),
  makeRecipe(
    'rec-219', 'Mango Coconut Sorbet',
    'Vibrant dairy-free frozen dessert bursting with sweet ripe mango, lime, and creamy coconut.',
    'International', 'vegan', 10, 0, 'Easy', 4, '',
    [['Mango', 3, 'cups'], ['Coconut Milk', 0.5, 'cup'], ['Lime Juice', 1.5, 'tbsp'], ['Sugar', 2, 'tbsp']],
    [['Salt', 1, 'pinch']],
    [
      'Freeze diced ripe mango chunks until completely solid.',
      'Blend frozen mango, coconut milk, lime juice, sugar, and a pinch of salt until thick and silky.',
      'Serve immediately as soft-serve sorbet or freeze 2 hours for firmer scoops.',
    ]
  ),
  makeRecipe(
    'rec-220', 'Thai Mango Sticky Rice',
    'Tender glutinous rice infused with sweet salted coconut cream paired with ripe golden mango.',
    'Thai', 'vegan', 15, 25, 'Medium', 4, '',
    [['Sticky Rice', 1.5, 'cups'], ['Coconut Milk', 1.25, 'cups'], ['Mango', 2, 'ripe'], ['Sugar', 0.25, 'cup']],
    [['Sesame Seeds', 1, 'tsp'], ['Salt', 0.5, 'tsp']],
    [
      'Soak sticky rice 2 hours and steam 20 minutes until translucent and tender.',
      'Warm 1 cup coconut milk with sugar and half the salt; pour over hot rice and rest covered 15 minutes.',
      'Simmer remaining coconut milk with a pinch of salt as a glossy pouring sauce.',
      'Serve rice alongside fanned ripe mango slices drizzled with coconut sauce and toasted sesame seeds.',
    ]
  ),
  makeRecipe(
    'rec-221', 'Sweet Red Bean Mochi',
    'Soft chewy Japanese glutinous rice cakes filled cleanly with sweet smooth adzuki bean paste.',
    'Japanese', 'vegan', 20, 10, 'Medium', 6, '',
    [['Glutinous Rice Flour', 1, 'cup'], ['Water', 0.75, 'cup'], ['Sugar', 0.25, 'cup'], ['Red Bean Paste', 0.75, 'cup'], ['Cornstarch', 0.25, 'cup']],
    [],
    [
      'Roll red bean paste into 6 small chilled balls.',
      'Whisk glutinous rice flour, sugar, and water; microwave covered in 1-minute bursts, stirring, until glossy and chewy.',
      'Dust work surface generously with cornstarch and divide warm mochi dough into 6 rounds.',
      'Flatten each piece gently, wrap neatly around red bean filling, and pinch seams closed.',
    ]
  ),
  makeRecipe(
    'rec-222', 'No-Churn Matcha Ice Cream',
    'Velvety bittersweet Japanese green tea ice cream made easily with whipped cream and condensed milk.',
    'Japanese', 'vegetarian', 15, 0, 'Easy', 6, '',
    [['Heavy Cream', 2, 'cups'], ['Condensed Milk', 1, 'cup'], ['Matcha Powder', 2, 'tbsp']],
    [['Vanilla Extract', 0.5, 'tsp']],
    [
      'Sift matcha powder smoothly into condensed milk and whisk until vibrant green with no lumps.',
      'Whip cold heavy cream and vanilla to stiff fluffy peaks.',
      'Fold the matcha mixture gently into whipped cream.',
      'Freeze in a loaf tin 5 hours until scoopable and creamy.',
    ]
  ),
  makeRecipe(
    'rec-223', 'Vegan Dark Chocolate Mousse',
    'Silky rich dairy-free chocolate mousse whipped smoothly with ripe avocado, cocoa, and maple syrup.',
    'International', 'vegan', 10, 0, 'Easy', 4, '',
    [['Avocado', 2, 'ripe'], ['Cocoa Powder', 0.33, 'cup'], ['Maple Syrup', 0.33, 'cup'], ['Almond Milk', 0.25, 'cup']],
    [['Vanilla Extract', 1, 'tsp'], ['Salt', 1, 'pinch']],
    [
      'Blend ripe avocados, cocoa powder, maple syrup, almond milk, vanilla, and salt until mirror-smooth.',
      'Adjust sweetness to taste and spoon into chilled glasses.',
      'Refrigerate 1 hour so the mousse sets thick and airy before serving.',
    ]
  ),
  makeRecipe(
    'rec-224', 'Warm Peach Crisp',
    'Bubbling honey-spiced ripe peaches tucked under a crunchy golden brown sugar oat streusel.',
    'American', 'vegan', 15, 35, 'Easy', 6, '',
    [['Peaches', 5, 'large'], ['Rolled Oats', 1, 'cup'], ['All-Purpose Flour', 0.5, 'cup'], ['Brown Sugar', 0.5, 'cup'], ['Coconut Oil', 0.33, 'cup']],
    [['Cinnamon', 1, 'tsp'], ['Lemon Juice', 1, 'tbsp'], ['Cornstarch', 1, 'tbsp']],
    [
      'Toss sliced peaches with lemon juice, cornstarch, 2 tbsp brown sugar, and half the cinnamon.',
      'Mix oats, flour, remaining sugar, cinnamon, and melted coconut oil into crumbly clusters.',
      'Scatter topping evenly across peaches in a baking dish.',
      'Bake at 180°C (350°F) 35 minutes until golden and bubbling around the edges.',
    ]
  ),
  makeRecipe(
    'rec-225', 'Classic Strawberry Shortcake',
    'Fluffy sweet biscuits split and piled high with macerated strawberries and whipped cream.',
    'American', 'vegetarian', 18, 15, 'Easy', 6, '',
    [['Strawberries', 3, 'cups'], ['All-Purpose Flour', 2, 'cups'], ['Butter', 0.33, 'cup'], ['Heavy Cream', 1, 'cup'], ['Sugar', 0.5, 'cup']],
    [['Baking Powder', 2, 'tsp'], ['Milk', 0.66, 'cup'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Toss sliced strawberries with half the sugar and rest 20 minutes until juicy.',
      'Rub cold butter into flour, baking powder, salt, and 2 tbsp sugar; stir in milk and drop 6 rounds onto a tray.',
      'Bake biscuits at 200°C (400°F) 14 minutes until golden; cool slightly.',
      'Whip heavy cream with vanilla and remaining sugar; split biscuits and layer berries and cream.',
    ]
  ),
  makeRecipe(
    'rec-226', 'French Apple Tart',
    'Delicate thin-sliced apples arranged over flaky pastry glazed warmly with apricot jam.',
    'French', 'vegetarian', 20, 35, 'Medium', 6, '',
    [['Apple', 3, 'large'], ['Puff Pastry', 1, 'sheet'], ['Sugar', 2, 'tbsp'], ['Butter', 2, 'tbsp'], ['Apricot Jam', 2, 'tbsp']],
    [['Cinnamon', 0.25, 'tsp']],
    [
      'Unroll chilled puff pastry onto a lined baking tray and score a narrow border.',
      'Overlap paper-thin apple slices neatly inside the border.',
      'Dot with butter and dust with sugar and cinnamon.',
      'Bake at 200°C (400°F) 30 minutes until crisp and caramelized; brush warm apricot jam over the apples.',
    ]
  ),
  makeRecipe(
    'rec-227', 'Scottish Shortbread Fingers',
    'Crisp tender melt-in-your-mouth three-ingredient buttery biscuits lightly dusted with sugar.',
    'British', 'vegetarian', 10, 25, 'Easy', 8, '',
    [['Butter', 0.5, 'cup'], ['All-Purpose Flour', 1.25, 'cups'], ['Sugar', 0.33, 'cup']],
    [['Salt', 1, 'pinch']],
    [
      'Beat softened butter and sugar until pale and smooth.',
      'Mix in flour and a pinch of salt just until cohesive dough forms.',
      'Press evenly into a lined 8-inch pan, cut into fingers, and prick gently with a fork.',
      'Bake at 160°C (325°F) 22 to 25 minutes until pale golden at the edges; cool before separating.',
    ]
  ),
  makeRecipe(
    'rec-228', 'Soft Snickerdoodle Cookies',
    'Pillowy tangy vanilla sugar cookies rolled generously in sparkling cinnamon sugar.',
    'American', 'egg-based', 15, 10, 'Easy', 12, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Butter', 0.5, 'cup'], ['Sugar', 0.75, 'cup'], ['Egg', 1, 'pc'], ['Cinnamon', 1.5, 'tsp']],
    [['Cream of Tartar', 1, 'tsp'], ['Baking Soda', 0.5, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Cream butter with 0.66 cup sugar, egg, and vanilla until fluffy.',
      'Fold in flour, cream of tartar, baking soda, and salt.',
      'Mix remaining sugar with cinnamon and roll scooped dough balls to coat.',
      'Bake at 190°C (375°F) 9 to 10 minutes until puffed and softly cracked.',
    ]
  ),
  makeRecipe(
    'rec-229', 'Italian Almond Biscotti',
    'Twice-baked crunchy Tuscan cookies loaded with toasted whole almonds and lemon zest.',
    'Italian', 'egg-based', 15, 38, 'Medium', 12, '',
    [['All-Purpose Flour', 1.75, 'cups'], ['Sugar', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Almonds', 1, 'cup'], ['Baking Powder', 1, 'tsp']],
    [['Lemon Zest', 1, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Whisk eggs, sugar, lemon zest, and vanilla; stir in flour, baking powder, and toasted almonds.',
      'Shape into two flat logs on a lined baking sheet and bake at 175°C (350°F) 22 minutes.',
      'Cool 10 minutes, slice diagonally into biscuits, and lay cut-side down.',
      'Bake 14 more minutes until crisp and lightly golden for dipping in coffee.',
    ]
  ),
  makeRecipe(
    'rec-230', 'Classic Lemon Loaf Cake',
    'Moist zesty pound-cake loaf soaked warmly with bright lemon-sugar glaze.',
    'British', 'egg-based', 15, 45, 'Easy', 8, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Butter', 0.5, 'cup'], ['Sugar', 0.75, 'cup'], ['Egg', 3, 'pcs'], ['Lemon Juice', 3, 'tbsp']],
    [['Lemon Zest', 1, 'tbsp'], ['Baking Powder', 1, 'tsp'], ['Powdered Sugar', 0.5, 'cup']],
    [
      'Cream butter, sugar, and lemon zest until fluffy; beat in eggs one at a time.',
      'Fold in flour, baking powder, and salt.',
      'Bake in a greased loaf tin at 175°C (350°F) 42 to 45 minutes until golden.',
      'Whisk powdered sugar with lemon juice and pour over the warm loaf.',
    ]
  ),
  makeRecipe(
    'rec-231', 'Oatmeal Raisin Cookies',
    'Chewy spiced bakery cookies filled with plump raisins, hearty oats, and brown sugar.',
    'American', 'egg-based', 12, 12, 'Easy', 12, '',
    [['Rolled Oats', 1.5, 'cups'], ['All-Purpose Flour', 0.75, 'cup'], ['Butter', 0.5, 'cup'], ['Brown Sugar', 0.75, 'cup'], ['Raisins', 0.75, 'cup']],
    [['Egg', 1, 'pc'], ['Cinnamon', 1, 'tsp'], ['Baking Soda', 0.5, 'tsp']],
    [
      'Cream softened butter, brown sugar, and egg smoothly.',
      'Stir in flour, baking soda, cinnamon, and salt.',
      'Fold in rolled oats and plump raisins.',
      'Bake mounds at 175°C (350°F) 10 to 12 minutes until lightly browned around edges.',
    ]
  ),
  makeRecipe(
    'rec-232', 'Peanut Butter Blossoms',
    'Soft tender peanut butter cookies pressed with a melting dark chocolate kiss in each center.',
    'American', 'egg-based', 15, 10, 'Easy', 12, '',
    [['Peanut Butter', 0.5, 'cup'], ['Butter', 0.25, 'cup'], ['All-Purpose Flour', 1.25, 'cups'], ['Brown Sugar', 0.5, 'cup'], ['Egg', 1, 'pc']],
    [['Dark Chocolate', 60, 'g'], ['Baking Soda', 0.5, 'tsp'], ['Sugar', 2, 'tbsp']],
    [
      'Cream peanut butter, butter, brown sugar, and egg until light.',
      'Stir in flour, baking soda, and salt.',
      'Roll small balls in sugar and bake at 190°C (375°F) 9 minutes.',
      'Immediately press a square of dark chocolate gently into each warm center.',
    ]
  ),
  makeRecipe(
    'rec-233', 'Vegan Blueberry Muffins',
    'Tall tender dairy-free bakery muffins bursting with juicy blueberries and crisp sugar tops.',
    'American', 'vegan', 12, 22, 'Easy', 6, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Blueberries', 1.25, 'cups'], ['Almond Milk', 0.75, 'cup'], ['Olive Oil', 0.33, 'cup'], ['Sugar', 0.66, 'cup']],
    [['Baking Powder', 2, 'tsp'], ['Vanilla Extract', 1, 'tsp'], ['Lemon Zest', 1, 'tsp']],
    [
      'Whisk almond milk, olive oil, sugar, vanilla, and lemon zest.',
      'Fold in flour, baking powder, and salt gently without overmixing.',
      'Coat blueberries lightly in 1 tsp flour and fold carefully into the batter.',
      'Bake in lined muffin cups at 190°C (375°F) 20 to 22 minutes until golden.',
    ]
  ),
  makeRecipe(
    'rec-234', 'Double Chocolate Zucchini Bread',
    'Ultra-moist deep cocoa quick bread hiding finely grated fresh zucchini inside.',
    'American', 'egg-based', 15, 50, 'Easy', 8, '',
    [['Zucchini', 1.5, 'cups'], ['All-Purpose Flour', 1.25, 'cups'], ['Cocoa Powder', 0.33, 'cup'], ['Sugar', 0.75, 'cup'], ['Egg', 2, 'pcs']],
    [['Oil', 0.33, 'cup'], ['Chocolate Chips', 0.5, 'cup'], ['Baking Soda', 0.75, 'tsp']],
    [
      'Whisk oil, sugar, and eggs smoothly, then stir in grated zucchini.',
      'Fold in flour, cocoa powder, baking soda, and salt.',
      'Stir through dark chocolate chips and pour into a lined loaf pan.',
      'Bake at 175°C (350°F) 48 to 52 minutes until a toothpick shows moist crumbs.',
    ]
  ),
  makeRecipe(
    'rec-235', 'Italian Affogato',
    'Classic two-ingredient Italian dessert of cold vanilla gelato drowned in hot fresh espresso.',
    'Italian', 'vegetarian', 3, 2, 'Easy', 2, '',
    [['Vanilla Ice Cream', 4, 'scoops'], ['Espresso', 0.5, 'cup']],
    [['Dark Chocolate', 15, 'g']],
    [
      'Scoop very cold vanilla ice cream into chilled glasses or bowls.',
      'Brew fresh hot espresso shots immediately.',
      'Pour hot espresso straight over the scoops at the table and finish with shaved dark chocolate.',
    ]
  ),
  makeRecipe(
    'rec-236', 'Chocolate Lava Cake',
    'Warm individual chocolate sponge cakes with luxuriously molten dark chocolate centers.',
    'French', 'egg-based', 12, 12, 'Medium', 4, '',
    [['Dark Chocolate', 120, 'g'], ['Butter', 0.5, 'cup'], ['Egg', 2, 'pcs'], ['Sugar', 0.33, 'cup'], ['All-Purpose Flour', 0.25, 'cup']],
    [['Egg Yolk', 2, 'pcs'], ['Cocoa Powder', 1, 'tbsp']],
    [
      'Grease 4 ramekins with butter and dust lightly with cocoa powder.',
      'Melt dark chocolate and butter smoothly; whisk in eggs, egg yolks, sugar, and flour.',
      'Divide batter among ramekins and bake at 215°C (420°F) 11 to 12 minutes until sides firm and centers stay soft.',
      'Invert immediately onto plates and serve warm.',
    ]
  ),
  makeRecipe(
    'rec-237', 'Black Sesame Ice Cream',
    'Nutty toasted black sesame cream churned or frozen until silky and aromatic.',
    'Japanese', 'vegetarian', 15, 5, 'Easy', 6, '',
    [['Heavy Cream', 2, 'cups'], ['Condensed Milk', 1, 'cup'], ['Black Sesame Paste', 3, 'tbsp']],
    [['Salt', 1, 'pinch']],
    [
      'Whisk black sesame paste and a pinch of salt smoothly into condensed milk.',
      'Whip chilled heavy cream until stiff fluffy peaks form.',
      'Fold sesame mixture gently into the cream until marbled slate-gray.',
      'Freeze 5 hours in a covered tin before scooping.',
    ]
  ),
  makeRecipe(
    'rec-238', 'Coconut Macaroons',
    'Crisp golden outside, chewy sweet inside mounds of shredded coconut dipped in dark chocolate.',
    'International', 'egg-based', 10, 18, 'Easy', 10, '',
    [['Coconut Flakes', 2.5, 'cups'], ['Condensed Milk', 0.5, 'cup'], ['Egg White', 2, 'pcs'], ['Vanilla Extract', 1, 'tsp']],
    [['Dark Chocolate', 80, 'g']],
    [
      'Toss shredded coconut with condensed milk, vanilla, and pinch of salt.',
      'Fold in stiffly whipped egg whites.',
      'Scoop compact mounds onto parchment and bake at 165°C (325°F) 18 minutes until golden tipped.',
      'Cool completely and dip bottoms in melted dark chocolate if desired.',
    ]
  ),
  makeRecipe(
    'rec-239', 'Poached Pears in Spiced Syrup',
    'Tender ruby-blushed or golden pears gently poached with cinnamon stick, vanilla, and lemon.',
    'French', 'vegan', 10, 30, 'Easy', 4, '',
    [['Pear', 4, 'pcs'], ['Sugar', 0.5, 'cup'], ['Water', 3, 'cups'], ['Cinnamon Stick', 1, 'pc'], ['Lemon Zest', 1, 'tbsp']],
    [['Vanilla Extract', 1, 'tsp'], ['Star Anise', 1, 'pc']],
    [
      'Peel firm pears carefully leaving stems intact.',
      'Simmer water, sugar, cinnamon stick, star anise, lemon zest, and vanilla until dissolved.',
      'Nestle pears into syrup and poach gently 22 minutes until knife-tender.',
      'Serve warm or chilled with reduced glossy syrup spooned over.',
    ]
  ),
  makeRecipe(
    'rec-240', 'Brazilian Brigadeiros',
    'Fudgy silky bite-sized chocolate truffles rolled neatly in dark chocolate sprinkles.',
    'Brazilian', 'vegetarian', 5, 12, 'Easy', 12, '',
    [['Condensed Milk', 1, 'cup'], ['Cocoa Powder', 3, 'tbsp'], ['Butter', 1, 'tbsp']],
    [['Chocolate Sprinkles', 0.5, 'cup']],
    [
      'Combine condensed milk, cocoa powder, and butter in a nonstick saucepan.',
      'Cook on low heat, stirring constantly 10 minutes, until thickened and pulling away from the pan.',
      'Cool on a greased plate until safe to handle.',
      'With lightly buttered hands roll into smooth truffles and coat in chocolate sprinkles.',
    ]
  ),
  makeRecipe(
    'rec-241', 'Baked Cinnamon Apples',
    'Whole hollowed apples stuffed with toasted oats, brown sugar, butter, and warm spices.',
    'American', 'vegetarian', 10, 35, 'Easy', 4, '',
    [['Apple', 4, 'large'], ['Rolled Oats', 0.5, 'cup'], ['Brown Sugar', 0.25, 'cup'], ['Butter', 2, 'tbsp'], ['Cinnamon', 1, 'tsp']],
    [['Raisins', 2, 'tbsp'], ['Walnuts', 2, 'tbsp']],
    [
      'Core apples leaving bottoms intact to hold the filling.',
      'Mix oats, brown sugar, softened butter, cinnamon, raisins, and chopped walnuts.',
      'Pack mixture snugly into each cored apple and place in a dish with a splash of water.',
      'Bake at 180°C (350°F) 35 minutes until tender and caramelized.',
    ]
  ),
  makeRecipe(
    'rec-242', 'Pumpkin Spice Bread',
    'Velvety moist autumn loaf bursting with pureed pumpkin, cinnamon, ginger, and nutmeg.',
    'American', 'egg-based', 12, 55, 'Easy', 8, '',
    [['Pumpkin Puree', 1, 'cup'], ['All-Purpose Flour', 1.5, 'cups'], ['Brown Sugar', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Oil', 0.33, 'cup']],
    [['Cinnamon', 1.5, 'tsp'], ['Nutmeg', 0.25, 'tsp'], ['Baking Soda', 1, 'tsp']],
    [
      'Whisk pumpkin puree, oil, brown sugar, and eggs smoothly.',
      'Fold in flour, baking soda, cinnamon, nutmeg, and salt just until mixed.',
      'Pour into a lined loaf pan and bake at 175°C (350°F) 50 to 55 minutes until set.',
      'Cool completely before slicing into thick fragrant squares.',
    ]
  ),
  makeRecipe(
    'rec-243', 'Greek Orange Olive Oil Cake',
    'Moist fragrant syrup-soaked cake baked with fresh orange juice, olive oil, and Greek yogurt.',
    'Greek', 'egg-based', 15, 38, 'Medium', 8, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Olive Oil', 0.5, 'cup'], ['Greek Yogurt', 0.5, 'cup'], ['Orange Juice', 0.5, 'cup'], ['Egg', 2, 'pcs']],
    [['Sugar', 0.75, 'cup'], ['Orange Zest', 1, 'tbsp'], ['Baking Powder', 1.5, 'tsp']],
    [
      'Whisk olive oil, sugar, eggs, orange zest, and yogurt until creamy.',
      'Fold in flour, baking powder, and salt gently.',
      'Bake in a greased 8-inch pan at 175°C (350°F) 35 minutes until golden.',
      'Warm orange juice with 2 tbsp sugar and spoon over the warm cake to soak cleanly.',
    ]
  ),
  makeRecipe(
    'rec-244', 'No-Bake Peanut Butter Oat Bars',
    'Rich chewy pantry energy bars layered with oat-peanut butter base and dark chocolate glaze.',
    'American', 'vegan', 12, 0, 'Easy', 9, '',
    [['Rolled Oats', 1.5, 'cups'], ['Peanut Butter', 0.75, 'cup'], ['Maple Syrup', 0.33, 'cup'], ['Dark Chocolate', 85, 'g']],
    [['Salt', 0.25, 'tsp'], ['Vanilla Extract', 0.5, 'tsp']],
    [
      'Mix rolled oats, peanut butter, maple syrup, vanilla, and salt firmly into a thick dough.',
      'Press tightly into a parchment-lined 8-inch square pan.',
      'Melt dark chocolate smoothly and spread evenly over the top.',
      'Chill 1 hour until firm, then slice cleanly into squares.',
    ]
  ),
  makeRecipe(
    'rec-245', 'Berry Clafoutis',
    'Rustic French flan-like baked fruit tart bursting with sweet berries inside a custardy batter.',
    'French', 'egg-based', 10, 32, 'Easy', 6, '',
    [['Mixed Berries', 2, 'cups'], ['Milk', 1, 'cup'], ['Egg', 3, 'pcs'], ['All-Purpose Flour', 0.5, 'cup'], ['Sugar', 0.5, 'cup']],
    [['Butter', 1, 'tbsp'], ['Vanilla Extract', 1, 'tsp'], ['Powdered Sugar', 1, 'tbsp']],
    [
      'Butter a shallow baking dish and scatter mixed berries evenly across the base.',
      'Blend milk, eggs, flour, sugar, vanilla, and pinch of salt until completely smooth.',
      'Pour batter gently over berries and bake at 180°C (350°F) 30 minutes until puffed and pale golden.',
      'Dust warm with powdered sugar and serve.',
    ]
  ),
  makeRecipe(
    'rec-246', 'Classic Date Energy Bites',
    'No-bake naturally sweet snack truffles made with Medjool dates, walnuts, cocoa, and oats.',
    'International', 'vegan', 12, 0, 'Easy', 12, '',
    [['Dates', 1, 'cup'], ['Walnuts', 0.75, 'cup'], ['Rolled Oats', 0.5, 'cup'], ['Cocoa Powder', 2, 'tbsp']],
    [['Vanilla Extract', 0.5, 'tsp'], ['Salt', 1, 'pinch']],
    [
      'Pulse walnuts and rolled oats coarsely in a food processor.',
      'Add pitted dates, cocoa powder, vanilla, and salt; process until sticky dough clumps together.',
      'Roll firmly into 12 bite-sized spheres.',
      'Chill 20 minutes before enjoying.',
    ]
  ),
  makeRecipe(
    'rec-247', 'Ginger Molasses Cookies',
    'Soft chewy deeply spiced holiday cookies sparkling with coarse sugar cracks.',
    'American', 'egg-based', 15, 10, 'Easy', 12, '',
    [['All-Purpose Flour', 1.75, 'cups'], ['Butter', 0.5, 'cup'], ['Molasses', 0.25, 'cup'], ['Brown Sugar', 0.66, 'cup'], ['Ginger', 1.5, 'tsp']],
    [['Cinnamon', 1, 'tsp'], ['Egg', 1, 'pc'], ['Baking Soda', 1, 'tsp']],
    [
      'Cream butter and brown sugar until fluffy, then beat in molasses and egg.',
      'Stir in flour, ground ginger, cinnamon, baking soda, and salt.',
      'Roll dough balls in extra sugar and place well apart on a lined tray.',
      'Bake at 175°C (350°F) 9 to 10 minutes until crinkly and fragrant.',
    ]
  ),
  makeRecipe(
    'rec-248', 'Vanilla Tapioca Pudding',
    'Silky comforting classic dessert packed with tender translucent tapioca pearls.',
    'International', 'egg-based', 10, 22, 'Easy', 4, '',
    [['Tapioca Pearls', 0.33, 'cup'], ['Milk', 2.5, 'cups'], ['Sugar', 0.33, 'cup'], ['Egg', 1, 'pc'], ['Vanilla Extract', 1, 'tsp']],
    [['Salt', 1, 'pinch']],
    [
      'Soak small tapioca pearls in 1 cup water 20 minutes, then drain.',
      'Simmer pearls in milk and pinch of salt 12 minutes, stirring often, until soft.',
      'Whisk egg with sugar, temper slowly with warm milk mixture, and return to low heat 3 minutes to thicken.',
      'Remove from heat, stir in vanilla, and serve warm or chilled.',
    ]
  ),
  makeRecipe(
    'rec-249', 'Watermelon Mint Granita',
    'Sparkling icy ruby Italian shaved-ice refresher bursting with sweet watermelon and fresh lime.',
    'Italian', 'vegan', 10, 0, 'Easy', 4, '',
    [['Watermelon', 4, 'cups'], ['Lime Juice', 2, 'tbsp'], ['Mint', 8, 'leaves'], ['Sugar', 1, 'tbsp']],
    [],
    [
      'Blend seedless watermelon, lime juice, sugar, and fresh mint leaves until smooth.',
      'Pour shallowly into a wide freezer-safe baking dish.',
      'Freeze 3 hours, scraping vigorously with a fork every 45 minutes into fluffy pink ice crystals.',
      'Spoon immediately into chilled glasses.',
    ]
  ),
  makeRecipe(
    'rec-250', 'Espresso Chocolate Bark',
    'Snappable bittersweet dark chocolate studded with roasted almonds, flaky salt, and crisp coffee beans.',
    'International', 'vegan', 10, 0, 'Easy', 8, '',
    [['Dark Chocolate', 250, 'g'], ['Almonds', 0.5, 'cup'], ['Espresso Beans', 2, 'tbsp']],
    [['Sea Salt', 0.25, 'tsp']],
    [
      'Melt dark chocolate gently in a heatproof bowl until smooth and glossy.',
      'Spread evenly into a thin rectangle on a parchment-lined baking sheet.',
      'Scatter toasted chopped almonds, lightly crushed espresso beans, and flaky sea salt.',
      'Chill 45 minutes until solid, then break into rustic shards.',
    ]
  ),
  makeRecipe(
    'rec-251', 'Italian Olive Oil Cake',
    'Rustic golden tender crumb cake infused with fruity extra-virgin olive oil and citrus zest.',
    'Italian', 'egg-based', 15, 38, 'Easy', 8, '',
    [['All-Purpose Flour', 1.5, 'cups'], ['Olive Oil', 0.5, 'cup'], ['Sugar', 0.75, 'cup'], ['Egg', 2, 'pcs'], ['Milk', 0.5, 'cup']],
    [['Lemon Zest', 1, 'tbsp'], ['Baking Powder', 1.5, 'tsp'], ['Vanilla Extract', 1, 'tsp']],
    [
      'Whisk olive oil, sugar, eggs, lemon zest, milk, and vanilla thoroughly.',
      'Fold in flour, baking powder, and salt until just combined.',
      'Pour into a lined 8-inch round cake pan and bake at 175°C (350°F) 35 to 38 minutes.',
      'Cool completely and dust lightly with powdered sugar.',
    ]
  ),
  makeRecipe(
    'rec-252', 'Baked Rice Custard',
    'Silky spiced comforting British custard baked in a gentle golden skin with nutmeg.',
    'British', 'vegetarian', 5, 65, 'Easy', 4, '',
    [['Short-Grain Rice', 0.33, 'cup'], ['Milk', 3, 'cups'], ['Sugar', 0.25, 'cup'], ['Butter', 1, 'tbsp'], ['Nutmeg', 0.25, 'tsp']],
    [],
    [
      'Rinse short-grain rice and place in a buttered baking dish with sugar and milk.',
      'Dot the surface with butter and grate nutmeg generously over top.',
      'Bake at 150°C (300°F) 60 to 65 minutes until tender, creamy, and crowned with a light golden crust.',
      'Serve warm straight from the dish.',
    ]
  ),
  makeRecipe(
    'rec-253', 'Warm Chocolate Mug Cake',
    'Single-serving fluffy rich chocolate cake baked in 90 seconds from pantry staples.',
    'American', 'vegan', 3, 2, 'Easy', 1, '',
    [['All-Purpose Flour', 3, 'tbsp'], ['Cocoa Powder', 1.5, 'tbsp'], ['Sugar', 2, 'tbsp'], ['Almond Milk', 3, 'tbsp'], ['Oil', 1, 'tbsp']],
    [['Baking Powder', 0.25, 'tsp'], ['Chocolate Chips', 1, 'tbsp']],
    [
      'Whisk flour, cocoa powder, sugar, baking powder, and pinch of salt directly in a microwave-safe mug.',
      'Stir in almond milk and oil until smooth and lump-free.',
      'Drop dark chocolate chips right into the center.',
      'Microwave on high 75 to 90 seconds until puffed; rest 1 minute before digging in.',
    ]
  ),
  makeRecipe(
    'rec-254', 'Turkish Sutlac',
    'Caramelized oven-broiled Turkish milk rice pudding lightly thickened and chilled silky.',
    'Turkish', 'vegetarian', 10, 40, 'Medium', 4, '',
    [['Rice', 0.33, 'cup'], ['Milk', 3, 'cups'], ['Sugar', 0.4, 'cup'], ['Cornstarch', 1.5, 'tbsp']],
    [['Vanilla Extract', 1, 'tsp'], ['Pistachios', 1, 'tbsp']],
    [
      'Simmer rinsed rice in water until soft and water absorbs.',
      'Add milk and sugar; simmer 15 minutes, then stir in cornstarch slurry until slightly thickened.',
      'Ladle into ovenproof ramekins and broil 4 minutes until tops blister dark golden brown.',
      'Chill thoroughly and top with crushed pistachios.',
    ]
  ),
  makeRecipe(
    'rec-255', 'Coconut Chia Mango Parfait',
    'Tropical layered pudding combining silky coconut-chia cream and sunlit diced mango.',
    'International', 'vegan', 8, 0, 'Easy', 2, '',
    [['Chia Seeds', 0.25, 'cup'], ['Coconut Milk', 1, 'cup'], ['Mango', 1, 'ripe'], ['Maple Syrup', 1, 'tbsp']],
    [['Lime Zest', 0.5, 'tsp']],
    [
      'Whisk chia seeds, coconut milk, and maple syrup thoroughly; chill at least 3 hours until thick.',
      'Puree half the ripe mango smoothly and dice the other half.',
      'Layer coconut chia pudding, mango puree, and diced mango inside two clear glasses.',
      'Finish with fresh lime zest and serve chilled.',
    ]
  ),
];
