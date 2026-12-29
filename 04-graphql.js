const app = require('express')()
const { buildSchema } = require('graphql')
const { graphqlHTTP } = require('express-graphql')
const schema = buildSchema('type Query { hello(name: String): String! }')
const rootValue = { hello: ({name}) => 'Hello ' + (name || 'World') }
app.use('/graphql', require('express').json(), graphqlHTTP({schema, rootValue, graphiql:true}))
app.listen(3004)

