
"use client";

import { authClient } from "@/lib/auth-client";
// import { toast } from "react-hot-toast";

export default function AddBookForm() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!user) {
        toast.error("Please log in first.");
        return;
      }

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        console.error("Token Error:", error);
        toast.error("Unable to get authentication token");
        return;
      }

      const token = data.token;

      const formData = new FormData(e.target);
      const book = Object.fromEntries(formData.entries());

      book.totalCopies = Number(book.totalCopies);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/allbooks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(book),
      });

      const result = await res.json();

      if (!res.ok) {
        return;
      }
      e.target.reset();

    } catch (error) {
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-[#e2d5c2] bg-transparent px-3 py-2 text-base outline-none transition focus:border-[#205438] focus:ring-1 focus:ring-[#205438]";

  const labelStyle =
    "mb-2 block text-base font-medium text-black";

  return (
    <div className="min-h-screen px-4 py-10 sm:px-8">
      <h1 className="text-center text-3xl font-bold p-4 pb-20 text-[#07883f]">
        Add A Book To The Library
      </h1>

      <div className="mx-auto w-full max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelStyle}>Book Title</label>
              <input
                type="text"
                name="bookTitle"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Author Name</label>
              <input
                type="text"
                name="authorName"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelStyle}>Category</label>
              <select
                name="category"
                className={inputStyle + " bg-white text-black"}
              >
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Technology">Technology</option>
                <option value="Biography">Biography</option>
              </select>
            </div>

            <div>
              <label className={labelStyle}>Total Copies</label>
              <input
                type="number"
                name="totalCopies"
                min="1"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelStyle}>Book Image URL</label>
            <input
              type="url"
              name="bookImage"
              placeholder="Image URL"
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Short Description</label>
            <textarea
              name="description"
              rows="3"
              className={`${inputStyle} resize-y`}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelStyle}>User Name</label>
              <input
                type="text"
                name="userName"
                value={user?.name || ""}
                readOnly
                placeholder={isPending ? "Loading..." : "User name"}
                className={`${inputStyle} cursor-not-allowed bg-[#f1e9dc]`}
              />
            </div>

            <div>
              <label className={labelStyle}>User Email</label>
              <input
                type="email"
                name="userEmail"
                value={user?.email || ""}
                readOnly
                placeholder={isPending ? "Loading..." : "User email"}
                className={`${inputStyle} cursor-not-allowed bg-[#f1e9dc]`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending || !user}
            className="btn btn-primary w-full rounded-xl px-4 py-3 font-semibold text-[18px] text-white transition active:scale-[0.99] disabled:opacity-50"
          >
            Add Book
          </button>

        </form>
      </div>
    </div>
  );
}
