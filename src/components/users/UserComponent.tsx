import Link from "next/link";
import {IUser} from "@/models/IUser";


type Props = {
    user: IUser;
};

export const UserComponent = ({ user }: Props) => {
    return (
        <div>
            <Link href={`/users/${user.id}`}>
                {user.id} {user.name}
            </Link>
        </div>
    );
};
