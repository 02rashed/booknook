"use client";
import React from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const Page = () => {
 const handleSubmit = async(e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());
    const { data, error } = await authClient.signIn.email({
      ...user,
    });
    if (data) {
      redirect("/");
    }
    if (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f5f0] px-4 pt-6 pt-20 text-[18px]">
      <div className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Sign In</h1>
          <p className="mt-1 text-[#829087]">
            Sign in to your account to manage your book collection and explore
            new titles.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e1e9e2] bg-[#fbfdfb] p-6">
          <form onSubmit={handleSubmit} className="space-y-3">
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

            <button
              type="submit"
              className="btn mt-1 w-full border-none bg-[#07883f] text-white hover:bg-[#067535]"
            >
              Sign In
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
              Sign in with Google
            </button>

            <button className="btn btn-outline text-blue-500 btn-sm py-5">
              ◉ GitHub
              <br />
              Sign in with GitHub
            </button>
          </div>

          <div className="mt-4 text-center text-blue-500 text-sm text-[#829087]">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[#07883f] underline">
              Sign up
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
