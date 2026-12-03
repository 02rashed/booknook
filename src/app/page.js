import Image from "next/image";
import Featured from "@/components/featuredBooks";

export default function Home() {
  return (
    <div>
      <div className="flex justify-between max-w-7xl p-4 text-center">
        <Image
          src="/reading.jpg"
          alt="Reading"
          width={500}
          height={350}
          className="mx-auto mt-10 rounded-lg shadow-lg"
        />
        <div className ="w-120 text-xl p-15 text-gray-700 mt-10 ml-10">
         <span className="font-bold text-[32px] text-blue-500">Welcome to BookNook,</span>
        <p>Your personal library management system.</p> 
           Here, you can add, view, and manage your book collection with ease. 
           Start by adding a new book to your library or explore the existing collection.
        </div>
      </div>
      <Featured />
    </div>
  );
}
