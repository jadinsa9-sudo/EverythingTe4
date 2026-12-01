let subj = [];
let adj = [];

subj.push(
  "A corridor",
  "A chamber",
  "A crypt",
  "A cavern",
  "A dungeon",
  "A tower",
  "A hall",
  "A tomb",
  "A vault",
  "A pit",
  "A staircase",
  "A bridge",
  "A sanctum",
  "A labyrinth",
  "A catacomb",
  "A throne room",
  "A gateway",
  "A tunnel",
  "A shrine",
  "An armory",
  "An altar"
);
adj.push(
  "of Doom",
  "of Despair",
  "of Shadows",
  "of Eternal Night",
  "of the Damned",
  "of Whispers",
  "of Lost Souls",
  "of Agony",
  "of Madness",
  "of Ruin",
  "of the Forgotten King",
  "of Bones",
  "of Endless Screams",
  "of Decay",
  "of Blood",
  "of Sorrow",
  "of the Undying",
  "of Ash",
  "of Nightmares",
  "of Broken Oaths",
  "of the Abyss"
);

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function generateName() {
  let result = "";
  result += subj[getRandomInt(subj.length)];
  result += " ";
  result += adj[getRandomInt(adj.length)];
  return result;
}

export { generateName };

console.log(generateName());

class Room {
  constructor() {
    this.name = generateName();
    this.id = counter++;
    this.exits = [];
    this.description = '';
  }
}

class World {
  constructor(name, rooms) {
    this.name = name;
    this.nrOfRooms = rooms;
    this.rooms = [];
    this.generateRooms();
  }

  generateRooms() {
    for (let i = 0; i < this.nrOfRooms; i++) {
      this.rooms[i] = new Room();
      if (i === 0) {
        this.rooms[i].exits = [i + 1];
      } else if (i === this.nrOfRooms - 1) {
        this.rooms[i].exits = [i - 1];
      } else {
        this.rooms[i].exits = [i - 1, i + 1];
      }
    }
  }
}

let counter = 0;

let world = new World("Tetra Pack", 10);

console.log(world.rooms[9].exits);
