// Letter content for each language.
//   letter: what is shown
//   name:   how the voice says the letter
//   words:  20 example words, each "Word emoji" (the emoji is the last part).
//           The card picks one at random and doesn't repeat until all were shown.
// The target letter inside the word is highlighted automatically (first match),
// so for hard letters (Q, X, K, W, Ñ…) words that only *contain* the letter work too.
//
// After changing words, run tools/make_voices.py to record them.

const W = list => list.map(s => {
  const i = s.lastIndexOf(' ');
  return { word: s.slice(0, i), emoji: s.slice(i + 1) };
});

export const LANGS = {
  en: {
    code: 'en',
    label: 'English',
    flag: 'img/flag-en.svg',
    voiceLangs: ['en-US', 'en-GB', 'en'],
    ui: {
      start: 'Letters',
      tryIt: 'Your turn!',
      listening: 'Listening…',
      isFor: (name, word) => `${name} is for ${word}.`,
      praise: ['Great job!', 'Wonderful!', 'You did it!', 'Yay! Super!', 'Awesome!', 'Good talking!'],
      again: 'Listen again',
      parent: 'Parent area',
    },
    letters: [
      { letter: 'A', name: 'ay', words: W(['Apple 🍎', 'Ant 🐜', 'Airplane ✈️', 'Alligator 🐊', 'Avocado 🥑', 'Arm 💪', 'Anchor ⚓', 'Angel 👼', 'Astronaut 🧑‍🚀', 'Art 🎨', 'Ambulance 🚑', 'Axe 🪓', 'Alarm clock ⏰', 'Alien 👽', 'Accordion 🪗', 'Abacus 🧮', 'Acorn 🌰', 'Arrow 🏹', 'Apple pie 🥧', 'Ape 🦧']) },
      { letter: 'B', name: 'bee', words: W(['Ball 🏀', 'Bear 🐻', 'Banana 🍌', 'Bee 🐝', 'Bird 🐦', 'Boat ⛵', 'Bus 🚌', 'Bike 🚲', 'Book 📖', 'Baby 👶', 'Balloon 🎈', 'Bread 🍞', 'Butterfly 🦋', 'Bed 🛏️', 'Bell 🔔', 'Broccoli 🥦', 'Bunny 🐇', 'Bath 🛁', 'Burger 🍔', 'Bone 🦴']) },
      { letter: 'C', name: 'see', words: W(['Cat 🐱', 'Car 🚗', 'Cake 🎂', 'Cow 🐄', 'Cookie 🍪', 'Carrot 🥕', 'Corn 🌽', 'Cup ☕', 'Cheese 🧀', 'Chicken 🐔', 'Clock 🕰️', 'Crab 🦀', 'Crown 👑', 'Camel 🐫', 'Candy 🍬', 'Castle 🏰', 'Cloud ☁️', 'Coconut 🥥', 'Cherry 🍒', 'Cupcake 🧁']) },
      { letter: 'D', name: 'dee', words: W(['Dog 🐶', 'Duck 🦆', 'Door 🚪', 'Dinosaur 🦕', 'Dolphin 🐬', 'Donut 🍩', 'Drum 🥁', 'Deer 🦌', 'Dragon 🐉', 'Diamond 💎', 'Dress 👗', 'Dice 🎲', 'Doctor 🧑‍⚕️', 'Daisy 🌼', 'Dumpling 🥟', 'Dove 🕊️', 'Daddy 👨', 'Doll 🪆', 'Dish 🍽️', 'Dart 🎯']) },
      { letter: 'E', name: 'ee', words: W(['Egg 🥚', 'Elephant 🐘', 'Eye 👁️', 'Ear 👂', 'Eagle 🦅', 'Earth 🌍', 'Envelope ✉️', 'Elf 🧝', 'Eggplant 🍆', 'Engine 🚂', 'Elevator 🛗', 'Eight 8️⃣', 'Ewe 🐑', 'Eyeglasses 👓', 'Earthworm 🪱', 'Evergreen 🌲', 'Emoji 😀', 'Exercise 🤸', 'Eat 🍽️', 'Eclipse 🌘']) },
      { letter: 'F', name: 'eff', words: W(['Fish 🐟', 'Frog 🐸', 'Flower 🌸', 'Fire 🔥', 'Fox 🦊', 'Fork 🍴', 'Flag 🚩', 'Foot 🦶', 'Feather 🪶', 'Fries 🍟', 'Fairy 🧚', 'Fire truck 🚒', 'Flamingo 🦩', 'Football 🏈', 'Fingers 🖐️', 'Fly 🪰', 'Fountain ⛲', 'Ferris wheel 🎡', 'Fireworks 🎆', 'Face 🙂']) },
      { letter: 'G', name: 'gee', words: W(['Grapes 🍇', 'Goat 🐐', 'Giraffe 🦒', 'Guitar 🎸', 'Gift 🎁', 'Ghost 👻', 'Gorilla 🦍', 'Grandma 👵', 'Grandpa 👴', 'Glove 🧤', 'Globe 🌎', 'Goldfish 🐠', 'Garlic 🧄', 'Game 🎮', 'Grass 🌱', 'Girl 👧', 'Golf ⛳', 'Green apple 🍏', 'Guard 💂', 'Genie 🧞']) },
      { letter: 'H', name: 'aitch', words: W(['House 🏠', 'Horse 🐴', 'Hat 🎩', 'Heart ❤️', 'Hand ✋', 'Hippo 🦛', 'Honey 🍯', 'Helicopter 🚁', 'Hammer 🔨', 'Hedgehog 🦔', 'Hot dog 🌭', 'Hamster 🐹', 'Hospital 🏥', 'Hug 🫂', 'Hair 💇', 'Hut 🛖', 'Hook 🪝', 'Hockey 🏒', 'Hen 🐓', 'Hotel 🏨']) },
      { letter: 'I', name: 'eye', words: W(['Ice cream 🍦', 'Ice 🧊', 'Ice skates ⛸️', 'Island 🏝️', 'Iguana 🦎', 'Insect 🐛', 'Ivy 🌿', 'Idea 💡', 'Ink 🖋️', 'Invitation 💌', 'Pizza 🍕', 'Milk 🥛', 'Six 6️⃣', 'Spider 🕷️', 'Shrimp 🦐', 'Tiger 🐯', 'Kiwi 🥝', 'Lips 👄', 'Ring 💍', 'Piano 🎹']) },
      { letter: 'J', name: 'jay', words: W(['Juice 🧃', 'Jeans 👖', 'Jacket 🧥', 'Jaguar 🐆', 'Jet 🛩️', 'Jeep 🚙', 'Joker 🃏', 'Juggler 🤹', 'Jewel 💎', "Jack-o'-lantern 🎃", 'Jigsaw puzzle 🧩', 'Joystick 🕹️', 'Judge 🧑‍⚖️', 'Jungle 🌴', 'Jelly 🍮', 'Jogging 🏃', 'Banjo 🪕', 'Ninja 🥷', 'Jazz 🎷', 'Jalapeño 🌶️']) },
      { letter: 'K', name: 'kay', words: W(['Kite 🪁', 'Koala 🐨', 'Kangaroo 🦘', 'Key 🔑', 'King 🤴', 'Kitten 🐈', 'Kiwi 🥝', 'Kiss 😘', 'Kayak 🛶', 'Karate 🥋', 'Kimono 👘', 'Kid 🧒', 'Rocket 🚀', 'Monkey 🐒', 'Snake 🐍', 'Truck 🚚', 'Sock 🧦', 'Skunk 🦨', 'Bucket 🪣', 'Duck 🦆']) },
      { letter: 'L', name: 'el', words: W(['Lion 🦁', 'Lemon 🍋', 'Leaf 🍃', 'Ladybug 🐞', 'Lollipop 🍭', 'Llama 🦙', 'Leg 🦵', 'Lizard 🦎', 'Lobster 🦞', 'Lock 🔒', 'Laptop 💻', 'Lettuce 🥬', 'Lightning ⚡', 'Ladder 🪜', 'Log 🪵', 'Lunch 🍱', 'Lake 🏞️', 'Lantern 🏮', 'Lipstick 💄', 'Luggage 🧳']) },
      { letter: 'M', name: 'em', words: W(['Moon 🌙', 'Monkey 🐒', 'Mouse 🐭', 'Milk 🥛', 'Mango 🥭', 'Mushroom 🍄', 'Map 🗺️', 'Mitten 🧤', 'Magnet 🧲', 'Mermaid 🧜‍♀️', 'Motorcycle 🏍️', 'Mailbox 📫', 'Melon 🍈', 'Meat 🍖', 'Mommy 👩', 'Mountain ⛰️', 'Medal 🏅', 'Microphone 🎤', 'Money 💰', 'Mosquito 🦟']) },
      { letter: 'N', name: 'en', words: W(['Nose 👃', 'Nut 🥜', 'Noodles 🍜', 'Net 🥅', 'Necklace 📿', 'Newspaper 📰', 'Night 🌃', 'Nine 9️⃣', 'Needle 🪡', 'Notebook 📓', 'Nail 💅', 'Ninja 🥷', 'Banana 🍌', 'Rainbow 🌈', 'Penguin 🐧', 'Snail 🐌', 'Snowman ⛄', 'Unicorn 🦄', 'Pancake 🥞', 'Lion 🦁']) },
      { letter: 'O', name: 'oh', words: W(['Orange 🍊', 'Owl 🦉', 'Octopus 🐙', 'Onion 🧅', 'Olive 🫒', 'Otter 🦦', 'Ox 🐂', 'Ocean 🌊', 'Orangutan 🦧', 'Oyster 🦪', 'One 1️⃣', 'Omelet 🍳', 'Robot 🤖', 'Rose 🌹', 'Bow 🎀', 'Snowflake ❄️', 'Tomato 🍅', 'Potato 🥔', 'Toothbrush 🪥', 'Pot 🍲']) },
      { letter: 'P', name: 'pee', words: W(['Pig 🐷', 'Penguin 🐧', 'Panda 🐼', 'Pizza 🍕', 'Pear 🍐', 'Peach 🍑', 'Pineapple 🍍', 'Popcorn 🍿', 'Pumpkin 🎃', 'Parrot 🦜', 'Pencil ✏️', 'Potato 🥔', 'Police car 🚓', 'Piano 🎹', 'Pretzel 🥨', 'Pancake 🥞', 'Purse 👛', 'Phone 📱', 'Peacock 🦚', 'Pepper 🫑']) },
      { letter: 'Q', name: 'cue', words: W(['Queen 👸', 'Question ❓', 'Quiet 🤫', 'Quarter 🪙', 'Quack 🦆', 'Squirrel 🐿️', 'Mosquito 🦟', 'Square 🟥', 'Squid 🦑', 'Racquet 🏸', 'Bouquet 💐', 'Aquarium 🐠', 'Liquid 💧', 'Mosque 🕌', 'Queen bee 🐝', 'Quill 🪶', 'Quarter moon 🌓', 'Squirt gun 🔫', 'Quilt 🛏️', 'Quick 🏃']) },
      { letter: 'R', name: 'ar', words: W(['Rabbit 🐰', 'Rainbow 🌈', 'Rocket 🚀', 'Robot 🤖', 'Rose 🌹', 'Ring 💍', 'Rain 🌧️', 'Rooster 🐓', 'Raccoon 🦝', 'Rhino 🦏', 'Radio 📻', 'Rice 🍚', 'Rat 🐀', 'Race car 🏎️', 'Ruler 📏', 'Roller skate 🛼', 'Rock 🪨', 'Ram 🐏', 'Recycle ♻️', 'Ribbon 🎀']) },
      { letter: 'S', name: 'ess', words: W(['Sun ☀️', 'Star ⭐', 'Snake 🐍', 'Snail 🐌', 'Sock 🧦', 'Spider 🕷️', 'Strawberry 🍓', 'Shoe 👟', 'Sheep 🐑', 'Shark 🦈', 'Ship 🚢', 'Snowman ⛄', 'Sandwich 🥪', 'Seal 🦭', 'Swan 🦢', 'Spoon 🥄', 'Scissors ✂️', 'Salad 🥗', 'Skateboard 🛹', 'Shell 🐚']) },
      { letter: 'T', name: 'tee', words: W(['Tree 🌳', 'Tiger 🐯', 'Turtle 🐢', 'Train 🚆', 'Truck 🚚', 'Tomato 🍅', 'Taco 🌮', 'Teddy bear 🧸', 'Tooth 🦷', 'Tent ⛺', 'Tractor 🚜', 'Trumpet 🎺', 'Toilet 🚽', 'Taxi 🚕', 'Turkey 🦃', 'T-rex 🦖', 'Telephone ☎️', 'Teapot 🫖', 'Tulip 🌷', 'Tennis 🎾']) },
      { letter: 'U', name: 'you', words: W(['Umbrella ☂️', 'Unicorn 🦄', 'UFO 🛸', 'Up ⬆️', 'Underwear 🩲', 'Upside down 🙃', 'Bus 🚌', 'Cup ☕', 'Sun ☀️', 'Drum 🥁', 'Pumpkin 🎃', 'Mushroom 🍄', 'Butterfly 🦋', 'Cupcake 🧁', 'Mouse 🐭', 'Tulip 🌷', 'Bunny 🐇', 'Duck 🦆', 'Turtle 🐢', 'Juice 🧃']) },
      { letter: 'V', name: 'vee', words: W(['Van 🚐', 'Violin 🎻', 'Volcano 🌋', 'Vegetables 🥦', 'Vase 🏺', 'Vest 🦺', 'Valentine 💝', 'Vampire 🧛', 'Volleyball 🏐', 'Video camera 📹', 'Five 5️⃣', 'Seven 7️⃣', 'Love ❤️', 'Television 📺', 'Wave 👋', 'Clover 🍀', 'Beaver 🦫', 'Silver 🥈', 'Glove 🧤', 'Dove 🕊️']) },
      { letter: 'W', name: 'double you', words: W(['Whale 🐳', 'Watermelon 🍉', 'Wolf 🐺', 'Worm 🪱', 'Window 🪟', 'Watch ⌚', 'Witch 🧙', 'Waffle 🧇', 'Wave 🌊', 'Wind 🌬️', 'Water 💧', 'Web 🕸️', 'Wheat 🌾', 'Wedding 💒', 'Walk 🚶', 'Wink 😉', 'Cow 🐄', 'Owl 🦉', 'Flower 🌸', 'Kiwi 🥝']) },
      { letter: 'X', name: 'ex', words: W(['Box 📦', 'Fox 🦊', 'Six 6️⃣', 'Ox 🐂', 'Taxi 🚕', 'Mailbox 📫', 'T-rex 🦖', 'Saxophone 🎷', 'Axe 🪓', 'Toolbox 🧰', 'Juice box 🧃', 'Boxing glove 🥊', 'Extinguisher 🧯', 'Exercise 🤸', 'Tuxedo 🤵', 'Experiment 🧪', 'Excited 🤩', 'Xylophone 🎶', 'Exit 🚪', 'Relax 😌']) },
      { letter: 'Y', name: 'why', words: W(['Yo-yo 🪀', 'Yarn 🧶', 'Yacht 🛥️', 'Yellow 💛', 'Yawn 🥱', 'Yes 👍', 'Yolk 🍳', 'Yam 🍠', 'Yummy 😋', 'Yoga 🧘', 'Key 🔑', 'Monkey 🐒', 'Turkey 🦃', 'Bicycle 🚲', 'Eye 👁️', 'Candy 🍬', 'Puppy 🐶', 'Pony 🐴', 'Happy 😀', 'Sky 🌤️']) },
      { letter: 'Z', name: 'zee', words: W(['Zebra 🦓', 'Zero 0️⃣', 'Zipper 🤐', 'Zucchini 🥒', 'Zoo 🦒', 'Zigzag 〰️', 'Zoom 🔍', 'Zap ⚡', 'Pizza 🍕', 'Puzzle 🧩', 'Lizard 🦎', 'Pretzel 🥨', 'Sneeze 🤧', 'Prize 🏆', 'Crazy 🤪', 'Buzz 🐝', 'Fizzy 🥤', 'Freezer 🧊', 'Bronze 🥉', 'Snooze 💤']) },
    ],
  },
  es: {
    code: 'es',
    label: 'Español',
    flag: 'img/flag-es.svg',
    voiceLangs: ['es-MX', 'es-419', 'es-US', 'es-CO', 'es-AR', 'es-ES', 'es'],
    ui: {
      start: 'Letras',
      tryIt: '¡Te toca!',
      listening: 'Escuchando…',
      isFor: (name, word) => `${name} de ${word}.`,
      praise: ['¡Muy bien!', '¡Excelente!', '¡Lo hiciste!', '¡Bravo!', '¡Qué bien hablas!', '¡Súper!'],
      again: 'Escuchar otra vez',
      parent: 'Para papás',
    },
    letters: [
      { letter: 'A', name: 'a', words: W(['Avión ✈️', 'Abeja 🐝', 'Árbol 🌳', 'Agua 💧', 'Araña 🕷️', 'Ardilla 🐿️', 'Anillo 💍', 'Arcoíris 🌈', 'Aguacate 🥑', 'Ajo 🧄', 'Abuela 👵', 'Abuelo 👴', 'Auto 🚗', 'Ancla ⚓', 'Ángel 👼', 'Astronauta 🧑‍🚀', 'Ambulancia 🚑', 'Arroz 🍚', 'Águila 🦅', 'Ajedrez ♟️']) },
      { letter: 'B', name: 'be grande', words: W(['Bebé 👶', 'Barco ⛵', 'Ballena 🐳', 'Búho 🦉', 'Bota 👢', 'Bicicleta 🚲', 'Balón ⚽', 'Bandera 🚩', 'Biberón 🍼', 'Brócoli 🥦', 'Bruja 🧙', 'Bombero 🧑‍🚒', 'Bellota 🌰', 'Bolsa 👜', 'Boca 👄', 'Brazo 💪', 'Búfalo 🐃', 'Baño 🛁', 'Beso 😘', 'Burrito 🌯']) },
      { letter: 'C', name: 'ce', words: W(['Casa 🏠', 'Caballo 🐴', 'Carro 🚗', 'Cama 🛏️', 'Conejo 🐰', 'Cerdo 🐷', 'Cocodrilo 🐊', 'Camello 🐫', 'Cangrejo 🦀', 'Corona 👑', 'Cohete 🚀', 'Caracol 🐌', 'Cebolla 🧅', 'Cereza 🍒', 'Chocolate 🍫', 'Cuchara 🥄', 'Camión 🚚', 'Calcetín 🧦', 'Castillo 🏰', 'Coco 🥥']) },
      { letter: 'D', name: 'de', words: W(['Dado 🎲', 'Dedo ☝️', 'Delfín 🐬', 'Diente 🦷', 'Dinosaurio 🦕', 'Dona 🍩', 'Dragón 🐉', 'Diamante 💎', 'Doctor 🧑‍⚕️', 'Dulce 🍬', 'Durazno 🍑', 'Dos 2️⃣', 'Diez 🔟', 'Dormir 😴', 'Dibujo 🎨', 'Ducha 🚿', 'Despertador ⏰', 'Disfraz 🎭', 'Dinero 💰', 'Dálmata 🐕']) },
      { letter: 'E', name: 'e', words: W(['Elefante 🐘', 'Estrella ⭐', 'Escoba 🧹', 'Elote 🌽', 'Erizo 🦔', 'Escuela 🏫', 'Espejo 🪞', 'Enfermera 👩‍⚕️', 'Esquí ⛷️', 'Escalera 🪜', 'Ensalada 🥗', 'Edificio 🏢', 'Empanada 🥟', 'Escorpión 🦂', 'Emoji 😀', 'Elevador 🛗', 'Enchilada 🌯', 'Estetoscopio 🩺', 'Enojado 😠', 'Escudo 🛡️']) },
      { letter: 'F', name: 'efe', words: W(['Flor 🌸', 'Foca 🦭', 'Fresa 🍓', 'Fuego 🔥', 'Flamenco 🦩', 'Fantasma 👻', 'Falda 👗', 'Foco 💡', 'Futbol ⚽', 'Fideos 🍜', 'Fruta 🍎', 'Flecha 🏹', 'Fábrica 🏭', 'Familia 👪', 'Feliz 😊', 'Fiesta 🎉', 'Frío 🥶', 'Flan 🍮', 'Foto 📷', 'Fuente ⛲']) },
      { letter: 'G', name: 'ge', words: W(['Gato 🐱', 'Gallina 🐔', 'Gallo 🐓', 'Globo 🎈', 'Guitarra 🎸', 'Gorila 🦍', 'Girasol 🌻', 'Galleta 🍪', 'Gusano 🐛', 'Gorra 🧢', 'Gafas 👓', 'Grillo 🦗', 'Gota 💧', 'Guante 🧤', 'Gelatina 🍮', 'Grúa 🏗️', 'Golf ⛳', 'Gol 🥅', 'Guacamole 🥑', 'Gemelos 👯']) },
      { letter: 'H', name: 'hache', words: W(['Helado 🍦', 'Hormiga 🐜', 'Hoja 🍃', 'Huevo 🥚', 'Hipopótamo 🦛', 'Hamburguesa 🍔', 'Hada 🧚', 'Hacha 🪓', 'Helicóptero 🚁', 'Hongo 🍄', 'Hielo 🧊', 'Hueso 🦴', 'Hospital 🏥', 'Hermano 👦', 'Hermana 👧', 'Hámster 🐹', 'Hot dog 🌭', 'Hilo 🧵', 'Humo 💨', 'Huella 🐾']) },
      { letter: 'I', name: 'i', words: W(['Isla 🏝️', 'Iglesia ⛪', 'Iguana 🦎', 'Imán 🧲', 'Insecto 🐛', 'Invierno ☃️', 'Idea 💡', 'Inodoro 🚽', 'Instrumento 🎺', 'Invitación 💌', 'Pingüino 🐧', 'Pizza 🍕', 'Lápiz ✏️', 'Tijeras ✂️', 'Piano 🎹', 'Niño 🧒', 'Pie 🦶', 'Sirena 🧜‍♀️', 'Mariposa 🦋', 'Tiburón 🦈']) },
      { letter: 'J', name: 'jota', words: W(['Jirafa 🦒', 'Jugo 🧃', 'Jaguar 🐆', 'Jabón 🧼', 'Jardín 🌷', 'Jamón 🍖', 'Juguete 🧸', 'Jinete 🏇', 'Joya 💎', 'Jitomate 🍅', 'Jalapeño 🌶️', 'Jabalí 🐗', 'Juego 🎮', 'Jarrón 🏺', 'Ojo 👁️', 'Oreja 👂', 'Abeja 🐝', 'Naranja 🍊', 'Bruja 🧙', 'Hoja 🍃']) },
      { letter: 'K', name: 'ka', words: W(['Koala 🐨', 'Kiwi 🥝', 'Kimono 👘', 'Kayak 🛶', 'Karate 🥋', 'Kilo ⚖️', 'Ketchup 🥫', 'Kínder 🏫', 'Karaoke 🎤', 'Hockey 🏒', 'Bikini 👙', 'Kebab 🥙', 'Kart 🏎️', 'Kraken 🐙', 'Koi 🎏', 'Kung fu 🥋', 'Yak 🐂', 'Wok 🥘', 'Póker 🃏', 'Tokio 🗼']) },
      { letter: 'L', name: 'ele', words: W(['Luna 🌙', 'León 🦁', 'Limón 🍋', 'Lápiz ✏️', 'Lobo 🐺', 'Leche 🥛', 'Libro 📖', 'Lagarto 🦎', 'Langosta 🦞', 'Lechuga 🥬', 'Llave 🔑', 'Lluvia 🌧️', 'Loro 🦜', 'Lengua 👅', 'Lazo 🎀', 'Leña 🪵', 'Lancha 🚤', 'Ladrillo 🧱', 'Llama 🦙', 'Lombriz 🪱']) },
      { letter: 'M', name: 'eme', words: W(['Manzana 🍎', 'Mamá 👩', 'Mano ✋', 'Mono 🐒', 'Mariposa 🦋', 'Miel 🍯', 'Mango 🥭', 'Maíz 🌽', 'Melón 🍈', 'Moto 🏍️', 'Montaña ⛰️', 'Mapa 🗺️', 'Mochila 🎒', 'Murciélago 🦇', 'Mariquita 🐞', 'Mosca 🪰', 'Música 🎵', 'Martillo 🔨', 'Moneda 🪙', 'Maleta 🧳']) },
      { letter: 'N', name: 'ene', words: W(['Nube ☁️', 'Naranja 🍊', 'Nariz 👃', 'Niño 🧒', 'Niña 👧', 'Nieve ❄️', 'Noche 🌃', 'Nueve 9️⃣', 'Nuez 🌰', 'Nopal 🌵', 'Nave espacial 🛸', 'Nadar 🏊', 'Nutria 🦦', 'Novia 👰', 'Negro ⚫', 'Nudo 🪢', 'Número 🔢', 'Ventana 🪟', 'Pan 🍞', 'Panda 🐼']) },
      { letter: 'Ñ', name: 'eñe', words: W(['Piña 🍍', 'Ñu 🐃', 'Niño 🧒', 'Niña 👧', 'Muñeca 🪆', 'Araña 🕷️', 'Uña 💅', 'Montaña ⛰️', 'Baño 🛁', 'Sueño 😴', 'Leña 🪵', 'Cumpleaños 🎂', 'Castaña 🌰', 'Otoño 🍂', 'Moño 🎀', 'Puño 👊', 'Piñata 🪅', 'Mañana 🌅', 'Muñeco de nieve ⛄', 'Señal 🚸']) },
      { letter: 'O', name: 'o', words: W(['Oso 🐻', 'Oveja 🐑', 'Ojo 👁️', 'Oreja 👂', 'Ola 🌊', 'Olla 🍲', 'Ocho 8️⃣', 'Oruga 🐛', 'Orca 🐋', 'Ostra 🦪', 'Oro 🥇', 'Oficina 🏢', 'Otoño 🍂', 'Oso panda 🐼', 'Oso polar 🐻‍❄️', 'Ovni 🛸', 'Perro 🐶', 'Pollo 🐥', 'Robot 🤖', 'Sol ☀️']) },
      { letter: 'P', name: 'pe', words: W(['Pato 🦆', 'Perro 🐶', 'Pez 🐟', 'Pájaro 🐦', 'Pelota 🏐', 'Pan 🍞', 'Papa 🥔', 'Pastel 🎂', 'Payaso 🤡', 'Pera 🍐', 'Pingüino 🐧', 'Pizza 🍕', 'Plátano 🍌', 'Pollo 🐥', 'Paleta 🍭', 'Palomitas 🍿', 'Paraguas ☂️', 'Pie 🦶', 'Pulpo 🐙', 'Panda 🐼']) },
      { letter: 'Q', name: 'cu', words: W(['Queso 🧀', 'Quesadilla 🫓', 'Quetzal 🦜', 'Quitasol ⛱️', 'Mantequilla 🧈', 'Paquete 📦', 'Raqueta 🎾', 'Esquí ⛷️', 'Mosquito 🦟', 'Chaqueta 🧥', 'Taquito 🌮', 'Parque 🏞️', 'Mariquita 🐞', 'Bosque 🌲', 'Barquito ⛵', 'Arquero 🏹', 'Tranquilo 😌', 'Orquesta 🎻', 'Buque 🚢', 'Coquito 🥥']) },
      { letter: 'R', name: 'erre', words: W(['Ratón 🐭', 'Rana 🐸', 'Reloj ⌚', 'Rosa 🌹', 'Regalo 🎁', 'Robot 🤖', 'Rinoceronte 🦏', 'Rey 🤴', 'Reina 👸', 'Río 🏞️', 'Rayo ⚡', 'Radio 📻', 'Ropa 👕', 'Rata 🐀', 'Reno 🦌', 'Rompecabezas 🧩', 'Roca 🪨', 'Raqueta 🎾', 'Rojo 🔴', 'Rosca 🥯']) },
      { letter: 'S', name: 'ese', words: W(['Sol ☀️', 'Sapo 🐸', 'Serpiente 🐍', 'Silla 🪑', 'Sandía 🍉', 'Sirena 🧜‍♀️', 'Sombrero 🤠', 'Sopa 🍲', 'Sandalia 🩴', 'Seis 6️⃣', 'Siete 7️⃣', 'Semáforo 🚦', 'Sándwich 🥪', 'Sal 🧂', 'Saxofón 🎷', 'Sobre ✉️', 'Sartén 🍳', 'Sushi 🍣', 'Sonrisa 😊', 'Serrucho 🪚']) },
      { letter: 'T', name: 'te', words: W(['Tortuga 🐢', 'Tigre 🐯', 'Taco 🌮', 'Tomate 🍅', 'Tren 🚆', 'Tambor 🥁', 'Taza ☕', 'Teléfono ☎️', 'Tijeras ✂️', 'Tiburón 🦈', 'Toro 🐂', 'Tenedor 🍴', 'Tienda ⛺', 'Trompeta 🎺', 'Tractor 🚜', 'Tamal 🫔', 'Tortilla 🫓', 'Tulipán 🌷', 'Tetera 🫖', 'Tres 3️⃣']) },
      { letter: 'U', name: 'u', words: W(['Uvas 🍇', 'Uno 1️⃣', 'Uña 💅', 'Unicornio 🦄', 'Universo 🌌', 'Luna 🌙', 'Nube ☁️', 'Pulpo 🐙', 'Fruta 🍎', 'Mundo 🌍', 'Tortuga 🐢', 'Gusano 🐛', 'Jugo 🧃', 'Música 🎵', 'Cuchara 🥄', 'Autobús 🚌', 'Abuela 👵', 'Bruja 🧙', 'Burrito 🌯', 'Pluma 🪶']) },
      { letter: 'V', name: 've chica', words: W(['Vaca 🐮', 'Ventana 🪟', 'Volcán 🌋', 'Violín 🎻', 'Vela 🕯️', 'Vaso 🥛', 'Verde 💚', 'Vestido 👗', 'Venado 🦌', 'Vampiro 🧛', 'Viento 🌬️', 'Víbora 🐍', 'Videojuego 🎮', 'Vagón 🚃', 'Verduras 🥦', 'Voleibol 🏐', 'Avión ✈️', 'Uvas 🍇', 'Llave 🔑', 'Huevo 🥚']) },
      { letter: 'W', name: 'doble u', words: W(['Kiwi 🥝', 'Waffle 🧇', 'Sándwich 🥪', 'Hawái 🏝️', 'Waterpolo 🤽', 'Wifi 📶', 'Wok 🥘', 'Windsurf 🏄', 'Bowling 🎳', 'Wasabi 🍣', 'Walabí 🦘', 'Web 🕸️', 'Walkie-talkie 📻', 'Show 🎪', 'Wow 🤩', 'Halloween 🎃', 'Brownie 🍫', 'Snowboard 🏂', 'Wéstern 🤠', 'Taekwondo 🥋']) },
      { letter: 'X', name: 'equis', words: W(['Taxi 🚕', 'Saxofón 🎷', 'Xilófono 🎶', 'Boxeo 🥊', 'Examen 📝', 'Éxito 🏆', 'Extintor 🧯', 'Texto 💬', 'Explorador 🧭', 'Extraterrestre 👽', 'Experimento 🧪', 'Excursión 🥾', 'Fax 📠', 'Excavadora 🚜', 'Expreso ☕', 'Exacto 🎯', 'Extra ➕', 'Exprimidor 🍋', 'Boxeador 🥊', 'Xochimilco 🛶']) },
      { letter: 'Y', name: 'i griega', words: W(['Yoyo 🪀', 'Yema 🍳', 'Yate 🛥️', 'Yegua 🐴', 'Yo 🙋', 'Yak 🐂', 'Yoga 🧘', 'Yogur 🥛', 'Yuca 🍠', 'Yerbabuena 🌿', 'Rey 🤴', 'Payaso 🤡', 'Playa 🏖️', 'Rayo ⚡', 'Buey 🐂', 'Joya 💎', 'Desayuno 🥞', 'Ayudar 🤝', 'Papaya 🍈', 'Hoyo 🕳️']) },
      { letter: 'Z', name: 'zeta', words: W(['Zapato 👟', 'Zorro 🦊', 'Zanahoria 🥕', 'Zancudo 🦟', 'Zoológico 🦁', 'Zarzamora 🫐', 'Zigzag 〰️', 'Zorrillo 🦨', 'Pizza 🍕', 'Lápiz ✏️', 'Nariz 👃', 'Arroz 🍚', 'Taza ☕', 'Pez 🐟', 'Corazón ❤️', 'Cereza 🍒', 'Calabaza 🎃', 'Maíz 🌽', 'Diez 🔟', 'Luz 💡']) },
    ],
  },
};

// Soft, friendly color per card (cycled).
export const CARD_COLORS = ['#FF8A80', '#FFD180', '#FFFF8D', '#CCFF90', '#A7FFEB', '#80D8FF', '#B388FF', '#F8BBD0'];
