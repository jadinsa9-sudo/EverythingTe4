import { Node, List } from './LinkedList.js';
import { Node as DoubleNode, List as DoubleList } from './DoubleLinkedList.js';


let a = new Node(10);
let b = new Node(20);
let c = new Node(30);

let aDouble = new DoubleNode(10);
let bDouble = new DoubleNode(20);
let cDouble = new DoubleNode(30);
let dDouble = new DoubleNode(40);

let list = new List();
let doubleList = new DoubleList();

doubleList.addFirst(bDouble);
doubleList.addFirst(aDouble);
doubleList.addFirst(cDouble);
doubleList.addLast(dDouble);
// doubleList.sort();
doubleList.deleteFirst()

console.log('====================================================')
console.log(list);

list.addFirst(a);
list.addLast(c);
list.addFirst(b);
// list.deleteLast();


console.log('================Ignore Errors Above=================')
console.log(a);
console.log('================New Section=========================');
console.log(list);

list.showAll();
console.log('================New Section=========================');
console.log(list.length());
console.log('================New Section=========================');
list.sort();
list.showAll();
console.log(list)

console.log('================New Link System=====================');
doubleList.showAll();
console.log(doubleList);
