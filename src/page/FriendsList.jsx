import { useEffect, useState } from "react"


const FriendsList = () => {
    const [data, setData] = useState([]);

    const fetchFriend = async () => {
        let url = "https://jsonplaceholder.typicode.com/users"
        let res = await fetch(url)
        let data = await res.json();
        console.log(data);
        setData(data);
    }

    useEffect(() => {
        fetchFriend();
    }, [])

    return (
        <div >
            <h1>
                데이터임
            </h1>

            {data.map((item) => (
                <div key={item?.id} className="p-2 border-b">
                    <p><strong>이름:</strong> {item?.name}</p>
                    <p><strong>유저명:</strong> {item?.username}</p>
                    <p><strong>이메일:</strong> {item?.email}</p>
                    <p><strong>도시:</strong> {item?.address?.city}</p>
                </div>
            ))}
        </div>

    )
}

export default FriendsList;
