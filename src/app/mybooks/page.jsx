import React from "react";

const Page = async () => {
  // const mybook = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-books`);
  // const book = await mybook.json();
  return (
    <div>
      <h1 className=" text-center text-3xl font-bold p-4 pb-20 text-[#07883f]">
        My Books
      </h1>
      {/* <div className="max-w-7xl mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {book.map((book) => (
            <div
              key={book._id}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div className="flex gap-4 p-4">
                <img
                  src={book.bookImage}
                  alt={borrow.bookTitle}
                  width={112}
                  height={160}
                  className="w-28 h-40 object-cover rounded-md shadow-sm"
                />

                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-[#07883f] bg-green-50 px-2 py-1 rounded-full">
                    {book.category}
                  </span>

                  <h2 className="text-lg font-bold text-gray-800 mt-3">
                    {book.bookTitle}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    By {book.authorName}
                  </p>

                  <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                    {book.shortDescription}
                  </p>
                </div>
              </div>

              <div className="border-t px-4 py-3 flex justify-between items-center gap-2">
                <div className="text-sm">
                  <span className="text-gray-500">Copies: </span>
                  <span className="font-semibold text-[#07883f]">
                    {book.totalCopies}
                  </span>
                </div>

                <form action={handleRemove}>
                  <input type="hidden" name="bookId" value={String(book._id)} />

                  <button
                    type="submit"
                    className="px-3 py-1.5 cursor-pointer text-sm font-medium rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition"
                  >
                    Remove
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
};
export default Page;
