import Link from "next/link";
import Image from "next/image";


export default function HomePage() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to Contact Manager
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Manage your contacts efficiently and securely.
      </p>
      <Image src="/contacts.png"
      alt="Contact Manager Illustration" width={300} height={400} className="mx-auto mb-8 rounded-lg shadow-lg" />
      <div className="space-x-4">
        <Link 
          href="/login" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
        <Link 
          href="/register" 
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
        >
          Register
        </Link>
      </div>
    </div>
  );
}