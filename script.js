const library = [];
const initialBooks = [
    { id: 1, title: "JavaScript Basics", author: "John Doe", year: 2020, available: true, borrower: "", dueDate: "" },
    { id: 2, title: "Web Development", author: "Jane Smith", year: 2019, available: false, borrower: "Ahmed", dueDate: "2024-01-15" },
    { id: 3, title: "Programming Fundamentals", author: "Bob Johnson", year: 2021, available: true, borrower: "", dueDate: "" }
];
library.push(...initialBooks);


function showMenu() {
    let message = `Library Menu:
    1. Add Book
    2. Remove Book
    3. Search Books
    4. Borrow Book
    5. Return Book
    6. List Available Books
    7. Exit;
    choose an option : ` ;
    return prompt(message);
}


function getUserChoice(){
    let input = showMenu(); 
    if (input >= "1" && input <= "7") {
        return input;
    } else {
        alert("Invalid selection! Please enter a number between 1 and 7.");
        return null;
    }
}





const addBook = function( title, author, year) {
    const book = {
        id : library.length + 1,
        title: title, 
        author: author,
        year: year,
        available: true,
        borrower: " ",
        dueDate: new Date(),
    }
    return library.push(book);
} 






const removeBook = function (bookId) {
    let numericalId = +(bookId);
    let index =library .findIndex((book) => book.id === numericalId);
    if (index === -1) {
        return "Book not found.";
    }
    if (library[index].available===false){
        return "Cannot remove a borrowed book.";
        
}
    library.splice(index, 1);
    return "Book removed successfully.";
};



const searchBooks = function (query) {
    let results = [];
    let lowerQuery = query.toLowerCase();
    for (let i=0; i<library.length; i++) {
        let currentBook = library[i];
        if((currentBook.title.toLowerCase().includes(lowerQuery)) || currentBook.author.toLowerCase().includes(lowerQuery)) {
            results.push(currentBook);
        }
    }
    return results;
}



const borrowBook = function (bookId, borrowerName) {
    let numericalId = +(bookId);
    let foundBook = null;
    for ( i=0; i<library.length; i++) {
        if (library[i].id === numericalId) {
            foundBook = library[i];
            break;
        }   
    }
    if (foundBook === null) {
        return "Book not found.";
    }
    if (foundBook.available === false) {
        return "Book is currently unavailable.";
    }
    foundBook.available = false;
    foundBook.borrower = borrowerName;
    let dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    foundBook.dueDate = dueDate;
    return `You have borrowed "${foundBook.title}". It is due on ${dueDate.toDateString()}.`;
}




const returnBook = function (bookId) {
    let numericalId = +(bookId);
    let foundBook =library.find(book=> book.id === numericalId);
    if (!foundBook || foundBook.available === false) {
        return "Book not found or not borrowed.";}

        let fee = calculateDueDate(foundBook.dueDate);
        foundBook.available = true;
        foundBook.borrower = " ";
        foundBook.dueDate = new Date();
        return fee > 0 ? `Book returned successfully. Late fee: $${fee}.` : "Book returned successfully. No late fee.";
    }




const displayAllBooks = function () {
    let message = "Available Books:\n";
    for (let i=0; i<library.length; i++) {
        let currentBook = library[i];
        message += `ID: ${currentBook.id}, Title: ${currentBook.title}, Author: ${currentBook.author}, Year: ${currentBook.year}, Available: ${currentBook.available ? "Yes" : "No"}\n`;
        
    }
    alert(message);
}



const calculateDueDate = function (dueDate) {
    let today = new Date();
    let due = new Date(dueDate);
    let timeDiff =  today-due;
    if (timeDiff <= 0) {
        return 0;
    } else {
        let daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
        return daysLeft *1;
    }

}



function handleAddBook() {
    let title = prompt("Enter book title: ");
    let author = prompt("Enter book author: ");
    let year = prompt("Enter publication year: ");
    addBook(title, author, year);
    alert("Book added successfully.");
}

function handleRemoveBook() {
    let id = prompt("Enter book ID to remove: ");
    let result = removeBook(id);
    alert(result);
}


function handleSearchBook(){
    let query = prompt("Enter search query (title or author): ");
    let results = searchBooks(query);
    if (results.length === 0) {
        alert("No books found matching your query.");
    } else {
        let message = "Search Results:\n";  
        for (let i=0; i<results.length; i++) {
            let book = results[i];
            message += `ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Year: ${book.year}, Available: ${book.available ? "Yes" : "No"}\n`;
        }    alert(message);

}}

function handleBorrowBook() {
    let id = prompt("Enter book ID to borrow: ");
    let borrowerName = prompt("Enter your name: ");
    let result = borrowBook(id, borrowerName);
    alert(result);
}

function handleReturnBook() {
    let id = prompt("Enter book ID to return: ");
    let result = returnBook(id);
    alert(result);
}


function main() {
let choice;
while (true) {
    choice = getUserChoice();

        if (choice === "7") break; 
        if (choice === "1") handleAddBook();
        if (choice === "2") handleRemoveBook();
        if (choice === "3") handleSearchBook();
        if (choice === "4") handleBorrowBook();
        if (choice === "5") handleReturnBook();
        if (choice === "6") displayAllBooks();
    }
}
main();
