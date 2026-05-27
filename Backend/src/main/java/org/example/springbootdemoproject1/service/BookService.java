package org.example.springbootdemoproject1.service;

import org.example.springbootdemoproject1.entity.Book;
import org.example.springbootdemoproject1.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.AutoConfigureOrder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository ;

    public Book addBook(Book book) {
        return bookRepository.save(book) ;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll() ;
    }

    public List<Book> getBooksByAuthor(String author) {
        return bookRepository.findBooksByAuthor(author) ;
    }

    public Book updateBookById(Book book, Integer id) {
        Book oldBook = bookRepository.findById(id).orElse(null) ;
        if(oldBook != null) {
            oldBook.setName(book.getName());
            oldBook.setAuthor(book.getAuthor());
            oldBook.setPrice(book.getPrice());
            bookRepository.save(oldBook) ;
            return oldBook ;
        }
        else {
            bookRepository.save(book) ;
            return book ;
        }
    }

    public void deleteBookById(Integer id) {
        bookRepository.deleteById(id);
    }
}
