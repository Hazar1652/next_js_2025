import {FC} from "react";
type PropsType = {
    params:{id:string}
}

const PostsPage:FC<PropsType>  =async ({params}) => {
    const {id} = await params;
    console.log(id)

    return (
        <div>
           Posts page content {id}

        </div>
    );
};

export default PostsPage;
