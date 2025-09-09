import React from 'react'
import { Link } from 'react-router-dom'
const users = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        email: "nva@gmail.com",
        address: "Hà Nội"
    },
    {
        id: 2,
        name: "Nguyễn Văn B",
        email: "nvb@gmail.com",
        address: "Hà Nam"
    },
    {
        id: 3,
        name: "Nguyễn Văn C",
        email: "nvc@gmail.com",
        address: "Ninh Bình"
    }
]
export default function ListUser() {
    return (
        <div style={{display:"flex",gap:"20px"}}>
            {users.map((item) => (
                <div>
                    <p>Id:{item.id}</p>
                    <p>UserName:{item.name}</p>
                    <p>Email:{item.email}</p>
                    <p>Address:{item.address}</p>
                    <Link to={`/user/${item.id}`}>
                        <button>Xem chi tiết</button>
                    </Link>
                </div>
            ))}
        </div>
    )
}
