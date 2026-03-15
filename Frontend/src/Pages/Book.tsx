import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Backend_URL } from "../../config";
import { BlogCard } from "../components/BlogCard";

export const Book = () => {
    const { id } = useParams();
    const ID = id?.slice(1);
    const [blogs, setBlogs] = useState<any>();

    useEffect(() => {
        const fetchBlogs = async () => {
            const response = await axios.get(`${Backend_URL}/api/v1/blog/library/${ID}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            setBlogs(response.data.blog);
            // alert(JSON.stringify(response.data.blog))
        };
        fetchBlogs();
    }, [id]);
    return (
        <div className="flex flex-col items-center justify-center py-10">
            <div className="max-w-4xl">
                {blogs?.map((blog: any) => (
                    <div key={blog.id}>
                        <BlogCard id={blog.id} name={blog.author.name} date={new Date()} title={blog.title} content={blog.content} ></BlogCard>
                    </div>
                ))}
            </div>
        </div>
    );
}