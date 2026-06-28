import BookCard from "./BookCard";

const books = [
  {
    id: 1,
    title: "The Silent Echo",
    author: "Evelyn Harper",
    price: "$12.50",
    image: "/images/book1.jpg",
    badge: "Used • Very Good",
  },
  {
    id: 2,
    title: "Quantum Mechanics",
    author: "Dr. Alan Turing",
    price: "$89.00",
    image: "/images/book2.jpg",
    badge: "New",
  },
  {
    id: 3,
    title: "The Old Manor",
    author: "Julian Barnes",
    price: "$8.99",
    image: "/images/book3.jpg",
    badge: "Used • Good",
  },
  {
    id: 4,
    title: "Minimal Living",
    author: "Sarah Green",
    price: "$15.00",
    image: "/images/book4.jpg",
    badge: "Used • Like New",
  },
  {
    id: 5,
    title: "Organic Kitchen",
    author: "Chef Mario",
    price: "$22.00",
    image: "/images/book5.jpg",
    badge: "Used • Very Good",
  },
];

const RecommendedBooks = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex items-center justify-between mb-10">

        <h2 className="text-4xl font-bold">
          Recommended for You
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-7">

        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}

      </div>

    </section>
  );
};

export default RecommendedBooks;