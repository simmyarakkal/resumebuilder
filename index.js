//1.import json-server
const jsonServer=require("json-server")
//2. create server for running json file
const RBServer=jsonServer.create()
//3.create middleware
const middleware=jsonServer.defaults()

//6. import db.json file
const router =jsonServer.router("db.json")
//4. define port to run server
const port=3000 
// //|| process.env.port
//5.use middleware
RBServer.use(middleware)
//7. use router
RBServer.use(router)
//8. tell server to listen for client request
RBServer.listen(port,()=>{
    console.log(`Resume bulder started at port${port}`)
})