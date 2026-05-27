package org.example.springbootdemoproject1.controller;

import org.example.springbootdemoproject1.entity.Book;
import org.example.springbootdemoproject1.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/books")
public class BookController {

    @Autowired
    private BookService bookService ;

    @PostMapping("/addBook")
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        Book savedBook = bookService.addBook(book) ;
        return ResponseEntity.ok(savedBook) ;
    }

    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> list = bookService.getAllBooks() ;
        return ResponseEntity.ok(list) ;
    }

    @GetMapping("/find/{author}")
    public ResponseEntity<List<Book>> getBooksByAuthor(@PathVariable String author) {
        List<Book> list = bookService.getBooksByAuthor(author) ;
        return ResponseEntity.ok(list) ;
    }

//    @GetMapping("/find/{id}")
//    public ResponseEntity<List<Book>> getBooksBy  Author(@PathVariable Integer id) {
//        List<Book> list = bookService.getBooksByAuthor(author) ;
//        return ResponseEntity.ok(list) ;
//    }

    @PutMapping("/updateBook/{id}")
    public ResponseEntity<Book> updateBookById(@RequestBody Book book, @PathVariable Integer id) {
        Book updatedBook = bookService.updateBookById(book, id) ;
        return ResponseEntity.ok(updatedBook) ;
    }

    @DeleteMapping("/deleteBook/{id}")
    public String deleteBookById(@PathVariable Integer id) {
        bookService.deleteBookById(id) ;
        return "Book deleted : " + id + " successfully." ;
    }

}
