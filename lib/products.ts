export type Product = { id:number; name:string; category:string; price:number; tag:string; description:string; gender:string; image:string };
const types: Record<string,string[]> = {
  Jackets:['Puffer Jacket','Quilted Jacket','Wool Coat','Bomber Jacket','Trench Coat'],
  Hoodies:['Zip Hoodie','Classic Hoodie','Oversized Hoodie','Fleece Hoodie','Pullover Hoodie'],
  Knitwear:['Cashmere Blend Sweater','Ribbed Knit','Crewneck Knit','Mock-Neck Sweater','Cardigan'],
  Sweatshirts:['Crew Sweatshirt','Half-Zip Sweatshirt','Relaxed Sweatshirt','Fleece Sweatshirt','Graphic Sweatshirt'],
  Shirts:['Oxford Shirt','Woollen Shirt','Linen Shirt','Overshirt','Casual Shirt'],
  Dresses:['Midi Dress','Shirt Dress','Evening Dress','Knit Dress','Maxi Dress'],
  Trousers:['Tailored Trousers','Wide-Leg Pants','Straight Fit Pants','Cargo Trousers','Pleated Pants'],
  Accessories:['Leather Belt','Everyday Tote','Wool Scarf','Minimal Cap','Classic Wallet']
};
export const categories = Object.keys(types);
export const products: Product[] = [
  {
    "id": 1,
    "name": "Heritage Puffer Jacket",
    "category": "Jackets",
    "price": 1711,
    "tag": "BESTSELLER",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-001.png"
  },
  {
    "id": 2,
    "name": "Heritage Zip Hoodie",
    "category": "Hoodies",
    "price": 1848,
    "tag": "",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-002.svg"
  },
  {
    "id": 3,
    "name": "Heritage Ribbed Knit",
    "category": "Knitwear",
    "price": 1985,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-003.svg"
  },
  {
    "id": 4,
    "name": "Heritage Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 2122,
    "tag": "",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-004.svg"
  },
  {
    "id": 5,
    "name": "Heritage Linen Shirt",
    "category": "Shirts",
    "price": 2259,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-005.svg"
  },
  {
    "id": 6,
    "name": "Heritage Evening Dress",
    "category": "Dresses",
    "price": 2396,
    "tag": "",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-006.svg"
  },
  {
    "id": 7,
    "name": "Heritage Cargo Trousers",
    "category": "Trousers",
    "price": 2533,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-007.svg"
  },
  {
    "id": 8,
    "name": "Heritage Minimal Cap",
    "category": "Accessories",
    "price": 2670,
    "tag": "NEW",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-008.svg"
  },
  {
    "id": 9,
    "name": "Alpine Trench Coat",
    "category": "Jackets",
    "price": 2807,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-009.svg"
  },
  {
    "id": 10,
    "name": "Alpine Pullover Hoodie",
    "category": "Hoodies",
    "price": 2944,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-010.svg"
  },
  {
    "id": 11,
    "name": "Alpine Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 1580,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-011.svg"
  },
  {
    "id": 12,
    "name": "Alpine Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 1717,
    "tag": "BESTSELLER",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-012.svg"
  },
  {
    "id": 13,
    "name": "Alpine Woollen Shirt",
    "category": "Shirts",
    "price": 1854,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-013.svg"
  },
  {
    "id": 14,
    "name": "Alpine Shirt Dress",
    "category": "Dresses",
    "price": 1991,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-014.svg"
  },
  {
    "id": 15,
    "name": "Alpine Straight Fit Pants",
    "category": "Trousers",
    "price": 2128,
    "tag": "NEW",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-015.svg"
  },
  {
    "id": 16,
    "name": "Alpine Wool Scarf",
    "category": "Accessories",
    "price": 2265,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-016.svg"
  },
  {
    "id": 17,
    "name": "Essential Bomber Jacket",
    "category": "Jackets",
    "price": 2402,
    "tag": "",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-017.svg"
  },
  {
    "id": 18,
    "name": "Essential Fleece Hoodie",
    "category": "Hoodies",
    "price": 2539,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-018.svg"
  },
  {
    "id": 19,
    "name": "Essential Cardigan",
    "category": "Knitwear",
    "price": 2676,
    "tag": "",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-019.svg"
  },
  {
    "id": 20,
    "name": "Essential Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2813,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-020.svg"
  },
  {
    "id": 21,
    "name": "Essential Oxford Shirt",
    "category": "Shirts",
    "price": 2950,
    "tag": "",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-021.svg"
  },
  {
    "id": 22,
    "name": "Essential Midi Dress",
    "category": "Dresses",
    "price": 1586,
    "tag": "NEW",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-022.svg"
  },
  {
    "id": 23,
    "name": "Essential Wide-Leg Pants",
    "category": "Trousers",
    "price": 1723,
    "tag": "BESTSELLER",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-023.svg"
  },
  {
    "id": 24,
    "name": "Essential Everyday Tote",
    "category": "Accessories",
    "price": 1860,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-024.svg"
  },
  {
    "id": 25,
    "name": "Classic Wool Coat",
    "category": "Jackets",
    "price": 1997,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-025.svg"
  },
  {
    "id": 26,
    "name": "Classic Oversized Hoodie",
    "category": "Hoodies",
    "price": 2134,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-026.svg"
  },
  {
    "id": 27,
    "name": "Classic Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 2271,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-027.svg"
  },
  {
    "id": 28,
    "name": "Classic Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 2408,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-028.svg"
  },
  {
    "id": 29,
    "name": "Classic Casual Shirt",
    "category": "Shirts",
    "price": 2545,
    "tag": "NEW",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-029.svg"
  },
  {
    "id": 30,
    "name": "Classic Maxi Dress",
    "category": "Dresses",
    "price": 2682,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-030.svg"
  },
  {
    "id": 31,
    "name": "Classic Tailored Trousers",
    "category": "Trousers",
    "price": 2819,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-031.svg"
  },
  {
    "id": 32,
    "name": "Classic Leather Belt",
    "category": "Accessories",
    "price": 2956,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-032.svg"
  },
  {
    "id": 33,
    "name": "Signature Quilted Jacket",
    "category": "Jackets",
    "price": 1592,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-033.svg"
  },
  {
    "id": 34,
    "name": "Signature Classic Hoodie",
    "category": "Hoodies",
    "price": 1729,
    "tag": "BESTSELLER",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-034.svg"
  },
  {
    "id": 35,
    "name": "Signature Crewneck Knit",
    "category": "Knitwear",
    "price": 1866,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-035.svg"
  },
  {
    "id": 36,
    "name": "Signature Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 2003,
    "tag": "NEW",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-036.svg"
  },
  {
    "id": 37,
    "name": "Signature Overshirt",
    "category": "Shirts",
    "price": 2140,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-037.svg"
  },
  {
    "id": 38,
    "name": "Signature Knit Dress",
    "category": "Dresses",
    "price": 2277,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-038.svg"
  },
  {
    "id": 39,
    "name": "Signature Pleated Pants",
    "category": "Trousers",
    "price": 2414,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-039.svg"
  },
  {
    "id": 40,
    "name": "Signature Classic Wallet",
    "category": "Accessories",
    "price": 2551,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-040.svg"
  },
  {
    "id": 41,
    "name": "Cloudweight Puffer Jacket",
    "category": "Jackets",
    "price": 2688,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-041.svg"
  },
  {
    "id": 42,
    "name": "Cloudweight Zip Hoodie",
    "category": "Hoodies",
    "price": 2825,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-042.svg"
  },
  {
    "id": 43,
    "name": "Cloudweight Ribbed Knit",
    "category": "Knitwear",
    "price": 2962,
    "tag": "NEW",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-043.svg"
  },
  {
    "id": 44,
    "name": "Cloudweight Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 1598,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-044.svg"
  },
  {
    "id": 45,
    "name": "Cloudweight Linen Shirt",
    "category": "Shirts",
    "price": 1735,
    "tag": "BESTSELLER",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-045.svg"
  },
  {
    "id": 46,
    "name": "Cloudweight Evening Dress",
    "category": "Dresses",
    "price": 1872,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-046.svg"
  },
  {
    "id": 47,
    "name": "Cloudweight Cargo Trousers",
    "category": "Trousers",
    "price": 2009,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-047.svg"
  },
  {
    "id": 48,
    "name": "Cloudweight Minimal Cap",
    "category": "Accessories",
    "price": 2146,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-048.svg"
  },
  {
    "id": 49,
    "name": "Relaxed Trench Coat",
    "category": "Jackets",
    "price": 2283,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-049.svg"
  },
  {
    "id": 50,
    "name": "Relaxed Pullover Hoodie",
    "category": "Hoodies",
    "price": 2420,
    "tag": "NEW",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-050.svg"
  },
  {
    "id": 51,
    "name": "Relaxed Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 2557,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-051.svg"
  },
  {
    "id": 52,
    "name": "Relaxed Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 2694,
    "tag": "",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-052.svg"
  },
  {
    "id": 53,
    "name": "Relaxed Woollen Shirt",
    "category": "Shirts",
    "price": 2831,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-053.svg"
  },
  {
    "id": 54,
    "name": "Relaxed Shirt Dress",
    "category": "Dresses",
    "price": 2968,
    "tag": "",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-054.svg"
  },
  {
    "id": 55,
    "name": "Relaxed Straight Fit Pants",
    "category": "Trousers",
    "price": 1604,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-055.svg"
  },
  {
    "id": 56,
    "name": "Relaxed Wool Scarf",
    "category": "Accessories",
    "price": 1741,
    "tag": "BESTSELLER",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-056.svg"
  },
  {
    "id": 57,
    "name": "Ribbed Bomber Jacket",
    "category": "Jackets",
    "price": 1878,
    "tag": "NEW",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-057.svg"
  },
  {
    "id": 58,
    "name": "Ribbed Fleece Hoodie",
    "category": "Hoodies",
    "price": 2015,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-058.svg"
  },
  {
    "id": 59,
    "name": "Ribbed Cardigan",
    "category": "Knitwear",
    "price": 2152,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-059.svg"
  },
  {
    "id": 60,
    "name": "Ribbed Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2289,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-060.svg"
  },
  {
    "id": 61,
    "name": "Ribbed Oxford Shirt",
    "category": "Shirts",
    "price": 2426,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-061.svg"
  },
  {
    "id": 62,
    "name": "Ribbed Midi Dress",
    "category": "Dresses",
    "price": 2563,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-062.svg"
  },
  {
    "id": 63,
    "name": "Ribbed Wide-Leg Pants",
    "category": "Trousers",
    "price": 2700,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-063.svg"
  },
  {
    "id": 64,
    "name": "Ribbed Everyday Tote",
    "category": "Accessories",
    "price": 2837,
    "tag": "NEW",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-064.svg"
  },
  {
    "id": 65,
    "name": "Everyday Wool Coat",
    "category": "Jackets",
    "price": 2974,
    "tag": "",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-065.svg"
  },
  {
    "id": 66,
    "name": "Everyday Oversized Hoodie",
    "category": "Hoodies",
    "price": 1610,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-066.svg"
  },
  {
    "id": 67,
    "name": "Everyday Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 1747,
    "tag": "BESTSELLER",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-067.svg"
  },
  {
    "id": 68,
    "name": "Everyday Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 1884,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-068.svg"
  },
  {
    "id": 69,
    "name": "Everyday Casual Shirt",
    "category": "Shirts",
    "price": 2021,
    "tag": "",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-069.svg"
  },
  {
    "id": 70,
    "name": "Everyday Maxi Dress",
    "category": "Dresses",
    "price": 2158,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-070.svg"
  },
  {
    "id": 71,
    "name": "Everyday Tailored Trousers",
    "category": "Trousers",
    "price": 2295,
    "tag": "NEW",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-071.svg"
  },
  {
    "id": 72,
    "name": "Everyday Leather Belt",
    "category": "Accessories",
    "price": 2432,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-072.svg"
  },
  {
    "id": 73,
    "name": "Luxe Quilted Jacket",
    "category": "Jackets",
    "price": 2569,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-073.svg"
  },
  {
    "id": 74,
    "name": "Luxe Classic Hoodie",
    "category": "Hoodies",
    "price": 2706,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-074.svg"
  },
  {
    "id": 75,
    "name": "Luxe Crewneck Knit",
    "category": "Knitwear",
    "price": 2843,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-075.svg"
  },
  {
    "id": 76,
    "name": "Luxe Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 2980,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-076.svg"
  },
  {
    "id": 77,
    "name": "Luxe Overshirt",
    "category": "Shirts",
    "price": 1616,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-077.svg"
  },
  {
    "id": 78,
    "name": "Luxe Knit Dress",
    "category": "Dresses",
    "price": 1753,
    "tag": "BESTSELLER",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-078.svg"
  },
  {
    "id": 79,
    "name": "Luxe Pleated Pants",
    "category": "Trousers",
    "price": 1890,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-079.svg"
  },
  {
    "id": 80,
    "name": "Luxe Classic Wallet",
    "category": "Accessories",
    "price": 2027,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-080.svg"
  },
  {
    "id": 81,
    "name": "Modern Puffer Jacket",
    "category": "Jackets",
    "price": 2164,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-081.svg"
  },
  {
    "id": 82,
    "name": "Modern Zip Hoodie",
    "category": "Hoodies",
    "price": 2301,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-082.svg"
  },
  {
    "id": 83,
    "name": "Modern Ribbed Knit",
    "category": "Knitwear",
    "price": 2438,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-083.svg"
  },
  {
    "id": 84,
    "name": "Modern Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 2575,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-084.svg"
  },
  {
    "id": 85,
    "name": "Modern Linen Shirt",
    "category": "Shirts",
    "price": 2712,
    "tag": "NEW",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-085.svg"
  },
  {
    "id": 86,
    "name": "Modern Evening Dress",
    "category": "Dresses",
    "price": 2849,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-086.svg"
  },
  {
    "id": 87,
    "name": "Modern Cargo Trousers",
    "category": "Trousers",
    "price": 2986,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-087.svg"
  },
  {
    "id": 88,
    "name": "Modern Minimal Cap",
    "category": "Accessories",
    "price": 1622,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-088.svg"
  },
  {
    "id": 89,
    "name": "Tailored Trench Coat",
    "category": "Jackets",
    "price": 1759,
    "tag": "BESTSELLER",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-089.svg"
  },
  {
    "id": 90,
    "name": "Tailored Pullover Hoodie",
    "category": "Hoodies",
    "price": 1896,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-090.svg"
  },
  {
    "id": 91,
    "name": "Tailored Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 2033,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-091.svg"
  },
  {
    "id": 92,
    "name": "Tailored Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 2170,
    "tag": "NEW",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-092.svg"
  },
  {
    "id": 93,
    "name": "Tailored Woollen Shirt",
    "category": "Shirts",
    "price": 2307,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-093.svg"
  },
  {
    "id": 94,
    "name": "Tailored Shirt Dress",
    "category": "Dresses",
    "price": 2444,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-094.svg"
  },
  {
    "id": 95,
    "name": "Tailored Straight Fit Pants",
    "category": "Trousers",
    "price": 2581,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-095.svg"
  },
  {
    "id": 96,
    "name": "Tailored Wool Scarf",
    "category": "Accessories",
    "price": 2718,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-096.svg"
  },
  {
    "id": 97,
    "name": "Studio Bomber Jacket",
    "category": "Jackets",
    "price": 2855,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-097.svg"
  },
  {
    "id": 98,
    "name": "Studio Fleece Hoodie",
    "category": "Hoodies",
    "price": 2992,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-098.svg"
  },
  {
    "id": 99,
    "name": "Studio Cardigan",
    "category": "Knitwear",
    "price": 1628,
    "tag": "NEW",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-099.svg"
  },
  {
    "id": 100,
    "name": "Studio Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 1765,
    "tag": "BESTSELLER",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-100.svg"
  },
  {
    "id": 101,
    "name": "Studio Oxford Shirt",
    "category": "Shirts",
    "price": 1902,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-101.svg"
  },
  {
    "id": 102,
    "name": "Studio Midi Dress",
    "category": "Dresses",
    "price": 2039,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-102.svg"
  },
  {
    "id": 103,
    "name": "Studio Wide-Leg Pants",
    "category": "Trousers",
    "price": 2176,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-103.svg"
  },
  {
    "id": 104,
    "name": "Studio Everyday Tote",
    "category": "Accessories",
    "price": 2313,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-104.svg"
  },
  {
    "id": 105,
    "name": "Weekend Wool Coat",
    "category": "Jackets",
    "price": 2450,
    "tag": "",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-105.svg"
  },
  {
    "id": 106,
    "name": "Weekend Oversized Hoodie",
    "category": "Hoodies",
    "price": 2587,
    "tag": "NEW",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-106.svg"
  },
  {
    "id": 107,
    "name": "Weekend Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 2724,
    "tag": "",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-107.svg"
  },
  {
    "id": 108,
    "name": "Weekend Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 2861,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-108.svg"
  },
  {
    "id": 109,
    "name": "Weekend Casual Shirt",
    "category": "Shirts",
    "price": 2998,
    "tag": "",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-109.svg"
  },
  {
    "id": 110,
    "name": "Weekend Maxi Dress",
    "category": "Dresses",
    "price": 1634,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-110.svg"
  },
  {
    "id": 111,
    "name": "Weekend Tailored Trousers",
    "category": "Trousers",
    "price": 1771,
    "tag": "BESTSELLER",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-111.svg"
  },
  {
    "id": 112,
    "name": "Weekend Leather Belt",
    "category": "Accessories",
    "price": 1908,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-112.svg"
  },
  {
    "id": 113,
    "name": "Urban Quilted Jacket",
    "category": "Jackets",
    "price": 2045,
    "tag": "NEW",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-113.svg"
  },
  {
    "id": 114,
    "name": "Urban Classic Hoodie",
    "category": "Hoodies",
    "price": 2182,
    "tag": "",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-114.svg"
  },
  {
    "id": 115,
    "name": "Urban Crewneck Knit",
    "category": "Knitwear",
    "price": 2319,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-115.svg"
  },
  {
    "id": 116,
    "name": "Urban Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 2456,
    "tag": "",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-116.svg"
  },
  {
    "id": 117,
    "name": "Urban Overshirt",
    "category": "Shirts",
    "price": 2593,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-117.svg"
  },
  {
    "id": 118,
    "name": "Urban Knit Dress",
    "category": "Dresses",
    "price": 2730,
    "tag": "",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-118.svg"
  },
  {
    "id": 119,
    "name": "Urban Pleated Pants",
    "category": "Trousers",
    "price": 2867,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-119.svg"
  },
  {
    "id": 120,
    "name": "Urban Classic Wallet",
    "category": "Accessories",
    "price": 1503,
    "tag": "NEW",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-120.svg"
  },
  {
    "id": 121,
    "name": "Refined Puffer Jacket",
    "category": "Jackets",
    "price": 1640,
    "tag": "",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-121.svg"
  },
  {
    "id": 122,
    "name": "Refined Zip Hoodie",
    "category": "Hoodies",
    "price": 1777,
    "tag": "BESTSELLER",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-122.svg"
  },
  {
    "id": 123,
    "name": "Refined Ribbed Knit",
    "category": "Knitwear",
    "price": 1914,
    "tag": "",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-123.svg"
  },
  {
    "id": 124,
    "name": "Refined Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 2051,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-124.svg"
  },
  {
    "id": 125,
    "name": "Refined Linen Shirt",
    "category": "Shirts",
    "price": 2188,
    "tag": "",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-125.svg"
  },
  {
    "id": 126,
    "name": "Refined Evening Dress",
    "category": "Dresses",
    "price": 2325,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-126.svg"
  },
  {
    "id": 127,
    "name": "Refined Cargo Trousers",
    "category": "Trousers",
    "price": 2462,
    "tag": "NEW",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-127.svg"
  },
  {
    "id": 128,
    "name": "Refined Minimal Cap",
    "category": "Accessories",
    "price": 2599,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-128.svg"
  },
  {
    "id": 129,
    "name": "Softtouch Trench Coat",
    "category": "Jackets",
    "price": 2736,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-129.svg"
  },
  {
    "id": 130,
    "name": "Softtouch Pullover Hoodie",
    "category": "Hoodies",
    "price": 2873,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-130.svg"
  },
  {
    "id": 131,
    "name": "Softtouch Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 1509,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-131.svg"
  },
  {
    "id": 132,
    "name": "Softtouch Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 1646,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-132.svg"
  },
  {
    "id": 133,
    "name": "Softtouch Woollen Shirt",
    "category": "Shirts",
    "price": 1783,
    "tag": "BESTSELLER",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-133.svg"
  },
  {
    "id": 134,
    "name": "Softtouch Shirt Dress",
    "category": "Dresses",
    "price": 1920,
    "tag": "NEW",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-134.svg"
  },
  {
    "id": 135,
    "name": "Softtouch Straight Fit Pants",
    "category": "Trousers",
    "price": 2057,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-135.svg"
  },
  {
    "id": 136,
    "name": "Softtouch Wool Scarf",
    "category": "Accessories",
    "price": 2194,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-136.svg"
  },
  {
    "id": 137,
    "name": "Premium Bomber Jacket",
    "category": "Jackets",
    "price": 2331,
    "tag": "",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-137.svg"
  },
  {
    "id": 138,
    "name": "Premium Fleece Hoodie",
    "category": "Hoodies",
    "price": 2468,
    "tag": "",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-138.svg"
  },
  {
    "id": 139,
    "name": "Premium Cardigan",
    "category": "Knitwear",
    "price": 2605,
    "tag": "",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-139.svg"
  },
  {
    "id": 140,
    "name": "Premium Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2742,
    "tag": "",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-140.svg"
  },
  {
    "id": 141,
    "name": "Premium Oxford Shirt",
    "category": "Shirts",
    "price": 2879,
    "tag": "NEW",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-141.svg"
  },
  {
    "id": 142,
    "name": "Premium Midi Dress",
    "category": "Dresses",
    "price": 1515,
    "tag": "",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-142.svg"
  },
  {
    "id": 143,
    "name": "Premium Wide-Leg Pants",
    "category": "Trousers",
    "price": 1652,
    "tag": "",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-143.svg"
  },
  {
    "id": 144,
    "name": "Premium Everyday Tote",
    "category": "Accessories",
    "price": 1789,
    "tag": "BESTSELLER",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-144.svg"
  },
  {
    "id": 145,
    "name": "Minimal Wool Coat",
    "category": "Jackets",
    "price": 1926,
    "tag": "",
    "description": "Men · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-145.svg"
  },
  {
    "id": 146,
    "name": "Minimal Oversized Hoodie",
    "category": "Hoodies",
    "price": 2063,
    "tag": "",
    "description": "Women · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-146.svg"
  },
  {
    "id": 147,
    "name": "Minimal Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 2200,
    "tag": "",
    "description": "Men · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-147.svg"
  },
  {
    "id": 148,
    "name": "Minimal Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 2337,
    "tag": "NEW",
    "description": "Women · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-148.svg"
  },
  {
    "id": 149,
    "name": "Minimal Casual Shirt",
    "category": "Shirts",
    "price": 2474,
    "tag": "",
    "description": "Men · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-149.svg"
  },
  {
    "id": 150,
    "name": "Minimal Maxi Dress",
    "category": "Dresses",
    "price": 2611,
    "tag": "",
    "description": "Women · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-150.svg"
  },
  {
    "id": 151,
    "name": "Minimal Tailored Trousers",
    "category": "Trousers",
    "price": 2748,
    "tag": "",
    "description": "Men · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-151.svg"
  },
  {
    "id": 152,
    "name": "Minimal Leather Belt",
    "category": "Accessories",
    "price": 2885,
    "tag": "",
    "description": "Women · minimal design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-152.svg"
  },
  {
    "id": 153,
    "name": "Timeless Quilted Jacket",
    "category": "Jackets",
    "price": 1521,
    "tag": "",
    "description": "Men · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-153.svg"
  },
  {
    "id": 154,
    "name": "Timeless Classic Hoodie",
    "category": "Hoodies",
    "price": 1658,
    "tag": "",
    "description": "Women · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-154.svg"
  },
  {
    "id": 155,
    "name": "Timeless Crewneck Knit",
    "category": "Knitwear",
    "price": 1795,
    "tag": "BESTSELLER",
    "description": "Men · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-155.svg"
  },
  {
    "id": 156,
    "name": "Timeless Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 1932,
    "tag": "",
    "description": "Women · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-156.svg"
  },
  {
    "id": 157,
    "name": "Timeless Overshirt",
    "category": "Shirts",
    "price": 2069,
    "tag": "",
    "description": "Men · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-157.svg"
  },
  {
    "id": 158,
    "name": "Timeless Knit Dress",
    "category": "Dresses",
    "price": 2206,
    "tag": "",
    "description": "Women · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-158.svg"
  },
  {
    "id": 159,
    "name": "Timeless Pleated Pants",
    "category": "Trousers",
    "price": 2343,
    "tag": "",
    "description": "Men · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-159.svg"
  },
  {
    "id": 160,
    "name": "Timeless Classic Wallet",
    "category": "Accessories",
    "price": 2480,
    "tag": "",
    "description": "Women · timeless design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-160.svg"
  },
  {
    "id": 161,
    "name": "Heritage Puffer Jacket",
    "category": "Jackets",
    "price": 2617,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-161.svg"
  },
  {
    "id": 162,
    "name": "Heritage Zip Hoodie",
    "category": "Hoodies",
    "price": 2754,
    "tag": "NEW",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-162.svg"
  },
  {
    "id": 163,
    "name": "Heritage Ribbed Knit",
    "category": "Knitwear",
    "price": 2891,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-163.svg"
  },
  {
    "id": 164,
    "name": "Heritage Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 1527,
    "tag": "",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-164.svg"
  },
  {
    "id": 165,
    "name": "Heritage Linen Shirt",
    "category": "Shirts",
    "price": 1664,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-165.svg"
  },
  {
    "id": 166,
    "name": "Heritage Evening Dress",
    "category": "Dresses",
    "price": 1801,
    "tag": "BESTSELLER",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-166.svg"
  },
  {
    "id": 167,
    "name": "Heritage Cargo Trousers",
    "category": "Trousers",
    "price": 1938,
    "tag": "",
    "description": "Men · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-167.svg"
  },
  {
    "id": 168,
    "name": "Heritage Minimal Cap",
    "category": "Accessories",
    "price": 2075,
    "tag": "",
    "description": "Women · heritage design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-168.svg"
  },
  {
    "id": 169,
    "name": "Alpine Trench Coat",
    "category": "Jackets",
    "price": 2212,
    "tag": "NEW",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-169.svg"
  },
  {
    "id": 170,
    "name": "Alpine Pullover Hoodie",
    "category": "Hoodies",
    "price": 2349,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-170.svg"
  },
  {
    "id": 171,
    "name": "Alpine Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 2486,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-171.svg"
  },
  {
    "id": 172,
    "name": "Alpine Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 2623,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-172.svg"
  },
  {
    "id": 173,
    "name": "Alpine Woollen Shirt",
    "category": "Shirts",
    "price": 2760,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-173.svg"
  },
  {
    "id": 174,
    "name": "Alpine Shirt Dress",
    "category": "Dresses",
    "price": 2897,
    "tag": "",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-174.svg"
  },
  {
    "id": 175,
    "name": "Alpine Straight Fit Pants",
    "category": "Trousers",
    "price": 1533,
    "tag": "",
    "description": "Men · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-175.svg"
  },
  {
    "id": 176,
    "name": "Alpine Wool Scarf",
    "category": "Accessories",
    "price": 1670,
    "tag": "NEW",
    "description": "Women · alpine design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-176.svg"
  },
  {
    "id": 177,
    "name": "Essential Bomber Jacket",
    "category": "Jackets",
    "price": 1807,
    "tag": "BESTSELLER",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-177.svg"
  },
  {
    "id": 178,
    "name": "Essential Fleece Hoodie",
    "category": "Hoodies",
    "price": 1944,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-178.svg"
  },
  {
    "id": 179,
    "name": "Essential Cardigan",
    "category": "Knitwear",
    "price": 2081,
    "tag": "",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-179.svg"
  },
  {
    "id": 180,
    "name": "Essential Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2218,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-180.svg"
  },
  {
    "id": 181,
    "name": "Essential Oxford Shirt",
    "category": "Shirts",
    "price": 2355,
    "tag": "",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-181.svg"
  },
  {
    "id": 182,
    "name": "Essential Midi Dress",
    "category": "Dresses",
    "price": 2492,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-182.svg"
  },
  {
    "id": 183,
    "name": "Essential Wide-Leg Pants",
    "category": "Trousers",
    "price": 2629,
    "tag": "NEW",
    "description": "Men · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-183.svg"
  },
  {
    "id": 184,
    "name": "Essential Everyday Tote",
    "category": "Accessories",
    "price": 2766,
    "tag": "",
    "description": "Women · essential design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-184.svg"
  },
  {
    "id": 185,
    "name": "Classic Wool Coat",
    "category": "Jackets",
    "price": 2903,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-185.svg"
  },
  {
    "id": 186,
    "name": "Classic Oversized Hoodie",
    "category": "Hoodies",
    "price": 1539,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-186.svg"
  },
  {
    "id": 187,
    "name": "Classic Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 1676,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-187.svg"
  },
  {
    "id": 188,
    "name": "Classic Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 1813,
    "tag": "BESTSELLER",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-188.svg"
  },
  {
    "id": 189,
    "name": "Classic Casual Shirt",
    "category": "Shirts",
    "price": 1950,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-189.svg"
  },
  {
    "id": 190,
    "name": "Classic Maxi Dress",
    "category": "Dresses",
    "price": 2087,
    "tag": "NEW",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-190.svg"
  },
  {
    "id": 191,
    "name": "Classic Tailored Trousers",
    "category": "Trousers",
    "price": 2224,
    "tag": "",
    "description": "Men · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-191.svg"
  },
  {
    "id": 192,
    "name": "Classic Leather Belt",
    "category": "Accessories",
    "price": 2361,
    "tag": "",
    "description": "Women · classic design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-192.svg"
  },
  {
    "id": 193,
    "name": "Signature Quilted Jacket",
    "category": "Jackets",
    "price": 2498,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-193.svg"
  },
  {
    "id": 194,
    "name": "Signature Classic Hoodie",
    "category": "Hoodies",
    "price": 2635,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-194.svg"
  },
  {
    "id": 195,
    "name": "Signature Crewneck Knit",
    "category": "Knitwear",
    "price": 2772,
    "tag": "",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-195.svg"
  },
  {
    "id": 196,
    "name": "Signature Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 2909,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-196.svg"
  },
  {
    "id": 197,
    "name": "Signature Overshirt",
    "category": "Shirts",
    "price": 1545,
    "tag": "NEW",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-197.svg"
  },
  {
    "id": 198,
    "name": "Signature Knit Dress",
    "category": "Dresses",
    "price": 1682,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-198.svg"
  },
  {
    "id": 199,
    "name": "Signature Pleated Pants",
    "category": "Trousers",
    "price": 1819,
    "tag": "BESTSELLER",
    "description": "Men · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-199.svg"
  },
  {
    "id": 200,
    "name": "Signature Classic Wallet",
    "category": "Accessories",
    "price": 1956,
    "tag": "",
    "description": "Women · signature design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-200.svg"
  },
  {
    "id": 201,
    "name": "Cloudweight Puffer Jacket",
    "category": "Jackets",
    "price": 2093,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-201.svg"
  },
  {
    "id": 202,
    "name": "Cloudweight Zip Hoodie",
    "category": "Hoodies",
    "price": 2230,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-202.svg"
  },
  {
    "id": 203,
    "name": "Cloudweight Ribbed Knit",
    "category": "Knitwear",
    "price": 2367,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-203.svg"
  },
  {
    "id": 204,
    "name": "Cloudweight Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 2504,
    "tag": "NEW",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-204.svg"
  },
  {
    "id": 205,
    "name": "Cloudweight Linen Shirt",
    "category": "Shirts",
    "price": 2641,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-205.svg"
  },
  {
    "id": 206,
    "name": "Cloudweight Evening Dress",
    "category": "Dresses",
    "price": 2778,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-206.svg"
  },
  {
    "id": 207,
    "name": "Cloudweight Cargo Trousers",
    "category": "Trousers",
    "price": 2915,
    "tag": "",
    "description": "Men · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-207.svg"
  },
  {
    "id": 208,
    "name": "Cloudweight Minimal Cap",
    "category": "Accessories",
    "price": 1551,
    "tag": "",
    "description": "Women · cloudweight design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-208.svg"
  },
  {
    "id": 209,
    "name": "Relaxed Trench Coat",
    "category": "Jackets",
    "price": 1688,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-209.svg"
  },
  {
    "id": 210,
    "name": "Relaxed Pullover Hoodie",
    "category": "Hoodies",
    "price": 1825,
    "tag": "BESTSELLER",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-210.svg"
  },
  {
    "id": 211,
    "name": "Relaxed Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 1962,
    "tag": "NEW",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-211.svg"
  },
  {
    "id": 212,
    "name": "Relaxed Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 2099,
    "tag": "",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-212.svg"
  },
  {
    "id": 213,
    "name": "Relaxed Woollen Shirt",
    "category": "Shirts",
    "price": 2236,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-213.svg"
  },
  {
    "id": 214,
    "name": "Relaxed Shirt Dress",
    "category": "Dresses",
    "price": 2373,
    "tag": "",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-214.svg"
  },
  {
    "id": 215,
    "name": "Relaxed Straight Fit Pants",
    "category": "Trousers",
    "price": 2510,
    "tag": "",
    "description": "Men · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-215.svg"
  },
  {
    "id": 216,
    "name": "Relaxed Wool Scarf",
    "category": "Accessories",
    "price": 2647,
    "tag": "",
    "description": "Women · relaxed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-216.svg"
  },
  {
    "id": 217,
    "name": "Ribbed Bomber Jacket",
    "category": "Jackets",
    "price": 2784,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-217.svg"
  },
  {
    "id": 218,
    "name": "Ribbed Fleece Hoodie",
    "category": "Hoodies",
    "price": 2921,
    "tag": "NEW",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-218.svg"
  },
  {
    "id": 219,
    "name": "Ribbed Cardigan",
    "category": "Knitwear",
    "price": 1557,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-219.svg"
  },
  {
    "id": 220,
    "name": "Ribbed Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 1694,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-220.svg"
  },
  {
    "id": 221,
    "name": "Ribbed Oxford Shirt",
    "category": "Shirts",
    "price": 1831,
    "tag": "BESTSELLER",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-221.svg"
  },
  {
    "id": 222,
    "name": "Ribbed Midi Dress",
    "category": "Dresses",
    "price": 1968,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-222.svg"
  },
  {
    "id": 223,
    "name": "Ribbed Wide-Leg Pants",
    "category": "Trousers",
    "price": 2105,
    "tag": "",
    "description": "Men · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-223.svg"
  },
  {
    "id": 224,
    "name": "Ribbed Everyday Tote",
    "category": "Accessories",
    "price": 2242,
    "tag": "",
    "description": "Women · ribbed design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-224.svg"
  },
  {
    "id": 225,
    "name": "Everyday Wool Coat",
    "category": "Jackets",
    "price": 2379,
    "tag": "NEW",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-225.svg"
  },
  {
    "id": 226,
    "name": "Everyday Oversized Hoodie",
    "category": "Hoodies",
    "price": 2516,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-226.svg"
  },
  {
    "id": 227,
    "name": "Everyday Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 2653,
    "tag": "",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-227.svg"
  },
  {
    "id": 228,
    "name": "Everyday Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 2790,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-228.svg"
  },
  {
    "id": 229,
    "name": "Everyday Casual Shirt",
    "category": "Shirts",
    "price": 2927,
    "tag": "",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-229.svg"
  },
  {
    "id": 230,
    "name": "Everyday Maxi Dress",
    "category": "Dresses",
    "price": 1563,
    "tag": "",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-230.svg"
  },
  {
    "id": 231,
    "name": "Everyday Tailored Trousers",
    "category": "Trousers",
    "price": 1700,
    "tag": "",
    "description": "Men · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-231.svg"
  },
  {
    "id": 232,
    "name": "Everyday Leather Belt",
    "category": "Accessories",
    "price": 1837,
    "tag": "BESTSELLER",
    "description": "Women · everyday design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-232.svg"
  },
  {
    "id": 233,
    "name": "Luxe Quilted Jacket",
    "category": "Jackets",
    "price": 1974,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-233.svg"
  },
  {
    "id": 234,
    "name": "Luxe Classic Hoodie",
    "category": "Hoodies",
    "price": 2111,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-234.svg"
  },
  {
    "id": 235,
    "name": "Luxe Crewneck Knit",
    "category": "Knitwear",
    "price": 2248,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-235.svg"
  },
  {
    "id": 236,
    "name": "Luxe Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 2385,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-236.svg"
  },
  {
    "id": 237,
    "name": "Luxe Overshirt",
    "category": "Shirts",
    "price": 2522,
    "tag": "",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-237.svg"
  },
  {
    "id": 238,
    "name": "Luxe Knit Dress",
    "category": "Dresses",
    "price": 2659,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-238.svg"
  },
  {
    "id": 239,
    "name": "Luxe Pleated Pants",
    "category": "Trousers",
    "price": 2796,
    "tag": "NEW",
    "description": "Men · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-239.svg"
  },
  {
    "id": 240,
    "name": "Luxe Classic Wallet",
    "category": "Accessories",
    "price": 2933,
    "tag": "",
    "description": "Women · luxe design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-240.svg"
  },
  {
    "id": 241,
    "name": "Modern Puffer Jacket",
    "category": "Jackets",
    "price": 1569,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-241.svg"
  },
  {
    "id": 242,
    "name": "Modern Zip Hoodie",
    "category": "Hoodies",
    "price": 1706,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-242.svg"
  },
  {
    "id": 243,
    "name": "Modern Ribbed Knit",
    "category": "Knitwear",
    "price": 1843,
    "tag": "BESTSELLER",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-243.svg"
  },
  {
    "id": 244,
    "name": "Modern Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 1980,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-244.svg"
  },
  {
    "id": 245,
    "name": "Modern Linen Shirt",
    "category": "Shirts",
    "price": 2117,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-245.svg"
  },
  {
    "id": 246,
    "name": "Modern Evening Dress",
    "category": "Dresses",
    "price": 2254,
    "tag": "NEW",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-246.svg"
  },
  {
    "id": 247,
    "name": "Modern Cargo Trousers",
    "category": "Trousers",
    "price": 2391,
    "tag": "",
    "description": "Men · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-247.svg"
  },
  {
    "id": 248,
    "name": "Modern Minimal Cap",
    "category": "Accessories",
    "price": 2528,
    "tag": "",
    "description": "Women · modern design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-248.svg"
  },
  {
    "id": 249,
    "name": "Tailored Trench Coat",
    "category": "Jackets",
    "price": 2665,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-249.svg"
  },
  {
    "id": 250,
    "name": "Tailored Pullover Hoodie",
    "category": "Hoodies",
    "price": 2802,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-250.svg"
  },
  {
    "id": 251,
    "name": "Tailored Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 2939,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-251.svg"
  },
  {
    "id": 252,
    "name": "Tailored Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 1575,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-252.svg"
  },
  {
    "id": 253,
    "name": "Tailored Woollen Shirt",
    "category": "Shirts",
    "price": 1712,
    "tag": "NEW",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-253.svg"
  },
  {
    "id": 254,
    "name": "Tailored Shirt Dress",
    "category": "Dresses",
    "price": 1849,
    "tag": "BESTSELLER",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-254.svg"
  },
  {
    "id": 255,
    "name": "Tailored Straight Fit Pants",
    "category": "Trousers",
    "price": 1986,
    "tag": "",
    "description": "Men · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-255.svg"
  },
  {
    "id": 256,
    "name": "Tailored Wool Scarf",
    "category": "Accessories",
    "price": 2123,
    "tag": "",
    "description": "Women · tailored design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-256.svg"
  },
  {
    "id": 257,
    "name": "Studio Bomber Jacket",
    "category": "Jackets",
    "price": 2260,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-257.svg"
  },
  {
    "id": 258,
    "name": "Studio Fleece Hoodie",
    "category": "Hoodies",
    "price": 2397,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-258.svg"
  },
  {
    "id": 259,
    "name": "Studio Cardigan",
    "category": "Knitwear",
    "price": 2534,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-259.svg"
  },
  {
    "id": 260,
    "name": "Studio Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2671,
    "tag": "NEW",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-260.svg"
  },
  {
    "id": 261,
    "name": "Studio Oxford Shirt",
    "category": "Shirts",
    "price": 2808,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-261.svg"
  },
  {
    "id": 262,
    "name": "Studio Midi Dress",
    "category": "Dresses",
    "price": 2945,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-262.svg"
  },
  {
    "id": 263,
    "name": "Studio Wide-Leg Pants",
    "category": "Trousers",
    "price": 1581,
    "tag": "",
    "description": "Men · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-263.svg"
  },
  {
    "id": 264,
    "name": "Studio Everyday Tote",
    "category": "Accessories",
    "price": 1718,
    "tag": "",
    "description": "Women · studio design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-264.svg"
  },
  {
    "id": 265,
    "name": "Weekend Wool Coat",
    "category": "Jackets",
    "price": 1855,
    "tag": "BESTSELLER",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-265.svg"
  },
  {
    "id": 266,
    "name": "Weekend Oversized Hoodie",
    "category": "Hoodies",
    "price": 1992,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-266.svg"
  },
  {
    "id": 267,
    "name": "Weekend Mock-Neck Sweater",
    "category": "Knitwear",
    "price": 2129,
    "tag": "NEW",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-267.svg"
  },
  {
    "id": 268,
    "name": "Weekend Fleece Sweatshirt",
    "category": "Sweatshirts",
    "price": 2266,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-268.svg"
  },
  {
    "id": 269,
    "name": "Weekend Casual Shirt",
    "category": "Shirts",
    "price": 2403,
    "tag": "",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-269.svg"
  },
  {
    "id": 270,
    "name": "Weekend Maxi Dress",
    "category": "Dresses",
    "price": 2540,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-270.svg"
  },
  {
    "id": 271,
    "name": "Weekend Tailored Trousers",
    "category": "Trousers",
    "price": 2677,
    "tag": "",
    "description": "Men · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-271.svg"
  },
  {
    "id": 272,
    "name": "Weekend Leather Belt",
    "category": "Accessories",
    "price": 2814,
    "tag": "",
    "description": "Women · weekend design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-272.svg"
  },
  {
    "id": 273,
    "name": "Urban Quilted Jacket",
    "category": "Jackets",
    "price": 2951,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-273.svg"
  },
  {
    "id": 274,
    "name": "Urban Classic Hoodie",
    "category": "Hoodies",
    "price": 1587,
    "tag": "NEW",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-274.svg"
  },
  {
    "id": 275,
    "name": "Urban Crewneck Knit",
    "category": "Knitwear",
    "price": 1724,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-275.svg"
  },
  {
    "id": 276,
    "name": "Urban Relaxed Sweatshirt",
    "category": "Sweatshirts",
    "price": 1861,
    "tag": "BESTSELLER",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-276.svg"
  },
  {
    "id": 277,
    "name": "Urban Overshirt",
    "category": "Shirts",
    "price": 1998,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-277.svg"
  },
  {
    "id": 278,
    "name": "Urban Knit Dress",
    "category": "Dresses",
    "price": 2135,
    "tag": "",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-278.svg"
  },
  {
    "id": 279,
    "name": "Urban Pleated Pants",
    "category": "Trousers",
    "price": 2272,
    "tag": "",
    "description": "Men · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-279.svg"
  },
  {
    "id": 280,
    "name": "Urban Classic Wallet",
    "category": "Accessories",
    "price": 2409,
    "tag": "",
    "description": "Women · urban design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-280.svg"
  },
  {
    "id": 281,
    "name": "Refined Puffer Jacket",
    "category": "Jackets",
    "price": 2546,
    "tag": "NEW",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-281.svg"
  },
  {
    "id": 282,
    "name": "Refined Zip Hoodie",
    "category": "Hoodies",
    "price": 2683,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-282.svg"
  },
  {
    "id": 283,
    "name": "Refined Ribbed Knit",
    "category": "Knitwear",
    "price": 2820,
    "tag": "",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-283.svg"
  },
  {
    "id": 284,
    "name": "Refined Half-Zip Sweatshirt",
    "category": "Sweatshirts",
    "price": 2957,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-284.svg"
  },
  {
    "id": 285,
    "name": "Refined Linen Shirt",
    "category": "Shirts",
    "price": 1593,
    "tag": "",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-285.svg"
  },
  {
    "id": 286,
    "name": "Refined Evening Dress",
    "category": "Dresses",
    "price": 1730,
    "tag": "",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-286.svg"
  },
  {
    "id": 287,
    "name": "Refined Cargo Trousers",
    "category": "Trousers",
    "price": 1867,
    "tag": "BESTSELLER",
    "description": "Men · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-287.svg"
  },
  {
    "id": 288,
    "name": "Refined Minimal Cap",
    "category": "Accessories",
    "price": 2004,
    "tag": "NEW",
    "description": "Women · refined design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-288.svg"
  },
  {
    "id": 289,
    "name": "Softtouch Trench Coat",
    "category": "Jackets",
    "price": 2141,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-289.svg"
  },
  {
    "id": 290,
    "name": "Softtouch Pullover Hoodie",
    "category": "Hoodies",
    "price": 2278,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-290.svg"
  },
  {
    "id": 291,
    "name": "Softtouch Cashmere Blend Sweater",
    "category": "Knitwear",
    "price": 2415,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-291.svg"
  },
  {
    "id": 292,
    "name": "Softtouch Crew Sweatshirt",
    "category": "Sweatshirts",
    "price": 2552,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-292.svg"
  },
  {
    "id": 293,
    "name": "Softtouch Woollen Shirt",
    "category": "Shirts",
    "price": 2689,
    "tag": "",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-293.svg"
  },
  {
    "id": 294,
    "name": "Softtouch Shirt Dress",
    "category": "Dresses",
    "price": 2826,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-294.svg"
  },
  {
    "id": 295,
    "name": "Softtouch Straight Fit Pants",
    "category": "Trousers",
    "price": 2963,
    "tag": "NEW",
    "description": "Men · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-295.svg"
  },
  {
    "id": 296,
    "name": "Softtouch Wool Scarf",
    "category": "Accessories",
    "price": 1599,
    "tag": "",
    "description": "Women · softtouch design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-296.svg"
  },
  {
    "id": 297,
    "name": "Premium Bomber Jacket",
    "category": "Jackets",
    "price": 1736,
    "tag": "",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-297.svg"
  },
  {
    "id": 298,
    "name": "Premium Fleece Hoodie",
    "category": "Hoodies",
    "price": 1873,
    "tag": "BESTSELLER",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-298.svg"
  },
  {
    "id": 299,
    "name": "Premium Cardigan",
    "category": "Knitwear",
    "price": 2010,
    "tag": "",
    "description": "Men · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Men",
    "image": "/products/product-299.svg"
  },
  {
    "id": 300,
    "name": "Premium Graphic Sweatshirt",
    "category": "Sweatshirts",
    "price": 2147,
    "tag": "",
    "description": "Women · premium design in a considered premium finish. Made for versatile, elevated everyday styling.",
    "gender": "Women",
    "image": "/products/product-300.svg"
  }
];
