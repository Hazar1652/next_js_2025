import Link from "next/link";
import {IComment} from "@/models/IComment";


type Props = {
    comment: IComment;
};

export const CommentComponent = ({ comment }: Props) => {
    return (
        <div>
            <Link href={`/comments/${comment.id}`}>
                {comment.id} {comment.name}
            </Link>
        </div>
    );
};
