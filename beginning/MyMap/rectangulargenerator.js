import { generateName } from "./generator.js";

class Room {
  constructor() {
    this.name = generateName();
    this.id = counter++;
    this.exits = [];
    this.description = '';
  }
}

class World {
  constructor(name, type, width, height) {
    this.name = name;
    this.type = type;
    this.width = width;
    this.height = height;
    this.rooms = [];
    console.log("You called me with ", arguments.length);
    if (arguments.length === 4) {
      this.createRectangular();
    } else {
      this.generateRooms();
    }
  }
  createRectangular() {
    const { width, height } = this;
    for (let y = 0; y < height; y++) {
      this.rooms[y] = [];
      for (let x = 0; x < width; x++) {
        const room = new Room();
        this.rooms[y][x] = room;

        if (y > 0) {
          const north = this.rooms[y - 1][x];
          room.exits.push({ direction: 'north', room: north });
          north.exits.push({ direction: 'south', room });
        }
        if (x > 0) {
          const west = this.rooms[y][x - 1];
          room.exits.push({ direction: 'west', room: west });
          west.exits.push({ direction: 'east', room });
        }
      }
    }
  }
  generateRooms() {
    const row = [];
    for (let i = 0; i < this.width; i++) {
      row[i] = new Room();
    }
    for (let i = 0; i < this.width; i++) {
      if (i > 0) {
        row[i].exits.push({ direction: 'west', room: row[i - 1] });
      }
      if (i < this.width - 1) {
        row[i].exits.push({ direction: 'east', room: row[i + 1] });
      }
    }
    this.rooms[0] = row;
  }
  generateTreeWorld(depth) {


    for (let i = 1; i < depth; i++) {

    }
  }
  findPathBFS(start, end) {
    const queue = [start];
    const cameFrom = new Map();
    // console.log('queue: ', queue);

    while (queue.length > 0) {
      const room = queue.shift();
      if (room === end) {
        return this.reconstructPath(cameFrom, start, end);
      }

      for (const exit of room.exits) {
        if (!exit.room.visited) {
          exit.room.visited = true;
          cameFrom.set(exit.room, { from: room, direction: exit.direction });
          queue.push(exit.room);
          // console.log(room.id);
          // console.log('queue lengthened: ', queue);
        }
      }
    }
    return false;
  }
  reconstructPath(cameFrom, start, end) {
    const path = [end];
    let current = end;
    while (current !== start) {
      const { from, direction } = cameFrom.get(current);
      path.unshift(from);
      current = from;
    }
    return path;
  }
}
let counter = 0;

// const world = new World('My World', 'rectangular', 100, 100);
// console.log(world.rooms);

// for (const row of world.rooms) {
//   for (const room of row) {
//     const exits = room.exits
//       .map((e) => `${e.direction} -> #${e.room.id}`)
//       .join(', ');
//     console.log(`Room #${room.id} (${room.name}): ${exits}`);
//   }
// }
// console.log('====================================');
// const start = world.rooms[0][0];
// const end = world.rooms[99][99];
// const path = world.findPathBFS(start, end);
// console.log(path.map((room) => `#${room.id}`).join(' -> '));

export { Room, World };
