/* Optional VS Code playground from the separate screenshot */
use('collegeDB')
db.students.updateOne({rollNo:101},{$setOnInsert:{name:'Rahul Sharma',branch:'CSE',marks:85}},{upsert:true})
db.students.find()
