import {FC} from "react";
type PropsType = {
    params:{id:string}
}

const UserPage:FC<PropsType>  =async ({params}) => {
    const {id} = await params;
    console.log(id)

    return (
        <div>
            user page content {id}

        </div>
    );
};

export default UserPage;
