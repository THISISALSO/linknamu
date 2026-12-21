import Image from "next/image";
import type { Profile as ProfileData } from "@/data/profile";

export default function Profile({ profile }: { profile: ProfileData }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={176}
        height={176}
        priority
        className="size-40 rounded-full object-cover ring-4 ring-white shadow-md sm:size-44"
      />
      <h1 className="mt-6 text-xl font-bold sm:text-2xl">{profile.name}</h1>
      <p className="mt-1 text-sm text-neutral-600 sm:text-base">{profile.bio}</p>
    </header>
  );
}
