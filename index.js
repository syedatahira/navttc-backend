
import express, { request } from 'express'
import productRouter from "./src/route/products.js"

const app = express()
const port = 3001
app.use(express.static('public'))
app.use(express.static('assets'))
app.use(express.json())


app.get('/', (req, res) => {
  console.log("hello")
  res.send('Hello')
})
app.delete('/users/:id', (req, res) => {
  const id = request.params.id;
  const name =request.query.name;
  console.log(typeof request.body)

  res.send(`users ${id} and ${name} deleted`)
})
app.post('/products/:page/:limit', (req, res) => {
  const page =request.body["page"]
  const limit = request.body["limit"]
  console.log(request.body)
  res.send(`product page: ${page} and limit:  ${limit}`)
})
app.use("/products" , productRouter);
// app.use("/userd" , userRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
