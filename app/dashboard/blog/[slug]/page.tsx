import { Separator } from "@/components/ui/separator";
import { UnsplashPhoto } from "@/lib/unsplash";
import Image from "next/image";
import { SlDislike, SlLike } from "react-icons/sl";
import { v4 as uuidv4 } from "uuid";

const UNSPLASH_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

async function getImage(query: string) {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?query=${query}&client_id=${UNSPLASH_KEY}`,
    { cache: "force-cache" },
  );

  return (await res.json()) as UnsplashPhoto;
}

// function to get detail post by id
async function fetchDetailPost(id: string) {
  const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`);
  const post = await data.json();
  return post;
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // get post
  const post = await fetchDetailPost(slug);

  // get image
  const photo = await getImage(post.tags[0] ?? "blog");

  const postWithImage = {
    ...post,
    image: photo.urls.small,
    imageAlt: photo.alt_description ?? post.title,
  };

  return (
    <div>
      <div className="mx-auto flex max-w-3xl gap-8 rounded-md p-4">
        {/* TEXT */}
        <div className="flex flex-col gap-2">
          <h2 className="mb-4 text-5xl leading-18 font-semibold">
            {postWithImage.title}
          </h2>
          <Separator />
          {/* metadata */}
          <div className="flex justify-between">
            {/* reactions */}
            <div className="flex gap-2">
              <div className="text-muted-foreground flex items-center gap-2">
                <SlLike className="text-green-500" />{" "}
                {postWithImage.reactions.likes}{" "}
              </div>
              |
              <div className="text-muted-foreground flex items-center gap-2">
                <SlDislike className="text-red-500" />
                {postWithImage.reactions.dislikes}{" "}
              </div>
            </div>
            {/* tags */}
            <div className="flex gap-2">
              {postWithImage.tags.map((tag: string) => (
                <div
                  key={uuidv4()}
                  className="text-muted-foreground capitalize"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
          <Separator />
          {/* image */}
          <div className="relative mt-6 mb-4 h-50 w-100 shrink-0 overflow-hidden">
            <Image
              src={postWithImage.image}
              width={400}
              height={200}
              alt={postWithImage.imageAlt}
            />{" "}
          </div>
          {/* description */}
          <p className="text-lg tracking-wider">{postWithImage.body}</p>
        </div>
      </div>
    </div>
  );
}
