// "use client";
import React from 'react';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { getSession } from '../_lib/session';


const Navbar = async () => {
    const session = await getSession();
    
  return ( 
  <nav className="bg-white shadow-sm">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
        Contact Manager
        </Link>
    <div className="flex  items-center space-x-4">
      {session ? (
        <>
            <Link href="/contact" className="hover:text-blue-600 mr-8">
            Contacts
            </Link>
            <LogoutButton />
        </>
      ) : (
        <>
            <Link href="/login" className="hover:text-blue-600 mr-5">
            Login
            </Link> 
            <Link href="/register" className="hover:text-blue-600">
            Register
            </Link>
        </>
      )}  
    </div>
    </div>
  </nav>
  );
};

export default Navbar;

// import React from 'react';
// import Link from 'next/link';
// import LogoutButton from './LogoutButton';
// import { getSession } from '../_lib/session';

// const Navbar = async () => {
//   const session = await getSession();

//   return (
//     <nav className="bg-white shadow-sm">
//       {/* Container starts here. It uses 'justify-between' to push items to edges */}
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
//         {/* LEFT SIDE: Logo */}
//         <Link href="/" className="text-xl font-bold text-blue-600">
//           Contact Manager
//         </Link>

//         {/* RIGHT SIDE: Navigation Links */}
//         <div className="flex items-center space-x-4">
//           {session ? (
//             <>
//               {/* If Logged In: Show Contacts & Logout */}
//               <div className="flex items-center gap-4">
//                  <span className="text-sm text-gray-500">
//                     Hello, {session.name || 'User'}
//                  </span>
//                  <Link href="/contact" className="hover:text-blue-600 font-medium">
//                     Contacts
//                  </Link>
//                  <LogoutButton />
//               </div>
//             </>
//           ) : (
//             <>
//               {/* If Logged Out: Show Login & Register */}
//               <Link href="/login" className="hover:text-blue-600 font-medium">
//                 Login
//               </Link> 
//               <Link href="/register" className="hover:text-blue-600 font-medium">
//                 Register
//               </Link>
//             </>
//           )}  
//         </div>

//       </div> {/* Container ends here */}
//     </nav>
//   );
// };

// export default Navbar;