import React from 'react';
import Link from 'next/link';
import LoginForm from '@/app/_components/LoginForm';

const LoginPage = () => {
    return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-lg shadow-md">
        <h1 className='text-2xl font-bold mb-6'>Login</h1>
        <LoginForm />
        <p className='text-sm text-gray-600'>
            Don't have an account{" "}
        </p>
        <div className="mt-4 text-center">
            <Link href="/register" className="text-blue-500 hover:underline">Register</Link>
        </div>
    </div>
    );
};

export default LoginPage;

// import React from 'react';
// import Link from 'next/link';
// import LoginForm from '@/app/_components/LoginForm';

// const LoginPage = () => {
//   return (
//     <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-lg shadow-md">
//       <h1 className='text-2xl font-bold mb-6'>Login</h1>
      
//       {/* The actual form logic lives here */}
//       <LoginForm />

//       {/* Improved Layout: Text and Link are now grouped together */}
//       <div className="mt-4 text-center text-sm text-gray-600">
//         <p>
//           Don&apos;t have an account?{" "}
//           <Link href="/register" className="text-blue-500 hover:underline">
//             Register
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;