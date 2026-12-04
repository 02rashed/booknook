"use client";
import { authClient } from "@/lib/auth-client";

const BorrowNow = ({book}) => {
      const { data: session } = authClient.useSession();
      const user = session?.user;

        const handleBorrow = async (e) => {
        e.preventDefault();
        const borrowData = {
            bookTitle: book?.name,
            userId: user?.name,
            email: user?.email,
            ...book, 
        }
        console.log(borrowData);
        const res = await fetch("http://localhost:5000/borrows", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(borrowData)
        });
        const borrowResponse = await res.json();
        console.log(borrowResponse);
    }
    return (
        <div>
            <button
            onClick={handleBorrow}
            disabled={book.totalCopies <= 0}
            type="submit"
            className="w-full bg-[#07883f] cursor-pointer hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-4 rounded-lg transition duration-300 flex items-center justify-center gap-3"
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

            {book.totalCopies > 0 ? "Borrow Book" : "Unavailable"}
          </button>
        </div>
    );
};

export default BorrowNow;