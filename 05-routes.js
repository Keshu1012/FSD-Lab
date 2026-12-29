const express = require('express')
const app = express()
const notes = new Map()
let next = 1
app.use(express.json())
app.get('/notes', (req,res) => res.json([...notes.values()]))
function save(req,res) {
  const id = req.params.id
  if (id && !notes.has(id)) return res.sendStatus(404)
  const text = req.body?.text
  if (typeof text !== 'string' || !text.trim()) return res.sendStatus(400)
  const note = {id:id || String(next++), text}
  notes.set(note.id, note)
  res.status(id ? 200 : 201).json(note)
}
app.post('/notes',save)
app.put('/notes/:id',save)
app.delete('/notes/:id',(req,res) => res.sendStatus(notes.delete(req.params.id) ? 204 : 404))
app.listen(3005)
