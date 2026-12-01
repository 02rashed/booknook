
"use client";

import { useState } from "react";

export default function AddBookForm() {
  const [bookDetails, setBookDetails] = useState({
    bookTitle: "",
    authorName: "",
    category: "Fiction",
    totalCopies: "1",
    bookImage: null,
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, type, files, value } = event.target;
    setBookDetails((currentDetails) => ({
      ...currentDetails,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const inputStyle =
    "w-full rounded-xl border border-[#e2d5c2] bg-transparent px-3 py-2 text-base outline-none transition focus:border-[#205438] focus:ring-1 focus:ring-[#205438]";

  const labelStyle = "mb-2 block text-base font-medium text-black";

  return (
    <div className="min-h-screen px-4 py-10 sm:px-8">
        <h1 className=" text-center text-3xl font-bold p-4 pb-20 text-[#07883f]">Add A Book To The Library</h1>
      <div className="mx-auto w-full max-w-3xl">
        <form onSubmit={handleSubmit} onChange={()=> setSubmitted(false)} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelStyle}>Book Title</label>
              <input
                type="text"
                name="bookTitle"
                value={bookDetails.bookTitle}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Author Name</label>
              <input
                type="text"
                name="authorName"
                value={bookDetails.authorName}
                onChange={handleChange}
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
                value={bookDetails.category}
                onChange={handleChange}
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
                value={bookDetails.totalCopies}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>
          </div>
          <div>
            <label className={labelStyle}>Book Image</label>
            <input
              type="file"
              name="bookImage"
              accept="image/*"
              onChange={handleChange}
              className={`${inputStyle} file:mr-2 file:cursor-pointer file:border-0 file:bg-transparent file:text-base`}
            />
          </div>
          <div>
            <label className={labelStyle}>Short Description</label>
            <textarea
              name="description"
              rows="3"
              value={bookDetails.description}
              onChange={handleChange}
              className={`${inputStyle} resize-y`}
            />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelStyle}>User Name</label>
              <input
                type="text"
                value="john"
                readOnly
                className={`${inputStyle} cursor-not-allowed bg-[#f1e9dc]`}
              />
            </div>

            <div>
              <label className={labelStyle}>User Email</label>
              <input
                type="email"
                value="jhon@gmail.com"
                readOnly
                className={`${inputStyle} cursor-not-allowed bg-[#f1e9dc]`}
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full rounded-xl px-4 py-3 font-semibold text-[18px] text-white transition active:scale-[0.99]"
          >
            Add Book
          </button>

        </form>
      </div>
    </div>
  );
}