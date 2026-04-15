import mongoose from "mongoose";
import Book from "../models/Book.js"

const getAllBooksHandler = async(req,res) => {
    const books = await Book.find()
    .populate("Author")
    .populate("Genre")
    .lean();

    const bookInfo = books.map(book => {
        const baseInfo = {
            book_id : book._id,
            title : book.title , 
            author : book.Author.map(a => a.name), 
            genre : book.Genre.map(g => g.genre) ,
            publishedOn : book.publishedOn
        }

        return req.user.role === "admin" ?
         {...baseInfo , totalCopies : book.totalCopies , availableCopies : book.availableCopies}
         : baseInfo;
    })

    res.status(200).json({
        message : "books successfully fetched" , 
        books : bookInfo
    })
}

const getBookHandler = async(req,res) => {
    const id = req.params.id;
    const book = await Book.findById(id)
    .populate("Author")
    .populate("Genre")
    .lean();
    if(!book) return res.status(400).json({message : "No book with the given id"});

    

    const baseInfo = {
        book_id : book._id,
        title : book.title , 
        author : book.Author.map(a => a.name), 
        genre : book.Genre.map(g => g.genre) ,
        publishedOn : book.publishedOn
    }

    const adminInfo = {
        ...baseInfo ,
        totalCopies : book.totalCopies ,
        availableCopies : book.availableCopies
    }

    return res.status(200).json({
        message : "book successfully fetched" , 
        book : req.user.role == "admin" ? adminInfo : baseInfo
    })
}

const searchBookHandler = async(req,res) => {
    const {query : searchQuery} = req.query;
    
    const books = await Book.find({
        title : {$regex : searchQuery , $options : "i"}
    }).populate("Author").populate("Genre")
    .lean();

    const baseInfo = {
        book_id : book._id,
        title : book.title , 
        author : book.Author.map(a => a.name), 
        genre : book.Genre.map(g => g.genre) ,
        publishedOn : book.publishedOn
    }

    const adminInfo = {
        ...baseInfo ,
        totalCopies : book.totalCopies ,
        availableCopies : book.availableCopies
    }
    
    res.status(200).json({message : "Search results",
         book : req.user.role == "admin" ? adminInfo : baseInfo})

}


export {
    getBookHandler , 
    getAllBooksHandler,
    searchBookHandler
}