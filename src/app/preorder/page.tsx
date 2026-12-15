import Link from "next/link";

export default function Preorder() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 gap-8 bg-gray-800">
      <h1 className="text-3xl font-bold mb-4 text-white">Preorder Action Stopwatch</h1>
      <p className="text-lg text-center max-w-xl text-gray-300">
        Preordering will be available soon. Please sign up for our newsletter to get notified when preorders open!
      </p>
      <p className="text-xl font-semibold text-center text-yellow-400 mt-4">
        I&apos;m not there yet
      </p>
      <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
        Back to Home
      </Link>
    </div>
  );
} 