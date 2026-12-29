const college = db.getSiblingDB('studentDB')
if (!college.getCollectionNames().includes('students')) college.createCollection('students')
printjson(college.getCollectionNames())
