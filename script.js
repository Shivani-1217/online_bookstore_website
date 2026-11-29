
// ================= BOOK DATA =================

// Array of book objects

const books = [

    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 299,
        category: "fiction",
        emoji: "📖"
    },

    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        price: 499,
        category: "self-help",
        emoji: "📕"
    },

    {
        id: 3,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        price: 399,
        category: "self-help",
        emoji: "💰"
    },

    {
        id: 4,
        title: "Clean Code",
        author: "Robert C. Martin",
        price: 699,
        category: "technology",
        emoji: "💻"
    },

    {
        id: 5,
        title: "Artificial Intelligence",
        author: "Stuart Russell",
        price: 799,
        category: "technology",
        emoji: "🤖"
    },

    {
        id: 6,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        price: 450,
        category: "science",
        emoji: "🌌"
    },

    {
        id: 7,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        price: 350,
        category: "fiction",
        emoji: "🐉"
    },

    {
        id: 8,
        title: "Ikigai",
        author: "Héctor García",
        price: 299,
        category: "self-help",
        emoji: "🌱"
    },

    {
        id: 9,
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        price: 550,
        category: "technology",
        emoji: "🟨"
    },

    {
        id: 10,
        title: "Cosmos",
        author: "Carl Sagan",
        price: 599,
        category: "science",
        emoji: "🚀"
    }

];


// ================= CART =================

let cart = [];


// ================= DISPLAY BOOKS =================

function displayBooks() {

    const container =
        document.getElementById("book-container");


    const searchText =
        document
        .getElementById("search")
        .value
        .toLowerCase();


    const selectedCategory =
        document
        .getElementById("category")
        .value;


    // Filter books

    const filteredBooks = books.filter(function(book) {

        const matchesSearch =
            book.title
            .toLowerCase()
            .includes(searchText)

            ||

            book.author
            .toLowerCase()
            .includes(searchText);


        const matchesCategory =
            selectedCategory === "all"
            ||
            book.category === selectedCategory;


        return matchesSearch && matchesCategory;

    });


    // Clear previous books

    container.innerHTML = "";


    // If no books found

    if (filteredBooks.length === 0) {

        container.innerHTML = `
            <p class="empty-cart">
                No books found 😢
            </p>
        `;

        return;
    }


    // Display books

    filteredBooks.forEach(function(book) {

        const card = document.createElement("div");

        card.classList.add("book-card");


        card.innerHTML = `

            <div class="book-image">
                ${book.emoji}
            </div>

            <div class="book-info">

                <h3>
                    ${book.title}
                </h3>

                <p class="author">
                    By ${book.author}
                </p>

                <span class="category">
                    ${book.category}
                </span>

                <p class="price">
                    ₹${book.price}
                </p>

                <button
                    class="add-btn"
                    onclick="addToCart(${book.id})"
                >
                    Add to Cart
                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


// ================= ADD TO CART =================

function addToCart(bookId) {

    const book = books.find(function(book) {

        return book.id === bookId;

    });


    // Check if book already exists

    const existingBook = cart.find(function(item) {

        return item.id === bookId;

    });


    if (existingBook) {

        existingBook.quantity++;

    }

    else {

        cart.push({

            ...book,

            quantity: 1

        });

    }


    updateCart();


    alert(`${book.title} added to cart!`);

}


// ================= UPDATE CART =================

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");


    const cartCount =
        document.getElementById("cart-count");


    const cartTotal =
        document.getElementById("cart-total");


    // Clear cart

    cartItems.innerHTML = "";


    // Calculate number of items

    let totalItems = 0;


    cart.forEach(function(item) {

        totalItems += item.quantity;

    });


    cartCount.innerText = totalItems;


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                🛒 Your cart is empty
            </div>
        `;

        cartTotal.innerText = "0";

        return;

    }


    // Display cart items

    cart.forEach(function(item) {

        const cartItem =
            document.createElement("div");


        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <div>

                <h4>
                    ${item.title}
                </h4>

                <p>
                    ₹${item.price}
                </p>

            </div>


            <div class="quantity">

                <button
                    onclick="changeQuantity(${item.id}, -1)"
                >
                    −
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(${item.id}, 1)"
                >
                    +
                </button>

            </div>


            <button
                class="remove-btn"
                onclick="removeFromCart(${item.id})"
            >
                🗑️
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    // Calculate total price

    let total = 0;


    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });


    cartTotal.innerText = total;

}


// ================= CHANGE QUANTITY =================

function changeQuantity(bookId, change) {

    const item = cart.find(function(item) {

        return item.id === bookId;

    });


    if (!item) {

        return;

    }


    item.quantity += change;


    // Remove if quantity becomes zero

    if (item.quantity <= 0) {

        removeFromCart(bookId);

        return;

    }


    updateCart();

}
// ================= REMOVE FROM CART =================

function removeFromCart(bookId) {

    cart = cart.filter(function(item) {

        return item.id !== bookId;

    });
    updateCart();

}

// ================= OPEN CART =================

function openCart() {

    document
        .getElementById("cart-sidebar")
        .classList.add("active");

    document
        .getElementById("overlay")
        .classList.add("active");

}

// ================= CLOSE CART =================

function closeCart() {

    document
        .getElementById("cart-sidebar")
        .classList.remove("active");


    document
        .getElementById("overlay")
        .classList.remove("active");

}

// ================= CHECKOUT =================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    alert(
        "Thank you for shopping with BookNest! 📚"
    );


    cart = [];

    updateCart();

    closeCart();

}
// ================= INITIAL LOAD =================
displayBooks();
updateCart();