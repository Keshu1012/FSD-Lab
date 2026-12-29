const express = require('express')
const path = require('node:path')
function makeApp(students, ObjectId) {
  const app = express()
  app.use(express.json({limit:'8kb'}))
  app.param('id', (req,res,next,id) => {
    if (!/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({error:'Invalid ID'})
    req.studentFilter = {_id:new ObjectId(id)}
    next()
  })
  app.get('/students', async (req,res) => {
    res.json(await students.find().sort({rollNo:1}).toArray())
  })
  async function save(req,res) {
    const {name,branch,age,rollNo,marks} = req.body || {}
    const label = s => typeof s === 'string' && s.trim() && s.length <= 80
    if (!label(name) || !label(branch) || !Number.isSafeInteger(rollNo) || rollNo < 1 ||
        !Number.isInteger(age) || age < 1 || age > 120 ||
        !Number.isFinite(marks) || marks < 0 || marks > 100)
      return res.status(400).json({error:'Check name, branch, roll number, age and marks.'})
    const data = {name:name.trim(),branch:branch.trim(),age,rollNo,marks}
    if (!req.studentFilter) {
      const {insertedId} = await students.insertOne(data)
      return res.status(201).json({...data,_id:insertedId})
    }
    const result = await students.updateOne(req.studentFilter,{$set:data})
    if (!result.matchedCount) return res.status(404).json({error:'Student missing'})
    res.json({...data,...req.studentFilter})
  }
  app.post('/students',save)
  app.put('/students/:id',save)
  app.delete('/students/:id', async (req,res) => {
    const result = await students.deleteOne(req.studentFilter)
    if (!result.deletedCount) return res.status(404).json({error:'Student missing'})
    res.status(204).end()
  })
  app.use((err,req,res,next) => {
    if (err.code === 11000) return res.status(409).json({error:'Roll number already exists'})
    res.status(err.status || 500).json({error:err.status ? 'Invalid request' : 'Database error'})
  })
  return app
}
module.exports = makeApp

async function start() {
  const {MongoClient,ObjectId} = require('mongodb')
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017')
  await client.connect()
  const students = client.db('studentDB').collection('students')
  const app = makeApp(students,ObjectId)
  const port = process.env.PORT || 3009
  app.listen(port, () => console.log('Listening on port',port))
}
if (require.main === module) start().catch(() => {
  console.error('Startup failed. Check MongoDB connection and collection indexes.')
  process.exit(1)
})

