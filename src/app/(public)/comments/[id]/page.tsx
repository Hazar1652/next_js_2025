import {FC} from "react";
type PropsType = {
    params:{id:string}
}

const CommentsPage:FC<PropsType>  =async ({params}) => {
    const {id} = await params;
    console.log(id)

    return (
        <div>
           Comment page content {id}

        </div>
    );
};

export default CommentsPage;
