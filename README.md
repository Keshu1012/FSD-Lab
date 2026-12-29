# Full Stack Development | CSE 23
Keshu Rajput

Use Node 22 or 24 and run `npm install` in this directory. Start MongoDB Community locally on port 27017 or use an Atlas lab database. For Atlas pass the URI to mongosh and set MONGODB_URI for Node. Keep secrets out of Git.

| Lab | Run | Check |
|---|---|---|
|01|node 01-events.js|Click emits a greeting. Next tick runs after synchronous output. Timer and immediate order can vary.|
|02|node 02-files.js|Create, read, append and delete a temporary text file.|
|03|node 03-http.js|curl -i http://localhost:3003 returns 200, text/plain and Hello World.|
|04|node 04-graphql.js|Open http://localhost:3004/graphql and run `{ hello(name:"Keshu") }`.|
|05|node 05-routes.js|POST /notes with `{"text":"Study"}` on port 3005. GET /notes, PUT /notes/1 with new text and DELETE /notes/1.|
|06|node 06-pages.js|Visit http://localhost:3006 and follow About and Contact.|
|07|mongosh --file 07-create.js|Check students in studentDB. Optional VS Code playground uses collegeDB separately.|
|08|mongosh --file 08-crud.js|Insert five, list ages above 20, set Rahul's age to 21 and delete roll 105. Each run retains four new documents tagged by batch.|
|09|node 09-api.js|Use http://localhost:3009 with the API below.|
|10|[Publish the lab](10-github.md)|Review ignored files and verify GitHub contents.|

Stop servers with Ctrl+C. Run `node --test` with ports 3003–3006 free. The API test substitutes an in-memory collection.

## Student API

POST /students with JSON such as `{"name":"Rahul Sharma","branch":"CSE","rollNo":101,"age":20,"marks":85}`. Expect 201 and an _id.
GET /students lists records by roll number. PUT /students/:id takes the full edited JSON and returns 200. DELETE /students/:id returns 204. Replace :id with the returned MongoDB ID. Invalid data returns 400 and a missing record returns 404.

Use fictional records only. This classroom demo has no login and anyone with access can change data.
