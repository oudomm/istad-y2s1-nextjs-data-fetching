import PostCard from "@/components/post-card";
import { DummyJsonResponse } from "@/lib/posts";
import { UnsplashPhoto } from "@/lib/unsplash";
import Link from "next/link";

const UNSPLASH_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

async function getImage(query: string) {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?query=${query}&client_id=${UNSPLASH_KEY}`,
    { cache: "force-cache" },
  );

  return (await res.json()) as UnsplashPhoto;
}

export default async function Dashboard() {
  const BASE_API = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${BASE_API}/posts`);
  const data: DummyJsonResponse = await res.json();

  const postsWithImage = await Promise.all(
    data.posts.map(async (post) => {
      const photo = await getImage(post.tags[0] ?? "blog");

      return {
        ...post,
        image: photo.urls.small,
        imageAlt: photo.alt_description ?? post.title,
      };
    }),
  );

  return (
    <div>
      <h2 className="pb-14 text-center text-4xl font-bold">
        Welcome to Simple Blog
      </h2>
      <div className="grid grid-cols-1 justify-items-center gap-8">
        {postsWithImage.map((post) => (
          <Link key={post.id} href={`/dashboard/blog/${post.id}`}>
            <PostCard
              id={post.id}
              title={post.title}
              body={post.body}
              tags={post.tags}
              reactions={post.reactions}
              views={post.views}
              userId={post.userId}
              image={post.image}
              imageAlt={post.imageAlt}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
