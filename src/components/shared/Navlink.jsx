'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';


const Navlink = ({href , children}) => {
    const pathName = usePathname();
    
    
    
    return (
           <Link
      href={href}
      className={`flex items-center gap-1 font-semibold ${pathName === href ? "text-white bg-green-800 p-2 rounded-lg" : ""}`}
    >
    {children}
    </Link>
     
    );
};

export default Navlink;