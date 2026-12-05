
import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const Page = async () => {
  const requestHeaders = await headers();

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  const user = session?.user;

  if (!user) {
    return (
      <div className="text-center py-10">
        Please log in to see your borrowed books.
      </div>
    );
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/my-borrows/${encodeURIComponent(user.email)}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch borrowed books");
  }

  const myBorrows = await res.json();

  async function handleRemove(formData) {
    "use server";

    const borrowId = formData.get("borrowId");

    if (!borrowId) {
      throw new Error("Borrow ID is missing");
    }

    const deleteRes = await fetch(
      `http://localhost:5000/my-borrows/${borrowId}`,
      {
        method: "DELETE",
        cache: "no-store",
      }
    );

    const result = await deleteRes.json();

    console.log("Delete response:", result);

    if (!deleteRes.ok) {
      throw new Error(
        result.message || "Failed to delete borrowed book"
      );
    }

    if (result.deletedCount === 0) {
      throw new Error("No matching borrowed book found in MongoDB");
    }

    revalidatePath("/borrows");
    redirect("/borrows");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pb-10">
      <h1 className="text-center text-3xl font-bold p-4 pb-12 text-[#07883f]">
        My Books
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {myBorrows.map((borrow) => (
          <div
            key={borrow._id}
            className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition"
          >
            <div className="flex gap-4 p-4">
              <img
                src={borrow.bookImage}
                alt={borrow.bookTitle}
                width={112}
                height={160}
                className="w-28 h-40 object-cover rounded-md shadow-sm"
              />

              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-[#07883f] bg-green-50 px-2 py-1 rounded-full">
                  {borrow.category}
                </span>

                <h2 className="text-lg font-bold text-gray-800 mt-3">
                  {borrow.bookTitle}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  By {borrow.authorName}
                </p>

                <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                  {borrow.shortDescription}
                </p>
              </div>
            </div>

            <div className="border-t px-4 py-3 flex justify-between items-center gap-2">
              <div className="text-sm">
                <span className="text-gray-500">Copies: </span>
                <span className="font-semibold text-[#07883f]">
                  {borrow.totalCopies}
                </span>
              </div>

              <div className="flex gap-2">
                <Link
                  href={`/books/${borrow.id}`}
                  className="px-3 py-1.5 text-sm font-medium rounded-md bg-[#07883f] text-white hover:bg-green-700 transition"
                >
                  Read
                </Link>

                <form action={handleRemove}>
                  <input
                    type="hidden"
                    name="borrowId"
                    value={String(borrow._id)}
                  />

                  <button
                    type="submit"
                    className="px-3 py-1.5 cursor-pointer text-sm font-medium rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition"
                  >
                    Remove
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>

      {myBorrows.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          You haven&apos;t borrowed any books yet.
        </p>
      )}
    </div>
  );
};

export default Page;
