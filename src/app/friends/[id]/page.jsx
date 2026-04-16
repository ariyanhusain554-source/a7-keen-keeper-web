import Image from "next/image";
import React from "react";
import { BiPhoneCall } from "react-icons/bi";
import { BsChatText } from "react-icons/bs";
import { MdVideoCameraFront } from "react-icons/md";

const dataPromise = async function () {
  const res = await fetch("http://localhost:3000/friends.json");
  const data = await res.json();
  return data;
};

const FriendDetails = async ({ params }) => {
  const friends = await dataPromise();
  const { id } = await params;
  const friend = friends.find((f) => f.id === parseInt(id));

  if (!friend) {
    return {
      title: `Not found - keen keeper`,
    };
  }

  return (
    <div className="container mx-auto p-4 grid grid-cols-5 gap-4 my-5">
      <div className=" grid col-span-2 items-center">
        <div className="card bg-base-100 shadow-sm rounded-lg">
          <figure className="px-10 pt-10">
            <Image
              src={friend.picture}
              alt={`pictures of ${friend.name}`}
              width={50}
              height={50}
              className="flex justify-center rounded-full object-cover "
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{friend.name}</h2>
            <div className="flex items-center gap-2">
              {friend.tags.map((tag, ind) => {
                return (
                  <span key={ind} className="bg-blue-400 rounded-2xl p-2">
                    {tag}
                  </span>
                );
              })}
            </div>

            <div>
              {friend.status === "on_track" && (
                <p className="bg-green-700 text-white p-2 rounded-2xl">
                  On track!
                </p>
              )}
              {friend.status === "due_soon" && (
                <p className="bg-yellow-700 text-white p-2 rounded-2xl">
                  Due soon!
                </p>
              )}
              {friend.status === "overdue" && (
                <p className="bg-red-700 text-white p-2 rounded-2xl">
                  Overdue!
                </p>
              )}
            </div>

            <p className="text-gray-500">"{friend.bio}"</p>
            <p className="text-lg ">
              Preferred Communication:{" "}
              <span className="font-bold underline">{friend.email}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-5 w-full rounded-lg p-3">
          <button className="btn bg-base-300">⏰ Snooze 2 Weeks</button>
          <button className="btn bg-base-300">📦 Archive</button>
          <button className="btn bg-base-300">🗑️ Delete</button>
        </div>
      </div>

      <div className="grid col-span-3 items-center">

        <div className="flex items-center w-full gap-5">

            <div className="card bg-base-100 shadow p-3 rounded-2xl">
                <span className="text-center font-semibold text-2xl">{friend.days_since_contact}</span><br />
                Days Since Contact    
            </div>
            <div className="card bg-base-100 shadow p-3 rounded-2xl">
                <span className="text-center font-semibold text-2xl">{friend.goal}</span><br />
               Goal (Days)  
            </div>
            <div className="card bg-base-100 shadow p-3 rounded-2xl">
                <span className="text-center font-semibold text-2xl">{friend.next_due_date}</span><br />
              Next Due  
            </div>



        </div>

        <div className="card shadow rounded-2xl p-9">

<h2>Quick Check-In</h2>

<div className="flex items-center justify-between gap-5 mt-5">

    <button className="flex flex-col gap-2 text-center text-xl rounded-2xl w-2/3 bg-slate-300 p-5"><span className="items-center"><BiPhoneCall /></span>Call</button>
    <button className="flex flex-col gap-2 text-center text-xl rounded-2xl w-2/3 bg-slate-300 p-5"><span className="items-center"><BsChatText /></span>Text</button>
    <button className="flex flex-col gap-2 text-center text-xl rounded-2xl w-2/3 bg-slate-300 p-5"><span className="items-center"><MdVideoCameraFront /></span>Video</button>


</div>



        </div>





      </div>
    </div>
  );
};

export default FriendDetails;
