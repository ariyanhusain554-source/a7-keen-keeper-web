import Image from "next/image";
import Link from "next/link";
import React from "react";

const FriendCard = ({ friend , ind }) => {
  return (
    <Link href={`/friends/${friend.id}`} key={ind}>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <Image
            src={friend.picture}
            alt={`pictures of ${friend.name}`}
            width={100}
            height={100}
            className="flex justify-center rounded-full "
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{friend.name}</h2>
          <p className="text-zinc-400">
            {friend.days_since_contact} days since last contact
          </p>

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
              <p className="bg-red-700 text-white p-2 rounded-2xl">Overdue!</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FriendCard;
