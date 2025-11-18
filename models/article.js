const mongoose =require('mongoose');
const articleSchema= new mongoose.Schema({
    titre :{
        type:String,
        required:[true,'please provide titre ']
    },
    continue:{
        type:String,
        required:[true,'please provide continue ']
    },
    imageUrl:{
        type:String,
    }
});
const Article =mongoose.model('Article',articleSchema);
module.exports =Article;
