import type { Activity, ChoiceQuestion, Option } from "./types";

/* ------------------------------------------------------------------
   Helpers keep each activity short and readable.
------------------------------------------------------------------- */
const o = (id: string, say: string, extra: Partial<Option> = {}): Option => ({ id, say, ...extra });
const pic = (id: string, emoji: string, say: string): Option => o(id, say, { pic: emoji });
const txt = (id: string, label: string, say = label): Option => o(id, say, { label });
const num = (n: number): Option => txt(String(n), String(n), String(n));
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** "Which picture starts with A?" */
function startsWith(letter: string, right: Option, wrongs: Option[], word: string): ChoiceQuestion {
  return {
    prompt: `Which picture starts with ${letter}?`,
    show: { text: letter },
    options: [right, ...wrongs],
    answer: right.id,
    explain: `Yes! ${word} starts with ${letter}.`,
    hint: `Say each picture slowly and listen for the first sound. Try again.`,
  };
}

/** "How many apples?" */
function countQ(emoji: string, thing: string, n: number, choices: number[]): ChoiceQuestion {
  return {
    prompt: `How many ${thing}?`,
    show: { pic: emoji, count: n },
    options: choices.map(num),
    answer: String(n),
    explain: `Yes! There are ${NUMBER_WORDS[n]} ${thing}.`,
    hint: "Let's count them together, one at a time.",
  };
}

/** "Find the number 3" */
function findNumber(n: number, choices: number[]): ChoiceQuestion {
  return {
    prompt: `Find the number ${NUMBER_WORDS[n]}.`,
    options: choices.map(num),
    answer: String(n),
    explain: `Yes! That is ${NUMBER_WORDS[n]}.`,
    hint: `Look for ${NUMBER_WORDS[n]}. Try again.`,
  };
}

function sum(a: number, op: "+" | "−", b: number, choices: number[]): ChoiceQuestion {
  const r = op === "+" ? a + b : a - b;
  const word = op === "+" ? "plus" : "take away";
  return {
    prompt: `What is ${NUMBER_WORDS[a]} ${word} ${NUMBER_WORDS[b]}?`,
    show: { text: `${a} ${op} ${b}` },
    options: choices.map(num),
    answer: String(r),
    explain: `Yes! ${NUMBER_WORDS[a]} ${word} ${NUMBER_WORDS[b]} is ${NUMBER_WORDS[r]}.`,
    hint: op === "+" ? "Count on with your fingers. Try again." : "Count back with your fingers. Try again.",
  };
}

function nextInRow(row: string[], right: Option, wrongs: Option[], explain: string): ChoiceQuestion {
  return {
    prompt: "What comes next?",
    show: { sequence: row },
    options: [right, ...wrongs],
    answer: right.id,
    explain,
    hint: "Look at the pattern again. What repeats?",
  };
}

function findThe(thing: string, right: Option, wrongs: Option[], explain?: string): ChoiceQuestion {
  return {
    prompt: `Find the ${thing}.`,
    options: [right, ...wrongs],
    answer: right.id,
    explain: explain ?? `Yes! That is the ${thing}.`,
    hint: `Look again for the ${thing}.`,
  };
}

/* ------------------------------------------------------------------
   Pictures used across activities
------------------------------------------------------------------- */
const P = {
  apple: pic("apple", "🍎", "apple"),
  ball: pic("ball", "⚽", "ball"),
  cat: pic("cat", "🐱", "cat"),
  dog: pic("dog", "🐶", "dog"),
  egg: pic("egg", "🥚", "egg"),
  fish: pic("fish", "🐟", "fish"),
  goat: pic("goat", "🐐", "goat"),
  hat: pic("hat", "👒", "hat"),
  moon: pic("moon", "🌙", "moon"),
  sun: pic("sun", "☀️", "sun"),
  bus: pic("bus", "🚌", "bus"),
  tree: pic("tree", "🌳", "tree"),
  pig: pic("pig", "🐷", "pig"),
  cow: pic("cow", "🐮", "cow"),
  bee: pic("bee", "🐝", "bee"),
  car: pic("car", "🚗", "car"),
  banana: pic("banana", "🍌", "banana"),
  duck: pic("duck", "🦆", "duck"),
};

/* ------------------------------------------------------------------
   The activities (24). Order = order shown in each category.
------------------------------------------------------------------- */
export const activities: Activity[] = [
  /* ---------------- Literacy ---------------- */
  {
    id: "lit-find-letters",
    title: "Find the letter",
    category: "literacy",
    level: 1,
    skill: "Letter recognition",
    icon: "🔠",
    intro: "Let's find letters. Listen, then tap the letter.",
    kind: "choice",
    questions: [
      { prompt: "Find the letter A.", options: [txt("A", "A"), txt("M", "M"), txt("S", "S")], answer: "A", explain: "Yes! That is A.", hint: "A looks like a little tent. Try again." },
      { prompt: "Find the letter B.", options: [txt("D", "D"), txt("B", "B"), txt("P", "P")], answer: "B", explain: "Yes! That is B.", hint: "B has two bumps. Try again." },
      { prompt: "Find the letter C.", options: [txt("O", "O"), txt("G", "G"), txt("C", "C")], answer: "C", explain: "Yes! That is C.", hint: "C is a circle with a gap. Try again." },
      { prompt: "Find the letter D.", options: [txt("D", "D"), txt("B", "B"), txt("A", "A")], answer: "D", explain: "Yes! That is D.", hint: "D has one big bump. Try again." },
      { prompt: "Find the letter E.", options: [txt("F", "F"), txt("E", "E"), txt("H", "H")], answer: "E", explain: "Yes! That is E.", hint: "E has three arms. Try again." },
    ],
  },
  {
    id: "lit-letter-pictures-1",
    title: "Letters and pictures",
    category: "literacy",
    level: 1,
    skill: "Matching letters to pictures",
    icon: "🍎",
    intro: "Each word starts with a letter. Tap the picture that starts with the letter.",
    kind: "choice",
    questions: [
      startsWith("A", P.apple, [P.ball, P.cat], "Apple"),
      startsWith("B", P.ball, [P.sun, P.fish], "Ball"),
      startsWith("C", P.cat, [P.egg, P.dog], "Cat"),
      startsWith("D", P.dog, [P.goat, P.apple], "Dog"),
      startsWith("E", P.egg, [P.hat, P.bus], "Egg"),
    ],
  },
  {
    id: "lit-letter-pictures-2",
    title: "More letters and pictures",
    category: "literacy",
    level: 2,
    skill: "Matching letters to pictures",
    icon: "🐟",
    intro: "Tap the picture that starts with the letter.",
    kind: "choice",
    questions: [
      startsWith("F", P.fish, [P.cow, P.tree], "Fish"),
      startsWith("G", P.goat, [P.pig, P.moon], "Goat"),
      startsWith("H", P.hat, [P.bee, P.car], "Hat"),
      startsWith("M", P.moon, [P.sun, P.duck], "Moon"),
      startsWith("S", P.sun, [P.banana, P.dog], "Sun"),
    ],
  },
  {
    id: "lit-letter-sounds",
    title: "Letter sounds",
    category: "literacy",
    level: 2,
    skill: "Letter sounds",
    icon: "🗣️",
    intro: "Every letter makes a sound. Listen, then tap the letter that makes the first sound.",
    kind: "choice",
    questions: [
      { prompt: "Which letter does sun start with?", show: { pic: "☀️" }, options: [txt("S", "S"), txt("T", "T"), txt("M", "M")], answer: "S", explain: "Yes! Sun starts with S. Sss.", hint: "Say it slowly: sss-un. Try again." },
      { prompt: "Which letter does pig start with?", show: { pic: "🐷" }, options: [txt("B", "B"), txt("P", "P"), txt("D", "D")], answer: "P", explain: "Yes! Pig starts with P. Puh.", hint: "Say it slowly: p-ig. Try again." },
      { prompt: "Which letter does moon start with?", show: { pic: "🌙" }, options: [txt("N", "N"), txt("W", "W"), txt("M", "M")], answer: "M", explain: "Yes! Moon starts with M. Mmm.", hint: "Say it slowly: mmm-oon. Try again." },
      { prompt: "Which letter does bus start with?", show: { pic: "🚌" }, options: [txt("B", "B"), txt("D", "D"), txt("V", "V")], answer: "B", explain: "Yes! Bus starts with B. Buh.", hint: "Say it slowly: b-us. Try again." },
      { prompt: "Which letter does tree start with?", show: { pic: "🌳" }, options: [txt("F", "F"), txt("T", "T"), txt("L", "L")], answer: "T", explain: "Yes! Tree starts with T. Tuh.", hint: "Say it slowly: t-ree. Try again." },
    ],
  },
  {
    id: "lit-first-words",
    title: "First words",
    category: "literacy",
    level: 2,
    skill: "Simple word recognition",
    icon: "📖",
    intro: "Look at the picture. Tap the word that matches it.",
    kind: "choice",
    questions: [
      { prompt: "Which word is this?", show: { pic: "🐱" }, options: [txt("cat", "cat"), txt("cap", "cap"), txt("can", "can")], answer: "cat", explain: "Yes! C, A, T. Cat.", hint: "The last sound is t. Try again." },
      { prompt: "Which word is this?", show: { pic: "🐶" }, options: [txt("dig", "dig"), txt("dog", "dog"), txt("dot", "dot")], answer: "dog", explain: "Yes! D, O, G. Dog.", hint: "The last sound is g. Try again." },
      { prompt: "Which word is this?", show: { pic: "☀️" }, options: [txt("sun", "sun"), txt("bun", "bun"), txt("sit", "sit")], answer: "sun", explain: "Yes! S, U, N. Sun.", hint: "The first sound is s. Try again." },
      { prompt: "Which word is this?", show: { pic: "🚌" }, options: [txt("bat", "bat"), txt("bud", "bud"), txt("bus", "bus")], answer: "bus", explain: "Yes! B, U, S. Bus.", hint: "The last sound is s. Try again." },
      { prompt: "Which word is this?", show: { pic: "🐷" }, options: [txt("pig", "pig"), txt("pin", "pin"), txt("big", "big")], answer: "pig", explain: "Yes! P, I, G. Pig.", hint: "The first sound is p. Try again." },
    ],
  },
  {
    id: "lit-phonics",
    title: "Same first sound",
    category: "literacy",
    level: 3,
    skill: "Beginning phonics",
    icon: "🎵",
    intro: "Listen to the first sound of each word. Find the one that starts the same.",
    kind: "choice",
    questions: [
      { prompt: "Which one starts like ball?", show: { pic: "⚽" }, options: [P.bee, P.cat, P.sun], answer: "bee", explain: "Yes! Ball and bee both start with b.", hint: "Ball starts with b. Try again." },
      { prompt: "Which one starts like cat?", show: { pic: "🐱" }, options: [P.dog, P.car, P.fish], answer: "car", explain: "Yes! Cat and car both start with c.", hint: "Cat starts with c. Try again." },
      { prompt: "Which one starts like duck?", show: { pic: "🦆" }, options: [P.goat, P.moon, P.dog], answer: "dog", explain: "Yes! Duck and dog both start with d.", hint: "Duck starts with d. Try again." },
      { prompt: "Which one starts like sun?", show: { pic: "☀️" }, options: [P.hat, P.bus, pic("sock", "🧦", "sock")], answer: "sock", explain: "Yes! Sun and sock both start with s.", hint: "Sun starts with s. Try again." },
    ],
  },

  /* ---------------- Numeracy ---------------- */
  {
    id: "num-find-1-5",
    title: "Numbers 1 to 5",
    category: "numeracy",
    level: 1,
    skill: "Number recognition",
    icon: "5️⃣",
    intro: "Let's find numbers. Listen, then tap the number.",
    kind: "choice",
    questions: [findNumber(1, [1, 4, 7]), findNumber(3, [8, 3, 5]), findNumber(2, [5, 2, 6]), findNumber(5, [2, 3, 5]), findNumber(4, [4, 1, 9])],
  },
  {
    id: "num-count-1-5",
    title: "Count to 5",
    category: "numeracy",
    level: 1,
    skill: "Counting objects",
    icon: "🍌",
    intro: "Count the pictures. Point to each one as you count.",
    kind: "choice",
    questions: [
      countQ("🍎", "apples", 2, [1, 2, 3]),
      countQ("⭐", "stars", 3, [3, 5, 2]),
      countQ("🐟", "fish", 1, [4, 1, 2]),
      countQ("🍌", "bananas", 4, [3, 4, 5]),
      countQ("🎈", "balloons", 5, [5, 4, 2]),
    ],
  },
  {
    id: "num-find-6-10",
    title: "Numbers 6 to 10",
    category: "numeracy",
    level: 2,
    skill: "Number recognition",
    icon: "🔟",
    intro: "Let's find bigger numbers. Listen, then tap the number.",
    kind: "choice",
    questions: [findNumber(6, [9, 6, 8]), findNumber(8, [8, 3, 6]), findNumber(10, [1, 10, 7]), findNumber(7, [7, 1, 4]), findNumber(9, [6, 9, 5])],
  },
  {
    id: "num-count-6-10",
    title: "Count to 10",
    category: "numeracy",
    level: 2,
    skill: "Number-to-quantity matching",
    icon: "🌸",
    intro: "Count carefully, then tap the matching number.",
    kind: "choice",
    questions: [
      countQ("🌸", "flowers", 6, [6, 7, 5]),
      countQ("🐝", "bees", 8, [9, 6, 8]),
      countQ("🍊", "oranges", 7, [7, 8, 10]),
      countQ("⚽", "balls", 10, [8, 10, 9]),
      countQ("🦆", "ducks", 9, [9, 7, 6]),
    ],
  },
  {
    id: "num-add-5",
    title: "Adding up",
    category: "numeracy",
    level: 2,
    skill: "Basic addition",
    icon: "➕",
    intro: "Adding means putting things together. Let's add small numbers.",
    kind: "choice",
    questions: [sum(1, "+", 1, [2, 3, 1]), sum(2, "+", 1, [4, 3, 2]), sum(2, "+", 2, [4, 5, 3]), sum(3, "+", 2, [4, 6, 5]), sum(1, "+", 3, [4, 2, 3])],
  },
  {
    id: "num-take-away-5",
    title: "Taking away",
    category: "numeracy",
    level: 3,
    skill: "Basic subtraction",
    icon: "➖",
    intro: "Taking away means some go away. How many are left?",
    kind: "choice",
    questions: [sum(3, "−", 1, [2, 3, 1]), sum(5, "−", 2, [4, 3, 2]), sum(4, "−", 1, [5, 3, 2]), sum(5, "−", 4, [1, 2, 0]), sum(4, "−", 2, [2, 1, 3])],
  },

  /* ---------------- Memory & matching ---------------- */
  {
    id: "mem-animal-pairs",
    title: "Animal pairs",
    category: "memory",
    level: 1,
    skill: "Picture matching",
    icon: "🐮",
    intro: "Turn over two cards. Can you find two that are the same?",
    kind: "memory",
    pairs: [
      { pic: "🐱", say: "cat" },
      { pic: "🐶", say: "dog" },
      { pic: "🐮", say: "cow" },
    ],
  },
  {
    id: "mem-shape-pairs",
    title: "Shape pairs",
    category: "memory",
    level: 2,
    skill: "Shape matching",
    icon: "🔷",
    intro: "Find the matching shapes. Turn over two cards at a time.",
    kind: "memory",
    pairs: [
      { pic: "🔴", say: "red circle" },
      { pic: "🟦", say: "blue square" },
      { pic: "🔺", say: "red triangle" },
      { pic: "⭐", say: "yellow star" },
    ],
  },
  {
    id: "mem-fruit-pairs",
    title: "Fruit memory",
    category: "memory",
    level: 3,
    skill: "Memory and recall",
    icon: "🍓",
    intro: "Remember where each fruit is. Find all the pairs.",
    kind: "memory",
    pairs: [
      { pic: "🍎", say: "apple" },
      { pic: "🍌", say: "banana" },
      { pic: "🍇", say: "grapes" },
      { pic: "🍊", say: "orange" },
      { pic: "🍓", say: "strawberry" },
    ],
  },
  {
    id: "mem-colour-patterns",
    title: "Colour patterns",
    category: "memory",
    level: 1,
    skill: "Sequence recognition",
    icon: "🟡",
    intro: "Look at the pattern. What comes next?",
    kind: "choice",
    questions: [
      nextInRow(["🔴", "🔵", "🔴", "🔵"], pic("red", "🔴", "red circle"), [pic("green", "🟢", "green circle"), pic("blue", "🔵", "blue circle")], "Yes! Red, blue, red, blue, red."),
      nextInRow(["🟡", "🟡", "🟢", "🟡", "🟡"], pic("green", "🟢", "green circle"), [pic("yellow", "🟡", "yellow circle"), pic("red", "🔴", "red circle")], "Yes! Yellow, yellow, green."),
      nextInRow(["🟢", "🟣", "🟢", "🟣"], pic("green", "🟢", "green circle"), [pic("purple", "🟣", "purple circle"), pic("orange", "🟠", "orange circle")], "Yes! Green, purple, green."),
      nextInRow(["🔵", "🔵", "🔴", "🔴", "🔵", "🔵"], pic("red", "🔴", "red circle"), [pic("blue", "🔵", "blue circle"), pic("yellow", "🟡", "yellow circle")], "Yes! Two blue, two red."),
    ],
  },
  {
    id: "mem-picture-patterns",
    title: "Picture patterns",
    category: "memory",
    level: 2,
    skill: "Sequence recognition",
    icon: "🌙",
    intro: "Patterns repeat. Find what comes next.",
    kind: "choice",
    questions: [
      nextInRow(["☀️", "🌙", "☀️", "🌙"], P.sun, [P.moon, pic("star", "⭐", "star")], "Yes! Sun, moon, sun."),
      nextInRow(["🐱", "🐶", "🐱", "🐶"], P.cat, [P.dog, P.cow], "Yes! Cat, dog, cat."),
      nextInRow(["🍎", "🍎", "🍌", "🍎", "🍎"], P.banana, [P.apple, pic("grapes", "🍇", "grapes")], "Yes! Apple, apple, banana."),
      nextInRow(["🚗", "🚌", "🚌", "🚗", "🚌"], P.bus, [P.car, pic("bike", "🚲", "bicycle")], "Yes! Car, bus, bus."),
    ],
  },
  {
    id: "mem-odd-one-out",
    title: "Odd one out",
    category: "memory",
    level: 3,
    skill: "Visual discrimination",
    icon: "🔍",
    intro: "Three are the same group. Find the one that is different.",
    kind: "choice",
    questions: [
      { prompt: "Which one is not a fruit?", options: [P.apple, P.banana, P.car], answer: "car", explain: "Yes! A car is not a fruit.", hint: "Apple and banana are fruits. Try again." },
      { prompt: "Which one is not an animal?", options: [P.cat, P.tree, P.dog], answer: "tree", explain: "Yes! A tree is a plant, not an animal.", hint: "Cats and dogs are animals. Try again." },
      { prompt: "Which one does not go on the road?", options: [P.bus, P.car, P.fish], answer: "fish", explain: "Yes! A fish lives in water.", hint: "Buses and cars go on the road. Try again." },
      { prompt: "Which one is not in the sky?", options: [P.sun, P.moon, P.egg], answer: "egg", explain: "Yes! An egg is not in the sky.", hint: "The sun and moon are in the sky. Try again." },
    ],
  },

  /* ---------------- Everyday learning ---------------- */
  {
    id: "day-colours",
    title: "Colours",
    category: "everyday",
    level: 1,
    skill: "Colours",
    icon: "🎨",
    intro: "Let's learn colours. Listen, then tap the colour.",
    kind: "choice",
    questions: [
      findThe("red one", pic("red", "🔴", "red"), [pic("blue", "🔵", "blue"), pic("yellow", "🟡", "yellow")], "Yes! That is red."),
      findThe("blue one", pic("blue", "🔵", "blue"), [pic("green", "🟢", "green"), pic("red", "🔴", "red")], "Yes! That is blue."),
      findThe("yellow one", pic("yellow", "🟡", "yellow"), [pic("purple", "🟣", "purple"), pic("green", "🟢", "green")], "Yes! That is yellow."),
      findThe("green one", pic("green", "🟢", "green"), [pic("orange", "🟠", "orange"), pic("blue", "🔵", "blue")], "Yes! That is green."),
    ],
  },
  {
    id: "day-shapes",
    title: "Shapes",
    category: "everyday",
    level: 1,
    skill: "Shapes",
    icon: "🔺",
    intro: "Shapes are all around us. Tap the shape you hear.",
    kind: "choice",
    questions: [
      findThe("circle", pic("circle", "⚪", "circle"), [pic("square", "⬜", "square"), pic("triangle", "🔺", "triangle")]),
      findThe("square", pic("square", "🟩", "square"), [pic("circle", "🟢", "circle"), pic("star", "⭐", "star")]),
      findThe("triangle", pic("triangle", "🔺", "triangle"), [pic("square", "🟥", "square"), pic("circle", "🔴", "circle")]),
      findThe("star", pic("star", "⭐", "star"), [pic("heart", "❤️", "heart"), pic("circle", "🟡", "circle")]),
      findThe("heart", pic("heart", "💙", "heart"), [pic("star", "⭐", "star"), pic("square", "🟦", "square")]),
    ],
  },
  {
    id: "day-animals",
    title: "Animals",
    category: "everyday",
    level: 1,
    skill: "Animals",
    icon: "🐐",
    intro: "Let's meet some animals. Tap the animal you hear.",
    kind: "choice",
    questions: [
      findThe("cow", P.cow, [P.goat, P.pig]),
      findThe("duck", P.duck, [P.fish, P.bee]),
      findThe("goat", P.goat, [P.cow, P.dog]),
      findThe("bee", P.bee, [P.duck, P.cat]),
      findThe("fish", P.fish, [P.duck, P.pig]),
    ],
  },
  {
    id: "day-animal-homes",
    title: "Where animals live",
    category: "everyday",
    level: 3,
    skill: "Animals",
    icon: "🏠",
    intro: "Every animal has a home. Tap the right home.",
    kind: "choice",
    questions: [
      { prompt: "Where does a fish live?", show: { pic: "🐟" }, options: [pic("water", "🌊", "water"), pic("tree", "🌳", "tree"), pic("house", "🏠", "house")], answer: "water", explain: "Yes! A fish lives in water.", hint: "Fish swim. Try again." },
      { prompt: "Where does a bird live?", show: { pic: "🐦" }, options: [pic("nest", "🪺", "nest"), pic("water", "🌊", "water"), pic("hive", "🍯", "honey")], answer: "nest", explain: "Yes! A bird lives in a nest.", hint: "Birds build them in trees. Try again." },
      { prompt: "Where does a bee live?", show: { pic: "🐝" }, options: [pic("house", "🏠", "house"), pic("hive", "🍯", "hive"), pic("nest", "🪺", "nest")], answer: "hive", explain: "Yes! Bees live in a hive and make honey.", hint: "Bees make honey there. Try again." },
      { prompt: "Where does a cow live?", show: { pic: "🐮" }, options: [pic("water", "🌊", "water"), pic("nest", "🪺", "nest"), pic("farm", "🏡", "farm")], answer: "farm", explain: "Yes! A cow lives on a farm.", hint: "Cows eat grass on a farm. Try again." },
    ],
  },
  {
    id: "day-objects",
    title: "Things we use",
    category: "everyday",
    level: 2,
    skill: "Common objects",
    icon: "🪥",
    intro: "Let's find things we use every day.",
    kind: "choice",
    questions: [
      { prompt: "What do we use to brush our teeth?", options: [pic("toothbrush", "🪥", "toothbrush"), pic("spoon", "🥄", "spoon"), pic("comb", "🪮", "comb")], answer: "toothbrush", explain: "Yes! We brush our teeth with a toothbrush.", hint: "It has bristles. Try again." },
      { prompt: "What do we eat with?", options: [pic("pencil", "✏️", "pencil"), pic("spoon", "🥄", "spoon"), pic("shoe", "👟", "shoe")], answer: "spoon", explain: "Yes! We eat with a spoon.", hint: "We hold it at mealtime. Try again." },
      { prompt: "What do we write with?", options: [pic("pencil", "✏️", "pencil"), pic("cup", "🥤", "cup"), pic("ball", "⚽", "ball")], answer: "pencil", explain: "Yes! We write with a pencil.", hint: "We use it at school. Try again." },
      { prompt: "What do we wear on our feet?", options: [pic("hat", "👒", "hat"), pic("shoes", "👟", "shoes"), pic("glove", "🧤", "gloves")], answer: "shoes", explain: "Yes! We wear shoes on our feet.", hint: "Look at your feet. Try again." },
      { prompt: "What keeps us dry in the rain?", options: [pic("umbrella", "☂️", "umbrella"), pic("sun", "☀️", "sun"), pic("fan", "🪭", "fan")], answer: "umbrella", explain: "Yes! An umbrella keeps us dry.", hint: "We hold it over our heads. Try again." },
    ],
  },
  {
    id: "day-food",
    title: "Food and drink",
    category: "everyday",
    level: 2,
    skill: "Everyday vocabulary",
    icon: "🍚",
    intro: "Let's name food and drink. Tap the one you hear.",
    kind: "choice",
    questions: [
      findThe("rice", pic("rice", "🍚", "rice"), [pic("bread", "🍞", "bread"), pic("egg", "🥚", "egg")]),
      findThe("bread", pic("bread", "🍞", "bread"), [pic("milk", "🥛", "milk"), pic("corn", "🌽", "corn")]),
      findThe("milk", pic("milk", "🥛", "milk"), [pic("water", "💧", "water"), pic("rice", "🍚", "rice")]),
      findThe("corn", pic("corn", "🌽", "corn"), [pic("banana", "🍌", "banana"), pic("bread", "🍞", "bread")]),
    ],
  },
  {
    id: "day-feelings",
    title: "Feelings",
    category: "everyday",
    level: 3,
    skill: "Everyday vocabulary",
    icon: "😊",
    intro: "Faces show how we feel. Tap the feeling you hear.",
    kind: "choice",
    questions: [
      findThe("happy face", pic("happy", "😊", "happy"), [pic("sad", "😢", "sad"), pic("sleepy", "😴", "sleepy")], "Yes! That face is happy."),
      findThe("sad face", pic("sad", "😢", "sad"), [pic("happy", "😊", "happy"), pic("surprised", "😮", "surprised")], "Yes! That face is sad. It's okay to feel sad."),
      findThe("sleepy face", pic("sleepy", "😴", "sleepy"), [pic("surprised", "😮", "surprised"), pic("happy", "😊", "happy")], "Yes! That face is sleepy."),
      findThe("surprised face", pic("surprised", "😮", "surprised"), [pic("sleepy", "😴", "sleepy"), pic("sad", "😢", "sad")], "Yes! That face is surprised."),
    ],
  },
];

export function getActivity(id: string): Activity | undefined {
  return activities.find((a) => a.id === id);
}

export function activitiesIn(category: Activity["category"]): Activity[] {
  return activities.filter((a) => a.category === category);
}

/** Number of scored steps: questions, or pairs for memory games. */
export function stepsIn(a: Activity): number {
  return a.kind === "choice" ? a.questions.length : a.pairs.length;
}

/** Public try-out activities (one per category): no account, nothing saved. */
export const TRY_IDS = ["lit-letter-pictures-1", "num-count-1-5", "mem-animal-pairs", "day-colours"];
