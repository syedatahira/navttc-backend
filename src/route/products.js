import express from "express"

const app = express.Router();




app.post('/', (req, res) => {
  const page =request.body["page"]
  const limit = request.body["limit"]
  console.log(request.body)
  res.send(`product page: ${page} and limit:  ${limit}`)
})
export default app;