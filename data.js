/* =====================================================================
   VIKING FRENCHIES — SITE CONTENT (data.js)
   ---------------------------------------------------------------------.
   This is the ONLY file you need to edit to update the website.

   Quick how-to:
   • Add a puppy      -> add one { ... } object to AVAILABLE_PUPPIES below.
   • Add a photo      -> put the image in the assets/ folder, then set
                         photo: "assets/your-photo.jpg" on the puppy or parent.
                         Leave photo: "" to show the elegant monogram placeholder.
   • Change a parent  -> edit the fields inside PARENTS.
   • Connect the form -> fill in FORM_CONFIG (Formspree, Web3Forms or email).

   Tip: keep the quotes and commas exactly as shown. Save, refresh the page.
   ===================================================================== */

/* ---------------------------------------------------------------------.
   1. BUSINESS & CONTACT DETAILS
   --------------------------------------------------------------------- */
const SITE = {
  brand: "Viking Frenchies",
  formerName: "Frenchie Luvbugs",
  established: "2021",
  breeder: "Alexandra Carvalho",
  breederShort: "Alex",
  phone: "(510) 205-1089",
  phoneLink: "tel:+15102051089",
  email: "info@frenchieluvbugs.com", // update if you get a Viking Frenchies email
  location: "Clayton & Oakland, CA · San Francisco Bay Area",
  instagramCurrent: { handle: "@frenchieluvbugs", url: "https://www.instagram.com/frenchieluvbugs" },
  instagramNew: { handle: "@vikingfrenchies", url: "https://www.instagram.com/vikingfrenchies" },
  facebook: "https://www.facebook.com/Frenchie.luvbugs",
  gooddog: "https://www.gooddog.com/breeders/frenchie-luvbugs-california",
};

/* ---------------------------------------------------------------------
   2. WAITLIST / CONTACT FORM DELIVERY
   Pick ONE provider. Leave everything empty and the form will simply show
   a friendly confirmation with our phone number and Instagram.
     provider: "formspree"   -> endpoint: "https://formspree.io/f/XXXXXXX"
     provider: "web3forms"   -> accessKey: "your-web3forms-access-key"
     provider: "mailto"      -> sends to the email address below
   --------------------------------------------------------------------- */
const FORM_CONFIG = {
  provider: "",          // "", "formspree", "web3forms" or "mailto"
  endpoint: "",          // Formspree form URL
  accessKey: "",         // Web3Forms access key
  mailto: "",            // e.g. "info@frenchieluvbugs.com"
};

/* ---------------------------------------------------------------------
   3. THE PARENTS
   Each parent card is built from one object. To add a photo, set photo.
   "badges" are the small gold/green pills under the name.
   "facts" are the label/value rows. "genetics" is the coat color line.
   --------------------------------------------------------------------- */
const PARENTS = {
  // ----- SIRES (Dad) -----
  sires: {
    current: {
      tabLabel: "Milo (Current Sire)",
      role: "Sire · Dad",
      name: "Milo",
      registeredName: "Milo Cl",
      photo: "",
      monogram: "M",
      tagline: "Proven sire · Exceptional breed representation",
      badges: ["Proven Sire", "Fawn", "35 lbs", "5+ Years"],
      bio: "Milo is a male French Bulldog over 5 years old. Alexandra carefully selected him as a great representative of his breed and made him part of the program. He is the father of our Milo × Teddy litters, known for his steady, affectionate temperament and classic Frenchie structure.",
      facts: [
        { label: "Registered name", value: "Milo Cl" },
        { label: "Color", value: "Fawn" },
        { label: "Weight", value: "35 lbs" },
        { label: "Age", value: "Over 5 years" },
        { label: "His sire", value: "Dream" },
        { label: "His dam", value: "Dreamy" },
      ],
      health: ["UC Davis DNA", "OFA CAER Eyes", "OFA Cardiac", "Hip Evaluation"],
      genetics: "Fawn — a classic, rich Frenchie color. Coat colors in each litter vary with the dam.",
    },
    upcoming: {
      tabLabel: "Upcoming Sire Template",
      role: "Sire · Dad",
      name: "New Viking Sire",
      registeredName: "",
      photo: "",
      monogram: "V",
      tagline: "Coming soon to the Viking Frenchies program",
      badges: ["Coming Soon"],
      bio: "This is a placeholder for an upcoming Viking Frenchies sire. Edit the “upcoming” sire in data.js with his name, photo, bio, pedigree and health testing.",
      facts: [
        { label: "Registered name", value: "Add in data.js" },
        { label: "Color", value: "Add in data.js" },
        { label: "Weight", value: "Add in data.js" },
        { label: "Age", value: "Add in data.js" },
        { label: "His sire", value: "Add in data.js" },
        { label: "His dam", value: "Add in data.js" },
      ],
      health: ["Health testing details coming soon"],
      genetics: "Coat color genetics will be added here.",
      placeholder: true,
    },
  },

  // ----- DAMS (Mom) -----
  dams: {
    upcoming: {
      tabLabel: "Upcoming Viking Dam",
      role: "Dam · Mom",
      name: "Our Viking Dam",
      registeredName: "",
      photo: "",
      monogram: "V",
      tagline: "To be announced",
      badges: ["Coming Soon"],
      bio: "We are preparing to introduce the mother of our upcoming Viking Frenchies litter. Like every mother in our program, she will be health and DNA tested and raised right alongside our family in our Clayton home.",
      facts: [
        { label: "Registered name", value: "To be announced" },
        { label: "Color", value: "To be announced" },
        { label: "Weight", value: "To be announced" },
        { label: "Age", value: "To be announced" },
        { label: "Her sire", value: "To be announced" },
        { label: "Her dam", value: "To be announced" },
      ],
      health: ["UC Davis DNA", "OFA CAER Eyes", "OFA Cardiac", "Hip Evaluation"],
      genetics: "Coat color genetics will be shared when she is announced.",
      placeholder: true,
    },
    frankie: {
      tabLabel: "Frankie (Foundation Dam)",
      role: "Foundation Dam · Legacy",
      name: "Frankie",
      registeredName: "Frankie Cl",
      photo: "",
      monogram: "F",
      tagline: "The little lady who started it all",
      badges: ["Foundation Dam", "Legacy"],
      bio: "Frankie is the main reason we got into breeding French Bulldogs. We brought our little lady home, and she filled our home and life with joy — so we decided to share her with the world. After 18 months of research on the breed, she and Milo produced our first beautiful litter of healthy, well-tempered, true-to-the-breed pups.",
      facts: [
        { label: "Registered name", value: "Frankie Cl" },
        { label: "Role", value: "Foundation dam" },
        { label: "Paired with", value: "Milo" },
      ],
      health: ["UC Davis DNA", "Health Tested"],
      genetics: "Frankie and Milo welcomed cream and fawn puppies, including blue fawn and blue sable.",
    },
    teddy: {
      tabLabel: "Teddy (Foundation Dam)",
      role: "Foundation Dam · Legacy",
      name: "Teddy",
      registeredName: "Teddy L",
      photo: "",
      monogram: "T",
      tagline: "Mother of our Milo × Teddy litters",
      badges: ["Foundation Dam", "Retired"],
      bio: "Teddy is a female French Bulldog carefully selected as a great representative of her breed. Together with Milo she raised our June 2023, August 2025 and February 2026 litters. Her February 2026 litter was her final litter.",
      facts: [
        { label: "Registered name", value: "Teddy L" },
        { label: "Paired with", value: "Milo" },
        { label: "Litters", value: "Jun 2023 · Aug 2025 · Feb 2026" },
        { label: "Status", value: "Retired — Feb 2026 was her final litter" },
      ],
      health: ["UC Davis DNA", "Health Tested"],
      genetics: "Teddy's litters included cream, fawn and white puppies.",
    },
  },
};

/* ---------------------------------------------------------------------
   4. AVAILABLE PUPPIES  (currently empty -> shows the waitlist banner)
   When a litter arrives, add puppies like this:

   const AVAILABLE_PUPPIES = [
     {
       name: "Odin",
       gender: "Male",            // "Male" or "Female"
       color: "Fawn",
       status: "Available",       // "Available", "Reserved" or "Sold"
       birthDate: "2027-03-14",   // YYYY-MM-DD
       price: "$5,500",           // optional, leave "" to hide
       photo: "assets/odin.jpg",  // optional
       note: "Sweet, curious boy who loves cuddles.", // optional
     },
   ];
   --------------------------------------------------------------------- */
const AVAILABLE_PUPPIES = [];

/* ---------------------------------------------------------------------
   5. PAST LITTERS ARCHIVE (proof of our program, as Frenchie Luvbugs)
   --------------------------------------------------------------------- */
const PAST_LITTERS = [
  {
    id: "feb-2026",
    label: "Feb 2026",
    title: "February 2026 Litter",
    parents: "Milo × Teddy",
    note: "The last litter by our beautiful dam Teddy and Milo.",
    puppies: [
      { name: "Mila", gender: "Female", color: "Cream", birthDate: "2026-02-05" },
      { name: "Minka", gender: "Female", color: "Cream", birthDate: "2026-02-05" },
      { name: "Kash", gender: "Male", color: "Fawn", birthDate: "2026-02-05" },
    ],
  },
  {
    id: "aug-2025",
    label: "Aug 2025",
    title: "August 2025 Litter",
    parents: "Milo × Teddy",
    note: "Cream, fawn, and white puppies — each loving, playful and family-raised.",
    puppies: [
      { name: "Saylor", gender: "Male", color: "Fawn", birthDate: "2025-08-05" },
      { name: "Toshi", gender: "Male", color: "Fawn", birthDate: "2025-08-05" },
      { name: "Dasha", gender: "Female", color: "Fawn", birthDate: "2025-08-05" },
      { name: "Charlie Jr", gender: "Male", color: "Cream", birthDate: "2025-08-05" },
      { name: "Lucy", gender: "Female", color: "White", birthDate: "2025-08-05" },
    ],
  },
  {
    id: "jun-2023",
    label: "Jun 2023",
    title: "June 2023 Litter",
    parents: "Milo × Teddy",
    note: "Four puppies who all found loving homes.",
    puppies: [
      { name: "Charlie", gender: "Male", color: "Cream", birthDate: "2023-06-18" },
      { name: "Ziggy", gender: "Male", color: "Fawn", birthDate: "2023-06-18" },
      { name: "Gunner", gender: "Male", color: "Fawn", birthDate: "2023-06-18" },
      { name: "Misha", gender: "Female", color: "Fawn", birthDate: "2023-06-18" },
    ],
  },
  {
    id: "2022",
    label: "2022",
    title: "2022 Frenchie Luvbugs Litters",
    parents: "Frankie × Milo & early litters",
    note: "Puppies from our early Frenchie Luvbugs litters, all lovingly placed.",
    puppies: [
      { name: "Oscar", gender: "Male", color: "Blue Fawn" },
      { name: "Charlie", gender: "Female", color: "Cream" },
      { name: "Oliver (Ollie)", gender: "Male", color: "Blue Sable" },
      { name: "Luna", gender: "Female", color: "Cream / Fawn" },
      { name: "Gracie", gender: "Female", color: "Cream / Fawn" },
      { name: "Nike", gender: "Female", color: "Cream" },
      { name: "Louie", gender: "Male", color: "Cream" },
      { name: "London", gender: "Female", color: "" },
      { name: "Jackie", gender: "Female", color: "Fawn" },
      { name: "Benjie", gender: "Male", color: "Cream" },
      { name: "Paris", gender: "Female", color: "Blue Fawn" },
      { name: "Archie", gender: "Male", color: "" },
      { name: "Gigi", gender: "Female", color: "Fawn & Cream" },
      { name: "Truman", gender: "Male", color: "" },
      { name: "Maya Papaya", gender: "Female", color: "Cream" },
      { name: "Sophie", gender: "Female", color: "" },
    ],
  },
];

/* ---------------------------------------------------------------------
   6. HAPPY FAMILIES (real reviews from Frenchie Luvbugs families)
   --------------------------------------------------------------------- */
const TESTIMONIALS = [
  {
    quote: "Our veterinarian made a point of telling us that our pup has the healthiest airway for a French Bulldog that she’s seen in 10 years of practice!",
    detail: "Alex also relieved much of the stress surrounding transportation by personally flying cross-country with our puppy and meeting us at our local airport.",
    name: "Jarrod & Perrin C.",
    location: "Massachusetts",
    puppy: "Penouche",
  },
  {
    quote: "We received photos of the litter every day and were able to watch each puppy transform into their own unique character.",
    detail: "When we brought her home, the breeder gifted us a lovely basket of toys, blankets with the litter’s scent, puppy pads, and a bag of the current food she was eating.",
    name: "Danae & John J.",
    location: "California",
    puppy: "Rue",
  },
  {
    quote: "Was very responsive and very helpful and professional. Above and beyond and gave us even a goodies bag. We highly recommend this breeder.",
    detail: "",
    name: "Christopher H.",
    location: "GoodDog review · April 2026",
    puppy: "Pearl",
  },
  {
    quote: "I could tell how much she loves her pups. She wanted to make sure she found the perfect furever home, and I knew that Jack was my furever pup.",
    detail: "We picked up Jack with an amazing gift basket that included sibling, litter and mama scented toys and blankets. Jack came home and made the transition easily.",
    name: "Suzanne H.",
    location: "California",
    puppy: "Jack",
  },
];

/* ---------------------------------------------------------------------
   7. WHAT'S INCLUDED WITH EVERY PUPPY
   icon options: papers, shield, syringe, chip, basket
   --------------------------------------------------------------------- */
const INCLUDED = [
  { icon: "papers", title: "AKC Registration", text: "AKC registration papers for your new family member." },
  { icon: "shield", title: "Written Health Guarantee", text: "Peace of mind, in writing, from day one." },
  { icon: "syringe", title: "Vaccinations & Deworming", text: "Up to date through pickup day, with full vet records." },
  { icon: "chip", title: "Microchip", text: "Every puppy goes home microchipped." },
  { icon: "basket", title: "Puppy Take-Home Basket", text: "A blanket with mom and littermates’ scent, a food sample, toys, treats and pee pads for an easy transition." },
];
