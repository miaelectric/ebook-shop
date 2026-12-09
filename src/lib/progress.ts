import { Redis } from "@upstash/redis";

// 회원별 '어디까지 읽었나' 저장소 (Upstash Redis, Vercel Marketplace).
// 키: progress:<로그인 제공자>:<제공자 회원 번호>  (해시, 필드 = 책 id)
// 위치는 쪽 번호가 아니라 문단 번호로 저장한다. 한 쪽 글자 수를 바꿔도 같은 곳으로 돌아오게.

export type Progress = {
  para: number; // 그 쪽의 첫 문단 번호
  updatedAt: number; // ms
};

let redis: Redis | null | undefined;

/** Redis 연결. 환경 변수가 없으면 null (그때는 브라우저에만 저장된다) */
function getRedis(): Redis | null {
  if (redis !== undefined) return redis;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  redis = url && token ? new Redis({ url, token }) : null;
  return redis;
}

export const progressEnabled = () => getRedis() !== null;

const key = (userId: string) => `progress:${userId}`;

export async function getProgress(userId: string, bookId: string): Promise<Progress | null> {
  const r = getRedis();
  if (!r) return null;
  return (await r.hget<Progress>(key(userId), bookId)) ?? null;
}

export async function saveProgress(userId: string, bookId: string, p: Progress): Promise<void> {
  const r = getRedis();
  if (!r) return;
  await r.hset(key(userId), { [bookId]: p });
}
