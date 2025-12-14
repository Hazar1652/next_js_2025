import Link from "next/link";
import { IPost } from "@/models/IPost";

type Props = {
    post: IPost;
};

export const PostComponent = ({ post }: Props) => {
    return (
        <div>
            <Link href={`/posts/${post.id}`}>
                {post.id} {post.title}
            </Link>
        </div>
    );
};
