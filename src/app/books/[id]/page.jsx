import Image from "next/image";
import { notFound } from "next/navigation";

const Page = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`http://localhost:5000/allbooks/${id}`);
  if (!res.ok) {
    notFound();
  }

  const book = await res.json();
  console.log(book);

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Left Side - Book Image */}
        <div>
          <div className="bg-gray-100 rounded-2xl h-[450px] md:h-[550px] flex items-center justify-center p-8 relative">
            <span className="absolute top-5 left-5 bg-[#07883f] text-white text-sm px-4 py-1 rounded-full">
              Book Details
            </span>
            <Image
              src={book.bookImage}
              alt={book.bookTitle}
              width={400}
              height={500}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex justify-between items-center mt-5 text-sm text-gray-500">
            <p>{book.bookTitle}</p>
            <p>BookNook Collection</p>
          </div>
        </div>

        {/* Right Side - Book Information */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {book.bookTitle}
          </h1>

          <p className="text-lg text-gray-500 mb-5">By {book.authorName}</p>

          {/* Category */}
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-green-100 text-[#07883f] px-4 py-2 rounded-full text-sm font-semibold">
              {book.category}
            </span>
          </div>

          {/* Copies */}
          <div className="border-y border-gray-200 py-5 mb-6">
            <p className="text-sm text-gray-500 mb-2">Total Available Copies</p>

            <h2 className="text-3xl font-bold text-gray-900">
              {book.totalCopies}
            </h2>

            <p className="text-sm text-green-600 mt-2">
              {book.totalCopies > 0
                ? "Available for borrowing"
                : "Currently unavailable"}
            </p>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3">About This Book</h3>

            <p className="text-gray-600 leading-7">{book.shortDescription}</p>
          </div>

          {/* Add to My Books Button */}
          <button
            disabled={book.totalCopies <= 0}
            className="w-full bg-[#07883f] hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-4 rounded-lg transition duration-300 flex items-center justify-center gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>

            {book.totalCopies > 0 ? "Add to My Books" : "Unavailable"}
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">
            Discover your next favorite read with BookNook.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
