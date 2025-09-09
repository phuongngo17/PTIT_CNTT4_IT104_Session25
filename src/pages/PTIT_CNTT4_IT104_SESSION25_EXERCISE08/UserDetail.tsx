import React from 'react'
import { Link, useParams } from 'react-router-dom'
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
export default function UserDetail() {
    const { id } = useParams<{ id: string }>();
    const user = users.find((item) => item.id === Number(id));
    if (!user) {
        return <h2>không tìm thấy người này</h2>
    }
    return (
        <div>
            <h2>Thông tin chi tiết</h2>
            <div>
                <p>Id:{user.id}</p>
                <p>UserName:{user.name}</p>
                <p>Email:{user.email}</p>
                <p>Address:{user.address}</p>
                <Link to="/">
                    <button>Quay lại</button>
                </Link>
            </div>
        </div>
    )
}
