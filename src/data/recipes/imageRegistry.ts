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
  mushroomRisotto: wc('Risotto_ai_funghi.jpg'),
  caprese: wc('Caprese_salad_(3124173496).jpg'),
  pestoPasta: wc('Pesto_Pasta.jpg'),
  carbonara: wc('Spaghetti_carbonara.jpg'),
  chickenParm: wc('Chicken_parmesan.jpg'),
  shrimpPasta: wc('Shrimp_scampi_linguine.jpg'),
  minestrone: wc('Minestrone_soup.jpg'),
  eggplantParm: wc('Parmigiana_di_melanzane.jpg'),
  tomatoSpinachPasta: wc('Pasta_all´arrabbiata_(5863855957).jpg'),

  friedRice: wc('Fried_rice_with_vegetables.jpg'),
  eggFriedRice: wc('Egg_fried_rice.jpg'),
  kungPao: wc('Kung_Pao_chicken_(western_version)_-1.jpg'),
  hakkaNoodles: wc('Hakka_noodles.JPG'),
  mapoTofu: wc('Mapo_Tofu.jpg'),
  garlicBroccoli: wc('Broccoli_with_garlic_sauce.jpg'),
  eggDropSoup: wc('Egg_drop_soup_(cropped).jpg'),
  sweetSourChicken: wc('Sweet_and_Sour_Chicken.JPG'),
  sesameShrimp: wc('Stir_fried_shrimp.jpg'),
  beefBroccoli: wc('Beef_and_broccoli.jpg'),

  teriyakiChicken: wc('Chicken_teriyaki.jpg'),
  misoSoup: wc('Miso_Soup.jpg'),
  salmonTeriyaki: wc('Salmon_teriyaki.jpg'),
  ramenBowl: wc('Fresh_ramen_noodle_001.jpg'),
  tofuDonburi: wc('Tofu_donburi.jpg'),
  tamagoyaki: wc('Tamagoyaki_by_naotakem_in_Tokyo.jpg'),
  sushiBowl: wc('Chirashizushi.jpg'),
  chickenKatsu: wc('Chicken_katsu.jpg'),
  edamameBowl: wc('Edamame_beans.jpg'),
  tempura: wc('Tempura_02.jpg'),

  fajitas: wc('Fajitas.jpg'),
  quesadilla: wc('Quesadilla_with_tortilla_chips_and_guacamole.jpg'),
  huevosRancheros: wc('Huevos_Rancheros_(21154811594).jpg'),
  guacamole: wc('Guacamole_IMGP1271.jpg'),
  mexicanRice: wc('Arroz_rojo.jpg'),
  fishTacos: wc('Fish_tacos.jpg'),
  burritoBowl: wc('Burrito_bowl.jpg'),
  cornSalad: wc('Esquites.jpg'),
  enchiladaSkillet: wc('Quesadilla_de_frijoles.jpg'),

  greekSalad: wc('Greek_Salad.jpg'),
  hummus: wc('Homemade_hummus_and_pita_01.jpg'),
  falafelBowl: wc('Falafel_with_Hummus.jpg'),
  lemonChicken: wc('Grilled_chicken_breast.jpg'),
  bakedSalmon: wc('Baked_salmon.jpg'),
  tzatziki: wc('Tzatziki_meze_or_appetizer,_also_used_as_a_sauce.jpg'),
  quinoaBowl: wc('Quinoa_salad.jpg'),
  spinachOmelette: wc('Spinach_omelette.jpg'),
  couscousSalad: wc('Couscous_salad.jpg'),

  thaiVegCurry: wc('Thai_Green_Curry,JasminRice,Chilli_Basil_Chicken_,_HomeMade.jpg'),
  thaiBasilChicken: wc('Phat_kaphrao_kai.jpg'),
  tomKha: wc('Tom_kha_kai.jpg'),
  peanutNoodles: wc('Peanut_noodles.jpg'),
  pineappleRice: wc('Pineapple_fried_rice.jpg'),
  thaiRedCurry: wc('Thai_red_curry.jpg'),
  basilTofu: wc('Pad_kra_pao_tofu.jpg'),
  thaiLarb: wc('Larb_Gai_with_Rice_-_Mint_Thai_AUD12_(5799807438).jpg'),
  garlicPrawns: wc('Garlic_butter_shrimp.jpg'),

  cheeseburger: wc('Cheeseburger.jpg'),
  blackBeanBurger: wc('Black_bean_burger.jpg'),
  macAndCheese: wc('Macaroni_and_cheese.jpg'),
  grilledCheeseSoup: wc('Grilled_cheese_sandwich.jpg'),
  pancakes: wc('Stack_of_pancakes.jpg'),
  avocadoToastEggs: wc('Avocado_toast.jpg'),
  honeyMustardSalad: wc('Chicken_salad.jpg'),
  mashedPotatoes: wc('Mashed_potatoes.jpg'),
  tunaMelt: wc('Grilled_Cheese_Sandwich_(16938984390).jpg'),
  appleOats: wc('Healthy_Oatmeal_with_Berries.jpg'),

  babaGanoush: wc('Baba_ganoush.jpg'),
  redLentilSoup: wc('Lentil_soup.jpg'),
  shawarmaBowl: wc('Shawarma_2.jpg'),
  tabbouleh: wc('Traditional_Tabbouleh.JPG'),
  mujadara: wc('Mujadara.jpg'),
  kofta: wc('Kofta_Curry_(cropped).JPG'),
  fattoush: wc('Fattoush.JPG'),

  bibimbap: wc('Dolsot_bibimbap_LArbre_de_Sel_Paris_26_August_2016_003.jpg'),
  tortillaPatatas: wc('Tortilla_de_patatas.jpg'),
  ratatouille: wc('Ratatouille-Dish.jpg'),
  gochujangBeef: wc('Bulgogi_bowl.jpg'),
  lemongrassChicken: wc('Vietnamese_grilled_chicken.jpg'),
  menemen: wc('Menemen_in_a_sahan.jpg'),
  blackBeanStew: wc('Feijoada_2008.JPG'),
};
