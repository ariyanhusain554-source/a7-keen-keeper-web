import React from 'react';



const dataPromise = async function () {
  const res = await fetch("/friends.json");
  const data = await res.json();
  return data;
};


const Friends = () => {
    const friends = dataPromise();
    
console.log();
    return (
        <div className='container mx-auto'>
            <h1 className='font-semibold text-3xl'>Your Friends</h1>


            
        </div>
    );
};

export default Friends;