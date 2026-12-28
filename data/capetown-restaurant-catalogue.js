// CapeTown restaurant catalogue supplied by the restaurant owner.
// Prices are in Rwandan francs (RWF). Product names and category spellings are preserved.
const groups = [
  {
    "category": "BEERS",
    "categoryDescription": "Chilled beer and cider selections served cold.",
    "items": [
      {
        "name": "Guinness",
        "price": 2500
      },
      {
        "name": "Goldberg",
        "price": 2500
      },
      {
        "name": "Tusker",
        "price": 2500
      },
      {
        "name": "Heineken",
        "price": 2500
      },
      {
        "name": "Amstel",
        "price": 2000
      },
      {
        "name": "Virunga Mist",
        "price": 2000
      },
      {
        "name": "Skol",
        "price": 2000
      },
      {
        "name": "Leffe",
        "price": 4000
      },
      {
        "name": "Smirnoff Ice",
        "price": 3000
      },
      {
        "name": "Smirnoff",
        "price": 4000
      },
      {
        "name": "Milano Vodka",
        "price": 4000
      },
      {
        "name": "Savanna",
        "price": 5000
      },
      {
        "name": "Redbull",
        "price": 4000
      }
    ]
  },
  {
    "category": "SPIRITS",
    "categoryDescription": "Premium whiskies and spirits, available by bottle or shot.",
    "items": [
      {
        "name": "Chivas Regal 18 Years (Bottle)",
        "price": 80000
      },
      {
        "name": "Chivas Regal 18 Years (Shot)",
        "price": 5000
      },
      {
        "name": "Black Label (Bottle)",
        "price": 90000
      },
      {
        "name": "Black Label (Shot)",
        "price": 4000
      },
      {
        "name": "Jameson Irish Whiskey (Bottle)",
        "price": 70000
      },
      {
        "name": "Jameson Irish Whiskey (Shot)",
        "price": 4000
      },
      {
        "name": "Jameson Black Barrel (Bottle)",
        "price": 100000
      },
      {
        "name": "Jameson Black Barrel (Shot)",
        "price": 5000
      }
    ]
  },
  {
    "category": "VODKA",
    "categoryDescription": "Vodka selections served by bottle or shot.",
    "items": [
      {
        "name": "Absolute Vodka (Bottle)",
        "price": 60000
      },
      {
        "name": "Absolute Vodka (Shot)",
        "price": 3000
      }
    ]
  },
  {
    "category": "GIN",
    "categoryDescription": "Gin selections served by bottle or shot.",
    "items": [
      {
        "name": "Blue Boner (Bottle)",
        "price": 35000
      },
      {
        "name": "Blue Boner (Shot)",
        "price": 3000
      },
      {
        "name": "Beefeater (Bottle)",
        "price": 60000
      },
      {
        "name": "Beefeater (Shot)",
        "price": 3000
      },
      {
        "name": "Gordon's (Bottle)",
        "price": 60000
      },
      {
        "name": "Gordon's (Shot)",
        "price": 3000
      },
      {
        "name": "Gibson (Bottle)",
        "price": 50000
      },
      {
        "name": "Gibson (Shot)",
        "price": 3000
      }
    ]
  },
  {
    "category": "TEQUILA",
    "categoryDescription": "Tequila selections served by bottle or shot.",
    "items": [
      {
        "name": "Camino (Bottle)",
        "price": 50000
      },
      {
        "name": "Camino (Shot)",
        "price": 3000
      },
      {
        "name": "Olmeca Silver (Bottle)",
        "price": 110000
      },
      {
        "name": "Olmeca Silver (Shot)",
        "price": 4000
      }
    ]
  },
  {
    "category": "RUM",
    "categoryDescription": "Rum selections served by bottle or shot.",
    "items": [
      {
        "name": "Martini (Bottle)",
        "price": 50000
      },
      {
        "name": "Martini (Shot)",
        "price": 3000
      }
    ]
  },
  {
    "category": "LIQUOR",
    "categoryDescription": "Liqueurs served by bottle or shot.",
    "items": [
      {
        "name": "Malibu (Bottle)",
        "price": 50000
      },
      {
        "name": "Malibu (Shot)",
        "price": 5000
      },
      {
        "name": "Amarula (Bottle)",
        "price": 60000
      },
      {
        "name": "Amarula (Shot)",
        "price": 5000
      },
      {
        "name": "Espresso Bottega (Bottle)",
        "price": 60000
      },
      {
        "name": "Espresso Bottega (Shot)",
        "price": 5000
      }
    ]
  },
  {
    "category": "RED WINE",
    "categoryDescription": "Red wine bottles selected for CapeTown guests.",
    "items": [
      {
        "name": "Lamothe Parrot",
        "price": 25000
      },
      {
        "name": "Maison j.grandet",
        "price": 25000
      },
      {
        "name": "CH Valac",
        "price": 25000
      },
      {
        "name": "Monte rosso",
        "price": 25000
      },
      {
        "name": "Cellar Cask",
        "price": 25000
      },
      {
        "name": "Pinta Negra (Red)",
        "price": 25000
      }
    ]
  },
  {
    "category": "WHITE WINE",
    "categoryDescription": "White wine selections.",
    "items": [
      {
        "name": "Four Cousins",
        "price": 25000
      },
      {
        "name": "Pinta Negra (White)",
        "price": 25000
      }
    ]
  },
  {
    "category": "WINE BY GLASS",
    "categoryDescription": "Wine served by the glass.",
    "items": [
      {
        "name": "Drostdy (Glass)",
        "price": 5000
      },
      {
        "name": "Cellar cask (Glass)",
        "price": 5000
      }
    ]
  },
  {
    "category": "COFFEE",
    "categoryDescription": "Freshly prepared espresso drinks and hot coffee.",
    "items": [
      {
        "name": "Espresso",
        "price": 2000
      },
      {
        "name": "Americano",
        "price": 3000
      },
      {
        "name": "Latte",
        "price": 5000
      },
      {
        "name": "Cappuccino",
        "price": 5000
      },
      {
        "name": "Mocha",
        "price": 6000
      },
      {
        "name": "Hot Chocolate",
        "price": 6000
      },
      {
        "name": "Machiato",
        "price": 3000
      }
    ]
  },
  {
    "category": "TEA",
    "categoryDescription": "Hot tea selections and warming infusions.",
    "items": [
      {
        "name": "African Tea",
        "price": 5000
      },
      {
        "name": "English Tea",
        "price": 3000
      },
      {
        "name": "Hot Milk",
        "price": 3000
      },
      {
        "name": "Spice Tea",
        "price": 5000
      },
      {
        "name": "Jinger Tea",
        "price": 3000
      },
      {
        "name": "Black Tea",
        "price": 3000
      },
      {
        "name": "Lemon Tea",
        "price": 3000
      },
      {
        "name": "Green Tea",
        "price": 3000
      }
    ]
  },
  {
    "category": "SOFT DRINKS",
    "categoryDescription": "Chilled soft drinks and bottled water.",
    "items": [
      {
        "name": "Panache",
        "price": 1500
      },
      {
        "name": "Fanta",
        "price": 1500
      },
      {
        "name": "Fanta 50cl",
        "price": 2000
      },
      {
        "name": "Water",
        "price": 1000
      }
    ]
  },
  {
    "category": "FRESH JUICE",
    "categoryDescription": "Freshly prepared fruit juices and refreshing blends.",
    "items": [
      {
        "name": "Mango Juice",
        "price": 5000
      },
      {
        "name": "Passion Juice",
        "price": 5000
      },
      {
        "name": "Pineapple Juice",
        "price": 5000
      },
      {
        "name": "Watermelon Juice",
        "price": 5000
      },
      {
        "name": "Orange Juice",
        "price": 5000
      },
      {
        "name": "Mocktail Juice",
        "price": 6000
      },
      {
        "name": "Detox",
        "price": 6000
      }
    ]
  },
  {
    "category": "SMOOTHIES",
    "categoryDescription": "Fresh fruit smoothies blended to order.",
    "items": [
      {
        "name": "Passion Fruit Smoothies",
        "price": 6000
      },
      {
        "name": "Banana Smoothies",
        "price": 6000
      },
      {
        "name": "Mixed Fruit Smoothies",
        "price": 8000
      },
      {
        "name": "Mango Smoothies",
        "price": 6000
      }
    ]
  },
  {
    "category": "MILK SHAKES",
    "categoryDescription": "Creamy chilled milkshakes.",
    "items": [
      {
        "name": "Vanilla Milk Shake",
        "price": 6000
      },
      {
        "name": "Chocolate Milk Shake",
        "price": 6000
      },
      {
        "name": "Strawberry Milk Shake",
        "price": 6000
      }
    ]
  },
  {
    "category": "LIGHT BITES",
    "categoryDescription": "Small plates and snacks, freshly prepared for sharing.",
    "items": [
      {
        "name": "Vegetable samosa (3pcs)",
        "price": 3000
      },
      {
        "name": "Chicken spring roll (3pcs)",
        "price": 8000
      },
      {
        "name": "Fish Finger (4pcs)",
        "price": 8000
      },
      {
        "name": "Meatballs (3pcs)",
        "price": 3000
      },
      {
        "name": "Spicy chicken wings",
        "price": 8000
      },
      {
        "name": "Chicken lollipop",
        "price": 7000
      }
    ]
  },
  {
    "category": "CAPE TOWN GRILLS",
    "categoryDescription": "Char-grilled favourites and CapeTown barbecue specialities.",
    "items": [
      {
        "name": "Goat brouchette",
        "price": 3000
      },
      {
        "name": "Beef brouchette",
        "price": 3000
      },
      {
        "name": "Fish brouchette",
        "price": 5000
      },
      {
        "name": "Chicken brouchette",
        "price": 4000
      },
      {
        "name": "Zingaro brouchette",
        "price": 3500
      },
      {
        "name": "Nyamacoma Leg",
        "price": 20000
      },
      {
        "name": "Akabenzi",
        "price": 6000
      },
      {
        "name": "BBQ Grilled Combo",
        "price": 30000
      },
      {
        "name": "Grilled Chicken",
        "price": 15000
      }
    ]
  },
  {
    "category": "MAIN COURSE",
    "categoryDescription": "Satisfying main dishes prepared fresh and served with complementary sides.",
    "items": [
      {
        "name": "Beef stroganoff",
        "price": 10000
      },
      {
        "name": "Beef steak",
        "price": 12000
      },
      {
        "name": "Grilled chicken leg",
        "price": 9000
      },
      {
        "name": "Grilled chicken breast",
        "price": 13000
      },
      {
        "name": "Fish stroganoff",
        "price": 12000
      },
      {
        "name": "Grilled Tilapia",
        "price": 25000
      },
      {
        "name": "Fish fillet",
        "price": 8000
      },
      {
        "name": "Chicken curry",
        "price": 10000
      },
      {
        "name": "Chicken sauce & ugali",
        "price": 7000
      },
      {
        "name": "Beef sauce & ugali",
        "price": 7000
      },
      {
        "name": "Chicken Pilau",
        "price": 5000
      }
    ]
  },
  {
    "category": "STEW DISHES",
    "categoryDescription": "Comforting slow-simmered stews.",
    "items": [
      {
        "name": "Chicken stew",
        "price": 10000
      },
      {
        "name": "Beef stew",
        "price": 10000
      },
      {
        "name": "Fish stew",
        "price": 10000
      }
    ]
  },
  {
    "category": "CAPETOWN PLATA'S",
    "categoryDescription": "CapeTown plated meals served with rice and pompsote.",
    "items": [
      {
        "name": "Beef with 1/2 Rice and Pompsote",
        "price": 15000
      },
      {
        "name": "Beef with Rice and Pompsote",
        "price": 25000
      },
      {
        "name": "Fish with 1/2 Rice and Pompsote",
        "price": 15000
      },
      {
        "name": "Fish with Rice and Pompsote",
        "price": 25000
      },
      {
        "name": "Chicken with 1/2 Rice and Pompsote",
        "price": 15000
      },
      {
        "name": "Chicken with Rice and Pompsote",
        "price": 25000
      }
    ]
  },
  {
    "category": "BURGERS",
    "categoryDescription": "Burgers served in a bun with fresh accompaniments.",
    "items": [
      {
        "name": "Beef burger",
        "price": 8000
      },
      {
        "name": "Chicken burger",
        "price": 7000
      },
      {
        "name": "Vegetable burger",
        "price": 5000
      },
      {
        "name": "Cheese burger",
        "price": 8000
      }
    ]
  },
  {
    "category": "PIZZA",
    "categoryDescription": "Oven-baked pizzas with classic toppings.",
    "items": [
      {
        "name": "Margherita Pizza (Medium)",
        "price": 10000
      },
      {
        "name": "Margherita Pizza (Large)",
        "price": 12000
      },
      {
        "name": "Hawaiian Pizza (Medium)",
        "price": 10000
      },
      {
        "name": "Hawaiian Pizza (Large)",
        "price": 12000
      },
      {
        "name": "4season Pizza (Medium)",
        "price": 12000
      },
      {
        "name": "4season Pizza (Large)",
        "price": 15000
      },
      {
        "name": "Chicken Pizza (Medium)",
        "price": 10000
      },
      {
        "name": "Chicken Pizza (Large)",
        "price": 12000
      }
    ]
  },
  {
    "category": "SOUP",
    "categoryDescription": "Warm soups prepared with selected ingredients.",
    "items": [
      {
        "name": "Fish Soup",
        "price": 7000
      },
      {
        "name": "Noddle soup",
        "price": 4000
      },
      {
        "name": "Chicken soup",
        "price": 6000
      },
      {
        "name": "Beef Soup",
        "price": 7000
      },
      {
        "name": "Cream of mushroom soup",
        "price": 5000
      },
      {
        "name": "Chicken & Matooke Broth soup",
        "price": 7000
      }
    ]
  },
  {
    "category": "PASTA",
    "categoryDescription": "Pasta dishes prepared with savoury sauces and fresh ingredients.",
    "items": [
      {
        "name": "Spaghetti Bolognese",
        "price": 8000
      },
      {
        "name": "Alfredo pasta",
        "price": 9000
      },
      {
        "name": "Penne pasta",
        "price": 9000
      },
      {
        "name": "Fried Noodles",
        "price": 7000
      },
      {
        "name": "Chicken Noodles",
        "price": 9000
      }
    ]
  }
];
function describe(name, category) {
 const n=name.replace(/\s*\([^)]*\)/g,'').trim();
 const c=category.toLowerCase();
 if (/coffee/.test(c)) return `${n} freshly prepared and served as a comforting hot beverage.`;
 if (/tea/.test(c)) return `${n} brewed fresh and served warm for a soothing refreshment.`;
 if (/juice|smoothies|milk shakes|soft drinks/.test(c)) return `${n} served chilled as a refreshing drink.`;
 if (/wine|beer|spirits|vodka|gin|tequila|rum|liquor/.test(c)) return `${n} selected for the CapeTown drinks menu; served in the listed size.`;
 if (/pizza/.test(c)) return `${n} oven-baked with a savoury topping and served hot.`;
 if (/soup/.test(c)) return `${n} served hot as a comforting bowl, prepared with its signature ingredients.`;
 if (/pasta/.test(c)) return `${n} cooked to order and finished with a savoury sauce.`;
 if (/burger/.test(c)) return `${n} served in a bun with fresh accompaniments.`;
 if (/grill/.test(c)) return `${n} seasoned and grilled for a smoky, savoury finish.`;
 if (/stew/.test(c)) return `${n} gently simmered until tender in a rich savoury sauce.`;
 if (/light bites/.test(c)) return `${n} freshly prepared as a tasty snack or sharing plate.`;
 if (/plata/.test(c)) return `${n} served as a CapeTown plate with the listed rice and pompsote portion.`;
 return `${n} freshly prepared and served hot with complementary flavours and accompaniments.`;
}
module.exports = groups.flatMap(group => group.items.map(item => ({
 category: group.category,
 categoryDescription: group.categoryDescription,
 name: item.name,
 price: item.price,
 description: describe(item.name, group.category)
})));
