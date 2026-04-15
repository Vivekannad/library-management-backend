
import Book from "../models/Book.js"
import Author from "../models/Author.js"
import Genre from "../models/Genres.js"
import mongoose from "mongoose";



const addBookHandler = async(req,res) => {

    try {
        let {title , publishedOn , totalCopies , authors , genres  } = req.body;
    if(!title || !publishedOn || !totalCopies || !authors || !genres){
        return res.status(400).json({message : "all fields are required"})
    }

    // if there is single author put it in array if many keep it as it is
    authors = Array.isArray(authors) ? authors : [authors];

    // if there is single genre put it in array if many keep it as it is
    genres = Array.isArray(genres) ? genres : [genres];

    // returns the author id on being inserted in Author collection
    const author_ids = await Promise.all(
        authors.map(async(name) => {
        const author = await Author.findOneAndUpdate(
            {name: name} ,
            {$setOnInsert : {name}} ,
            {upsert : true , returnDocument : 'after'}
        );
        return author._id;
    })
    );

    // returns the genre id on being inserted in Genre collection
    const genre_ids = await Promise.all(
        genres.map(async(name) => {
        const genre = await Genre.findOneAndUpdate(
            {genre: name} ,
            {$setOnInsert : {genre : name}} ,
            {upsert : true , returnDocument : 'after'}
        );
        return genre._id;
    })
    );

    if (publishedOn && isNaN(new Date(publishedOn))) {
        return res.status(400).json({ message: "Invalid date format" });
    }
      
    totalCopies = parseInt(totalCopies);
    await Book.create({
        title , 
        publishedOn , 
        totalCopies , 
        availableCopies : totalCopies ,
        Author : author_ids ,
        Genre : genre_ids
    })

    res.status(201).json({
        message : "Book Added Successfully" , 
        Book : {
            title : title , 
            author : authors
        }
    })
    }catch(err) {
        res.status(500).json({message : "Something wrong with Server" + err.message});
    }

}

const updateBookHandler = async(req,res) => {
    try {

    const id =  (req.params.id);

    const book  = await Book.findOne({_id : new mongoose.Types.ObjectId(id)});

    if(!book) return res.status(400).json({message : "no book with the given id"});

    let {title , publishedOn , totalCopies , authors , genres } = req.body;

    if(title) book.title = title;
    if(publishedOn){
        if(isNaN(new Date(publishedOn)) ){
            return res.status(400).json({ message: "Invalid date format" });
        }
        book.publishedOn=  publishedOn;
    } 
    if(totalCopies){ 
        totalCopies = parseInt(totalCopies);
        const difference = totalCopies - book.totalCopies;
        book.totalCopies = totalCopies;
        book.availableCopies = book.availableCopies + difference;
    }

    if(authors){
        authors = Array.isArray(authors) ? authors : [authors];

        const author_ids = await Promise.all(
        authors.map(async(name) => {
        const author = await Author.findOneAndUpdate(
            {name: name} ,
            {$setOnInsert : {name}} ,
            {upsert : true , returnDocument : 'after'}
        );
        return author._id;
        })
        );
        
        book.Author = author_ids;
    }

    if(genres){

        genres = Array.isArray(genres) ? genres : [genres];

        const genre_ids = await Promise.all(
        genres.map(async(name) => {
        const genre = await Genre.findOneAndUpdate(
            {genre: name} ,
            {$setOnInsert : {genre : name}} ,
            {upsert : true , returnDocument : 'after'}
        );
        return genre._id;
        })
        );

        book.Genre = genre_ids;
    }

    await book.save();
    
    res.status(200).json({message : "Book updated" , book});

    }catch(err) {
        res.status(500).json({message : "Something wrong with the server" + err.message});
    }
    

}

const deleteBookHandler = async(req,res) => {
    try {
        const id = (req.params.id);

        const book  = await Book.findOne({_id : new mongoose.Types.ObjectId(id)});

        if(!book) return res.status(400).json({message : "no book with the given id"});

        await book.deleteOne();

        res.status(200).json({
            message : "Successfully deleted" , 
            book : {
                title : book.title 
            }
        })
    }catch(err) {
        res.status(500).json({message : "Something wrong with the server"})
    }
    
}

export {
    addBookHandler , 
    updateBookHandler , 
    deleteBookHandler
}