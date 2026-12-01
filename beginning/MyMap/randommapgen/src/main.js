import './style.css'
import { World } from '../../rectangulargenerator.js'

const app = document.querySelector('#app')

app.innerHTML = `
<header class="toolbar">
  <h1>Random Map Generator</h1>
  <form id="controls">
    <label>Width <input id="width" type="number" min="1" max="999" value="100" /></label>
    <label>Height <input id="height" type="number" min="1" max="999" value="100" /></label>
    <button type="submit">Generate world</button>
  </form>
  <p id="status" class="status"></p>
</header>
<main>
  <div id="map" class="map"></div>
</main>
`

const form = document.querySelector('#controls')
const widthInput = document.querySelector('#width')
const heightInput = document.querySelector('#height')
const mapEl = document.querySelector('#map')
const statusEl = document.querySelector('#status')

let world = null
let start = null
let end = null
const cardByRoom = new Map()

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number.parseInt(value, 10) || min))
}

function createCard(room) {
  const card = document.createElement('button')
  card.type = 'button'
  card.className = 'room'

  for (const exit of room.exits) {
    card.classList.add(`exit-${exit.direction}`)
  }

  const id = document.createElement('span')
  id.className = 'room-id'
  id.textContent = `#${room.id}`

  const name = document.createElement('span')
  name.className = 'room-name'
  name.textContent = room.name

  const exits = document.createElement('span')
  exits.className = 'room-exits'
  exits.textContent = room.exits.map((e) => e.direction[0].toUpperCase()).join(' ')
  exits.title = room.exits.map((e) => `${e.direction} → #${e.room.id}`).join('\n')

  card.append(id, name, exits)
  card.addEventListener('click', () => selectRoom(room))
  return card
}

function renderWorld() {
  mapEl.replaceChildren()
  cardByRoom.clear()
  mapEl.style.setProperty('--cols', world.width)

  for (const row of world.rooms) {
    for (const room of row) {
      const card = createCard(room)
      cardByRoom.set(room, card)
      mapEl.append(card)
    }
  }
}

function clearHighlights() {
  for (const card of cardByRoom.values()) {
    card.classList.remove('start', 'end', 'path')
  }
}

function resetVisited() {
  // findPathBFS marks rooms as visited but never clears the flag
  for (const row of world.rooms) {
    for (const room of row) {
      room.visited = false
    }
  }
}

function selectRoom(room) {
  if (!start || end) {
    start = room
    end = null
    clearHighlights()
    cardByRoom.get(room).classList.add('start')
    statusEl.textContent = `Start: ${room.name} (#${room.id}). Pick a destination.`
    return
  }

  end = room
  resetVisited()
  start.visited = true
  const path = start === end ? [start] : world.findPathBFS(start, end)

  if (!path) {
    statusEl.textContent = 'No path found.'
    return
  }

  for (const step of path) {
    cardByRoom.get(step).classList.add('path')
  }
  cardByRoom.get(start).classList.add('start')
  cardByRoom.get(end).classList.add('end')
  statusEl.textContent = `Path from #${start.id} to #${end.id}: ${path.length - 1} steps. Click a room to start over.`
}

function generate() {
  const width = clamp(widthInput.value, 1, 999)
  const height = clamp(heightInput.value, 1, 999)
  widthInput.value = width
  heightInput.value = height

  world = new World('My World', 'rectangular', width, height)
  start = null
  end = null
  renderWorld()
  statusEl.textContent = `${width * height} rooms generated. Click a room to pick a start point.`
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  generate()
})

generate()
