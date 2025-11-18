const Articl=require('../models/article');
const createArticle=async(req,res)=>{
    try{
        const article=new Articl(req.body);
        await article.save();
        res.status(201).json(article);

    }catch(error){
        res.status(400).json({message:error.message});
    }
};
//get all articles
const getAllArticles=async(req,res)=>{
    try{
        const articles=await Articl.find();
        res.status(200).json(articles);
    }catch(error){
        res.status(400).json({message:error.message});
    }
};

// update articles
const updArticles=async(req,res)=>{
    try{
        const articles=await Articl.findByIdAndUpdate(req.params.id ,req.body);
        res.status(200).json(articles);
    }catch(error){
        res.status(400).json({message:error.message});
    }
};

// delete articles
const deleteArticles=async(req,res)=>{
    try{
        const articles=await Articl.findByIdAndDelete(req.params.id);
        res.status(200).json(articles);
    }catch(error){
        res.status(400).json({message:error.message});
    }
};

module.exports={
    createArticle,
    getAllArticles,
    updArticles,
    deleteArticles,

};
