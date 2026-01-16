const stripe = require("stripe")(process.env.paymentKey);
console.log("STRIPE KEY:", process.env.paymentKey);

const books = require("../models/bookModel");

/* =========================
   ADD BOOK
========================= */
exports.addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      noofpages,
      imageUrl,
      price,
      dprice,
      abstract,
      publisher,
      language,
      isbn,
      category,
    } = req.body;

    const userMail = req.payload.userMail;

    const UploadedImages = [];
    if (req.files) {
      req.files.forEach(item => UploadedImages.push(item.filename));
    }

    const existingBook = await books.findOne({ title, userMail });
    if (existingBook) {
      return res.status(409).json("Book already exists");
    }

    const newBook = new books({
      title,
      author,
      noofpages,
      imageUrl,
      price,
      dprice,
      abstract,
      publisher,
      language,
      isbn,
      category,
      userMail,
      UploadedImages,
      status: "available",
    });

    await newBook.save();

    res.status(200).json({
      message: "Book added successfully",
      newBook,
    });
  } catch (err) {
    res.status(500).json("Server error: " + err.message);
  }
};

/* =========================
   GET BOOKS (SEARCH)
========================= */
exports.getBooks = async (req, res) => {
  try {
    const searchKey = req.query.search || "";
    const query = {
      title: { $regex: searchKey, $options: "i" },
    };

    const allBooks = await books.find(query);
    res.status(200).json({ allBooks });
  } catch (err) {
    res.status(500).json("Server error");
  }
};

/* =========================
   HOME BOOKS (LAST 4)
========================= */
exports.gethomebook = async (req, res) => {
  try {
    const homebook = await books.find().sort({ _id: -1 }).limit(4);
    res.status(200).json({ homebook });
  } catch (err) {
    res.status(500).json("Server error");
  }
};

/* =========================
   VIEW SINGLE BOOK
========================= */
exports.viewbookdetails = async (req, res) => {
  try {
    const { id } = req.params;
    const bookdetails = await books.findById(id);

    if (!bookdetails) {
      return res.status(404).json("Book not found");
    }

    res.status(200).json({
      message: "Book details fetched",
      bookdetails,
    });
  } catch (err) {
    res.status(500).json("Server error");
  }
};

/* =========================
   ADMIN – GET ALL BOOKS
========================= */
exports.getallbookadmin = async (req, res) => {
  try {
    const response = await books.find();
    res.status(200).json({
      message: "Book details fetched",
      response,
    });
  } catch (err) {
    res.status(500).json("Server error");
  }
};

/* =========================
   BUY BOOK (STRIPE)
========================= */
exports.buyBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const email = req.payload.userMail;

    if (!bookId) {
      return res.status(400).json("Book ID is required");
    }

    const book = await books.findById(bookId);
    if (!book) {
      return res.status(404).json("Book not found");
    }

    const amount = Number(book.dprice || book.price);
    if (!amount || amount <= 0) {
      return res.status(400).json("Invalid book price");
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: book.title,
              description: `${book.author} | ${book.publisher}`,
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:5173/payment-success",
      cancel_url: "http://localhost:5173/payment-error",
      metadata: {
        bookId: book._id.toString(),
        buyer: email,
      },
    });

   res.status(200).json({
  checkoutUrl: session.url
});

  } catch (error) {
    console.error("Stripe error:", error.message);
    res.status(500).json("Stripe session creation failed");
  }
};
