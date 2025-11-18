const express =require('express');

const {createArticle, getAllArticles, deleteArticles, updArticles}=require('../controllers/articlController');
const router =express.Router();
// create article 
router.post('/',createArticle).get('/all',getAllArticles);
router.delete('/:id',deleteArticles);
router.put('/:id',updArticles);
module.exports=router;