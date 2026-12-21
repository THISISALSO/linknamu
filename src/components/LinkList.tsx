"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

// 처음에는 모두 0회로 보여 주고, /api/clicks 응답이 오면 실제 값으로 바꿉니다.
// 이 화면에서 누른 클릭은 따로 더해 두어서, 응답이 늦게 와도 숫자가 줄어들지 않습니다.
export default function LinkList({ links }: { links: LinkItem[] }) {
  const [fetched, setFetched] = useState<Record<string, number>>({});
  const [localClicks, setLocalClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Record<string, number>) => setFetched(data))
      .catch((error) => {
        if (controller.signal.aborted) return;
        // 불러오기에 실패하면 0회 표시를 그대로 둡니다.
        console.error("클릭 수를 불러오지 못했습니다:", error);
      });

    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={(fetched[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onOpen={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
