// --- EMBEDDED QUESTION DATA ---
const allQuestions = [
    {
        "level": 1.0,
        "question": "What's the largest planet in our solar system?",
        "A": "Earth",
        "B": "Jupiter",
        "C": "Mars",
        "D": "Saturn",
        "correct_answer": "Jupiter"
    },
    {
        "level": 1.0,
        "question": "Which animal is known as the \"king of the \njungle\"?",
        "A": "Lion",
        "B": "Elephant",
        "C": "Bear",
        "D": "Tiger",
        "correct_answer": "Lion"
    },
    {
        "level": 1.0,
        "question": "How many days are in a leap year?",
        "A": "364",
        "B": "366",
        "C": "365",
        "D": "367",
        "correct_answer": "365"
    },
    {
        "level": 1.0,
        "question": "What's the capital of France?",
        "A": "London",
        "B": "Berlin",
        "C": "Paris",
        "D": "Rome",
        "correct_answer": "Paris"
    },
    {
        "level": 1.0,
        "question": "Which color is associated with the Grinch?",
        "A": "Red",
        "B": "Green",
        "C": " Blue",
        "D": "Yellow",
        "correct_answer": "Green"
    },
    {
        "level": 1.0,
        "question": "How many continents are there?",
        "A": "5",
        "B": "6",
        "C": "7",
        "D": "8",
        "correct_answer": "7"
    },
    {
        "level": 1.0,
        "question": "What do bees produce?",
        "A": "Milk",
        "B": "Honey",
        "C": "Silk",
        "D": "Eggs",
        "correct_answer": "Honey"
    },
    {
        "level": 1.0,
        "question": "Which fruit is red and grows on a tree?",
        "A": "Banana",
        "B": "Apple",
        "C": "Grape",
        "D": "Orange",
        "correct_answer": "Apple"
    },
    {
        "level": 1.0,
        "question": "How many hours are in a day?",
        "A": "12",
        "B": "18",
        "C": "24",
        "D": "36",
        "correct_answer": "24"
    },
    {
        "level": 1.0,
        "question": "What's the name of the boy who wouldn't grow up?",
        "A": "Peter Pan",
        "B": "Captain Hook",
        "C": "Aladdin",
        "D": "Mowgli",
        "correct_answer": "Peter Pan"
    },
    {
        "level": 1.0,
        "question": "Which sport uses a bat and a ball?",
        "A": "Soccer",
        "B": "Basketball",
        "C": "Tennis",
        "D": "Baseball",
        "correct_answer": "Baseball"
    },
    {
        "level": 1.0,
        "question": "What's the main ingredient in guacamole?",
        "A": "Tomato",
        "B": "Onion",
        "C": "Avocado",
        "D": "Chili",
        "correct_answer": "Avocado"
    },
    {
        "level": 1.0,
        "question": "How many sides does a triangle have?",
        "A": "2",
        "B": "3",
        "C": "4",
        "D": "5",
        "correct_answer": "3"
    },
    {
        "level": 1.0,
        "question": "Which ocean is the largest?",
        "A": "Atlantic",
        "B": "Indian",
        "C": "Pacific",
        "D": "Arctic",
        "correct_answer": "Pacific"
    },
    {
        "level": 1.0,
        "question": "What's the name of the clownfish in Finding Nemo?",
        "A": "Marlin",
        "B": "Dory",
        "C": "Nemo",
        "D": "Crush",
        "correct_answer": "Nemo"
    },
    {
        "level": 1.0,
        "question": "Which part of the body is used for smelling?",
        "A": "Eyes",
        "B": "Mouth",
        "C": "Ears",
        "D": "Nose",
        "correct_answer": "Nose"
    },
    {
        "level": 1.0,
        "question": "What's the opposite of \"hot\"?",
        "A": "Warm",
        "B": "Cool",
        "C": "Cold",
        "D": "Freezing",
        "correct_answer": "Cold"
    },
    {
        "level": 1.0,
        "question": "What do you call a baby dog?",
        "A": "Calf",
        "B": "Kitten",
        "C": "Puppy",
        "D": "Cub",
        "correct_answer": "Puppy"
    },
    {
        "level": 1.0,
        "question": "Which animal says \"oink\"?",
        "A": "Cow",
        "B": "Sheep",
        "C": "Pig",
        "D": "Duck",
        "correct_answer": "Pig"
    },
    {
        "level": 1.0,
        "question": "How many seconds are in a minute?",
        "A": "30",
        "B": "45",
        "C": "60",
        "D": "100",
        "correct_answer": "60"
    },
    {
        "level": 1.0,
        "question": "What do you call a group of lions?",
        "A": "Herd",
        "B": "Pack",
        "C": "Pride",
        "D": "flock",
        "correct_answer": "Pride"
    },
    {
        "level": 1.0,
        "question": "Which planet is known as the \"Red Planet\"?\n",
        "A": "Jupiter",
        "B": "Mars",
        "C": "Venus",
        "D": "Mercury",
        "correct_answer": "Mars"
    },
    {
        "level": 1.0,
        "question": "What's the last letter of the alphabet?\n",
        "A": "A",
        "B": "y",
        "C": "z",
        "D": "x",
        "correct_answer": "z"
    },
    {
        "level": 1.0,
        "question": "Which superhero is known as the \"Man of Steel\"?",
        "A": "Batman",
        "B": "Superman",
        "C": "Spiderman",
        "D": "Iron Man",
        "correct_answer": "Superman"
    },
    {
        "level": 1.0,
        "question": "What is the largest organ in the human body?",
        "A": "Heart",
        "B": "Liver",
        "C": "Brain",
        "D": "Skin",
        "correct_answer": "Skin"
    },
    {
        "level": 1.0,
        "question": "Which element has the chemical symbol 'O'?",
        "A": "Gold",
        "B": "Oxygen",
        "C": "Osmium",
        "D": "Iron",
        "correct_answer": "Oxygen"
    },
    {
        "level": 1.0,
        "question": "What is the currency of Japan?",
        "A": "Yuan",
        "B": "Won",
        "C": "Yen",
        "D": "Dollar",
        "correct_answer": "Yen"
    },
    {
        "level": 1.0,
        "question": "Who painted the Mona Lisa?",
        "A": "Van Gogh",
        "B": "Picasso",
        "C": "Leonardo da Vinci",
        "D": "Monet",
        "correct_answer": "Leonardo da Vinci"
    },
    {
        "level": 1.0,
        "question": "What is the fastest land animal?",
        "A": "Lion",
        "B": "Cheetah",
        "C": "Tiger",
        "D": "Leopard",
        "correct_answer": "Cheetah"
    },
    {
        "level": 1.0,
        "question": "How many days are in the month of February in a common year?",
        "A": "28",
        "B": "29",
        "C": "30",
        "D": "31",
        "correct_answer": "28"
    },
    {
        "level": 1.0,
        "question": "What is the chemical formula for water?",
        "A": "CO2",
        "B": "O2",
        "C": "H2O",
        "D": "NaCl",
        "correct_answer": "H2O"
    },
    {
        "level": 1.0,
        "question": "Which type of bread is typically used to make a Reuben sandwich?",
        "A": "White",
        "B": "Rye",
        "C": "Whole Wheat",
        "D": "Sourdough",
        "correct_answer": "Rye"
    },
    {
        "level": 1.0,
        "question": "What is the name of the bear in The Jungle Book?",
        "A": "Kaa",
        "B": "Bagheera",
        "C": "Shere Khan",
        "D": "Baloo",
        "correct_answer": "Baloo"
    },
    {
        "level": 1.0,
        "question": "Which Disney princess lost a glass slipper?",
        "A": "Belle",
        "B": "Ariel",
        "C": "Cinderella",
        "D": "Jasmine",
        "correct_answer": "Cinderella"
    },
    {
        "level": 1.0,
        "question": "What is the primary color of a tennis ball?",
        "A": "White",
        "B": "Yellow",
        "C": "Green",
        "D": "Orange",
        "correct_answer": "Yellow"
    },
    {
        "level": 1.0,
        "question": "What do you use to measure temperature?",
        "A": "Ruler",
        "B": "Scale",
        "C": "Thermometer",
        "D": "Stopwatch",
        "correct_answer": "Thermometer"
    },
    {
        "level": 1.0,
        "question": "Which building is famous for its leaning tower?",
        "A": "Eiffel Tower",
        "B": "Big Ben",
        "C": "Tower of Pisa",
        "D": "Colosseum",
        "correct_answer": "Tower of Pisa"
    },
    {
        "level": 1.0,
        "question": "What is the opposite of 'north'?",
        "A": "East",
        "B": "West",
        "C": "South",
        "D": "Up",
        "correct_answer": "South"
    },
    {
        "level": 1.0,
        "question": "What is the color of a ruby?",
        "A": "Blue",
        "B": "Green",
        "C": "Red",
        "D": "Yellow",
        "correct_answer": "Red"
    },
    {
        "level": 1.0,
        "question": "What is the name of the main villain in the Spider-Man comics who throws pumpkin bombs?",
        "A": "Doctor Octopus",
        "B": "Venom",
        "C": "Green Goblin",
        "D": "The Lizard",
        "correct_answer": "Green Goblin"
    },
    {
        "level": 1.0,
        "question": "Which sea creature has eight arms?",
        "A": "Starfish",
        "B": "Crab",
        "C": "Octopus",
        "D": "Jellyfish",
        "correct_answer": "Octopus"
    },
    {
        "level": 2.0,
        "question": "Which country is home to the kangaroo?",
        "A": "New Zealand",
        "B": "Australia",
        "C": "South Africa",
        "D": "Brazil",
        "correct_answer": "Australia"
    },
    {
        "level": 2.0,
        "question": "What is the tallest animal in the world?",
        "A": "Elephant",
        "B": "Giraffe",
        "C": "Rhino",
        "D": "Hippo",
        "correct_answer": "Giraffe"
    },
    {
        "level": 2.0,
        "question": "What kind of fish is Nemo?",
        "A": "Tuna",
        "B": "Clownfish",
        "C": "Shark",
        "D": "Goldfish",
        "correct_answer": "Clownfish"
    },
    {
        "level": 2.0,
        "question": "What is the main language spoken in Spain?",
        "A": "French",
        "B": "Italian",
        "C": "Spanish",
        "D": "Portuguese",
        "correct_answer": "Spanish"
    },
    {
        "level": 2.0,
        "question": "What is the largest moon in our solar system?",
        "A": "Europa",
        "B": "Titan",
        "C": "Ganymede",
        "D": "Moon (Earth's)",
        "correct_answer": "Ganymede"
    },
    {
        "level": 2.0,
        "question": "Which gas do plants absorb from the atmosphere?",
        "A": "Oxygen",
        "B": "Nitrogen",
        "C": "Carbon Dioxide",
        "D": "Methane",
        "correct_answer": "Carbon Dioxide"
    },
    {
        "level": 2.0,
        "question": "What is the fear of heights called?",
        "A": "Claustrophobia",
        "B": "Hydrophobia",
        "C": "Acrophobia",
        "D": "Xenophobia",
        "correct_answer": "Acrophobia"
    },
    {
        "level": 2.0,
        "question": "Who wrote the play \"Romeo and Juliet\"?",
        "A": "Charles Dickens",
        "B": "William Shakespeare",
        "C": "Jane Austen",
        "D": "Mark Twain",
        "correct_answer": "William Shakespeare"
    },
    {
        "level": 2.0,
        "question": "What is the name of the famous clock tower in London?",
        "A": "Westminster Tower",
        "B": "London Eye",
        "C": "Big Ben",
        "D": "Tower Bridge",
        "correct_answer": "Big Ben"
    },
    {
        "level": 2.0,
        "question": "How many players are on a soccer team?",
        "A": "9",
        "B": "10",
        "C": "11",
        "D": "12",
        "correct_answer": "11"
    },
    {
        "level": 2.0,
        "question": "What is the process called when liquid turns into gas?",
        "A": "Melting",
        "B": "Freezing",
        "C": "Evaporation",
        "D": "Condensation",
        "correct_answer": "Evaporation"
    },
    {
        "level": 2.0,
        "question": "Which animal can change its color to blend in with its surroundings?",
        "A": "Lizard",
        "B": "Snake",
        "C": "Chameleon",
        "D": "Frog",
        "correct_answer": "Chameleon"
    },
    {
        "level": 2.0,
        "question": "What is the capital city of Italy?",
        "A": "Milan",
        "B": "Naples",
        "C": "Rome",
        "D": "Florence",
        "correct_answer": "Rome"
    },
    {
        "level": 2.0,
        "question": "What is a group of crows called?",
        "A": "Flock",
        "B": "Gaggle",
        "C": "Murder",
        "D": "Covey",
        "correct_answer": "Murder"
    },
    {
        "level": 2.0,
        "question": "Which country is famous for the Great Wall?",
        "A": "Japan",
        "B": "India",
        "C": "China",
        "D": "Korea",
        "correct_answer": "China"
    },
    {
        "level": 2.0,
        "question": "What is the main component of Earth's atmosphere?",
        "A": "Oxygen",
        "B": "Carbon Dioxide",
        "C": "Nitrogen",
        "D": "Argon",
        "correct_answer": "Nitrogen"
    },
    {
        "level": 2.0,
        "question": "Which animated character lives in a pineapple under the sea?",
        "A": "Patrick Star",
        "B": "Squidward",
        "C": "SpongeBob SquarePants",
        "D": "Mr. Krabs",
        "correct_answer": "SpongeBob SquarePants"
    },
    {
        "level": 2.0,
        "question": "What is the smallest prime number?",
        "A": "0",
        "B": "1",
        "C": "2",
        "D": "3",
        "correct_answer": "2"
    },
    {
        "level": 2.0,
        "question": "Which classical composer was deaf?",
        "A": "Mozart",
        "B": "Bach",
        "C": "Beethoven",
        "D": "Chopin",
        "correct_answer": "Beethoven"
    },
    {
        "level": 2.0,
        "question": "What is the chemical symbol for table salt?",
        "A": "KCl",
        "B": "H2O",
        "C": "NaCl",
        "D": "CO2",
        "correct_answer": "NaCl"
    },
    {
        "level": 2.0,
        "question": "Which American rock band released the song 'Smells Like Teen Spirit'?",
        "A": "Pearl Jam",
        "B": "Metallica",
        "C": "Nirvana",
        "D": "Red Hot Chili Peppers",
        "correct_answer": "Nirvana"
    },
    {
        "level": 2.0,
        "question": "What is the main antagonist in the Harry Potter series?",
        "A": "Draco Malfoy",
        "B": "Voldemort",
        "C": "Snape",
        "D": "Bellatrix Lestrange",
        "correct_answer": "Voldemort"
    },
    {
        "level": 2.0,
        "question": "Which metal is liquid at room temperature?",
        "A": "Iron",
        "B": "Gold",
        "C": "Mercury",
        "D": "Lead",
        "correct_answer": "Mercury"
    },
    {
        "level": 2.0,
        "question": "What is the deepest point on Earth's surface?",
        "A": "Mariana Trench",
        "B": "Puerto Rico Trench",
        "C": "Kermadec Trench",
        "D": "Java Trench",
        "correct_answer": "Mariana Trench"
    },
    {
        "level": 2.0,
        "question": "Which animal is the largest primate?",
        "A": "Chimpanzee",
        "B": "Orangutan",
        "C": "Gorilla",
        "D": "Baboon",
        "correct_answer": "Gorilla"
    },
    {
        "level": 2.0,
        "question": "How many colors are in a rainbow?",
        "A": "5",
        "B": "6",
        "C": "7",
        "D": "8",
        "correct_answer": "7"
    },
    {
        "level": 2.0,
        "question": "In what year did the Titanic sink?",
        "A": "1905",
        "B": "1912",
        "C": "1918",
        "D": "1923",
        "correct_answer": "1912"
    },
    {
        "level": 2.0,
        "question": "What is the hard, protective layer that covers the outside of a tree?",
        "A": "Leaf",
        "B": "Bark",
        "C": "Sap",
        "D": "Wood",
        "correct_answer": "Bark"
    },
    {
        "level": 2.0,
        "question": "Which vitamin is obtained primarily from sunlight?",
        "A": "Vitamin A",
        "B": "Vitamin C",
        "C": "Vitamin D",
        "D": "Vitamin K",
        "correct_answer": "Vitamin D"
    },
    {
        "level": 2.0,
        "question": "What kind of star is our sun?",
        "A": "Red Giant",
        "B": "White Dwarf",
        "C": "Yellow Dwarf",
        "D": "Blue Giant",
        "correct_answer": "Yellow Dwarf"
    },
    {
        "level": 2.0,
        "question": "Which continent is also a country?",
        "A": "Asia",
        "B": "Europe",
        "C": "Australia",
        "D": "Antarctica",
        "correct_answer": "Australia"
    },
    {
        "level": 2.0,
        "question": "What is the capital of Canada?",
        "A": "Toronto",
        "B": "Vancouver",
        "C": "Ottawa",
        "D": "Montreal",
        "correct_answer": "Ottawa"
    },
    {
        "level": 2.0,
        "question": "Which famous scientist developed the theory of relativity?",
        "A": "Isaac Newton",
        "B": "Galileo Galilei",
        "C": "Albert Einstein",
        "D": "Niels Bohr",
        "correct_answer": "Albert Einstein"
    },
    {
        "level": 2.0,
        "question": "What is the only planet in our solar system that spins on its side?",
        "A": "Mars",
        "B": "Uranus",
        "C": "Neptune",
        "D": "Jupiter",
        "correct_answer": "Uranus"
    },
    {
        "level": 2.0,
        "question": "What is the largest desert in the world?",
        "A": "Sahara Desert",
        "B": "Gobi Desert",
        "C": "Kalahari Desert",
        "D": "Arabian Desert",
        "correct_answer": "Sahara Desert"
    },
    {
        "level": 2.0,
        "question": "Which type of blood vessel carries blood away from the heart?",
        "A": "Veins",
        "B": "Capillaries",
        "C": "Arteries",
        "D": "Venules",
        "correct_answer": "Arteries"
    },
    {
        "level": 2.0,
        "question": "What is the unit of electric current?",
        "A": "Volt",
        "B": "Ohm",
        "C": "Ampere",
        "D": "Watt",
        "correct_answer": "Ampere"
    },
    {
        "level": 2.0,
        "question": "Which American author wrote 'The Old Man and the Sea'?",
        "A": "F. Scott Fitzgerald",
        "B": "Ernest Hemingway",
        "C": "William Faulkner",
        "D": "John Steinbeck",
        "correct_answer": "Ernest Hemingway"
    },
    {
        "level": 2.0,
        "question": "What is the largest country in South America by area?",
        "A": "Argentina",
        "B": "Peru",
        "C": "Brazil",
        "D": "Colombia",
        "correct_answer": "Brazil"
    },
    {
        "level": 2.0,
        "question": "Which famous landmark is located in Paris and is known for its glass pyramid?",
        "A": "Eiffel Tower",
        "B": "Notre Dame Cathedral",
        "C": "Louvre Museum",
        "D": "Arc de Triomphe",
        "correct_answer": "Louvre Museum"
    },
    {
        "level": 2.0,
        "question": "Which fictional detective lives at 221B Baker Street?",
        "A": "Hercule Poirot",
        "B": "Sherlock Holmes",
        "C": "Miss Marple",
        "D": "Philip Marlowe",
        "correct_answer": "Sherlock Holmes"
    },
    {
        "level": 2.0,
        "question": "What is the term for a word that reads the same backward as forward?",
        "A": "Anagram",
        "B": "Palindrom",
        "C": "Homophone",
        "D": "Metaphor",
        "correct_answer": "Palindrom"
    },
    {
        "level": 3.0,
        "question": "In the game of chess, which piece can only move diagonally?",
        "A": "Rook",
        "B": "Knight",
        "C": "Bishop",
        "D": "Queen",
        "correct_answer": "Bishop"
    },
    {
        "level": 3.0,
        "question": "The Oscars are awarded for achievements in which industry?",
        "A": "Music",
        "B": "Literature",
        "C": "Film",
        "D": "Television",
        "correct_answer": "Film"
    },
    {
        "level": 3.0,
        "question": "What is the capital of Australia?",
        "A": "Sydney",
        "B": "Melbourne",
        "C": "Canberra",
        "D": "Perth",
        "correct_answer": "Canberra"
    },
    {
        "level": 3.0,
        "question": "Which fictional city is the home of Superman?",
        "A": "Gotham City",
        "B": "Star City",
        "C": "Metropolis",
        "D": "Central City",
        "correct_answer": "Metropolis"
    },
    {
        "level": 3.0,
        "question": "What is the official language of Brazil?",
        "A": "Spanish",
        "B": "French",
        "C": "Portuguese",
        "D": "English",
        "correct_answer": "Portuguese"
    },
    {
        "level": 3.0,
        "question": "Which US state is known as the 'Sunshine State'?",
        "A": "California",
        "B": "Florida",
        "C": "Texas",
        "D": "Arizona",
        "correct_answer": "Florida"
    },
    {
        "level": 3.0,
        "question": "Which unit is used to measure the intensity of sound?",
        "A": "Hertz",
        "B": "Decibel",
        "C": "Volt",
        "D": "Watt",
        "correct_answer": "Decibel"
    },
    {
        "level": 3.0,
        "question": "In which country did the sport of golf originate?",
        "A": "England",
        "B": "Scotland",
        "C": "USA",
        "D": "Ireland",
        "correct_answer": "Scotland"
    },
    {
        "level": 3.0,
        "question": "Which sea separates Europe from Africa?",
        "A": "Red Sea",
        "B": "Black Sea",
        "C": "Mediterranean Sea",
        "D": "Caspian Sea",
        "correct_answer": "Mediterranean Sea"
    },
    {
        "level": 3.0,
        "question": "What is the chemical symbol for gold?",
        "A": "Ag",
        "B": "Fe",
        "C": "Au",
        "D": "Pb",
        "correct_answer": "Au"
    },
    {
        "level": 3.0,
        "question": "Who was the first person to step on the Moon?",
        "A": "Buzz Aldrin",
        "B": "Neil Armstrong",
        "C": "Yuri Gagarin",
        "D": "Michael Collins",
        "correct_answer": "Neil Armstrong"
    },
    {
        "level": 3.0,
        "question": "What is the largest bird in the world?",
        "A": "Eagle",
        "B": "Albatross",
        "C": "Ostrich",
        "D": "Emu",
        "correct_answer": "Ostrich"
    },
    {
        "level": 3.0,
        "question": "Which ocean is the smallest?",
        "A": "Atlantic",
        "B": "Indian",
        "C": "Arctic",
        "D": "Southern",
        "correct_answer": "Arctic"
    },
    {
        "level": 3.0,
        "question": "What is the name of the ancient structure in Rome known for gladiatorial contests?",
        "A": "Pantheon",
        "B": "Roman Forum",
        "C": "Colosseum",
        "D": "Trevie Fountain",
        "correct_answer": "Colosseum"
    },
    {
        "level": 3.0,
        "question": "Which famous band released the song \"Bohemian Rhapsody\"?",
        "A": "The Beatles",
        "B": "Led Zeppelin",
        "C": "Queen",
        "D": "Pink Floyd",
        "correct_answer": "Queen"
    },
    {
        "level": 3.0,
        "question": "What is the main ingredient of traditional Japanese miso soup?",
        "A": "Tofu",
        "B": "Soybeans",
        "C": "Rice",
        "D": "Seaweed",
        "correct_answer": "Soybeans"
    },
    {
        "level": 3.0,
        "question": "The Statue of Liberty was a gift to the US from which country?",
        "A": "Spain",
        "B": "England",
        "C": "France",
        "D": "Italy",
        "correct_answer": "France"
    },
    {
        "level": 3.0,
        "question": "Which mythical creature is half-horse and half-man?",
        "A": "Minotaur",
        "B": "Griffin",
        "C": "Centaur",
        "D": "Siren",
        "correct_answer": "Centaur"
    },
    {
        "level": 3.0,
        "question": "In which city were the 2000 Summer Olympics held?",
        "A": "Athens",
        "B": "Beijing",
        "C": "Sydney",
        "D": "London",
        "correct_answer": "Sydney"
    },
    {
        "level": 3.0,
        "question": "What is the name of the pigment that gives skin, hair, and eyes their color?",
        "A": "Keratin",
        "B": "Collagen",
        "C": "Melanin",
        "D": "Hemoglobin",
        "correct_answer": "Melanin"
    },
    {
        "level": 3.0,
        "question": "Which animated film features a character named Buzz Lightyear?",
        "A": "Shrek",
        "B": "Toy Story",
        "C": "Monsters, Inc.",
        "D": "The Incredibles",
        "correct_answer": "Toy Story"
    },
    {
        "level": 3.0,
        "question": "What is the name of the German automaker famous for the Beetle?",
        "A": "BMW",
        "B": "Mercedes-Benz",
        "C": "Audi",
        "D": "Volkswagen",
        "correct_answer": "Volkswagen"
    },
    {
        "level": 3.0,
        "question": "Which of these literary figures is known for creating the character Dracula?",
        "A": "Mary Shelley",
        "B": "Edgar Allan Poe",
        "C": "Bram Stoker",
        "D": "H.P. Lovecraft",
        "correct_answer": "Bram Stoker"
    },
    {
        "level": 3.0,
        "question": "What is the capital of Thailand?",
        "A": "Hanoi",
        "B": "Kuala Lumpur",
        "C": "Bangkok",
        "D": "Phnom Penh",
        "correct_answer": "Bangkok"
    },
    {
        "level": 3.0,
        "question": "The phrase 'Veni, Vidi, Vici' is attributed to which Roman figure?",
        "A": "Augustus",
        "B": "Nero",
        "C": "Julius Caesar",
        "D": "Hadrian",
        "correct_answer": "Julius Caesar"
    },
    {
        "level": 3.0,
        "question": "Which musical instrument has black and white keys and is played by hitting strings with hammers?",
        "A": "Violin",
        "B": "Harp",
        "C": "Piano",
        "D": "Organ",
        "correct_answer": "Piano"
    },
    {
        "level": 3.0,
        "question": "What is the name of the currency used in Russia?",
        "A": "Euro",
        "B": "Ruble",
        "C": "Yen",
        "D": "Krona",
        "correct_answer": "Ruble"
    },
    {
        "level": 3.0,
        "question": "In the human body, where is the smallest bone located?",
        "A": "Toe",
        "B": "Finger",
        "C": "Ear",
        "D": "Nose",
        "correct_answer": "Ear"
    },
    {
        "level": 3.0,
        "question": "Which artist is famous for cutting off part of his own ear?",
        "A": "Claude Monet",
        "B": "Pablo Picasso",
        "C": "Vincent van Gogh",
        "D": "Salvador Dalí",
        "correct_answer": "Vincent van Gogh"
    },
    {
        "level": 3.0,
        "question": "Which gas is known as 'laughing gas'?",
        "A": "Methane",
        "B": "Nitrous Oxide",
        "C": "Carbon Monoxide",
        "D": "Hydrogen Sulfide",
        "correct_answer": "Nitrous Oxide"
    },
    {
        "level": 3.0,
        "question": "What is the name of the famous ship that Charles Darwin sailed on?",
        "A": "HMS Victory",
        "B": "HMS Beagle",
        "C": "The Endeavour",
        "D": "The Titanic",
        "correct_answer": "HMS Beagle"
    },
    {
        "level": 3.0,
        "question": "Which country won the first FIFA World Cup in 1930?",
        "A": "Brazil",
        "B": "Italy",
        "C": "Uruguay",
        "D": "Argentina",
        "correct_answer": "Uruguay"
    },
    {
        "level": 3.0,
        "question": "What is the official language of Austria?",
        "A": "French",
        "B": "English",
        "C": "German",
        "D": "Italian",
        "correct_answer": "German"
    },
    {
        "level": 3.0,
        "question": "Which iconic bridge connects San Francisco and Marin County?",
        "A": "Bay Bridge",
        "B": "Golden Gate Bridge",
        "C": "Brooklyn Bridge",
        "D": "Tower Bridge",
        "correct_answer": "Golden Gate Bridge"
    },
    {
        "level": 3.0,
        "question": "Which country is the world's largest producer of coffee?",
        "A": "Colombia",
        "B": "Vietnam",
        "C": "Brazil",
        "D": "Ethiopia",
        "correct_answer": "Brazil"
    },
    {
        "level": 3.0,
        "question": "The term 'Manga' refers to comics originating from which country?",
        "A": "China",
        "B": "South Korea",
        "C": "Japan",
        "D": "Taiwan",
        "correct_answer": "Japan"
    },
    {
        "level": 3.0,
        "question": "What is the name of the protective dome that covers a baseball field?",
        "A": "Arena",
        "B": "Stadium",
        "C": "Dome",
        "D": "SkyDome",
        "correct_answer": "Dome"
    },
    {
        "level": 3.0,
        "question": "Which of the following is not a primary color of light?",
        "A": "Red",
        "B": "Green",
        "C": "Blue",
        "D": "Yellow",
        "correct_answer": "Yellow"
    },
    {
        "level": 3.0,
        "question": "Which fictional land is home to the Hobbit Frodo Baggins?",
        "A": "Gondor",
        "B": "Mordor",
        "C": "The Shire",
        "D": "Rivendell",
        "correct_answer": "The Shire"
    },
    {
        "level": 3.0,
        "question": "What is the main metal component of bronze?",
        "A": "Iron",
        "B": "Copper",
        "C": "Zinc",
        "D": "Aluminum",
        "correct_answer": "Copper"
    },
    {
        "level": 3.0,
        "question": "The Renaissance began in which European country?",
        "A": "France",
        "B": "Spain",
        "C": "Italy",
        "D": "England",
        "correct_answer": "Italy"
    },
    {
        "level": 4.0,
        "question": "The process of a caterpillar turning into a butterfly is called what?",
        "A": "Evolution",
        "B": "Metamorphosis",
        "C": "Adaptation",
        "D": "Hatching",
        "correct_answer": "Metamorphosis"
    },
    {
        "level": 4.0,
        "question": "In Greek mythology, who was the king of the gods?",
        "A": "Poseidon",
        "B": "Hades",
        "C": "Zeus",
        "D": "Apollo",
        "correct_answer": "Zeus"
    },
    {
        "level": 4.0,
        "question": "Which mountain range runs along the western coast of South America?",
        "A": "Rockies",
        "B": "Alps",
        "C": "Andes",
        "D": "Himalayas",
        "correct_answer": "Andes"
    },
    {
        "level": 4.0,
        "question": "Which American President was known for the 'New Deal' program?",
        "A": "Theodore Roosevelt",
        "B": "Franklin D. Roosevelt",
        "C": "Harry S. Truman",
        "D": "Dwight D. Eisenhower",
        "correct_answer": "Franklin D. Roosevelt"
    },
    {
        "level": 4.0,
        "question": "What is the main spirit found in a traditional Mojito cocktail?",
        "A": "Vodka",
        "B": "Tequila",
        "C": "Rum",
        "D": "Gin",
        "correct_answer": "Rum"
    },
    {
        "level": 4.0,
        "question": "Which German city is famous for its annual Oktoberfest beer festival?",
        "A": "Berlin",
        "B": "Hamburg",
        "C": "Munich",
        "D": "Frankfurt",
        "correct_answer": "Munich"
    },
    {
        "level": 4.0,
        "question": "What is the fastest-growing land plant?",
        "A": "Giant Redwood",
        "B": "Bamboo",
        "C": "Eucalyptus",
        "D": "Kelp",
        "correct_answer": "Bamboo"
    },
    {
        "level": 4.0,
        "question": "Which Russian author wrote 'War and Peace'?",
        "A": "Fyodor Dostoevsky",
        "B": "Anton Chekhov",
        "C": "Leo Tolstoy",
        "D": "Ivan Turgenev",
        "correct_answer": "Leo Tolstoy"
    },
    {
        "level": 4.0,
        "question": "What is the largest country in Africa by area?",
        "A": "Sudan",
        "B": "Algeria",
        "C": "Congo (DRC)",
        "D": "Nigeria",
        "correct_answer": "Algeria"
    },
    {
        "level": 4.0,
        "question": "Which type of ship is commonly associated with Vikings?",
        "A": "Galleon",
        "B": "Frigate",
        "C": "Drakkar (Longship)",
        "D": "Caravel",
        "correct_answer": "Drakkar (Longship)"
    },
    {
        "level": 4.0,
        "question": "What is the currency of Switzerland?",
        "A": "Euro",
        "B": "Swiss Franc",
        "C": "Krona",
        "D": "Lira",
        "correct_answer": "Swiss Franc"
    },
    {
        "level": 4.0,
        "question": "In which sport is the 'alley-oop' an offensive play?",
        "A": "Soccer",
        "B": "Baseball",
        "C": "Basketball",
        "D": "Volleyball",
        "correct_answer": "Basketball"
    },
    {
        "level": 4.0,
        "question": "Which famous scientist is credited with inventing the light bulb?",
        "A": "Nikola Tesla",
        "B": "Thomas Edison",
        "C": "Alexander Graham Bell",
        "D": "Benjamin Franklin",
        "correct_answer": "Thomas Edison"
    },
    {
        "level": 4.0,
        "question": "What is the process of splitting an atom to release energy called?",
        "A": "Fusion",
        "B": "Fission",
        "C": "Sublimation",
        "D": "Ionization",
        "correct_answer": "Fission"
    },
    {
        "level": 4.0,
        "question": "Which continent contains the most individual countries?",
        "A": "Asia",
        "B": "Europe",
        "C": "Africa",
        "D": "South America",
        "correct_answer": "Africa"
    },
    {
        "level": 4.0,
        "question": "What is the name of the main computer network that powers the Internet?",
        "A": "Ethernet",
        "B": "World Wide Web",
        "C": "ARPANET",
        "D": "TCP/IP",
        "correct_answer": "TCP/IP"
    },
    {
        "level": 4.0,
        "question": "Which iconic New York City building is known for its spire and art deco style?",
        "A": "Empire State Building",
        "B": "Chrysler Building",
        "C": "One World Trade Center",
        "D": "Rockefeller Center",
        "correct_answer": "Chrysler Building"
    },
    {
        "level": 4.0,
        "question": "Which US state is home to Hollywood?",
        "A": "New York",
        "B": "Texas",
        "C": "California",
        "D": "Florida",
        "correct_answer": "California"
    },
    {
        "level": 4.0,
        "question": "What is the chemical symbol for Silver?",
        "A": "Au",
        "B": "Ag",
        "C": "Fe",
        "D": "Hg",
        "correct_answer": "Ag"
    },
    {
        "level": 4.0,
        "question": "Which fictional character is known for saying, 'May the Force be with you'?",
        "A": "Spock",
        "B": "Gandalf",
        "C": "Han Solo",
        "D": "Yoda",
        "correct_answer": "Han Solo"
    },
    {
        "level": 4.0,
        "question": "In which city is the famous Taj Mahal located?",
        "A": "Mumbai",
        "B": "New Delhi",
        "C": "Agra",
        "D": "Jaipur",
        "correct_answer": "Agra"
    },
    {
        "level": 4.0,
        "question": "Which planet in our solar system has the most moons?",
        "A": "Mars",
        "B": "Jupiter",
        "C": "Saturn",
        "D": "Uranus",
        "correct_answer": "Saturn"
    },
    {
        "level": 4.0,
        "question": "Which author created the character Sherlock Holmes?",
        "A": "Agatha Christie",
        "B": "Arthur Conan Doyle",
        "C": "Edgar Allan Poe",
        "D": "Ian Fleming",
        "correct_answer": "Arthur Conan Doyle"
    },
    {
        "level": 4.0,
        "question": "What is the main ingredient of traditional Scottish haggis?",
        "A": "Beef",
        "B": "Sheep's Pluck",
        "C": "Pork",
        "D": "Fish",
        "correct_answer": "Sheep's Pluck"
    },
    {
        "level": 4.0,
        "question": "Which animal is the largest member of the cat family?",
        "A": "Lion",
        "B": "Leopard",
        "C": "Tiger",
        "D": "Jaguar",
        "correct_answer": "Tiger"
    },
    {
        "level": 4.0,
        "question": "What is the name of the main currency used in South Korea?",
        "A": "Yen",
        "B": "Yuan",
        "C": "Won",
        "D": "Baht",
        "correct_answer": "Won"
    },
    {
        "level": 4.0,
        "question": "Which element is the most abundant in the universe?",
        "A": "Oxygen",
        "B": "Helium",
        "C": "Carbon",
        "D": "Hydrogen",
        "correct_answer": "Hydrogen"
    },
    {
        "level": 4.0,
        "question": "The Suez Canal connects the Mediterranean Sea to which other sea?",
        "A": "Black Sea",
        "B": "Caspian Sea",
        "C": "Red Sea",
        "D": "Arabian Sea",
        "correct_answer": "Red Sea"
    },
    {
        "level": 4.0,
        "question": "Which classic board game involves property acquisition and monopolies?",
        "A": "Clue",
        "B": "Scrabble",
        "C": "Monopoly",
        "D": "Risk",
        "correct_answer": "Monopoly"
    },
    {
        "level": 4.0,
        "question": "What is the main component of glass?",
        "A": "Clay",
        "B": "Limestone",
        "C": "Sand (Silica)",
        "D": "Feldspar",
        "correct_answer": "Sand (Silica)"
    },
    {
        "level": 4.0,
        "question": "Which famous Renaissance sculptor created the statue of David?",
        "A": "Leonardo da Vinci",
        "B": "Raphael",
        "C": "Michelangelo",
        "D": "Donatello",
        "correct_answer": "Michelangelo"
    },
    {
        "level": 4.0,
        "question": "What is the name of the German airship that exploded in 1937?",
        "A": "Graf Zeppelin",
        "B": "Akron",
        "C": "Macon",
        "D": "Hindenburg",
        "correct_answer": "Hindenburg"
    },
    {
        "level": 4.0,
        "question": "Which English monarch had six wives?",
        "A": "Henry VII",
        "B": "Henry VIII",
        "C": "Charles II",
        "D": "Edward VI",
        "correct_answer": "Henry VIII"
    },
    {
        "level": 4.0,
        "question": "Which fictional character is known for the phrase, 'Elementary, my dear Watson'?",
        "A": "Hercule Poirot",
        "B": "Sherlock Holmes",
        "C": "Dr. Watson",
        "D": "Inspector Clouseau",
        "correct_answer": "Sherlock Holmes"
    },
    {
        "level": 4.0,
        "question": "The Great Barrier Reef is primarily located off the coast of which country?",
        "A": "New Zealand",
        "B": "Indonesia",
        "C": "Australia",
        "D": "Philippines",
        "correct_answer": "Australia"
    },
    {
        "level": 4.0,
        "question": "What is the name of the mythical creature that guards the underworld in Greek mythology?",
        "A": "Hydra",
        "B": "Minotaur",
        "C": "Cerberus",
        "D": "Gorgon",
        "correct_answer": "Cerberus"
    },
    {
        "level": 4.0,
        "question": "In which city is the famous 'Christ the Redeemer' statue located?",
        "A": "Buenos Aires",
        "B": "Rio de Janeiro",
        "C": "Lima",
        "D": "Santiago",
        "correct_answer": "Rio de Janeiro"
    },
    {
        "level": 5.0,
        "question": "Which country is the primary setting for the novel 'Dracula'?",
        "A": "England",
        "B": "Romania (Transylvania)",
        "C": "Germany",
        "D": "Hungary",
        "correct_answer": "Romania (Transylvania)"
    },
    {
        "level": 5.0,
        "question": "What is the process of producing light by a chemical reaction in a living organism called?",
        "A": "Photosynthesis",
        "B": "Chemosynthesis",
        "C": "Bioluminescence",
        "D": "Fluorescence",
        "correct_answer": "Bioluminescence"
    },
    {
        "level": 5.0,
        "question": "Which famous mathematician is known for the equation E=mc²?",
        "A": "Isaac Newton",
        "B": "Albert Einstein",
        "C": "Stephen Hawking",
        "D": "Galileo Galilei",
        "correct_answer": "Albert Einstein"
    },
    {
        "level": 5.0,
        "question": "What is the largest land mammal native to North America?",
        "A": "Grizzly Bear",
        "B": "Moose",
        "C": "American Bison",
        "D": "Elk",
        "correct_answer": "American Bison"
    },
    {
        "level": 5.0,
        "question": "Which city hosted the Summer Olympics in 1984?",
        "A": "Seoul",
        "B": "Los Angeles",
        "C": "Barcelona",
        "D": "Atlanta",
        "correct_answer": "Los Angeles"
    },
    {
        "level": 5.0,
        "question": "The Nobel Prizes are awarded annually in which city?",
        "A": "Oslo",
        "B": "Copenhagen",
        "C": "Stockholm",
        "D": "Helsinki",
        "correct_answer": "Stockholm"
    },
    {
        "level": 5.0,
        "question": "What is the name of the large desert that covers most of Mongolia and parts of China?",
        "A": "Kalahari",
        "B": "Arabian",
        "C": "Gobi",
        "D": "Atacama",
        "correct_answer": "Gobi"
    },
    {
        "level": 5.0,
        "question": "Which type of clouds are known for their feathery, wispy appearance at high altitudes?",
        "A": "Stratus",
        "B": "Cumulus",
        "C": "Cirrus",
        "D": "Nimbus",
        "correct_answer": "Cirrus"
    },
    {
        "level": 5.0,
        "question": "Which fictional wizard lives at Hogwarts School of Witchcraft and Wizardry?",
        "A": "Gandalf",
        "B": "Harry Potter",
        "C": "Merlin",
        "D": "Albus Dumbledore",
        "correct_answer": "Harry Potter"
    },
    {
        "level": 5.0,
        "question": "What is the capital of Egypt?",
        "A": "Alexandria",
        "B": "Giza",
        "C": "Cairo",
        "D": "Luxor",
        "correct_answer": "Cairo"
    },
    {
        "level": 5.0,
        "question": "Which country is the origin of the martial art Taekwondo?",
        "A": "Japan",
        "B": "China",
        "C": "South Korea",
        "D": "Thailand",
        "correct_answer": "South Korea"
    },
    {
        "level": 5.0,
        "question": "What is the name of the largest telescope launched into space by NASA, known for its iconic images?",
        "A": "James Webb",
        "B": "Chandra",
        "C": "Hubble",
        "D": "Kepler",
        "correct_answer": "Hubble"
    },
    {
        "level": 5.0,
        "question": "Which famous explorer is credited with being the first to circumnavigate the Earth?",
        "A": "Christopher Columbus",
        "B": "Ferdinand Magellan",
        "C": "Vasco da Gama",
        "D": "James Cook",
        "correct_answer": "Ferdinand Magellan"
    },
    {
        "level": 5.0,
        "question": "The element Silicon is commonly used in which technology component?",
        "A": "Battery",
        "B": "Microchip/Semiconductor",
        "C": "Fiber Optics",
        "D": "Magnetic Storage",
        "correct_answer": "Microchip/Semiconductor"
    },
    {
        "level": 5.0,
        "question": "What is the official currency of the United Kingdom?",
        "A": "Euro",
        "B": "Pound Sterling",
        "C": "Dollar",
        "D": "Franc",
        "correct_answer": "Pound Sterling"
    },
    {
        "level": 5.0,
        "question": "What is the main spirit in a Margarita cocktail?",
        "A": "Vodka",
        "B": "Gin",
        "C": "Rum",
        "D": "Tequila",
        "correct_answer": "Tequila"
    },
    {
        "level": 5.0,
        "question": "Which famous Italian explorer is credited with discovering the New World?",
        "A": "Marco Polo",
        "B": "Amerigo Vespucci",
        "C": "Christopher Columbus",
        "D": "Giovanni Caboto",
        "correct_answer": "Christopher Columbus"
    },
    {
        "level": 5.0,
        "question": "What is the name of the ancient structure in Mexico built by the Mayans, famous for its stepped pyramid?",
        "A": "Machu Picchu",
        "B": "Teotihuacan",
        "C": "Chichen Itza",
        "D": "Tikal",
        "correct_answer": "Chichen Itza"
    },
    {
        "level": 5.0,
        "question": "What is the name of the river that flows through London?",
        "A": "Seine",
        "B": "Thames",
        "C": "Liffey",
        "D": "Tyne",
        "correct_answer": "Thames"
    },
    {
        "level": 5.0,
        "question": "Which US war resulted in the abolition of slavery?",
        "A": "Revolutionary War",
        "B": "War of 1812",
        "C": "Civil War",
        "D": "Mexican-American War",
        "correct_answer": "Civil War"
    },
    {
        "level": 5.0,
        "question": "What is the name of the largest type of shark, known for being a filter feeder?",
        "A": "Great White Shark",
        "B": "Tiger Shark",
        "C": "Whale Shark",
        "D": "Hammerhead Shark",
        "correct_answer": "Whale Shark"
    },
    {
        "level": 5.0,
        "question": "Which organ in the human body produces bile?",
        "A": "Stomach",
        "B": "Pancreas",
        "C": "Liver",
        "D": "Kidney",
        "correct_answer": "Liver"
    },
    {
        "level": 5.0,
        "question": "What is the name of the Italian explorer who named the continent America?",
        "A": "Christopher Columbus",
        "B": "Amerigo Vespucci",
        "C": "Giovanni Caboto",
        "D": "Marco Polo",
        "correct_answer": "Amerigo Vespucci"
    },
    {
        "level": 5.0,
        "question": "Which iconic bridge connects Manhattan and Brooklyn in New York City?",
        "A": "Manhattan Bridge",
        "B": "George Washington Bridge",
        "C": "Brooklyn Bridge",
        "D": "Verrazzano-Narrows Bridge",
        "correct_answer": "Brooklyn Bridge"
    },
    {
        "level": 5.0,
        "question": "What is the name of the fictional town where the TV show 'The Simpsons' is set?",
        "A": "Quahog",
        "B": "South Park",
        "C": "Springfield",
        "D": "Arlen",
        "correct_answer": "Springfield"
    },
    {
        "level": 5.0,
        "question": "In which century did the French Revolution begin?",
        "A": "17th Century",
        "B": "18th Century",
        "C": "19th Century",
        "D": "20th Century",
        "correct_answer": "18th Century"
    },
    {
        "level": 5.0,
        "question": "Which author wrote the novel 'To Kill a Mockingbird'?",
        "A": "J.D. Salinger",
        "B": "Harper Lee",
        "C": "Ernest Hemingway",
        "D": "John Steinbeck",
        "correct_answer": "Harper Lee"
    },
    {
        "level": 5.0,
        "question": "What is the name of the world's largest volcanic eruption on record, occurring in 1815?",
        "A": "Krakatoa",
        "B": "Mount Vesuvius",
        "C": "Mount Tambora",
        "D": "Mount St. Helens",
        "correct_answer": "Mount Tambora"
    },
    {
        "level": 5.0,
        "question": "What is the capital of New Zealand?",
        "A": "Auckland",
        "B": "Christchurch",
        "C": "Wellington",
        "D": "Queenstown",
        "correct_answer": "Wellington"
    },
    {
        "level": 5.0,
        "question": "Which of these gases is a noble gas?",
        "A": "Chlorine",
        "B": "Nitrogen",
        "C": "Neon",
        "D": "Carbon Dioxide",
        "correct_answer": "Neon"
    },
    {
        "level": 5.0,
        "question": "What is the common name for the condition caused by a lack of Vitamin C?",
        "A": "Rickets",
        "B": "Beriberi",
        "C": "Scurvy",
        "D": "Pellagra",
        "correct_answer": "Scurvy"
    },
    {
        "level": 5.0,
        "question": "Which Italian city is famous for its canals and gondolas?",
        "A": "Rome",
        "B": "Florence",
        "C": "Venice",
        "D": "Milan",
        "correct_answer": "Venice"
    },
    {
        "level": 5.0,
        "question": "The term 'Fait Accompli' is a phrase borrowed from which language?",
        "A": "Latin",
        "B": "Italian",
        "C": "French",
        "D": "German",
        "correct_answer": "French"
    },
    {
        "level": 5.0,
        "question": "What is the name of the famous street in London known for its tailors and bespoke suits?",
        "A": "Oxford Street",
        "B": "Regent Street",
        "C": "Savile Row",
        "D": "Piccadilly Circus",
        "correct_answer": "Savile Row"
    },
    {
        "level": 5.0,
        "question": "Which American architect is famous for designing the Guggenheim Museum in New York City?",
        "A": "Frank Lloyd Wright",
        "B": "I.M. Pei",
        "C": "Frank Gehry",
        "D": "Ludwig Mies van der Rohe",
        "correct_answer": "Frank Lloyd Wright"
    },
    {
        "level": 5.0,
        "question": "Which ocean is the second largest?",
        "A": "Indian Ocean",
        "B": "Atlantic Ocean",
        "C": "Southern Ocean",
        "D": "Arctic Ocean",
        "correct_answer": "Atlantic Ocean"
    },
    {
        "level": 5.0,
        "question": "What is the name of the largest species of penguin?",
        "A": "King Penguin",
        "B": "Adélie Penguin",
        "C": "Emperor Penguin",
        "D": "Macaroni Penguin",
        "correct_answer": "Emperor Penguin"
    },
    {
        "level": 5.0,
        "question": "In which city is the famous 'Prado Museum' located?",
        "A": "Barcelona",
        "B": "Lisbon",
        "C": "Madrid",
        "D": "Rome",
        "correct_answer": "Madrid"
    },
    {
        "level": 5.0,
        "question": "Which metal is the most abundant in Earth's crust?",
        "A": "Iron",
        "B": "Calcium",
        "C": "Aluminum",
        "D": "Sodium",
        "correct_answer": "Aluminum"
    },
    {
        "level": 6.0,
        "question": "Which famous battle of 1066 led to the Norman conquest of England?",
        "A": "Battle of Stamford Bridge",
        "B": "Battle of Hastings",
        "C": "Battle of Bosworth Field",
        "D": "Battle of Agincourt",
        "correct_answer": "Battle of Hastings"
    },
    {
        "level": 6.0,
        "question": "What is the unit of electrical resistance?",
        "A": "Volt",
        "B": "Ampere",
        "C": "Ohm",
        "D": "Watt",
        "correct_answer": "Ohm"
    },
    {
        "level": 6.0,
        "question": "Which country is the origin of the traditional dance 'Flamenco'?",
        "A": "Portugal",
        "B": "Italy",
        "C": "Spain",
        "D": "Greece",
        "correct_answer": "Spain"
    },
    {
        "level": 6.0,
        "question": "The rings of Saturn are primarily composed of what material?",
        "A": "Rock and Dust",
        "B": "Iron and Nickel",
        "C": "Ice and Rock",
        "D": "Methane Ice",
        "correct_answer": "Ice and Rock"
    },
    {
        "level": 6.0,
        "question": "Who composed the famous classical piece 'Fur Elise'?",
        "A": "Mozart",
        "B": "Bach",
        "C": "Beethoven",
        "D": "Chopin",
        "correct_answer": "Beethoven"
    },
    {
        "level": 6.0,
        "question": "What is the name of the fictional African country where the Black Panther is king?",
        "A": "Zamunda",
        "B": "Genosha",
        "C": "Wakanda",
        "D": "Latveria",
        "correct_answer": "Wakanda"
    },
    {
        "level": 6.0,
        "question": "Which US state is the only one to have a single legislative body (unicameral)?",
        "A": "Texas",
        "B": "Nebraska",
        "C": "California",
        "D": "Maine",
        "correct_answer": "Nebraska"
    },
    {
        "level": 6.0,
        "question": "The term 'Malaise' comes from which language?",
        "A": "Latin",
        "B": "German",
        "C": "French",
        "D": "Italian",
        "correct_answer": "French"
    },
    {
        "level": 6.0,
        "question": "What is the capital of Vietnam?",
        "A": "Ho Chi Minh City",
        "B": "Hanoi",
        "C": "Da Nang",
        "D": "Hué",
        "correct_answer": "Hanoi"
    },
    {
        "level": 6.0,
        "question": "Which of these sports uses a 'shuttlecock'?",
        "A": "Tennis",
        "B": "Table Tennis",
        "C": "Squash",
        "D": "Badminton",
        "correct_answer": "Badminton"
    },
    {
        "level": 6.0,
        "question": "What is the name of the geological era known as the 'Age of Reptiles'?",
        "A": "Paleozoic",
        "B": "Mesozoic",
        "C": "Cenozoic",
        "D": "Precambrian",
        "correct_answer": "Mesozoic"
    },
    {
        "level": 6.0,
        "question": "Which author wrote the novel 'One Hundred Years of Solitude'?",
        "A": "Julio Cortázar",
        "B": "Isabel Allende",
        "C": "Gabriel García Márquez",
        "D": "Mario Vargas Llosa",
        "correct_answer": "Gabriel García Márquez"
    },
    {
        "level": 6.0,
        "question": "What is the name of the strait that separates Europe from Asia Minor?",
        "A": "Strait of Gibraltar",
        "B": "Bosporus Strait",
        "C": "Strait of Hormuz",
        "D": "Strait of Magellan",
        "correct_answer": "Bosporus Strait"
    },
    {
        "level": 6.0,
        "question": "Which famous French general was defeated at the Battle of Waterloo in 1815?",
        "A": "Louis XIV",
        "B": "Napoleon Bonaparte",
        "C": "Charles de Gaulle",
        "D": "Philippe Pétain",
        "correct_answer": "Napoleon Bonaparte"
    },
    {
        "level": 6.0,
        "question": "Which of the following is not a type of cloud?",
        "A": "Cirrus",
        "B": "Cumulus",
        "C": "Stratus",
        "D": "Aureole",
        "correct_answer": "Aureole"
    },
    {
        "level": 6.0,
        "question": "What is the currency of India?",
        "A": "Taka",
        "B": "Rupee",
        "C": "Rupiah",
        "D": "Riyal",
        "correct_answer": "Rupee"
    },
    {
        "level": 6.0,
        "question": "Which British band released the album 'The Dark Side of the Moon'?",
        "A": "The Beatles",
        "B": "Led Zeppelin",
        "C": "Pink Floyd",
        "D": "Queen",
        "correct_answer": "Pink Floyd"
    },
    {
        "level": 6.0,
        "question": "What is the name of the traditional German sausage made from pork and veal, often served with curry sauce?",
        "A": "Bratwurst",
        "B": "Currywurst",
        "C": "Weisswurst",
        "D": "Bockwurst",
        "correct_answer": "Currywurst"
    },
    {
        "level": 6.0,
        "question": "Which country is the world's leading exporter of oil?",
        "A": "Russia",
        "B": "United States",
        "C": "Saudi Arabia",
        "D": "Iran",
        "correct_answer": "Saudi Arabia"
    },
    {
        "level": 6.0,
        "question": "Which famous building in Washington D.C. is known for its domed roof and is home to Congress?",
        "A": "White House",
        "B": "Lincoln Memorial",
        "C": "US Capitol Building",
        "D": "Supreme Court",
        "correct_answer": "US Capitol Building"
    },
    {
        "level": 7.0,
        "question": "In which decade did the first human heart transplant take place?",
        "A": "1940s",
        "B": "1950s",
        "C": "1960s",
        "D": "1970s",
        "correct_answer": "1960s"
    },
    {
        "level": 7.0,
        "question": "What is the name of the line that is zero degrees longitude?",
        "A": "Equator",
        "B": "Prime Meridian",
        "C": "International Date Line",
        "D": "Tropic of Cancer",
        "correct_answer": "Prime Meridian"
    },
    {
        "level": 7.0,
        "question": "The official language of Algeria is a dialect of which language?",
        "A": "French",
        "B": "Spanish",
        "C": "Arabic",
        "D": "Berber",
        "correct_answer": "Arabic"
    },
    {
        "level": 7.0,
        "question": "Which US state is the largest by land area?",
        "A": "Texas",
        "B": "California",
        "C": "Alaska",
        "D": "Montana",
        "correct_answer": "Alaska"
    },
    {
        "level": 7.0,
        "question": "What is the name of the largest city in the world by population density?",
        "A": "Tokyo",
        "B": "Mumbai",
        "C": "Manila",
        "D": "Dhaka",
        "correct_answer": "Dhaka"
    },
    {
        "level": 7.0,
        "question": "Which type of wave is commonly used in microwave ovens to heat food?",
        "A": "Radio waves",
        "B": "Infrared waves",
        "C": "Microwaves",
        "D": "Ultraviolet waves",
        "correct_answer": "Microwaves"
    },
    {
        "level": 7.0,
        "question": "Which famous author created the fantasy worlds of Middle-earth (The Lord of the Rings)?",
        "A": "C.S. Lewis",
        "B": "J.R.R. Tolkien",
        "C": "J.K. Rowling",
        "D": "George R.R. Martin",
        "correct_answer": "J.R.R. Tolkien"
    },
    {
        "level": 7.0,
        "question": "What is the name of the longest river in Asia?",
        "A": "Ganges River",
        "B": "Yellow River",
        "C": "Mekong River",
        "D": "Yangtze River",
        "correct_answer": "Yangtze River"
    },
    {
        "level": 7.0,
        "question": "Which of these is not a type of woodwind instrument?",
        "A": "Clarinet",
        "B": "Flute",
        "C": "Oboe",
        "D": "Trombone",
        "correct_answer": "Trombone"
    },
    {
        "level": 7.0,
        "question": "What is the name of the phobia that is the fear of long words?",
        "A": "Logophobia",
        "B": "Sesquipedalophobia",
        "C": "Hippopotomonstrosesquippedaliophobia",
        "D": "Glossophobia",
        "correct_answer": "Hippopotomonstrosesquippedaliophobia"
    },
    {
        "level": 7.0,
        "question": "What is the name of the largest telescope in the world, located in China?",
        "A": "Arecibo Observatory",
        "B": "FAST (Five-hundred-meter Aperture Spherical Telescope)",
        "C": "Green Bank Telescope",
        "D": "Very Large Array",
        "correct_answer": "FAST (Five-hundred-meter Aperture Spherical Telescope)"
    },
    {
        "level": 7.0,
        "question": "Which famous Roman Emperor was assassinated on the Ides of March (March 15th)?",
        "A": "Augustus",
        "B": "Nero",
        "C": "Julius Caesar",
        "D": "Caligula",
        "correct_answer": "Julius Caesar"
    },
    {
        "level": 7.0,
        "question": "Which classic 1980s video game was developed by Toru Iwatani and is famous for its yellow, circular hero?",
        "A": "Donkey Kong",
        "B": "Space Invaders",
        "C": "Pac-Man",
        "D": "Tetris",
        "correct_answer": "Pac-Man"
    },
    {
        "level": 7.0,
        "question": "What is the name of the process by which a star runs out of fuel and collapses under its own gravity?",
        "A": "Nebula",
        "B": "Supernova",
        "C": "Black Hole formation",
        "D": "Stellar Drift",
        "correct_answer": "Supernova"
    },
    {
        "level": 7.0,
        "question": "Which chemical element has the highest melting point?",
        "A": "Iron",
        "B": "Tungsten",
        "C": "Platinum",
        "D": "Titanium",
        "correct_answer": "Tungsten"
    },
    {
        "level": 7.0,
        "question": "What is the collective noun for a group of rhinoceroses?",
        "A": "Crash",
        "B": "Herd",
        "C": "Drove",
        "D": "Gaggle",
        "correct_answer": "Crash"
    },
    {
        "level": 7.0,
        "question": "What is the name of the ancient city built by the Incas in the Andes Mountains of Peru?",
        "A": "Cusco",
        "B": "Tikal",
        "C": "Machu Picchu",
        "D": "Ollantaytambo",
        "correct_answer": "Machu Picchu"
    },
    {
        "level": 7.0,
        "question": "Which composer is known for the famous symphony titled 'Eroica'?",
        "A": "Mozart",
        "B": "Beethoven",
        "C": "Haydn",
        "D": "Schubert",
        "correct_answer": "Beethoven"
    },
    {
        "level": 7.0,
        "question": "What is the name of the strait that separates North America from Asia?",
        "A": "Strait of Hormuz",
        "B": "Bering Strait",
        "C": "Strait of Magellan",
        "D": "Dover Strait",
        "correct_answer": "Bering Strait"
    },
    {
        "level": 7.0,
        "question": "Which famous Renaissance painter is known for 'The School of Athens' fresco?",
        "A": "Leonardo da Vinci",
        "B": "Michelangelo",
        "C": "Raphael",
        "D": "Titian",
        "correct_answer": "Raphael"
    },
    {
        "level": 8.0,
        "question": "Which country won the most gold medals at the 2016 Summer Olympics in Rio?",
        "A": "Great Britain",
        "B": "China",
        "C": "United States",
        "D": "Russia",
        "correct_answer": "United States"
    },
    {
        "level": 8.0,
        "question": "The term 'quid pro quo' is a Latin phrase meaning what?",
        "A": "As the saying goes",
        "B": "Something for something",
        "C": "In the public interest",
        "D": "For the future",
        "correct_answer": "Something for something"
    },
    {
        "level": 8.0,
        "question": "Which of these US Presidents was never elected to the office of President or Vice President?",
        "A": "Richard Nixon",
        "B": "Lyndon B. Johnson",
        "C": "Gerald Ford",
        "D": "Harry S. Truman",
        "correct_answer": "Gerald Ford"
    },
    {
        "level": 8.0,
        "question": "What is the chemical formula for ozone?",
        "A": "O",
        "B": "O2",
        "C": "O3",
        "D": "CO2",
        "correct_answer": "O3"
    },
    {
        "level": 8.0,
        "question": "What is the name of the largest country in the world that is entirely below sea level?",
        "A": "Netherlands",
        "B": "Maldives",
        "C": "Monaco",
        "D": "Estonia",
        "correct_answer": "Maldives"
    },
    {
        "level": 8.0,
        "question": "Which British Prime Minister served the longest continuous term in the 20th century?",
        "A": "Winston Churchill",
        "B": "Margaret Thatcher",
        "C": "Tony Blair",
        "D": "Harold Wilson",
        "correct_answer": "Margaret Thatcher"
    },
    {
        "level": 8.0,
        "question": "Which major religion is primarily associated with the country of India?",
        "A": "Buddhism",
        "B": "Islam",
        "C": "Hinduism",
        "D": "Sikhism",
        "correct_answer": "Hinduism"
    },
    {
        "level": 8.0,
        "question": "What is the name of the galaxy closest to the Milky Way?",
        "A": "Triangulum Galaxy",
        "B": "Large Magellanic Cloud",
        "C": "Andromeda Galaxy",
        "D": "Centaurus A",
        "correct_answer": "Andromeda Galaxy"
    },
    {
        "level": 8.0,
        "question": "Who composed the opera 'The Marriage of Figaro'?",
        "A": "Bach",
        "B": "Handel",
        "C": "Mozart",
        "D": "Beethoven",
        "correct_answer": "Mozart"
    },
    {
        "level": 8.0,
        "question": "Which English explorer is famous for sailing on the HMS Endeavour and mapping the Pacific?",
        "A": "Sir Francis Drake",
        "B": "James Cook",
        "C": "Walter Raleigh",
        "D": "Henry Hudson",
        "correct_answer": "James Cook"
    },
    {
        "level": 8.0,
        "question": "Which city is the setting for the TV show 'Friends'?",
        "A": "Los Angeles",
        "B": "Chicago",
        "C": "New York City",
        "D": "Seattle",
        "correct_answer": "New York City"
    },
    {
        "level": 8.0,
        "question": "What is the name of the ancient structure in Jordan carved into sandstone cliffs?",
        "A": "Pyramids of Giza",
        "B": "Petra",
        "C": "Jerusalem",
        "D": "The Acropolis",
        "correct_answer": "Petra"
    },
    {
        "level": 8.0,
        "question": "Which country has the most volcanoes?",
        "A": "Japan",
        "B": "Indonesia",
        "C": "United States",
        "D": "Chile",
        "correct_answer": "Indonesia"
    },
    {
        "level": 8.0,
        "question": "What is the name of the smallest country in the world by land area?",
        "A": "Monaco",
        "B": "San Marino",
        "C": "Vatican City",
        "D": "Liechtenstein",
        "correct_answer": "Vatican City"
    },
    {
        "level": 8.0,
        "question": "Which country is the world's largest producer of tea?",
        "A": "India",
        "B": "China",
        "C": "Sri Lanka",
        "D": "Kenya",
        "correct_answer": "China"
    },
    {
        "level": 8.0,
        "question": "Which type of rock is formed from the cooling and solidification of molten magma or lava?",
        "A": "Sedimentary",
        "B": "Metamorphic",
        "C": "Igneous",
        "D": "Shale",
        "correct_answer": "Igneous"
    },
    {
        "level": 8.0,
        "question": "Which author wrote the novel 'The Catcher in the Rye'?",
        "A": "F. Scott Fitzgerald",
        "B": "J.D. Salinger",
        "C": "George Orwell",
        "D": "Ernest Hemingway",
        "correct_answer": "J.D. Salinger"
    },
    {
        "level": 8.0,
        "question": "The term 'Gerrymandering' in politics is named after which US Governor?",
        "A": "Elbridge Gerry",
        "B": "Thomas Jefferson",
        "C": "Alexander Hamilton",
        "D": "James Madison",
        "correct_answer": "Elbridge Gerry"
    },
    {
        "level": 8.0,
        "question": "Which country is the world's largest producer of wine by volume?",
        "A": "France",
        "B": "Italy",
        "C": "Spain",
        "D": "United States",
        "correct_answer": "Italy"
    },
    {
        "level": 8.0,
        "question": "What is the name of the deepest lake in the world?",
        "A": "Great Slave Lake",
        "B": "Lake Tanganyika",
        "C": "Lake Superior",
        "D": "Lake Baikal",
        "correct_answer": "Lake Baikal"
    },
    {
        "level": 9.0,
        "question": "In the periodic table, what is the chemical symbol for Tungsten?",
        "A": "Ti",
        "B": "Tu",
        "C": "W",
        "D": "Sn",
        "correct_answer": "W"
    },
    {
        "level": 9.0,
        "question": "Which famous battle of 1777 is considered the turning point of the American Revolutionary War?",
        "A": "Battle of Lexington and Concord",
        "B": "Battle of Saratoga",
        "C": "Battle of Bunker Hill",
        "D": "Battle of Yorktown",
        "correct_answer": "Battle of Saratoga"
    },
    {
        "level": 9.0,
        "question": "What is the collective noun for a group of owls?",
        "A": "Gaggle",
        "B": "Clutch",
        "C": "Parliament",
        "D": "Covey",
        "correct_answer": "Parliament"
    },
    {
        "level": 9.0,
        "question": "Which famous painting by Edvard Munch features a figure holding his head and screaming?",
        "A": "The Kiss",
        "B": "The Scream",
        "C": "The Starry Night",
        "D": "Impression, Sunrise",
        "correct_answer": "The Scream"
    },
    {
        "level": 9.0,
        "question": "What is the capital of South Africa?",
        "A": "Cape Town",
        "B": "Johannesburg",
        "C": "Pretoria",
        "D": "Durban",
        "correct_answer": "Pretoria"
    },
    {
        "level": 9.0,
        "question": "Which element is the primary component of diamond?",
        "A": "Silicon",
        "B": "Iron",
        "C": "Carbon",
        "D": "Sulfur",
        "correct_answer": "Carbon"
    },
    {
        "level": 9.0,
        "question": "Which novel by George Orwell features the famous phrase 'Big Brother is Watching You'?",
        "A": "Animal Farm",
        "B": "Nineteen Eighty-Four",
        "C": "Brave New World",
        "D": "Lord of the Flies",
        "correct_answer": "Nineteen Eighty-Four"
    },
    {
        "level": 9.0,
        "question": "What is the name of the largest country in South America that does not border Brazil?",
        "A": "Argentina",
        "B": "Colombia",
        "C": "Peru",
        "D": "Chile",
        "correct_answer": "Chile"
    },
    {
        "level": 9.0,
        "question": "Which famous physicist proposed the concept of 'Schrödinger's Cat'?",
        "A": "Albert Einstein",
        "B": "Niels Bohr",
        "C": "Werner Heisenberg",
        "D": "Erwin Schrödinger",
        "correct_answer": "Erwin Schrödinger"
    },
    {
        "level": 9.0,
        "question": "Which iconic bridge in London is a suspension bridge built in 1894?",
        "A": "London Bridge",
        "B": "Tower Bridge",
        "C": "Millennium Bridge",
        "D": "Westminster Bridge",
        "correct_answer": "Tower Bridge"
    },
    {
        "level": 9.0,
        "question": "Which mountain is the highest peak in North America?",
        "A": "Mount Whitney",
        "B": "Mount Rainier",
        "C": "Denali (Mount McKinley)",
        "D": "Mount Logan",
        "correct_answer": "Denali (Mount McKinley)"
    },
    {
        "level": 9.0,
        "question": "What is the name of the fictional town where the TV show 'Seinfeld' is primarily set?",
        "A": "New York City",
        "B": "Boston",
        "C": "Los Angeles",
        "D": "Chicago",
        "correct_answer": "New York City"
    },
    {
        "level": 9.0,
        "question": "Which of these is a famous type of pasta that means 'little worms' in Italian?",
        "A": "Spaghetti",
        "B": "Fettuccine",
        "C": "Vermicelli",
        "D": "Penne",
        "correct_answer": "Vermicelli"
    },
    {
        "level": 9.0,
        "question": "Which type of ship is commonly associated with the 15th and 16th-century European Age of Exploration?",
        "A": "Galleon",
        "B": "Frigate",
        "C": "Caravel",
        "D": "Longship",
        "correct_answer": "Caravel"
    },
    {
        "level": 9.0,
        "question": "What is the name of the largest known star by volume?",
        "A": "Betelgeuse",
        "B": "VY Canis Majoris",
        "C": "Sirius",
        "D": "Polaris",
        "correct_answer": "VY Canis Majoris"
    },
    {
        "level": 9.0,
        "question": "Which famous battle of 480 BC saw a small force of Spartans hold off a massive Persian army?",
        "A": "Battle of Marathon",
        "B": "Battle of Salamis",
        "C": "Battle of Thermopylae",
        "D": "Battle of Gaugamela",
        "correct_answer": "Battle of Thermopylae"
    },
    {
        "level": 9.0,
        "question": "Which country is the world's leading producer of diamonds by volume?",
        "A": "South Africa",
        "B": "Russia",
        "C": "Botswana",
        "D": "Australia",
        "correct_answer": "Russia"
    },
    {
        "level": 9.0,
        "question": "What is the name of the process where water vapor turns back into liquid water?",
        "A": "Evaporation",
        "B": "Sublimation",
        "C": "Condensation",
        "D": "Precipitation",
        "correct_answer": "Condensation"
    },
    {
        "level": 9.0,
        "question": "Who composed the famous piece 'The Ride of the Valkyries'?",
        "A": "Bach",
        "B": "Wagner",
        "C": "Verdi",
        "D": "Tchaikovsky",
        "correct_answer": "Wagner"
    },
    {
        "level": 9.0,
        "question": "Which famous scientist is known for developing the modern system of binomial nomenclature (scientific naming)?",
        "A": "Charles Darwin",
        "B": "Gregor Mendel",
        "C": "Carl Linnaeus",
        "D": "Louis Pasteur",
        "correct_answer": "Carl Linnaeus"
    },
    {
        "level": 10.0,
        "question": "What is the name of the famous library that was destroyed in ancient Egypt?",
        "A": "Library of Pergamum",
        "B": "Library of Alexandria",
        "C": "Library of Ephesus",
        "D": "Library of Nineveh",
        "correct_answer": "Library of Alexandria"
    },
    {
        "level": 10.0,
        "question": "Which famous inventor is known for patenting the AC electrical system and feuding with Thomas Edison?",
        "A": "George Westinghouse",
        "B": "Guglielmo Marconi",
        "C": "Nikola Tesla",
        "D": "Alexander Graham Bell",
        "correct_answer": "Nikola Tesla"
    },
    {
        "level": 10.0,
        "question": "Which of these literary works is a famous epic poem by Homer?",
        "A": "The Aeneid",
        "B": "The Iliad",
        "C": "The Odyssey",
        "D": "The Divine Comedy",
        "correct_answer": "The Iliad"
    },
    {
        "level": 10.0,
        "question": "What is the name of the largest country in the world that is landlocked?",
        "A": "Mongolia",
        "B": "Kazakhstan",
        "C": "Afghanistan",
        "D": "Bolivia",
        "correct_answer": "Kazakhstan"
    },
    {
        "level": 10.0,
        "question": "The term 'Doppelgänger' comes from which language?",
        "A": "Latin",
        "B": "French",
        "C": "German",
        "D": "Greek",
        "correct_answer": "German"
    },
    {
        "level": 10.0,
        "question": "Which element has the chemical symbol 'Hg'?",
        "A": "Gold",
        "B": "Silver",
        "C": "Mercury",
        "D": "Lead",
        "correct_answer": "Mercury"
    },
    {
        "level": 10.0,
        "question": "What is the capital of Turkey?",
        "A": "Istanbul",
        "B": "Izmir",
        "C": "Ankara",
        "D": "Antalya",
        "correct_answer": "Ankara"
    },
    {
        "level": 10.0,
        "question": "Which famous physicist is known for his work on black holes and the theory of cosmic inflation?",
        "A": "Albert Einstein",
        "B": "Stephen Hawking",
        "C": "Neil deGrasse Tyson",
        "D": "Carl Sagan",
        "correct_answer": "Stephen Hawking"
    },
    {
        "level": 10.0,
        "question": "Which city hosted the Summer Olympics in 2004?",
        "A": "Beijing",
        "B": "London",
        "C": "Athens",
        "D": "Sydney",
        "correct_answer": "Athens"
    },
    {
        "level": 10.0,
        "question": "What is the name of the strait that separates Australia from the island of Tasmania?",
        "A": "Torres Strait",
        "B": "Bass Strait",
        "C": "Cook Strait",
        "D": "Foveaux Strait",
        "correct_answer": "Bass Strait"
    },
    {
        "level": 10.0,
        "question": "Which American author wrote the novel 'Moby Dick'?",
        "A": "Mark Twain",
        "B": "Herman Melville",
        "C": "Edgar Allan Poe",
        "D": "Nathaniel Hawthorne",
        "correct_answer": "Herman Melville"
    },
    {
        "level": 10.0,
        "question": "The term 'Habeas Corpus' literally translates from Latin as what?",
        "A": "Let the body be saved",
        "B": "You should have the body",
        "C": "By the power of law",
        "D": "The matter stands decided",
        "correct_answer": "You should have the body"
    },
    {
        "level": 10.0,
        "question": "What is the name of the German code-breaking machine used during World War II?",
        "A": "Enigma",
        "B": "Ultra",
        "C": "Colossus",
        "D": "Z4",
        "correct_answer": "Enigma"
    },
    {
        "level": 10.0,
        "question": "Which country is the world's largest producer of natural rubber?",
        "A": "Malaysia",
        "B": "Indonesia",
        "C": "Thailand",
        "D": "Vietnam",
        "correct_answer": "Thailand"
    },
    {
        "level": 10.0,
        "question": "What is the name of the phenomenon where objects with mass attract each other?",
        "A": "Electromagnetism",
        "B": "Strong Nuclear Force",
        "C": "Gravity",
        "D": "Weak Nuclear Force",
        "correct_answer": "Gravity"
    },
    {
        "level": 10.0,
        "question": "Which country is the origin of the traditional dish 'Paella'?",
        "A": "Portugal",
        "B": "Italy",
        "C": "Spain",
        "D": "Greece",
        "correct_answer": "Spain"
    },
    {
        "level": 10.0,
        "question": "What is the name of the protective layer in Earth's stratosphere that absorbs most of the sun's ultraviolet radiation?",
        "A": "Troposphere",
        "B": "Ionosphere",
        "C": "Ozone Layer",
        "D": "Mesosphere",
        "correct_answer": "Ozone Layer"
    },
    {
        "level": 10.0,
        "question": "Which famous battle of 1805 saw Napoleon defeat a combined Russian and Austrian army?",
        "A": "Battle of Trafalgar",
        "B": "Battle of Austerlitz",
        "C": "Battle of Leipzig",
        "D": "Battle of Borodino",
        "correct_answer": "Battle of Austerlitz"
    },
    {
        "level": 10.0,
        "question": "Which artist painted the 'The Persistence of Memory' (melting clocks)?",
        "A": "Pablo Picasso",
        "B": "Salvador Dalí",
        "C": "Rene Magritte",
        "D": "Andy Warhol",
        "correct_answer": "Salvador Dalí"
    },
    {
        "level": 10.0,
        "question": "What is the capital of Finland?",
        "A": "Oslo",
        "B": "Stockholm",
        "C": "Helsinki",
        "D": "Copenhagen",
        "correct_answer": "Helsinki"
    },
    {
        "level": 11.0,
        "question": "What is the name of the treaty signed in 1648 that ended the Thirty Years' War?",
        "A": "Treaty of Utrecht",
        "B": "Treaty of Westphalia",
        "C": "Treaty of Versailles",
        "D": "Treaty of Paris",
        "correct_answer": "Treaty of Westphalia"
    },
    {
        "level": 11.0,
        "question": "Which chemical element has the highest atomic number (naturally occurring)?",
        "A": "Uranium",
        "B": "Plutonium",
        "C": "Neptunium",
        "D": "Promethium",
        "correct_answer": "Uranium"
    },
    {
        "level": 11.0,
        "question": "What is the name of the smallest US state by area?",
        "A": "Delaware",
        "B": "Connecticut",
        "C": "Rhode Island",
        "D": "New Jersey",
        "correct_answer": "Rhode Island"
    },
    {
        "level": 11.0,
        "question": "Which famous Roman structure was built to commemorate the Flavian dynasty's military successes?",
        "A": "Pantheon",
        "B": "Arch of Constantine",
        "C": "Colosseum",
        "D": "Circus Maximus",
        "correct_answer": "Colosseum"
    },
    {
        "level": 11.0,
        "question": "Which Italian opera composer created 'La Traviata' and 'Aida'?",
        "A": "Puccini",
        "B": "Rossini",
        "C": "Verdi",
        "D": "Donizetti",
        "correct_answer": "Verdi"
    },
    {
        "level": 11.0,
        "question": "Which ancient civilization developed the first known system of writing called cuneiform?",
        "A": "Egyptians",
        "B": "Greeks",
        "C": "Sumerians",
        "D": "Indus Valley",
        "correct_answer": "Sumerians"
    },
    {
        "level": 11.0,
        "question": "What is the name of the largest country in the world that is entirely within one time zone?",
        "A": "China",
        "B": "Australia",
        "C": "India",
        "D": "Russia",
        "correct_answer": "China"
    },
    {
        "level": 11.0,
        "question": "Which American author wrote the novels 'The Great Gatsby' and 'Tender Is the Night'?",
        "A": "Ernest Hemingway",
        "B": "F. Scott Fitzgerald",
        "C": "William Faulkner",
        "D": "John Steinbeck",
        "correct_answer": "F. Scott Fitzgerald"
    },
    {
        "level": 11.0,
        "question": "What is the name of the deepest known cave in the world?",
        "A": "Mammoth Cave",
        "B": "Veryovkina Cave",
        "C": "Lechuguilla Cave",
        "D": "Sistema Sac Actun",
        "correct_answer": "Veryovkina Cave"
    },
    {
        "level": 11.0,
        "question": "Which planet is known as the 'Morning Star' or 'Evening Star'?",
        "A": "Mars",
        "B": "Jupiter",
        "C": "Venus",
        "D": "Mercury",
        "correct_answer": "Venus"
    },
    {
        "level": 11.0,
        "question": "What is the name of the first person to receive the Nobel Prize in Physics (1901)?",
        "A": "Albert Einstein",
        "B": "Marie Curie",
        "C": "Wilhelm Conrad Röntgen",
        "D": "Max Planck",
        "correct_answer": "Wilhelm Conrad Röntgen"
    },
    {
        "level": 11.0,
        "question": "Which city is the setting for the opera 'La Bohème'?",
        "A": "Rome",
        "B": "Paris",
        "C": "Milan",
        "D": "Venice",
        "correct_answer": "Paris"
    },
    {
        "level": 11.0,
        "question": "The term 'Zeitgeist' is a concept borrowed from which language?",
        "A": "Latin",
        "B": "French",
        "C": "German",
        "D": "Greek",
        "correct_answer": "German"
    },
    {
        "level": 11.0,
        "question": "What is the name of the largest country in the world with no rivers?",
        "A": "Oman",
        "B": "Libya",
        "C": "Saudi Arabia",
        "D": "Kuwait",
        "correct_answer": "Saudi Arabia"
    },
    {
        "level": 11.0,
        "question": "Which famous battle of 1942 is considered the turning point of the war in the Pacific during WWII?",
        "A": "Battle of Guadalcanal",
        "B": "Battle of Midway",
        "C": "Battle of Iwo Jima",
        "D": "Battle of Coral Sea",
        "correct_answer": "Battle of Midway"
    },
    {
        "level": 11.0,
        "question": "What is the collective noun for a group of jellyfish?",
        "A": "Flock",
        "B": "Swarm",
        "C": "Smack",
        "D": "School",
        "correct_answer": "Smack"
    },
    {
        "level": 11.0,
        "question": "Which of these famous landmarks is the tallest man-made structure in the world?",
        "A": "Shanghai Tower",
        "B": "Burj Khalifa",
        "C": "Tokyo Skytree",
        "D": "One World Trade Center",
        "correct_answer": "Burj Khalifa"
    },
    {
        "level": 11.0,
        "question": "Which famous scientist developed the laws of motion and universal gravitation?",
        "A": "Galileo Galilei",
        "B": "Isaac Newton",
        "C": "Johannes Kepler",
        "D": "Copernicus",
        "correct_answer": "Isaac Newton"
    },
    {
        "level": 11.0,
        "question": "What is the name of the sea that separates the Korean peninsula from China?",
        "A": "East China Sea",
        "B": "Yellow Sea",
        "C": "Sea of Japan",
        "D": "South China Sea",
        "correct_answer": "Yellow Sea"
    },
    {
        "level": 11.0,
        "question": "What is the name of the famous street in New York City known as the center of the American music industry?",
        "A": "Broadway",
        "B": "Wall Street",
        "C": "Tin Pan Alley",
        "D": "Fifth Avenue",
        "correct_answer": "Tin Pan Alley"
    },
    {
        "level": 12.0,
        "question": "Which of these US Presidents was the only one to serve two non-consecutive terms?",
        "A": "Theodore Roosevelt",
        "B": "Grover Cleveland",
        "C": "Woodrow Wilson",
        "D": "Rutherford B. Hayes",
        "correct_answer": "Grover Cleveland"
    },
    {
        "level": 12.0,
        "question": "What is the name of the German code-breaking machine used during World War I?",
        "A": "Enigma",
        "B": "Lorenz",
        "C": "Zimmermann Telegram",
        "D": "Colossus",
        "correct_answer": "Zimmermann Telegram"
    },
    {
        "level": 12.0,
        "question": "Which famous author wrote the novel 'One Flew Over the Cuckoo's Nest'?",
        "A": "Jack Kerouac",
        "B": "Ken Kesey",
        "C": "Hunter S. Thompson",
        "D": "Allen Ginsberg",
        "correct_answer": "Ken Kesey"
    },
    {
        "level": 12.0,
        "question": "The famous battle of Cannae (216 BC) was a major defeat for Rome against which Carthaginian general?",
        "A": "Hamilcar Barca",
        "B": "Hannibal Barca",
        "C": "Scipio Africanus",
        "D": "Massinissa",
        "correct_answer": "Hannibal Barca"
    },
    {
        "level": 12.0,
        "question": "What is the name of the deepest point in the Earth's continental crust?",
        "A": "Mariana Trench",
        "B": "Kola Superdeep Borehole",
        "C": "Lake Baikal",
        "D": "Challenger Deep",
        "correct_answer": "Kola Superdeep Borehole"
    },
    {
        "level": 12.0,
        "question": "Which element is the primary component of the sun (by mass)?",
        "A": "Helium",
        "B": "Oxygen",
        "C": "Hydrogen",
        "D": "Carbon",
        "correct_answer": "Hydrogen"
    },
    {
        "level": 12.0,
        "question": "What is the name of the largest country in South Asia by area?",
        "A": "Pakistan",
        "B": "Bangladesh",
        "C": "India",
        "D": "Nepal",
        "correct_answer": "India"
    },
    {
        "level": 12.0,
        "question": "Which composer is known for the famous opera 'The Magic Flute'?",
        "A": "Beethoven",
        "B": "Mozart",
        "C": "Wagner",
        "D": "Handel",
        "correct_answer": "Mozart"
    },
    {
        "level": 12.0,
        "question": "What is the capital of Venezuela?",
        "A": "Maracaibo",
        "B": "Valencia",
        "C": "Caracas",
        "D": "Barquisimeto",
        "correct_answer": "Caracas"
    },
    {
        "level": 12.0,
        "question": "The term 'Mea Culpa' is a Latin phrase meaning what?",
        "A": "My fault",
        "B": "In good faith",
        "C": "For this reason",
        "D": "By the head",
        "correct_answer": "My fault"
    },
    {
        "level": 12.0,
        "question": "Which of these is the largest species of venomous snake?",
        "A": "Inland Taipan",
        "B": "King Cobra",
        "C": "Black Mamba",
        "D": "Rattlesnake",
        "correct_answer": "King Cobra"
    },
    {
        "level": 12.0,
        "question": "What is the name of the famous art school in Germany that was influential in modern architecture and design?",
        "A": "The Bauhaus",
        "B": "The Vienna Secession",
        "C": "The De Stijl",
        "D": "The Surrealists",
        "correct_answer": "The Bauhaus"
    },
    {
        "level": 12.0,
        "question": "What is the name of the first person to sail solo around the world nonstop?",
        "A": "Francis Chichester",
        "B": "Robin Knox-Johnston",
        "C": "Bernard Moitessier",
        "D": "Ellen MacArthur",
        "correct_answer": "Robin Knox-Johnston"
    },
    {
        "level": 12.0,
        "question": "Which American author wrote the famous poem 'The Raven'?",
        "A": "Walt Whitman",
        "B": "Edgar Allan Poe",
        "C": "Robert Frost",
        "D": "Emily Dickinson",
        "correct_answer": "Edgar Allan Poe"
    },
    {
        "level": 12.0,
        "question": "What is the name of the largest telescope launched into space by NASA, known for its infrared capabilities?",
        "A": "Hubble Space Telescope",
        "B": "James Webb Space Telescope",
        "C": "Chandra X-ray Observatory",
        "D": "Spitzer Space Telescope",
        "correct_answer": "James Webb Space Telescope"
    },
    {
        "level": 12.0,
        "question": "The Punic Wars were fought between Rome and which other city-state?",
        "A": "Athens",
        "B": "Sparta",
        "C": "Carthage",
        "D": "Alexandria",
        "correct_answer": "Carthage"
    },
    {
        "level": 12.0,
        "question": "Which country is the world's leading producer of saffron (the most expensive spice)?",
        "A": "India",
        "B": "Spain",
        "C": "Iran",
        "D": "Greece",
        "correct_answer": "Iran"
    },
    {
        "level": 12.0,
        "question": "What is the name of the river that flows through Baghdad?",
        "A": "Euphrates",
        "B": "Nile",
        "C": "Tigris",
        "D": "Jordan",
        "correct_answer": "Tigris"
    },
    {
        "level": 12.0,
        "question": "Which Nobel laureate is famous for co-discovering the structure of DNA?",
        "A": "Linus Pauling",
        "B": "Francis Crick",
        "C": "Rosalind Franklin",
        "D": "Jonas Salk",
        "correct_answer": "Francis Crick"
    },
    {
        "level": 12.0,
        "question": "What is the name of the smallest country in the world that is landlocked?",
        "A": "San Marino",
        "B": "Liechtenstein",
        "C": "Vatican City",
        "D": "Andorra",
        "correct_answer": "Vatican City"
    },
    {
        "level": 13.0,
        "question": "Which US state's constitution is the oldest still in continuous use in the world?",
        "A": "Virginia",
        "B": "Massachusetts",
        "C": "Pennsylvania",
        "D": "New York",
        "correct_answer": "Massachusetts"
    },
    {
        "level": 13.0,
        "question": "What is the name of the German physicist who first proposed the concept of quanta and founded quantum theory?",
        "A": "Albert Einstein",
        "B": "Niels Bohr",
        "C": "Max Planck",
        "D": "Werner Heisenberg",
        "correct_answer": "Max Planck"
    },
    {
        "level": 13.0,
        "question": "The term 'Perestroika' (restructuring) is most closely associated with the leader of which country?",
        "A": "China",
        "B": "Yugoslavia",
        "C": "Soviet Union",
        "D": "Poland",
        "correct_answer": "Soviet Union"
    },
    {
        "level": 13.0,
        "question": "Which famous work of art is a set of panels painted by the Van Eyck brothers and located in Ghent, Belgium?",
        "A": "The Last Supper",
        "B": "The Garden of Earthly Delights",
        "C": "The Ghent Altarpiece",
        "D": "The Haywain Triptych",
        "correct_answer": "The Ghent Altarpiece"
    },
    {
        "level": 13.0,
        "question": "What is the name of the longest river in Europe?",
        "A": "Danube",
        "B": "Rhine",
        "C": "Volga",
        "D": "Dnieper",
        "correct_answer": "Volga"
    },
    {
        "level": 13.0,
        "question": "Which famous ancient figure is known for the phrase 'Know thyself'?",
        "A": "Plato",
        "B": "Aristotle",
        "C": "Socrates",
        "D": "Pythagoras",
        "correct_answer": "Socrates"
    },
    {
        "level": 13.0,
        "question": "The famous battle of Actium (31 BC) saw Octavian defeat the forces of which two figures?",
        "A": "Julius Caesar and Pompey",
        "B": "Mark Antony and Cleopatra",
        "C": "Brutus and Cassius",
        "D": "Nero and Caligula",
        "correct_answer": "Mark Antony and Cleopatra"
    },
    {
        "level": 13.0,
        "question": "What is the name of the largest country in the world that does not have a coastline?",
        "A": "Kazakhstan",
        "B": "Mongolia",
        "C": "Chad",
        "D": "Bolivia",
        "correct_answer": "Kazakhstan"
    },
    {
        "level": 13.0,
        "question": "Which element is the primary component of most organic molecules?",
        "A": "Oxygen",
        "B": "Nitrogen",
        "C": "Carbon",
        "D": "Hydrogen",
        "correct_answer": "Carbon"
    },
    {
        "level": 13.0,
        "question": "Which of these literary figures wrote the novel 'The Count of Monte Cristo'?",
        "A": "Victor Hugo",
        "B": "Alexandre Dumas",
        "C": "Jules Verne",
        "D": "Honoré de Balzac",
        "correct_answer": "Alexandre Dumas"
    },
    {
        "level": 13.0,
        "question": "What is the name of the largest telescope on Earth, located in the Canary Islands?",
        "A": "Keck Telescope",
        "B": "Gran Telescopio Canarias (GTC)",
        "C": "Very Large Telescope (VLT)",
        "D": "Subaru Telescope",
        "correct_answer": "Gran Telescopio Canarias (GTC)"
    },
    {
        "level": 13.0,
        "question": "Which country is the world's largest exporter of refined petroleum?",
        "A": "Saudi Arabia",
        "B": "United States",
        "C": "China",
        "D": "Russia",
        "correct_answer": "United States"
    },
    {
        "level": 13.0,
        "question": "What is the name of the largest species of venomous snake?",
        "A": "Inland Taipan",
        "B": "King Cobra",
        "C": "Black Mamba",
        "D": "Rattlesnake",
        "correct_answer": "King Cobra"
    },
    {
        "level": 13.0,
        "question": "Which famous Roman structure was primarily used for chariot racing?",
        "A": "Colosseum",
        "B": "Roman Forum",
        "C": "Circus Maximus",
        "D": "Pantheon",
        "correct_answer": "Circus Maximus"
    },
    {
        "level": 13.0,
        "question": "What is the name of the largest city in the world that is entirely within one country?",
        "A": "New York City",
        "B": "Shanghai",
        "C": "Tokyo",
        "D": "Beijing",
        "correct_answer": "Tokyo"
    },
    {
        "level": 13.0,
        "question": "Which US state's name is derived from the Spanish phrase for 'snow-covered'?",
        "A": "Arizona",
        "B": "Nevada",
        "C": "California",
        "D": "Colorado",
        "correct_answer": "Nevada"
    },
    {
        "level": 13.0,
        "question": "What is the name of the treaty signed in 1919 that formally ended World War I?",
        "A": "Treaty of London",
        "B": "Treaty of Versailles",
        "C": "Treaty of Trianon",
        "D": "Treaty of Brest-Litovsk",
        "correct_answer": "Treaty of Versailles"
    },
    {
        "level": 13.0,
        "question": "Which famous mathematician is known for developing the differential and integral calculus (concurrently with Newton)?",
        "A": "René Descartes",
        "B": "Gottfried Wilhelm Leibniz",
        "C": "Blaise Pascal",
        "D": "Pierre de Fermat",
        "correct_answer": "Gottfried Wilhelm Leibniz"
    },
    {
        "level": 13.0,
        "question": "What is the name of the strait that separates Spain from Morocco?",
        "A": "Strait of Hormuz",
        "B": "Strait of Gibraltar",
        "C": "Bosporus Strait",
        "D": "Dover Strait",
        "correct_answer": "Strait of Gibraltar"
    },
    {
        "level": 13.0,
        "question": "Which classical composer is known for the opera 'The Barber of Seville'?",
        "A": "Puccini",
        "B": "Rossini",
        "C": "Verdi",
        "D": "Donizetti",
        "correct_answer": "Rossini"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest moon orbiting Saturn, known for its dense atmosphere?",
        "A": "Enceladus",
        "B": "Rhea",
        "C": "Titan",
        "D": "Iapetus",
        "correct_answer": "Titan"
    },
    {
        "level": 14.0,
        "question": "Which famous Roman Emperor built a massive wall across northern Britain?",
        "A": "Augustus",
        "B": "Trajan",
        "C": "Hadrian",
        "D": "Constantine",
        "correct_answer": "Hadrian"
    },
    {
        "level": 14.0,
        "question": "What is the name of the smallest country in the world that is a double landlocked country (surrounded only by landlocked countries)?",
        "A": "Liechtenstein",
        "B": "Uzbekistan",
        "C": "San Marino",
        "D": "Vatican City",
        "correct_answer": "Liechtenstein"
    },
    {
        "level": 14.0,
        "question": "Which famous physicist is known for his work on the quantum mechanical description of the atom (the Bohr model)?",
        "A": "Max Planck",
        "B": "Albert Einstein",
        "C": "Niels Bohr",
        "D": "Ernest Rutherford",
        "correct_answer": "Niels Bohr"
    },
    {
        "level": 14.0,
        "question": "The term 'Cognoscenti' (a group of people with expert knowledge) comes from which language?",
        "A": "Latin",
        "B": "French",
        "C": "Italian",
        "D": "Spanish",
        "correct_answer": "Italian"
    },
    {
        "level": 14.0,
        "question": "Which American author wrote the novels 'As I Lay Dying' and 'The Sound and the Fury'?",
        "A": "John Steinbeck",
        "B": "Ernest Hemingway",
        "C": "William Faulkner",
        "D": "F. Scott Fitzgerald",
        "correct_answer": "William Faulkner"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest country in the world that is a single, continuous island?",
        "A": "Australia",
        "B": "Greenland",
        "C": "Madagascar",
        "D": "New Guinea",
        "correct_answer": "Australia"
    },
    {
        "level": 14.0,
        "question": "Which famous battle of 1914 saw the British and French stop the German advance on Paris during WWI?",
        "A": "Battle of Verdun",
        "B": "First Battle of the Marne",
        "C": "Battle of the Somme",
        "D": "Battle of Ypres",
        "correct_answer": "First Battle of the Marne"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest city in the world by land area?",
        "A": "Tokyo",
        "B": "New York City",
        "C": "Sydney",
        "D": "Shanghai",
        "correct_answer": "Sydney"
    },
    {
        "level": 14.0,
        "question": "What is the name of the oldest city in the world that is continuously inhabited?",
        "A": "Jericho",
        "B": "Byblos",
        "C": "Damascus",
        "D": "Aleppo",
        "correct_answer": "Damascus"
    },
    {
        "level": 14.0,
        "question": "Which composer is known for the famous symphony titled 'New World Symphony'?",
        "A": "Tchaikovsky",
        "B": "Dvořák",
        "C": "Brahms",
        "D": "Sibelius",
        "correct_answer": "Dvořák"
    },
    {
        "level": 14.0,
        "question": "Which country is the world's largest producer of silver?",
        "A": "China",
        "B": "Peru",
        "C": "Mexico",
        "D": "Australia",
        "correct_answer": "Mexico"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest star known by mass?",
        "A": "R136a1",
        "B": "Betelgeuse",
        "C": "VY Canis Majoris",
        "D": "Sirius",
        "correct_answer": "R136a1"
    },
    {
        "level": 14.0,
        "question": "Which famous Roman structure was originally built as a temple to all the gods of ancient Rome?",
        "A": "Colosseum",
        "B": "Pantheon",
        "C": "Temple of Saturn",
        "D": "Trajan's Column",
        "correct_answer": "Pantheon"
    },
    {
        "level": 14.0,
        "question": "What is the name of the treaty signed in 1815 that reorganized Europe after the Napoleonic Wars?",
        "A": "Treaty of Vienna",
        "B": "Treaty of Paris",
        "C": "Treaty of Ghent",
        "D": "Treaty of Amiens",
        "correct_answer": "Treaty of Vienna"
    },
    {
        "level": 14.0,
        "question": "Which famous Renaissance artist painted the ceiling of the Sistine Chapel?",
        "A": "Leonardo da Vinci",
        "B": "Raphael",
        "C": "Michelangelo",
        "D": "Titian",
        "correct_answer": "Michelangelo"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest island in the world (by area)?",
        "A": "Australia",
        "B": "Greenland",
        "C": "New Guinea",
        "D": "Borneo",
        "correct_answer": "Greenland"
    },
    {
        "level": 14.0,
        "question": "Which of these gases is the most abundant in Earth's atmosphere?",
        "A": "Oxygen",
        "B": "Argon",
        "C": "Nitrogen",
        "D": "Carbon Dioxide",
        "correct_answer": "Nitrogen"
    },
    {
        "level": 14.0,
        "question": "What is the name of the largest country in the world by population that is entirely below sea level?",
        "A": "Netherlands",
        "B": "Maldives",
        "C": "Bangladesh",
        "D": "Indonesia",
        "correct_answer": "Bangladesh"
    },
    {
        "level": 14.0,
        "question": "Which famous scientist is known for developing the modern theory of evolution by natural selection?",
        "A": "Gregor Mendel",
        "B": "Louis Pasteur",
        "C": "Charles Darwin",
        "D": "Alfred Russel Wallace",
        "correct_answer": "Charles Darwin"
    },
    {
        "level": 15.0,
        "question": "Which famous battle of 1683 is considered the turning point in the war between the Ottoman Empire and Christian Europe?",
        "A": "Battle of Mohács",
        "B": "Siege of Vienna",
        "C": "Battle of Zenta",
        "D": "Battle of Lepanto",
        "correct_answer": "Siege of Vienna"
    },
    {
        "level": 15.0,
        "question": "What is the name of the smallest country in the world that has a permanent river flowing through it?",
        "A": "Monaco",
        "B": "San Marino",
        "C": "Liechtenstein",
        "D": "Andorra",
        "correct_answer": "Liechtenstein"
    },
    {
        "level": 15.0,
        "question": "Which ancient city was the center of the Minoan civilization on the island of Crete?",
        "A": "Mycenae",
        "B": "Troy",
        "C": "Knossos",
        "D": "Ephesus",
        "correct_answer": "Knossos"
    },
    {
        "level": 15.0,
        "question": "What is the name of the largest moon orbiting Jupiter, known for its active volcanoes?",
        "A": "Europa",
        "B": "Ganymede",
        "C": "Callisto",
        "D": "Io",
        "correct_answer": "Io"
    },
    {
        "level": 15.0,
        "question": "The term 'Weltanschauung' (a particular philosophy or world view) comes from which language?",
        "A": "French",
        "B": "Latin",
        "C": "German",
        "D": "Greek",
        "correct_answer": "German"
    },
    {
        "level": 15.0,
        "question": "Which US state has the shortest coastline?",
        "A": "Delaware",
        "B": "New Hampshire",
        "C": "Maine",
        "D": "Maryland",
        "correct_answer": "New Hampshire"
    },
    {
        "level": 15.0,
        "question": "Which Nobel laureate is famous for developing the vaccine for poliomyelitis (polio)?",
        "A": "Alexander Fleming",
        "B": "Jonas Salk",
        "C": "Louis Pasteur",
        "D": "Robert Koch",
        "correct_answer": "Jonas Salk"
    },
    {
        "level": 15.0,
        "question": "What is the name of the largest country in the world whose capital is NOT its largest city?",
        "A": "China (Beijing vs Shanghai)",
        "B": "United States (D.C. vs NYC)",
        "C": "Canada (Ottawa vs Toronto)",
        "D": "Australia (Canberra vs Sydney)",
        "correct_answer": "United States (D.C. vs NYC)"
    },
    {
        "level": 15.0,
        "question": "Which famous Roman structure was primarily used for naval battles (naumachiae)?",
        "A": "Colosseum",
        "B": "Circus Maximus",
        "C": "Pantheon",
        "D": "Roman Forum",
        "correct_answer": "Colosseum"
    },
    {
        "level": 15.0,
        "question": "Which of these is the deepest lake in the world?",
        "A": "Great Slave Lake",
        "B": "Lake Baikal",
        "C": "Lake Tanganyika",
        "D": "Lake Superior",
        "correct_answer": "Lake Baikal"
    },
    {
        "level": 15.0,
        "question": "Which famous French author wrote the novel 'Les Misérables'?",
        "A": "Alexandre Dumas",
        "B": "Victor Hugo",
        "C": "Jules Verne",
        "D": "Gustave Flaubert",
        "correct_answer": "Victor Hugo"
    },
    {
        "level": 15.0,
        "question": "What is the name of the first person to receive the Nobel Prize in Literature?",
        "A": "Rudyard Kipling",
        "B": "Sully Prudhomme",
        "C": "Theodor Mommsen",
        "D": "Bjørnstjerne Bjørnson",
        "correct_answer": "Sully Prudhomme"
    },
    {
        "level": 15.0,
        "question": "What is the capital of San Marino?",
        "A": "Serravalle",
        "B": "Borgo Maggiore",
        "C": "San Marino",
        "D": "Acquaviva",
        "correct_answer": "San Marino"
    },
    {
        "level": 15.0,
        "question": "What is the name of the largest species of crocodile?",
        "A": "Nile Crocodile",
        "B": "American Alligator",
        "C": "Saltwater crocodile",
        "D": "Orinoco Crocodile",
        "correct_answer": "Saltwater crocodile"
    },
    {
        "level": 15.0,
        "question": "What is the capital of the Republic of the Congo?",
        "A": "Pointe-Noire",
        "B": "Dolisie",
        "C": "Nkayi",
        "D": "Brazzaville",
        "correct_answer": "Brazzaville"
    },
    {
        "level": 15.0,
        "question": "What is the name of the first person to sail solo around the world?",
        "A": "James Cook",
        "B": "Ferdinand Magellan",
        "C": "Joshua Slocum",
        "D": "Francis Drake",
        "correct_answer": "Joshua Slocum"
    },
    {
        "level": 15.0,
        "question": "What is the capital of Bhutan?",
        "A": "Phuentsholing",
        "B": "Paro",
        "C": "Thimphu",
        "D": "Punakha",
        "correct_answer": "Thimphu"
    },
    {
        "level": 15.0,
        "question": "What is the name of the first person to sail solo around the world nonstop?",
        "A": "Francis Chichester",
        "B": "Robin Knox-Johnston",
        "C": "Bernard Moitessier",
        "D": "Ellen MacArthur",
        "correct_answer": "Robin Knox-Johnston"
    },
    {
        "level": 15.0,
        "question": "What is the capital of the Democratic Republic of the Congo?",
        "A": "Lubumbashi",
        "B": "Kinshasa",
        "C": "Goma",
        "D": "Mbuji-Mayi",
        "correct_answer": "Kinshasa"
    },
    {
        "level": 15.0,
        "question": "What is the name of the first woman to be a member of the U.S. House of Representatives?",
        "A": "Nancy Pelosi",
        "B": "Jeannette Rankin",
        "C": "Shirley Chisholm",
        "D": "Bella Abzug",
        "correct_answer": "Jeannette Rankin"
    },
    {
        "level": 15.0,
        "question": "What is the capital of the Comoros?",
        "A": "Mutsamudu",
        "B": "Fomboni",
        "C": "Moroni",
        "D": "Domoni",
        "correct_answer": "Moroni"
    }
];
// --- END EMBEDDED QUESTION DATA ---
// ==============================================================================
// 1. EMBEDDED QUESTION DATA (PASTE YOUR ARRAY HERE)
// ==============================================================================
// const allQuestions = [ ... YOUR 400 QUESTIONS ... ];
// NOTE: I am omitting the 400 questions here for brevity, but you must paste them here.
// ==============================================================================

// --- Game State Variables ---
let currentLevel = 1;
let currentQuestion = {};
let gameActive = true;
let lifelines = {
    '5050': true,
    'phone': true,
    'audience': true
};
let eliminatedOptions = []; // To track options removed by 50:50
let thinkingMusicTimer = null;
let pendingAnswerButton = null; // Store the button object until confirmed

// Predefined prize amounts (up to 15 levels)
const PRIZES = [
    '$100', '$200', '$300', '$500', '$1,000',      
    '$2,000', '$4,000', '$8,000', '$16,000', '$32,000',
    '$64,000', '$125,000', '$250,000', '$500,000', '$1,000,000' 
];
const OPTION_KEYS = ['A', 'B', 'C', 'D'];

// --- DOM Elements ---
const levelDisplay = document.getElementById('level-display');
const prizeDisplay = document.getElementById('prize-display');
const questionText = document.getElementById('question-text');
const answerButtons = document.querySelectorAll('.answer-btn');
const nextButton = document.getElementById('next-q-btn');
const feedbackElement = document.getElementById('feedback');
const ladderElement = document.getElementById('prize-ladder');
const lifelineButtons = document.querySelectorAll('.lifeline-btn:not(#stats-btn)');
const pollResultElement = document.getElementById('audience-poll');
const phoneResultElement = document.getElementById('phone-result');
const bgMusic = document.getElementById('bg-music');
const thinkingMusic = document.getElementById('thinking-music');
const correctSound = document.getElementById('correct-sound');
const incorrectSound = document.getElementById('incorrect-sound');
const startGameSound = document.getElementById('start-game-sound');
const statsButton   = document.getElementById('stats-btn');
const statsModal    = document.getElementById('stats-modal');
const statsContent  = document.getElementById('stats-content');
const statsCloseBtn = document.getElementById('stats-close-btn');
const confirmModal = document.getElementById('confirm-modal');
const confirmText = document.getElementById('confirm-text');
const confirmYesBtn = document.getElementById('confirm-yes');
const confirmNoBtn = document.getElementById('confirm-no');
// --- DOM Elements (Video) ---
const introScreen = document.getElementById('intro-screen');
const introVideo = document.getElementById('intro-video');
const skipButton = document.getElementById('skip-intro');

// --- Video Control Helper ---
function hideIntroScreen() {
    introScreen.style.display = 'none';
    introVideo.pause();
    introVideo.currentTime = 0;
    introVideo.muted = false;
    
    // IMPORTANT: Start game initialization now that the screen is ready
    updateStatusDisplay();
    updatePrizeLadder();
    nextButton.textContent = "Start Game";
    
    // Disable buttons until 'Start Game' is clicked
    answerButtons.forEach(btn => btn.disabled = true);
    lifelineButtons.forEach(btn => btn.disabled = true);
    if (statsButton) {
        statsButton.disabled = false;
    }
    
    lifelineButtons.forEach(btn => btn.disabled = true);
    
}
// --- NEW: Function to handle the START/SKIP click logic ---
function handleIntroInteraction() {
    // 1. Stop and hide the intro screen immediately
    introVideo.pause(); 
    introScreen.style.display = 'none';
    
    // 2. FORCE UNMUTE AND VOLUME
    introVideo.muted = false; 
    introVideo.volume = 1.0; // CRITICAL: Ensure volume is set to max

    // 3. Restart the video from the beginning (this time with sound)
    introVideo.currentTime = 0;
    
    // The user click grants permission, so this play() should engage the audio system.
    introVideo.play().catch(e => {
        // If play still fails (e.g., sound system error), log it but continue
        console.warn("Video restart with audio failed.", e);
    });
    
    // 4. Initialize the game board
    hideIntroScreen();
}

// Attach the Skip Button handler
if (skipButton) {
    skipButton.addEventListener('click', handleIntroInteraction);
}

// Also ensure the video naturally ending triggers the action
introVideo.onended = hideIntroScreen;
// --- Music Control Helper ---
function playMusic(track) {
    if (thinkingMusicTimer) {
        clearTimeout(thinkingMusicTimer);
        thinkingMusicTimer = null;
    }
    // 1. Pause any currently playing *looping* tracks
    if (bgMusic.paused === false) bgMusic.pause();
    if (thinkingMusic.paused === false) thinkingMusic.pause();
    
    // 2. Stop any short sound effects before they start (e.g., in case of rapid clicks)
    if (correctSound.paused === false) correctSound.pause();
    if (incorrectSound.paused === false) incorrectSound.pause();
    if (startGameSound.paused === false) startGameSound.pause();

    // 3. Reset playback position for the incoming track if it's a short sound effect
    // We only reset sound effects, not looping music, to avoid a 'jump'
    if (track === correctSound || track === incorrectSound || track === startGameSound) { // NEW: Include Start Game Sound
        track.currentTime = 0;
    }

    // 4. Play the selected track
    track.play().catch(error => {
        console.warn("Autoplay blocked. User interaction required to start audio.", error);
    });
}

// --- Helper Functions ---

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
function displayQuestion() {
    // ... (rest of the displayQuestion function logic)
    
    // Check for $1,000,000 win scenario (Game Over)
    if (currentLevel > PRIZES.length) {
        // ... (existing code)
        return;
    }
    
    currentQuestion = getNextQuestion();
    
    if (!currentQuestion) {
        // ... (existing code for win scenario)
        return;
    }

    // NEW MUSIC CONTROL: Start thinking music for the new question
    playMusic(thinkingMusic); 
    
    // ... (rest of the displayQuestion function logic)
    
    nextButton.style.display = 'none'; 
    gameActive = true;
    updateStatusDisplay();
    updatePrizeLadder();
}
function updateStatusDisplay() {
    levelDisplay.textContent = `Level: ${currentLevel}`;
    prizeDisplay.textContent = `Prize: ${PRIZES[currentLevel - 1] || 'Game Over'}`;
    feedbackElement.textContent = '';
    pollResultElement.style.display = 'none';
    phoneResultElement.style.display = 'none';
    eliminatedOptions = [];
}

function getNextQuestion() {
    // Filter questions for the current level
    const levelQuestions = allQuestions.filter(q => q.level === currentLevel);

    if (levelQuestions.length === 0) {
        return null;
    }

    // Select a random question from the level pool
    const randomIndex = Math.floor(Math.random() * levelQuestions.length);
    return levelQuestions[randomIndex];
}

function displayQuestion() {
    if (currentLevel > PRIZES.length) {
        // Handle $1,000,000 win
        questionText.textContent = "CONGRATULATIONS! YOU'VE WON $1,000,000!";
        nextButton.style.display = 'none';
        answerButtons.forEach(btn => btn.disabled = true);
        updatePrizeLadder();
        return;
    }
    
    currentQuestion = getNextQuestion();
    
    // 1. Reset buttons and display text
    answerButtons.forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
        btn.disabled = false;
        btn.style.visibility = 'visible'; // Reset 50:50 visibility
    });
// NEW CODE: Re-enable available lifelines visually for the new question
    lifelineButtons.forEach(btn => {
        const lifelineName = btn.getAttribute('data-lifeline');
        btn.disabled = !lifelines[lifelineName]; // Disable only if already used (false)
    });
    questionText.textContent = currentQuestion.question;

    document.getElementById('option-A').textContent = currentQuestion.A;
    document.getElementById('option-B').textContent = currentQuestion.B;
    document.getElementById('option-C').textContent = currentQuestion.C;
    document.getElementById('option-D').textContent = currentQuestion.D;

    nextButton.style.display = 'none'; 
    gameActive = true;
    updateStatusDisplay();
    updatePrizeLadder();
}

function updatePrizeLadder() {
    ladderElement.innerHTML = ''; // Clear existing ladder
    const safeLevels = [5, 10, 15];

    // 1. Pre-calculate question counts
    const counts = {};
    allQuestions.forEach(q => {
        const level = parseInt(q.level);
        counts[level] = (counts[level] || 0) + 1;
        });

    PRIZES.forEach((prize, index) => {
        const level = index + 1;
        const item = document.createElement('div');
        item.classList.add('ladder-item');
        
        // Highlight active level
        if (level === currentLevel) {
            item.classList.add('active');
        }
        
        // Highlight safe levels
        if (safeLevels.includes(level)) {
            item.classList.add('safe');
        }

        item.innerHTML = `<span class="ladder-level">${level}.</span> ${prize}`;
        ladderElement.appendChild(item);
    });
}

// --- Lifeline Functions ---

function apply5050() {
    if (!lifelines['5050'] || !gameActive) return;

    const correctAnswerText = currentQuestion.correct_answer;
    
    // Get all option elements
    const optionElements = Array.from(answerButtons);
    
    // Find the correct option button
    const correctOption = optionElements.find(btn => 
        currentQuestion[btn.dataset.option] === correctAnswerText
    );

    // Get the key of the correct answer
    const correctKey = correctOption.dataset.option;
    
    // Find two incorrect options to remove
    let incorrectKeys = OPTION_KEYS.filter(key => 
        currentQuestion[key] !== correctAnswerText
    );
    
    // Randomly select two incorrect options to keep
    const keysToRemove = shuffleArray(incorrectKeys).slice(0, 2);

    // Remove the two selected incorrect options
    keysToRemove.forEach(key => {
        const btn = document.querySelector(`.answer-btn[data-option="${key}"]`);
        btn.style.visibility = 'hidden';
        btn.disabled = true;
        eliminatedOptions.push(key);
    });

    // Mark lifeline as used
    lifelines['5050'] = false;
    document.getElementById('lifeline-5050').disabled = true;
    feedbackElement.textContent = "50:50 used! Two incorrect answers have been removed.";
}

function askTheAudience() {
    if (!lifelines['audience'] || !gameActive) return;
    
    pollResultElement.innerHTML = '<h4>Audience Poll Results:</h4>';
    const correctAnswerText = currentQuestion.correct_answer;
    const is5050 = eliminatedOptions.length > 0;
    
    let baseChance = 0.50; // Base chance for a correct answer

    if (currentLevel <= 5) {
        baseChance = 0.80; // Easier questions have higher chance
    } else if (currentLevel <= 10) {
        baseChance = 0.65;
    } else {
        baseChance = 0.50; // Harder questions have lower chance
    }
    
    if (is5050) {
        baseChance = 0.65; // Slightly higher chance if 50:50 was used
    }

    let remainingOptions = OPTION_KEYS.filter(key => 
        !eliminatedOptions.includes(key)
    );

    // 1. Assign vote to the correct answer based on chance
    const correctKey = OPTION_KEYS.find(key => currentQuestion[key] === correctAnswerText);
    let correctVote = Math.floor(baseChance * 100);
    let remainingVotes = 100 - correctVote;

    // 2. Distribute remaining votes among other options
    let voteDistribution = {};
    voteDistribution[correctKey] = correctVote;

    // Remove the correct key from the list to distribute remaining votes
    remainingOptions = remainingOptions.filter(key => key !== correctKey);
    
    if (remainingOptions.length > 0) {
        let votesPerOption = Math.floor(remainingVotes / remainingOptions.length);
        let remainder = remainingVotes % remainingOptions.length;
        
        remainingOptions.forEach(key => {
            voteDistribution[key] = votesPerOption;
        });

        // Add remainder to a random incorrect option
        if (remainder > 0 && remainingOptions.length > 0) {
            const randomIncorrectKey = remainingOptions[Math.floor(Math.random() * remainingOptions.length)];
            voteDistribution[randomIncorrectKey] += remainder;
        }
    }


    // 3. Display results
    let maxVote = 0;
    for (const key in voteDistribution) {
        maxVote = Math.max(maxVote, voteDistribution[key]);
    }

    OPTION_KEYS.forEach(key => {
        const vote = voteDistribution[key] || 0; // Use 0 if the option was removed by 50:50
        const button = document.querySelector(`.answer-btn[data-option="${key}"]`);
        
        if (button.style.visibility === 'hidden') return; // Skip if removed by 50:50

        const pollBarContainer = document.createElement('div');
        pollBarContainer.classList.add('poll-bar-container');
        
        const barFill = document.createElement('div');
        barFill.classList.add('poll-fill');
        barFill.style.width = `${vote}%`;
        
        pollBarContainer.innerHTML = `<span class="poll-bar-label">${key}:</span>`;
        pollBarContainer.innerHTML += `<div class="poll-bar"><div class="poll-fill" style="width: ${vote}%;"></div></div>`;
        pollBarContainer.innerHTML += `<span class="poll-percentage">${vote}%</span>`;
        
        pollResultElement.appendChild(pollBarContainer);
    });

    // Mark lifeline as used
    lifelines['audience'] = false;
    document.getElementById('lifeline-audience').disabled = true;
    pollResultElement.style.display = 'block';
    feedbackElement.textContent = "Ask the Audience used. See the results above.";
}

function phoneAFriend() {
    if (!lifelines['phone'] || !gameActive) return;

    const correctAnswerText = currentQuestion.correct_answer;
    const is5050 = eliminatedOptions.length > 0;
    
    let baseConfidence = 0.70; // Base confidence in the correct answer
    if (currentLevel > 10) baseConfidence = 0.50; // Confidence drops for hardest questions

    const correctKey = OPTION_KEYS.find(key => currentQuestion[key] === correctAnswerText);
    
    let suggestedKey;

    if (Math.random() < baseConfidence) {
        // Friend is correct
        suggestedKey = correctKey;
    } else {
        // Friend is incorrect - suggests a random remaining INCORRECT option
        let incorrectOptions = OPTION_KEYS.filter(key => 
            currentQuestion[key] !== correctAnswerText && !eliminatedOptions.includes(key)
        );
        if (incorrectOptions.length > 0) {
            suggestedKey = incorrectOptions[Math.floor(Math.random() * incorrectOptions.length)];
        } else {
            // Should only happen if 50:50 left only the correct answer, but friend is still unsure
            suggestedKey = correctKey; 
        }
    }

    const suggestedAnswerText = currentQuestion[suggestedKey];
    
    phoneResultElement.innerHTML = `<h4>Friend's Advice:</h4><p>I think the answer is **${suggestedKey}** - ${suggestedAnswerText}.</p>`;

    // Mark lifeline as used
    lifelines['phone'] = false;
    document.getElementById('lifeline-phone').disabled = true;
    phoneResultElement.style.display = 'block';
    feedbackElement.textContent = "Phone a Friend used. Your friend has offered their advice.";
}

// --- Main Answer Handler ---

function handleAnswer(event) {
    if (!gameActive) return;

    const selectedOptionButton = event.currentTarget;
    const selectedAnswerText = currentQuestion[selectedOptionButton.dataset.option];
    const correctAnswerText = currentQuestion.correct_answer;

    // --- Refactored MAIN ANSWER HANDLER (SHOWS MODAL) ---
function handleAnswer(event) {
    if (!gameActive || !confirmModal) return;

    // Pause game flow and store button
    gameActive = false; 
    pendingAnswerButton = event.currentTarget;
    
    // Get the answer text from the inner span element
    const selectedAnswerText = pendingAnswerButton.querySelector('span').textContent;
    const selectedOption = pendingAnswerButton.dataset.option;

    // Pause music and stop timer
    thinkingMusic.pause();
    if (thinkingMusicTimer) clearTimeout(thinkingMusicTimer); 

    // Update modal text and display
    confirmText.innerHTML = `You have selected **${selectedOption}**: "${selectedAnswerText}".<br><br>Is this your final answer?`;
    confirmModal.style.display = 'block';

    // Disable all primary game buttons while modal is open
    answerButtons.forEach(btn => btn.disabled = true);
    lifelineButtons.forEach(btn => btn.disabled = true);
}

    // Disable all buttons and set game state
    answerButtons.forEach(btn => btn.disabled = true);
    lifelineButtons.forEach(btn => btn.disabled = true);
    gameActive = false;
    
    // Find the button with the correct answer key
    const correctOptionButton = Array.from(answerButtons).find(btn => 
        currentQuestion[btn.dataset.option] === correctAnswerText
    );


    if (selectedAnswerText === correctAnswerText) {
        // Correct Answer Logic
        selectedOptionButton.classList.add('correct');
        feedbackElement.textContent = "Correct! You advance to the next level.";
        currentLevel++;
        playMusic(correctSound);
        if (selectedAnswerText === correctAnswerText) {
        // Correct Answer Logic
        // ... (existing code)
        
        // NEW MUSIC CONTROL: Play correct sound
        playMusic(correctSound);
        
        // --- ADD RESUME LOGIC HERE ---
        // When the correct sound finishes, resume the background thinking music for the next question.

        
        nextButton.textContent = `Go to Level ${currentLevel}`;
        nextButton.style.display = 'block';

        // ... (rest of the correct answer logic)
    }
        nextButton.textContent = `Go to Level ${currentLevel}`;
        nextButton.style.display = 'block';
// NEW CODE: Re-enable the available lifelines visually
        lifelineButtons.forEach(btn => {
            const lifelineName = btn.getAttribute('data-lifeline');
            if (lifelines[lifelineName]) {
                btn.disabled = false;
            }
        });
    } else {
        // Incorrect Answer Logic
        selectedOptionButton.classList.add('incorrect');
        correctOptionButton.classList.add('correct'); // Highlight the correct answer

        // Determine the safe haven prize
        let prizeWon = '$0';
        if (currentLevel > 5) {
            prizeWon = PRIZES[4]; // $1,000 safety net
        }
        
        feedbackElement.textContent = `Game Over! INCORRECT. You leave with ${prizeWon}.`;
        feedbackElement.textContent = `Game Over! You leave with ${prizeWon}.`;
        playMusic(incorrectSound);
        nextButton.textContent = "Restart Game";
        nextButton.style.display = 'block';
        currentLevel = 1; // Reset level for next game
        
        // Disable lifelines for the next game (will be re-enabled on 'Start Game')
        lifelines = { '5050': true, 'phone': true, 'audience': true };
    }
}

// --- Final Answer Processing Function (YES button logic) ---
function processFinalAnswer() {
    // 1. Hide modal and stop any music
    if (confirmModal) confirmModal.style.display = 'none'; 
    if (thinkingMusicTimer) clearTimeout(thinkingMusicTimer);
    thinkingMusic.pause();

    if (!pendingAnswerButton) return; // Safety check

    const selectedOptionButton = pendingAnswerButton;
    // CRITICAL: Get answer text using the data attribute map
    const selectedAnswerText = currentQuestion[selectedOptionButton.dataset.option];
    const correctAnswerText = currentQuestion.correct_answer;

    // Find the correct button for highlighting
    const correctOptionButton = Array.from(answerButtons).find(btn => 
        currentQuestion[btn.dataset.option] === correctAnswerText
    );

    // Disable all buttons during the reveal
    answerButtons.forEach(btn => btn.disabled = true);
    lifelineButtons.forEach(btn => btn.disabled = true);
    // NEW: Re-enable the Stats button immediately after disabling others
    if (statsButton) {
        statsButton.disabled = false;
    }
    
    lifelineButtons.forEach(btn => btn.disabled = true);
    
    if (selectedAnswerText === correctAnswerText) {
        // Correct Answer Logic
        selectedOptionButton.classList.add('correct');
        feedbackElement.textContent = "Correct! You advance to the next level.";
        currentLevel++;
        
        playMusic(correctSound);
        
        nextButton.textContent = `Go to Level ${currentLevel}`;
        nextButton.style.display = 'block';

        // Re-enable available lifelines visually for the next question
        lifelineButtons.forEach(btn => {
            const lifelineName = btn.getAttribute('data-lifeline');
            if (lifelines[lifelineName]) {
                btn.disabled = false;
            }
        });

    } else {
        // Incorrect Answer Logic
        selectedOptionButton.classList.add('incorrect');
        if (correctOptionButton) correctOptionButton.classList.add('correct'); 

        let prizeWon = currentLevel > 5 ? PRIZES[4] : '$0'; // Simple safe haven check
        
        questionText.textContent = `INCORRECT. The correct answer was: ${correctAnswerText}`;
        feedbackElement.textContent = `Game Over! You leave with ${prizeWon}.`;
        
        playMusic(incorrectSound);
        
        nextButton.textContent = "Restart Game";
        nextButton.style.display = 'block';
        currentLevel = 1; 
        
        lifelines = { '5050': true, 'phone': true, 'audience': true };
    }
    
    pendingAnswerButton = null; // Clear pending state
}
// --- Function to Calculate and Display Question Statistics ---
function showStats() {
    if (!statsModal || !statsContent || !allQuestions) {
        console.error("Stats elements or question data not found.");
        return;
    }

    // 1. Calculate counts per level
    const counts = {};
    let totalQuestions = 0;
    
    allQuestions.forEach(q => {
        const level = parseInt(q.level);
        if (level >= 1 && level <= 15) {
            counts[level] = (counts[level] || 0) + 1;
            totalQuestions++;
        }
    });

    // 2. Build HTML output
    let statsHtml = `
        <div style="grid-column: 1 / -1; font-size: 1.1em; margin-bottom: 10px;">
            Total Questions Loaded: <strong>${totalQuestions}</strong>
        </div>
    `;

    for (let i = 1; i <= 15; i++) {
        const count = counts[i] || 0;
        statsHtml += `
            <div class="stat-item">
                <span class="stat-level">L${i}:</span> 
                <span class="stat-count">${count} Qs</span>
            </div>
        `;
    }

    // 3. Populate modal and display
    statsContent.innerHTML = statsHtml;
    statsModal.style.display = 'block';

    // Pause game/music while stats are open
    gameActive = false;
    thinkingMusic.pause();
    if (thinkingMusicTimer) clearTimeout(thinkingMusicTimer);
}
// --- Event Listeners and Initialization ---
// --- Modal/Stats Event Handlers (Add this entire block in Section 7) ---

// 1. STATS BUTTON CLICK HANDLER
if (statsButton) {
    statsButton.addEventListener('click', showStats);
}

// 2. STATS MODAL CLOSE HANDLER
if (statsCloseBtn) {
    statsCloseBtn.addEventListener('click', () => {
        if (statsModal) statsModal.style.display = 'none';
        
        // Resume game state and music timer when closing stats
        gameActive = true; 
        
        // Resume thinking music with delay (re-sets the timer)
        if (currentLevel > 0 && currentLevel <= 15) { 
            thinkingMusicTimer = setTimeout(() => {
                playMusic(thinkingMusic);
            }, 10000); // 10 seconds
        }
        
        // Re-enable answer buttons if game is active
        answerButtons.forEach(btn => {
            if (!eliminatedOptions.includes(btn.dataset.option)) {
                btn.disabled = false;
            }
        });
        lifelineButtons.forEach(btn => {
            const lifelineName = btn.getAttribute('data-lifeline');
            btn.disabled = !lifelines[lifelineName];
        });
        // CRITICAL: Re-enable the Stats button just in case the close button logic disabled it
        if (statsButton) statsButton.disabled = false;
    });
}
// Attach the answer handler to all answer buttons
answerButtons.forEach(button => {
    button.addEventListener('click', handleAnswer);
});

// Attach lifeline handlers
document.getElementById('lifeline-5050').addEventListener('click', apply5050);
document.getElementById('lifeline-audience').addEventListener('click', askTheAudience);
document.getElementById('lifeline-phone').addEventListener('click', phoneAFriend);

// Main game loop control
nextButton.addEventListener('click', () => {
    
    const isFirstClick = currentLevel === 1 && nextButton.textContent.includes("Start Game");

    if (isFirstClick) {
        // 1. Play start sound immediately for the first game start
        playMusic(startGameSound); 
        
        // 2. Set the 10-second timer to start thinking music after the sound finishes
        startGameSound.onended = () => {
            thinkingMusicTimer = setTimeout(() => {
                playMusic(thinkingMusic);
            }, 10000); // 10 seconds
        };
        
        // Re-enable lifelines for a new game
        lifelineButtons.forEach(btn => btn.disabled = false);
        lifelines = { '5050': true, 'phone': true, 'audience': true };
    } 
    else {
        // This runs for all "Next Question" clicks (after a correct answer)
        
        // 1. Clear any old timers just in case
        if (thinkingMusicTimer) clearTimeout(thinkingMusicTimer);

        // 2. Set the 10-second timer to start thinking music
        thinkingMusicTimer = setTimeout(() => {
            playMusic(thinkingMusic);
        }, 10000); // 10 seconds
    }
    // --- NEW STATS BUTTON HANDLERS ---
    
    // Crucial: We must always call displayQuestion to update the board.
    displayQuestion();
});

// Initial setup
// --- Event Listeners and Initialization ---

// Attach the answer handler to all answer buttons
answerButtons.forEach(button => {
    button.addEventListener('click', handleAnswer);
});

// Attach lifeline handlers
document.getElementById('lifeline-5050').addEventListener('click', apply5050);
document.getElementById('lifeline-audience').addEventListener('click', askTheAudience);
document.getElementById('lifeline-phone').addEventListener('click', phoneAFriend);

// Main game loop control (This block remains the same as your working version)
nextButton.addEventListener('click', () => {
    // ... (Your working logic for start/next question/delay goes here) ...
});

// --- NEW VIDEO/GAME INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Attempt to play the video muted (to gain browser permission)
    introVideo.play().then(() => {
        // Playback started (muted) - we'll wait for the user to skip or for the video to end.
    }).catch(error => {
        // Autoplay blocked. Skip the video immediately and initialize the game.
        console.warn("Autoplay blocked. Skipping intro video.", error);
        hideIntroScreen();
    });

    // 2. Since the video is muted on load, the user *must* click skip or wait for it to end.
    // The skip button is handled by handleIntroInteraction, which forces the restart.
});
// --- Modal Event Handlers (Place near the bottom with other listeners) ---
confirmYesBtn.addEventListener('click', processFinalAnswer);

confirmNoBtn.addEventListener('click', () => {
    // 1. Hide modal and resume state
    confirmModal.style.display = 'none';
    gameActive = true;
    
    // 2. Re-enable buttons and lifelines
    answerButtons.forEach(btn => {
        btn.disabled = false;
        if (eliminatedOptions.includes(btn.dataset.option)) {
            btn.disabled = true;
            btn.style.visibility = 'hidden'; 
        }
        if (statsButton) statsButton.disabled = false;
    });

    lifelineButtons.forEach(btn => {
        const lifelineName = btn.getAttribute('data-lifeline');
        btn.disabled = !lifelines[lifelineName];
    });

    // 3. Resume thinking music with delay
    thinkingMusicTimer = setTimeout(() => {
        playMusic(thinkingMusic);
    }, 10000); // 10 seconds

    pendingAnswerButton = null;
    // ——— STATS BUTTON & MODAL ———
if (statsButton) {
    statsButton.addEventListener('click', () => {
        showStats();
    });
}

if (statsCloseBtn) {
    statsCloseBtn.addEventListener('click', () => {
        statsModal.style.display = 'none';
        
        // Resume game and music when closing stats
        if (currentLevel > 0 && currentLevel <= 15) {
            thinkingMusicTimer = setTimeout(() => {
                playMusic(thinkingMusic);
            }, 10000);
        }
    });
}

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    if (e.target === statsModal) {
        statsModal.style.display = 'none';
        if (currentLevel > 0 && currentLevel <= 15) {
            thinkingMusicTimer = setTimeout(() => {
                playMusic(thinkingMusic);
            }, 10000);
        }
    }
});

// The actual function that counts and displays the stats
function showStats() {
    if (!allQuestions || allQuestions.length === 0) {
        statsContent.innerHTML = "<p>No questions loaded.</p>";
        statsModal.style.display = 'block';
        return;
    }

    const counts = {};
    allQuestions.forEach(q => {
        const lvl = Math.floor(q.level); // in case level is 1.0, 2.0 etc.
        if (lvl >= 1 && lvl <= 15) {
            counts[lvl] = (counts[lvl] || 0) + 1;
        }
    });

    let html = `<div style="text-align:center; margin-bottom:15px; font-size:1.2em;">
                    Total questions: <strong>${allQuestions.length}</strong>
                </div><div class="stats-grid">`;

    for (let i = 1; i <= 15; i++) {
        const num = counts[i] || 0;
        const color = num > 0 ? '#00ff00' : '#666';
        html += `
            <div class="stats-row">
                <span class="stats-level">Level ${i}</span>
                <span class="stats-count" style="color:${num} questions</span>
            </div>`;
    }
    html += `</div>`;

    statsContent.innerHTML = html;
    statsModal.style.display = 'block';

    // Pause thinking music while stats are open
    thinkingMusic.pause();
    if (thinkingMusicTimer) clearTimeout(thinkingMusicTimer);
}
});