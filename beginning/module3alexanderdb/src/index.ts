import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import {db} from './db/db.js'
import { usersTable } from './db/schema.js'
import type { InsertUser } from './db/types.js'

const user: InsertUser = {
  name: 'John Doe',
  age: 0,
  email: '',
};

const inserten = db.insert(usersTable).values(user);

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
