import catalog from "./catalog.json";
export const wardPath =
  "wardrobes/gingham-4-door-wardrobe-with-mirror-one-hanging-space/WWRB4DMH1GINGHAMCWR2";
export const login = "/login?redirectUrl=%2Faccount%2Forders";
export const cats = catalog.cats;
export const img = (id: string) => "/assets/" + id + ".webp";
export const money = (x: number) => "₹" + x.toLocaleString("en-IN");
export type Product = {
  id: string;
  c: number;
  name: string;
  photo: string;
  price: number;
  mrp: number;
  stars: string;
  count: string;
  tag: string;
};
const names =
  "ShapeSense Orthopedic Essential Mattress | 7 Years Warranty;ShapeSense Orthopedic Classic Memory Foam Mattress | 10 Years Warranty;ShapeSense Orthopedic Infiniti Memory Foam Mattress | 12 Years Warranty;Elevate Pocket Spring Mattress with Memory Foam;ErgoTech EcoLatex Essential Mattress | 7 years;ErgoTech EcoLatex Classic Mattress;ErgoTech EcoLatex Infiniti Mattress | 12 Years Warranty;Latex Hybrid Pocket Spring Mattress;XpertGRID Essential Mattress;XpertGrid Classic Mattress;XpertGrid Infiniti Mattress;XpertGRID Hybrid Pocket Spring Mattress;Flexagon Trifold Pro Mattress;Dual Comfort Mattress;Duo Plus Rebonded Mattress;DreamPod HR Foam Mattress;Foldable Mattress Diwan;Baby Crib Mattress;Foldable Mattress Single;XpertGrid Ultra Mattress;EcoLatex Ultra Mattress;ShapeSense Ultra Mattress".split(
    ";",
  );
export const tags = [
  "Essential - Best Value",
  "Classic - Bestseller",
  "Infinity - Advanced",
  "Spring+Foam",
];
function product(
  id: string,
  c: number,
  name: string,
  photo: string,
  price: number,
  mrp = Math.round(price / 0.65),
  stars = "4.5",
  count = "952",
  tag = "",
): Product {
  return { id, c, name, photo, price, mrp, stars, count, tag };
}
export const mattresses = names.map((n, i) =>
  product(
    "m" + i,
    0,
    n,
    "n" + i,
    [
      6537, 8397, 13867, 10076, 8030, 9130, 17846, 17177, 9914, 13326, 16125,
      19500, 5892, 5707, 8908, 3839, 2368, 1365, 1578, 17645, 51648, 21217,
    ][i],
    [
      9499, 12498, 19799, 15113, 11670, 13699, 25313, 24613, 14256, 19084,
      22899, 27941, 5892, 8141, 12899, 4599, 2999, 1650, 1999, 26490, 55890,
      29741,
    ][i],
    ["4.5", "4.5", "4.6", "4.5", "4.3", "4.5", "4.6"][i],
    ["952", "4.9L", "2.3K", "11K", "134", "22.3K", "446", "183"][i],
    i < 12 ? tags[i % 4] : "",
  ),
);
export const gingham = product(
  "gingham",
  7,
  "Gingham 4 Door Wardrobe with Drawer, Mirror and 1 Hanging Space (Columbia Walnut)",
  "n22",
  21720,
  41818,
  "4.5",
  "9.54K",
);
export const products = [
  ...mattresses,
  gingham,
  ...[
    "Flipper Sofa Cum Bed - Three Seater (6′x5′) Feet- WarpKnit Grey | 100 days free trial | Easy return",
    "Virelia Rocking & Revolving Recliner",
    "Tuvalu Sofa without Motion - Three Seater",
    "Lille Sofa - Three Seater",
    "Samos Sofa - Three Seater",
  ].map((n, i) =>
    product(
      "s" + i,
      3,
      n,
      "n" + (46 + i),
      [8336, 31268, 43619, 42474, 48488][i],
      [12306, 43075, 67679, 69459, 72306][i],
    ),
  ),
  ...catalog.items
    .map(([c, n, p, v], i) => product("p" + i, +c, String(n), String(p), +v))
    .filter((p) => p.c !== 0),
];
export const category = (c: number) =>
  [
    "/mattress",
    "/bed",
    "/chair",
    "/sofa-set",
    "/bedding",
    "",
    "",
    "/wardrobes",
  ][c] || "/category?c=" + c;
export const detail = (p: Product) =>
  p === gingham ? "/" + wardPath : "/product?id=" + p.id;
export const cities = [
  "Bengaluru",
  "Hyderabad",
  "Mumbai",
  "Chennai",
  "Delhi",
  "Pune",
  "Kolkata",
  "Gurugram",
];
export const cards = [
  "Mattresses & Beddings",
  "Beds & Side Tables",
  "Pillows & Cushions",
  "Chairs & WFH Furniture",
  "Sofas & Seating",
  "Wardrobes & Dressing Tables",
  "TV Units & Coffee Tables",
  "Dining Sets & Kitchenware",
  "Cabinets & Shelves",
  "Rugs, Mats & Bath",
  "Curtains & Decor",
  "Kids Furniture & Nursery",
];
export const cardCats = [
  [0, 4, 14],
  [1, 13, 22],
  [14],
  [2, 6],
  [3, 10, 23, 24],
  [7, 22],
  [17, 12],
  [18, 9],
  [15, 11, 19],
  [25],
  [8, 16, 21],
  [20],
];
export const menus = [
  ["5|Zense|Smart Mattress|Track8|Regul8"],
  [
    "0|Ortho Memory Foam Series|Essential|Classic|Infiniti|Ultra|Spring",
    "0|Dual Comfort Series|Classic|Plus",
    "0|EcoLatex Series|Essential|Classic|Infiniti|Ultra|Spring",
    "0|XpertGrid Series|Essential|Classic|Infiniti|Ultra|Spring",
    "0|Foldable & specialty mattress|Rollup Mattress|DreamPod Mattress|Flexagon TriFold Mattress|Baby Mattress",
    "0|Mattress By Size|King Size|Queen Size|Single Bed|Diwan Size|Kids Mattress",
  ],
  [
    "1|Beds|All Beds|Hydraulic Beds|Storage Beds",
    "3|Sofas|Fabric Sofas|Leatherette Sofas|Sofa Cum Beds",
    "7|Wardrobes|2 Door Wardrobes|3 Door Wardrobes|4 Door Wardrobes",
    "2|Chairs|Office Chairs|Study Chairs",
    "18|Dining|Dining Sets|Dining Tables",
    "6|Tables|Study Tables|Coffee Tables|Bedside Tables",
  ],
  [
    "1|Beds|All Beds|Solid Wood Beds|Engineered Wood Beds|Sheesham Wood Beds|Teak Wood Beds|Metal Beds|Ashwood Beds|Plywood Beds|Upholstered Beds|Hydraulic Beds|Kids Bed",
    "4|Beddings|Mattress Protectors|Fitted Bedsheets|Flat Bedsheets|All Bedsheets|Comforters|Dohar/AC Blankets|Blankets|Bedding Sets|Duvet Covers|Kids Bedsheets|Mosquito Nets",
    "14|Pillows and Cushions|Sleeping Pillows|Support Pillows|Medicinal Pillows|Cervical Pillows|Pillow Covers|Pillow Protectors|Maternity and Baby Pillows|Cushion & Cushion Cover|Cushion Cover|Car Cushions|Nursing Pillows|Memory Foam Pillows",
    "7|Wardrobes|All Wardrobes|1 Door Wardrobes|2 Door Wardrobes|3 Door Wardrobes|4 Door Wardrobes",
    "13|Bedroom Tables|Bedside Tables|Dressing Tables|Computer Tables",
    "8|Decor and Curtain|Curtains|Table decor|Wall Clocks|Wall Arts|Table Lamps|Wall Mirrors|Wall Paintings|Wall Mounted Planters|Hanging Pendants",
  ],
  [
    "3|Sofas|All Sofas|L Shaped Sofa|3 Seater Sofa|2 Seater Sofa|Sofa Cum Bed",
    "10|Recliners|Rocking Recliners|Single Seater",
    "12|Living Room Tables|Coffee Tables|Side Tables",
    "17|TV Units|Wall Mounted|Floor Standing",
    "19|Storage|Shoe Racks|Sideboards|Bookshelves",
    "23|Seating|Bean Bags|Lounge Chairs",
  ],
  [
    "2|Office Chairs|Ergonomic Chairs|High Back Chairs|Study Chairs",
    "6|Study Tables|Computer Tables|Office Tables",
    "11|Bookshelves|Open Bookshelves|Closed Bookshelves",
  ],
  [
    "18|Dining|Dining Sets|Dining Tables|Dining Chairs",
    "9|Kitchen|Kitchen Cabinets|Kitchen Storage",
    "15|Sideboards|Storage Cabinets",
  ],
  [
    "16|Wall Decor|Wall Art|Mirrors|Clocks",
    "21|Lighting|Floor Lamps|Table Lamps",
    "8|Home Decor|Curtains|Cushions",
  ],
  [
    "25|Floor Furnishing|Rugs|Carpets|Bath Mats",
    "4|Bedding|Bedsheets|Comforters",
    "8|Curtains|Window Curtains|Door Curtains",
  ],
  [
    "20|Kids Furniture|Baby Cribs|Kids Bed|Baby Mattress",
    "6|Study|Study Table|Chairs",
  ],
  [
    "23|Outdoor Seating|Bean Bags|Seating",
    "12|Tables|Coffee Tables",
    "21|Lights|Floor Lamps",
  ],
];
export const nav = [
  "Zense",
  "Mattress",
  "Furniture",
  "Bedroom",
  "Living",
  "Study & Work",
  "Dining & Kitchen",
  "Decor & Gifting",
  "Bath & Furnishing",
  "Kids",
  "Balcony & Outdoor",
];
export const cols = menus.map((a) => a.map((x) => x.split("|")));
export function sub(c: string, label: string, head: string) {
  if (label === "4 Door Wardrobes") return "/wardrobes";
  if (c === "0") {
    let size = label.split(" ")[0];
    if (["King", "Queen", "Single", "Diwan"].includes(size))
      return "/mattress?size=" + size;
    const series = head.startsWith("Eco")
      ? 4
      : head.startsWith("Xpert")
        ? 8
        : head.startsWith("Dual")
          ? 13
          : 0;
    let idx = ["Essential", "Classic", "Infiniti", "Spring"].indexOf(label);
    if (series === 13) return detail(mattresses[label === "Plus" ? 14 : 13]);
    if (idx >= 0) return detail(mattresses[idx + series]);
    if (label === "Ultra")
      return detail(mattresses[series === 4 ? 20 : series === 8 ? 19 : 21]);
    if (head.startsWith("Fold"))
      return detail(
        mattresses[
          label.startsWith("Baby")
            ? 17
            : label.startsWith("Dream")
              ? 15
              : label.startsWith("Flex")
                ? 12
                : 16
        ],
      );
  }
  const key = cats.findIndex((x) => x.toLowerCase() === label.toLowerCase());
  return category(key < 0 ? +c : key);
}

export const panelLabels = [
  "All Mattresses|Premium Mattress|Ortho Memory Foam Mattresses|EcoLatex Mattress|XpertGrid Mattress|Dual Comfort Mattress|Mattress Protectors|Bedsheets|Comforters|Dohar Blankets|Pillow Covers|Pillow Protectors",
  "All Beds|Premium Beds|Engineering Wood Beds|Sheesham Wood Beds|Upholstery Beds|Teak Wood Beds|Solid Wood Beds|Bedside Tables|Bedroom Decors",
  "All Pillows & Cushions|Sleeping Pillows|Super Soft Pillows|Wedge Pillows|Cushions|Maternity Pillows|Back Pillows|Cushion Covers",
  "All Chairs|All Bookshelves|Office Chairs|Study Tables|Computer Tables|Back Support Cushions|Wedge Pillows|Study Lamps|Table Lamps",
  "All Sofas|Premium Sofas|All Chairs|Recliners|L-Shape Sofas|Sofa Cum Beds|Bean Bags|Lounge Chairs|Wing Chairs|Ottomans|Curtains|Cushions|Cushion Covers",
  "All Wardrobes|Premium Wardrobes|All Dressing Tables|Engineering Wood Wardrobes|Engineering Wood Dressing Tables|Chest Of Drawers|Sideboards",
  "All TV Units|All Coffee Tables|Premium Coffee Tables|Engineering TV Units|Engineering Wood Coffee Tables|Solid Wood Coffee Tables",
  "All Dining Furniture|Premium Dining|Dining Tables|Dining Chairs|Drinkware|Dinnerware|Cookware|Serveware|Cups & Saucers|Kitchen Storage",
  "All Cabinets & Sideboards|All Bookshelves|All Shoeracks|All Display Units|Solid Wood Bookshelves|Engineering Wood Bookshelves|Engineering Wood Shoeracks|Wallshelves",
  "Rugs & Carpets|Towels|Mats|Runner Curtains|Yoga Mats|Floor Furnishing|Shower Curtains",
  "All Curtains|All Wall Decors|Garden Decor|Light & Lamps|Table Decor|Cushion Covers",
  "All Kids Mattresses|Kids Sleeping Pillows|Drysheets|Kids Towels|Maternity Pillows|Nursing Pillows",
].map((s) => s.split("|"));
export const panelTargets = [
  [0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 14, 14],
  [1, 1, 1, 1, 1, 1, 1, 13, 16],
  [14, 14, 14, 14, 14, 14, 14, 14],
  [2, 11, 2, 6, 6, 14, 14, 21, 21],
  [3, 3, 2, 10, 3, 24, 23, 2, 2, 3, 8, 14, 14],
  [7, 7, 22, 7, 22, 15, 15],
  [17, 12, 12, 17, 12, 12],
  [18, 18, 18, 18, 9, 9, 9, 9, 9, 9],
  [15, 11, 19, 15, 11, 11, 19, 11],
  [25, 25, 25, 8, 25, 25, 8],
  [8, 16, 16, 21, 16, 14],
  [20, 14, 4, 4, 14, 14],
];
["Lagoon", "Grape", "Graphite", "Terracotta", "Chrome Yellow"].forEach(
  (tone, i) =>
    products.push(
      product(
        "new" + i,
        3,
        "Wakefit Samos Sofa | Three Seater | 5 Years Warranty (" + tone + ")",
        "so" + i,
        48488,
        72306,
      ),
    ),
);
