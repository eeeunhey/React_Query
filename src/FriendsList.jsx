import { useEffect, useState } from "react"


 const FriendsList = () => {
    const [data, setData] = useState("");

    const fatchFriend = async () => {
        let url = "https://jsonplaceholder.typicode.com/users"
        let res = await fetch(url)
        let data = await res.json();
        console.log(data);
        setData(data);
    }

    useEffect(() => {
        fatchFriend();
    }, [])

    return (
        <div>
            <h1>
                데이터임
            </h1>

            <div>
                {data.map((item) => (
                   <p>{item?.username}</p> 
                ))}
            </div>

        </div>
    )
}

export default FriendsList;
