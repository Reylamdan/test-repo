const express = require('express')
const app = express()
const port = 3000

// app.delete("/products/:id", (req, res) => {
//     res.json({
//         message: "produk ke " + req.params.id + " berhasil dihapus"
//     })
// })


// app.use(express.json())

// app.post("/register", (req, res) => {

//     const userName = req.body.username
//     const email = req.body.email
//     const password = req.body.password

//     if (!userName || !email || !password) {
//         return res.json({
//             message: "failed"
//         })
//     }

//     res.json({
//         message: "success",
//         data: {
//             username: userName,
//             email: email,
//         }
//     })
// })

app.use(express.json())
app.post("/register", (req, res) => {

    const userName = req.body.username
    const email = req.body.email
    const password = req.body.password

    if (!userName || !email || !password) {
        return res.json({
            message: "failed"
        })
    }

    res.json({
        message: "success",
        data: {
            username: userName,
            email: email
        }
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
