import mongoose from "mongoose";
import Book from "../models/Book.js"
import Borrow from "../models/Borrows.js"
import { calculateFine } from "../utils/CalculateFine.js";

const borrowBookHandler = async(req,res) => {
    const id = req.params.id;
    const book = await Book.findById(id)
    
    if(!book) return res.status(400).json({message : "No book with the given id"});

    if(book.availableCopies <= 0) return res.status(400).json({message : "Book not Available!!"});

    const isBookBorrowed =  await Borrow.findOne({
        book_id : new mongoose.Types.ObjectId(id) ,
        user_id : new mongoose.Types.ObjectId(req.user._id),
        returned_on : null        
    });

    if(isBookBorrowed) return res.status(400).json({message  : "You have already borrowed the book"});

    book.availableCopies--;

    await book.save();

   const newBorrow = await Borrow.create({
        book_id : book._id , 
        user_id : req.user._id,
        due_by : new Date(Date.now() + 1000 * 60 * 10 )  
    })

    res.status(200).json({
        message : "Book Successfully Borrowed",  
        book : {
            title : book.title , 
            borrowed_on : newBorrow.borrowed_on , 
            due_by : newBorrow.due_by
        }
    })

}

const returnBookHandler = async(req,res) => {

    const id = req.params.id;
    const book = await Book.findById(id)
    
    if(!book) return res.status(400).json({message : "No book with the given id"});

    const returningBook = await Borrow.findOne({
        book_id : new mongoose.Types.ObjectId(id) ,
        user_id : new mongoose.Types.ObjectId(req.user._id),
        returned_on : null 
        });

    if(!returningBook ) return res.status(400).json({message : "Book not borrowed!!"});

    book.availableCopies++;
    await book.save();

    returningBook.returned_on = new Date();
    const fine = calculateFine(returningBook.due_by);

    returningBook.fine = fine;

    returningBook.save();

    res.status(200).json({
        message : "Book successfully returned.",
        Book : {
            title : book.title ,
            Author : book.Author.name ,
            fine : returningBook.fine
        }
    });

}

const getAllBorrowsHandler = async(req,res) => {

    const borrowedBooks = await Borrow.find({user_id : req.user._id})
    .populate("book_id" , "title")
    .lean() ;

    res.status(200).json({
        message : "Fetched Borrowing history" , 
        borrowedBooks 
    })
}

const getActiveBorrowHistory = async(req,res) => {
    const books = await Borrow.find({user_id : req.user._id})
    .populate("book_id" , "title")
    .lean() ;


    res.status(200).json({
        message : "Fetched Borrowing history" , 
        books
    })
}


const searchBookHandler = async(req,res) => {
    const {query : searchQuery} = req.query;
    console.log(searchQuery);
    const books = await Book.find({
        title : {$regex : searchQuery , $options : "i"}
    }).populate("Author").populate("Genre")
    .lean();
    
    res.status(200).json({message : "Search results", books})

}


const getFineHandler = async(req,res) => {
     const books = await Borrow.find({user_id : new mongoose.Types.ObjectId(req.user._id)})
     .populate("book_id" , "title")
     .lean();

     let totalFine = 0;
     books.map(book => totalFine += book.fine);

     res.status(200).json({
        message : "Fine successfully handled",
        books ,
        totalFine
     })

}




export {
    borrowBookHandler , 
    returnBookHandler ,
    getAllBorrowsHandler , 
    getActiveBorrowHistory ,
    getFineHandler ,
    searchBookHandler
}