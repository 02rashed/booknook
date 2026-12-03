'use client'
import React from 'react';
import Link from 'next/link';

const Page = () => {

    const handleSubmit = async(e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());
    console.log(user);
  };
    

    return (
        <div className="min-h-screen bg-[#f0f5f0] px-4 pt-6 pt-20 text-[18px]">
      <div className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <p className="mt-1 text-[#829087]">
            Create an account and Explore a world of books.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e1e9e2] bg-[#fbfdfb] p-6">
          <form className="space-y-3" onSubmit={handleSubmit}>
            
            <div>
              <label className="mb-1 block">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="input w-full bg-transparent"
                required
              />
            </div>
            
            <div>
              <label className="mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="input w-full bg-transparent"
                required
              />
            </div>

            <div>
              <label className="mb-1 block">Password</label>
              <input
                type="password"
                name="password"
                placeholder="At least 8 characters"
                className="input w-full bg-transparent"
                required
              />
            </div>
            <div>
              <label className="mb-1 block">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                className="input w-full bg-transparent"
                required
              />
            </div>

            <button
              type="submit"
              className="btn mt-1 w-full border-none bg-[#07883f] text-white hover:bg-[#067535]"
            >
              Sign Up
            </button>
          </form>

          <div className="my-4 flex items-center gap-4">
            <hr className="flex-1 border-[#e1e7e2]" />
            <span className="text-sm">Or</span>
            <hr className="flex-1 border-[#e1e7e2]" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button className="btn btn-outline text-blue-500 btn-sm py-5">
              🇬 Google
              <br />
              Sign Up with Google
            </button>

            <button className="btn btn-outline text-blue-500 btn-sm py-5">
              ◉ GitHub
              <br />
                Sign Up with GitHub
            </button>
          </div>

          <div className="mt-4 text-center text-blue-500 text-sm text-[#829087]">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[#07883f] underline">
              Sign Up
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-[#829087] underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
    );
  };

export default Page;