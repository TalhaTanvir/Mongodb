const express = require('express');
const app = express();
const userModel = require('./usermodel');

app.get('/',(req,res)=>{
    res.send('hey')
})

app.get('/create', async (req,res)=>{
    let createduser = await userModel.create({
        name: 'Talha',
        email: 'talha123@gmail.com',
        username: 'talha'
    })

    res.send(createduser)
})

app.listen(3000);
