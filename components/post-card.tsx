import { PostResponse } from "@/lib/posts";
import Image from "next/image";
import { SlDislike, SlLike } from "react-icons/sl";
import { v4 as uuidv4 } from "uuid";
import { Card } from "./ui/card";

export default function PostCard({
  id = 0,
  title = "Default Title",
  body = "Default Description",
  tags = ["default tag"],
  reactions = { likes: 0, dislikes: 0 },
  views = 0,
  userId = 0,
  image,
  imageAlt = "Post image",
}: PostResponse) {
  return (
    <Card className="max-w-2xl p-6">
      <div className="flex gap-4">
        {/* TEXT */}
        <div className="flex flex-col gap-2">
          <h2 className="line-clamp-1 text-xl font-semibold tracking-wider">
            {title}
          </h2>
          <p className="text-muted-foreground line-clamp-2 tracking-wide md:line-clamp-3">
            {body}
          </p>
          {/* metadata */}
          <div className="flex justify-between text-xs md:text-sm">
            {/* reactions */}
            <div className="flex gap-2">
              <div className="text-muted-foreground flex items-center gap-2">
                <SlLike className="text-green-500" /> {reactions.likes}{" "}
              </div>
              |
              <div className="text-muted-foreground flex items-center gap-2">
                <SlDislike className="text-red-500" />
                {reactions.dislikes}{" "}
              </div>
            </div>
            {/* tags */}
            <div className="flex gap-2">
              {tags.map((tag) => (
                <div
                  key={uuidv4()}
                  className="text-muted-foreground capitalize"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* IMAGE */}
        <div className="relative h-25 w-37.5 shrink-0 overflow-hidden md:h-30 md:w-50">
          <Image src={image} width={200} height={120} alt={imageAlt} />{" "}
        </div>
      </div>
    </Card>
  );
}
