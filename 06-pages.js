const app = require('express')()
const fs = require('node:fs')
for (const page of ['home','about','contact']) {
  app.get(page === 'home' ? '/' : '/' + page, (req,res) => {
    fs.readFile(require('node:path').join(__dirname,page+'.html'),'utf8',(err,html) => {
      if (err) return res.sendStatus(500)
      res.type('html').send(html)
    })
  })
}
app.listen(3006)
