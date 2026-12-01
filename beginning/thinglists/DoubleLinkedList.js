// We need two classes to handle simplelinked lists
// The first is the list itself. It is just a placeholder

// The second is the class for handling the nodes in the list

export { Node, List }

class Node {
  constructor(data) {
    this.next = null;
    this.prev = null;
    this.data = data;
  }
}

class List {
  constructor() {
    this.next = null;
  }
  addFirst(node) {
    node.prev = null;
    this.next ? this.next.prev = node : null;
    this.next ? node.next = this.next : node
    this.next = node;
  }
  // Currently works; however does not show in console if more than 3 nodes are added
  // new problem with double linked list: causes infinite loop (do not use unless you know what you are doing)
  addLast(node) {
    if (this.next) {
      let current = this.next;
      while (current.next) current = current.next;
      current.next = node;
      node.prev = current;
    } else {
      this.next = node;
      node.prev = null;
    }
  }
  deleteFirst() {
    if (this.next) {
      this.next = this.next.next;
      this.next.prev = null;
    } else {
      this.next = null;
      this.prev = null;
    }
  }
  // Deletes the last node from the list
  deleteLast() {
    if (this.next) {
      let current = this.next;
      while (current.next.next) current = current.next;
      current.next = null;
    }
  }
  showAll() {
    let current = this.next;
    while (current.next) {
      console.log('=======CURRENT=========')
      console.log(current);
      console.log('=========NEXT==========')
      console.log(current.next);
      current = current.next;
    }
  }
  length() {
    let count = 0;
    let current = this.next;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }
  sort() {
    let current = this.next;
    let sorted = null;
    while (current) {
      let next = current.next;
      if (!sorted || current.data < sorted.data) {
        current.next = sorted;
        sorted = current;
      } else {
        let temp = sorted;
        while (temp.next && current.data > temp.next.data) {
          temp = temp.next;
        }
        current.next = temp.next;
        temp.next = current;
      }
      current = next;
    }
    this.next = sorted;
  }
}
