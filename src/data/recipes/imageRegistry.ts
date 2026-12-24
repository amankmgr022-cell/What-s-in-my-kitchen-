export interface RecipeImageMeta {
  url: string;
  credit: string;
  sourceUrl: string;
}

export const HERO_SPREAD_IMAGE = '/src/assets/images/hero_kitchen_spread_1797997564434.jpg';
export const COLOURFUL_FOOD_HERO_IMAGE = '/src/assets/images/colourful_food_hero_1797998464678.jpg';

const local = (url: string, credit: string): RecipeImageMeta => ({
  url,
  credit,
  sourceUrl: '',
});

const wc = (file: string, credit = 'Wikimedia Commons contributor (CC BY-SA / Public Domain)'): RecipeImageMeta => ({
  url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=800`,
  credit,
  sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
});

const fallbackImg = (): RecipeImageMeta => ({
  url: '',
  credit: 'Built-in dish illustration',
  sourceUrl: '',
});

export const RECIPE_IMAGES: Record<string, RecipeImageMeta> = {
  // Flagship locally generated editorial photography (always available offline & in sandbox)
  paneerButterMasala: local('/src/assets/images/dish_paneer_masala_1797997565033.jpg', 'Original kitchen photography'),
  margheritaPizza: local('/src/assets/images/dish_margherita_pizza_1797997564808.jpg', 'Original kitchen photography'),
  padThai: local('/src/assets/images/dish_shrimp_pad_thai_1797997566372.jpg', 'Original kitchen photography'),
  shakshuka: local('/src/assets/images/dish_shakshuka_skillet_1797997566243.jpg', 'Original kitchen photography'),
  blackBeanTacos: local('/src/assets/images/dish_black_bean_tacos_1797997565763.jpg', 'Original kitchen photography'),

  // Dish-specific Wikimedia Commons photography with attribution & resilient SVG fallback
  alooGobi: wc('Aloo_gobi.jpg'),
  chanaMasala: wc('Chana_masala.jpg'),
  dalTadka: wc('Dal_Tadka-Delhi.jpg'),
  palakPaneer: wc('Palak_Paneer_(Cottage_cheese_in_spinach_gravy).jpg'),
  vegBiryani: wc('Vegetable_Biryani.JPG'),
  masalaOmelette: wc('Masala_Omelette.jpg'),
  butterChicken: wc('Chicken_makhani.jpg'),
  chickenBiryani: wc('Chicken_Biryani_in_plate.jpg'),
  eggCurry: wc('Egg_curry.jpg'),
  fishCurry: wc('FISH_CURRY.jpg'),
  jeeraAloo: wc('Jeera_aloo.jpg'),
  keemaMatar: wc('Keema_Matar_(a_dish_from_India).jpg'),
  bhindiMasala: wc('Bhindi_Masala.jpg'),

  aglioOlio: wc('Spaghetti_aglio_e_olio.jpg'),
  arrabbiata: wc('Penne_Arrabbiata.jpg'),
  mushroomRisotto: wc("Mushroom_risotto_(3990739885).jpg", "Karen and Brad Emerson (CC BY 2.0, Wikimedia Commons)"),
  caprese: wc('Caprese_salad_(3124173496).jpg'),
  pestoPasta: wc("Basil_pesto_pasta.jpg", "Shreya13jain / CC BY-SA 4.0 (Wikimedia Commons)"),
  carbonara: wc('Spaghetti_carbonara.jpg'),
  chickenParm: wc('Chicken_parmesan.jpg'),
  shrimpPasta: wc("Shrimp_scampi.jpg", "Jon Sullivan (Public domain, Wikimedia Commons)"),
  minestrone: wc('Minestrone_soup.jpg'),
  eggplantParm: wc('Parmigiana_di_melanzane.jpg'),
  tomatoSpinachPasta: wc("Spinach_pasta_(3383218355).jpg", "Karen and Brad Emerson (CC BY 2.0, Wikimedia Commons)"),

  friedRice: wc('Fried_rice_with_vegetables.jpg'),
  eggFriedRice: wc('Egg_fried_rice.jpg'),
  kungPao: wc('Kung_Pao_chicken_(western_version)_-1.jpg'),
  hakkaNoodles: wc('Hakka_noodles.JPG'),
  mapoTofu: wc('Mapo_Tofu.jpg'),
  garlicBroccoli: wc("Stir-fried_broccoli.jpg", "Fumikas Sagisavas (CC0, Wikimedia Commons)"),
  eggDropSoup: wc('Egg_drop_soup_(cropped).jpg'),
  sweetSourChicken: wc('Sweet_and_Sour_Chicken.JPG'),
  sesameShrimp: wc("Stir_fried_shrimp_and_shredded_veggies_in_a_chili_garlic_sauce_over_noodles_(6982930541).jpg", "jeffreyw (CC BY 2.0, Wikimedia Commons)"),
  beefBroccoli: wc('Beef_and_broccoli.jpg'),

  teriyakiChicken: wc('Chicken_teriyaki.jpg'),
  misoSoup: wc('Miso_Soup.jpg'),
  salmonTeriyaki: wc("Teriyaki_salmon.jpg", "JIP (CC BY-SA 4.0, Wikimedia Commons)"),
  ramenBowl: wc("Japanese_Ramen_Noodle_Soup,_Bangkok,_Thailand.jpg", "Vyacheslav Argenberg / CC BY 4.0 (Wikimedia Commons)"),
  tofuDonburi: wc("Rice_bowl_topped_with_tofu_(7960798384).jpg", "pelican from Tokyo (CC BY-SA 2.0, Wikimedia Commons)"),
  tamagoyaki: wc('Tamagoyaki_by_naotakem_in_Tokyo.jpg'),
  sushiBowl: wc("Chirashizushi_-_Hokkai_bento_by_rhosoi.jpg", "rhosoi (CC BY 2.0, Wikimedia Commons)"),
  chickenKatsu: wc("Matsunoya_W_Mega_Chicken_Katsu_Set_20200923-04.jpg", "円周率３パーセント (CC BY-SA 4.0, Wikimedia Commons)"),
  edamameBowl: wc("Corn_And_Edamame_Sesame_Salad_(140491193).jpeg", "J Doll / CC BY 3.0 (Wikimedia Commons)"),
  tempura: wc('Tempura_02.jpg'),

  fajitas: wc('Fajitas.jpg'),
  quesadilla: wc('Quesadilla_with_tortilla_chips_and_guacamole.jpg'),
  huevosRancheros: wc('Huevos_Rancheros_(21154811594).jpg'),
  guacamole: wc('Guacamole_IMGP1271.jpg'),
  mexicanRice: wc("Mexican_rice_and_beans_rotated.jpg", "Maryam S. (CC BY 2.0, Wikimedia Commons)"),
  fishTacos: wc("Fish_taco-1.jpg", "Leo Chiou (CC BY-SA 4.0, Wikimedia Commons)"),
  burritoBowl: wc("Chicken_burrito_bowl,_Surcheros.jpg", "Michael Rivera (CC BY-SA 4.0, Wikimedia Commons)"),
  cornSalad: wc("Salat_af_majs,_peberfrugt,_bladselleri_og_chili_(5344019296).jpg", "cyclonebill from Copenhagen, Denmark / CC BY-SA 2.0 (Wikimedia Commons)"),
  enchiladaSkillet: wc("Chicken_enchilada_(3110266338).jpg", "Geoff Peters from Vancouver (CC BY 2.0, Wikimedia Commons)"),

  greekSalad: wc('Greek_Salad.jpg'),
  hummus: wc('Homemade_hummus_and_pita_01.jpg'),
  falafelBowl: wc('Falafel_with_Hummus.jpg'),
  lemonChicken: wc("Lemon_chicken_dinner_food_cooking.jpg", "Jon Sullivan (Public domain, Wikimedia Commons)"),
  bakedSalmon: wc("Baked_salmon.JPG", "BrokenSphere (CC BY-SA 3.0, Wikimedia Commons)"),
  tzatziki: wc('Tzatziki_meze_or_appetizer,_also_used_as_a_sauce.jpg'),
  quinoaBowl: wc("Chickpea_quinoa_pilaf_(41367978140).jpg", "Joey Doll (CC BY 2.0, Wikimedia Commons)"),
  spinachOmelette: wc("Spinach_omelette_(3278835124).jpg", "David Pursehouse from Kawasaki (CC BY 2.0, Wikimedia Commons)"),
  couscousSalad: wc("Couscous_salad_(8863796237).jpg", "Suzette - www.suzette.nu from Arnhem (CC BY 2.0, Wikimedia Commons)"),

  thaiVegCurry: wc("Vegetable_curry_(1070688887).jpg", "pelican from Tokyo (CC BY-SA 2.0, Wikimedia Commons)"),
  thaiBasilChicken: wc("Thai_basil_chicken_(20976874546).jpg", "Luca Nebuloni (CC BY 2.0, Wikimedia Commons)"),
  tomKha: fallbackImg(),
  peanutNoodles: wc("Peanut_noodles_(4260867491).jpg", "Karen and Brad Emerson (CC BY 2.0, Wikimedia Commons)"),
  pineappleRice: wc("Pineapple_fried_rice_at_Banana_Leaf_in_Milpitas,_California.jpg", "Grendelkhan (CC BY-SA 4.0, Wikimedia Commons)"),
  thaiRedCurry: wc("Red_curry_chicken,_Meiwenti,_53_Rue_de_Richelieu,_75001_Paris,_January_2016.jpg", "Guilhem Vellut from Paris (CC BY 2.0, Wikimedia Commons)"),
  basilTofu: fallbackImg(),
  thaiLarb: wc('Larb_Gai_with_Rice_-_Mint_Thai_AUD12_(5799807438).jpg'),
  garlicPrawns: wc("Garlic_prawns_and_French_fries_with_pepper_-_Auckland,_New_Zealand.jpg", "Daderot (CC0, Wikimedia Commons)"),

  cheeseburger: wc('Cheeseburger.jpg'),
  blackBeanBurger: wc("Black_bean_burger_with_home_fries.jpg", "Bing from Boston (CC BY 2.0, Wikimedia Commons)"),
  macAndCheese: wc('Macaroni_and_cheese.jpg'),
  grilledCheeseSoup: wc('Grilled_cheese_sandwich.jpg'),
  pancakes: wc('Stack_of_pancakes.jpg'),
  avocadoToastEggs: wc('Avocado_toast.jpg'),
  honeyMustardSalad: wc('Chicken_salad.jpg'),
  mashedPotatoes: wc('Mashed_potatoes.jpg'),
  tunaMelt: wc("Tuna_melt_sandwich_with_fries.jpg", "kweez mcG from London (CC BY 2.0, Wikimedia Commons)"),
  appleOats: wc("Apple_cinnamon_oatmeal.jpg", "Shisma (CC BY 4.0, Wikimedia Commons)"),

  babaGanoush: wc("Baba_Ganoush_05of05_(8735238183).jpg", "Breville USA (CC BY 2.0, Wikimedia Commons)"),
  redLentilSoup: wc('Lentil_soup.jpg'),
  shawarmaBowl: wc("Chicken_Shawarma_and_shawarma_bowl.jpg", "Cloud2225 / CC BY-SA 4.0 (Wikimedia Commons)"),
  tabbouleh: wc('Traditional_Tabbouleh.JPG'),
  mujadara: wc("Liat_Portal_for_Foodie_Disorder_-_Mujaddara_with_Israeli_Salad_and_Beet_Salad.jpg", "HaJunkiyada / CC BY-SA 4.0 (Wikimedia Commons)"),
  kofta: fallbackImg(),
  fattoush: wc('Fattoush.JPG'),

  bibimbap: wc("Dolsot_bibimbap,_Hangang,_Paris_001.jpg", "Guilhem Vellut from Paris (CC BY 2.0, Wikimedia Commons)"),
  tortillaPatatas: wc('Tortilla_de_patatas.jpg'),
  ratatouille: wc('Ratatouille-Dish.jpg'),
  gochujangBeef: wc("Beef_bulgogi_-_Cambridge,_MA.jpg", "Daderot (CC0, Wikimedia Commons)"),
  lemongrassChicken: wc("Lemongrass_chicken_at_Quan_Nem_Ninh_Hoa,_Sacramento.jpg", "Brian Bilek (CC BY-SA 2.0, Wikimedia Commons)"),
  menemen: wc('Menemen_in_a_sahan.jpg'),
  blackBeanStew: fallbackImg(),
};
