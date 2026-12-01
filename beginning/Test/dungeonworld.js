// The final project for the beginning of Te4
// hopefully I know things here...

class RoomNode {
  constructor(id, name, dangerLevel) {
    this.id = id;
    this.name = name;
    this.dangerLevel = Math.floor(dangerLevel); //whole number between -500 and 500

    //pointers
    this.next = null;
    this.prev = null;

    //pointer for 2d/tree
    this.left = null;
    this.right = null;
    this.shortcut = null; //direct connection to another room
  }
}

class DungeonWorld {
  constructor(worldName) {
    this.worldName = worldName;
    this.head = null;
    this.tail = null;
    this.treeRoot = null;
  }

  //function for room names
  generateRoomName() {
    const adj = ["Bloody", "Dark", "Silent", "Cursed", "Forgotten"];
    const noun = ["Hallway", "Niche", "Crypt", "Chamber", "Abyss"];
    const suffix = ["Hopelessness", "Despair", "Shadows", "Doom", "Echoes"];
    const r = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return `A ${r(adj)} ${r(noun)} of ${r(suffix)}`;
  }

  addRoomLast(dangerLevel) {
    let room = new RoomNode(counter++, this.generateRoomName(), dangerLevel);

    if (this.head) {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = room;
      this.tail = current.next;
      room.prev = current;
    } else {
      this.head = room;
      this.tail = room;
    }
  }

  generateCorridor(numRooms) {
    counter = 0;
    this.head = null;
    this.tail = null;
    this.treeRoot = null;

    for (let i = 0; i < numRooms; i++) {
      this.addRoomLast(this.getRandomInt(-500, 501));
    }
  }

  deleteHead() {
    let current = this.head;
    current = current.next;
    current.prev = null;
  }

  deleteTail() {
    let current = this.head;
    while (current.next) current = current.next;
    this.tail = this.tail.prev;
    this.tail.next = null;
  }

  printCorridor(reverse = false) {
    let current = this.head;
    let currentReversed = this.tail;
    if (!reverse) {
      console.log(
        `Room: ${current.id} named: ${current.name} with danger: ${current.dangerLevel}`,
      );
      while (current.next != this.head) {
        current = current.next;
        console.log(
          `Room: ${current.id} named: ${current.name} with danger: ${current.dangerLevel}`,
        );
      }
    } else {
      console.log(
        `Room: ${currentReversed.id} named: ${currentReversed.name} with danger: ${currentReversed.dangerLevel}`,
      );
      while (currentReversed.prev != this.tail) {
        currentReversed = currentReversed.prev;
        console.log(
          `Room: ${currentReversed.id} named: ${currentReversed.name} with danger: ${currentReversed.dangerLevel}`,
        );
      }
    }
  }

  sortRoomsByDanger() {
    let current = this.head;
    let currentLast = this.head;
    let sorted = null;
    while (current) {
      let next = current.next;
      if (!sorted || current.dangerLevel < sorted.dangerLevel) {
        current.next = sorted;
        sorted = current;
        console.log("checking if");
      } else {
        let temp = sorted;
        while (temp.next && current.dangerLevel > temp.next.dangerLevel) {
          temp = temp.next;
        }
        current.next = temp.next;
        temp.next = current;
        console.log("checking else");
      }
      current = next;
    }
    this.head = sorted;
    this.head.prev = null;
    while (currentLast.next) currentLast = currentLast.next;
    this.tail = currentLast;
    currentLast = this.head;
    while (currentLast.next.next) currentLast = currentLast.next;
    this.tail.prev = currentLast;
  }

  createCircularTrap() {
    this.head.prev = this.tail;
    this.tail.next = this.head;
  }

  //this is hell on earth
  buildCatacombTree() {
    this.treeRoot = this.head;
    let currTree = this.treeRoot;
    let current = this.head;
    let sortNode = current.next;

    while (true) {
      currTree = this.treeRoot;

      while (true) {
        if (sortNode.dangerLevel < currTree.dangerLevel) {
          if (currTree.left !== null) {
            currTree = currTree.left;
          } else {
            currTree.left = sortNode;
            break;
          }
        } else {
          if (currTree.right !== null) {
            currTree = currTree.right;
          } else {
            currTree.right = sortNode;
            break;
          }
        }
      }

      sortNode = sortNode.next;
      if (sortNode === null) {
        break;
      }
    }
  }

  getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
  }
}

let counter = 0;
let dungeon = new DungeonWorld("Hades");

dungeon.addRoomLast(10);
dungeon.addRoomLast(5);
dungeon.addRoomLast(20);

dungeon.generateCorridor(5);

// dungeon.deleteHead();
// dungeon.deleteTail();

// console.log('unsorted')
// console.log(dungeon)
// dungeon.printCorridor(false)

console.log("===========================");

// dungeon.sortRoomsByDanger()

// dungeon.createCircularTrap()
dungeon.buildCatacombTree();

console.log(dungeon.head);
console.log(dungeon.currTree);

// console.log('sorted')
console.log(dungeon);
// dungeon.printCorridor(false)
