

import FriendCard from '@/ui/FriendCard';
import React from 'react';



const dataPromise = async function () {
  const res = await fetch("http://localhost:3000/friends.json");
  const data = await res.json();
  return data;
};


const Friends = async () => {
    const friends = await dataPromise();
    

    return (
        <div className='container mx-auto space-y-5'>
            <h1 className='font-semibold text-3xl'>Your Friends</h1>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>

               {
                   (friends).map((friend, ind) => {
            return <FriendCard key={ind} friend={friend} /> ;
          })} 
            </div>


            
        </div>
    );
};

export default Friends;