package org.example.springbootdemoproject1.repository;

import org.example.springbootdemoproject1.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Integer> {

    // @Query() nahi likhi to bhi chalega .
//    @Query(value = "SELECT * FROM book WHERE author = :author", nativeQuery = true)
    @Query("SELECT b FROM Book b WHERE b.author = :author")
    List<Book> findBooksByAuthor(@Param("author") String author);

}
