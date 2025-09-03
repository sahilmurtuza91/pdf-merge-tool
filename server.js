const express = require('express')
const path =require('path')
const {mergepdfs}=require("./mergepdfs")
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
const app = express()
const port = 3000
app.use('/static', express.static('public'))


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname,"templates/index.html"))
})

app.post('/merge', upload.array('PDFs', 12), async (req, res, next)=> {
  // req.files is array of `photos` files
  // req.body will contain the text fields, if there were any
  console.log(req.file);
  let d=await mergepdfs(path.join(__dirname,req.files[0].path),(path.join(__dirname,req.files[1].path)))
  res.redirect(`http://localhost:3000/static/${d}.pdf`)
})
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
