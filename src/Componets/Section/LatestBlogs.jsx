import React from "react";
import "./LatestBlogs.css";

const LatestBlogs = () => {
  const blogs = [
    {
      id: 1,
      img: "https://preview.colorlib.com/theme/coloshop/images/blog_1.jpg",
      title: "Here are the trends I see coming this fall",
      author: "Admin",
      date: "Dec 01, 2017",
      link: "#",
    },
    {
      id: 2,
      img: "https://preview.colorlib.com/theme/coloshop/images/blog_2.jpg",
      title: "Here are the trends I see coming this fall",
      author: "Admin",
      date: "Dec 01, 2017",
      link: "#",
    },
    {
      id: 3,
      img: "https://preview.colorlib.com/theme/coloshop/images/blog_3.jpg",
      title: "Here are the trends I see coming this fall",
      author: "Admin",
      date: "Dec 01, 2017",
      link: "#",
    },
  ];

  return (
    <section className="latest-blogs">
      <h2 className="section-title">Latest Blogs</h2>
      <div className="underline"></div>
      <div className="blogs-container">
        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <img src={blog.img} alt={blog.title} className="blog-image" />
            <div className="blog-overlay">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-meta">
                By {blog.author} | {blog.date}
              </p>
              <a href={blog.link} className="read-more">
                Read more
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestBlogs;
