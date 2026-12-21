import Image from "next/image";
import type { Profile as ProfileData } from "@/data/profile";

export default function Profile({ profile }: { profile: ProfileData }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색 그림자로 사진이 살짝 떠 보이게 합니다 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(160,90,50,0.45),0_2px_6px_rgba(160,90,50,0.12)]">
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={256}
          height={256}
          priority
          className="size-28 rounded-full object-cover sm:size-32"
        />
      </div>
      <h1 className="mt-6 text-[22px] font-bold tracking-tight sm:text-2xl">
        {profile.name}
      </h1>
      <p className="mt-1.5 text-[15px] text-[#8a7366]">{profile.bio}</p>
    </header>
  );
}
