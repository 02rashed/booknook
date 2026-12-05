import Link from "next/link";

const Page = async () => {
    const allbooks = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/allbooks`);
    const books = await allbooks.json();

    return (
        <div className="max-w-7xl mx-auto px-5 py-10">

            <h1 className="text-center text-3xl font-bold pb-12 text-[#07883f]">
                ALL BOOKS
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {books.map((book) => (
                    <div
                        key={book._id}
                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 border border-gray-100"
                    >
                        {/* Book Image */}
                        <div className="h-64 bg-gray-100 flex items-center justify-center p-4">
                            <img
                                src={book.bookImage}
                                alt={book.bookTitle}
                                className="h-full w-auto max-w-full object-contain"
                            />
                        </div>

                        {/* Book Information */}
                        <div className="p-5">

                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
                                    {book.category}
                                </span>

                                <span className="text-sm text-gray-500">
                                    Copies: {book.totalCopies}
                                </span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-800 mb-2">
                                {book.bookTitle}
                            </h2>

                            <p className="text-sm text-gray-500 mb-3">
                                By {book.authorName}
                            </p>

                            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                                {book.shortDescription}
                            </p>
                            <Link href={`/books/${book._id}`}>
                                <button className="mt-5 w-full bg-[#07883f] hover:bg-green-700 cursor-pointer text-white font-semibold py-2.5 rounded-lg transition duration-300">
                                    View Details
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default Page;
