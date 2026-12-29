const students = db.getSiblingDB('studentDB').students
const batch = new ObjectId()
const records = ['Rahul Sharma','Aditi','Aman','Riya','Kunal'].map((name,i) => ({
  name, batch, rollNo:101+i, age:19+i, branch:'CSE', marks:85+i
}))
printjson(students.insertMany(records))
printjson(students.find({age:{$gt:20}}).toArray())
printjson(students.updateOne({batch,rollNo:101},{$set:{age:21}}))
printjson(students.deleteOne({batch,rollNo:105}))
printjson(students.find({batch}).toArray())
