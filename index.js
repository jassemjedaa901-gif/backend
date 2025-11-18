
require('dotenv').config()
const express = require ('express') ;
const connectDB = require('./db/connect');
const app = express () ;
const PORT = process.env.PORT ||3000;
app.use(express.json());
app.use('/api/v1/articles',require('./Routes/articleRouter.js'))
/*app.get('/',(req,res)=>{i
    res.status(200).send('<h1>Page d_ accueil de notre API de Blog !</h1>');
});*/
connectDB(process.env.MONGODB_URI)
.then(()=>{
    console.log('connected to Mongodb ');
    app.listen(PORT,()=>{
        console.log(`serveur is running http://localhost:${PORT}`)
    });
    
})
.catch((error)=>{
    console.error('error connecting to mangoDb ',error);
});

/*app.get('/api/articles',(req,res)=>{
    const articledata =req.body;
    console.log('donnees recues:',articledata);
    res.status(201).json({
        message:'article cree avec succes!',
        article:{id:Date.now(),...articledata}
    });
});
app.post('/student',(req,res)=>{
    const requestdata =req.body;
    console.log(requestdata);
    res.json({message:'datareceived successfully!'});
});*/
app.listen(PORT,()=>{
    console.log(`serveur demarre sur http://localhost:${PORT}`)
});