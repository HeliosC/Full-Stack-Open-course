const totalLikes = (blogs) => {
    return blogs.reduce((total, blog) => total + blog.likes, 0)
}

const favouriteBlog = (blogs) => {
    if(blogs.length < 1 ) return undefined

    const { title, author, likes } = blogs.reduce(
        (favouriteBlog, blog) => blog.likes > favouriteBlog.likes ? blog : favouriteBlog,
        { likes: Number.MIN_VALUE }
    )

    return { title, author, likes }
}

const mostBlogs = (blogs) => {
    if(blogs.length < 1 ) return undefined

    const blogsByAuthor = {}
    blogs.forEach(blog => {
        blogsByAuthor[blog.author] = (blogsByAuthor[blog.author] ?? 0) + 1
    })

    const [author, blogCount] = Object.entries(blogsByAuthor).reduce(
        (previous, current) => current[1] > previous[1] ? current : previous,
        [undefined, Number.MIN_VALUE]
    )

    return { author, blogs: blogCount }
}

const mostLikes = (blogs) => {
    if(blogs.length < 1 ) return undefined

    const likesByAuthor = {}
    blogs.forEach(blog => {
        likesByAuthor[blog.author] = (likesByAuthor[blog.author] ?? 0) + blog.likes
    })

    const [author, likes] = Object.entries(likesByAuthor).reduce(
        (previous, current) => current[1] > previous[1] ? current : previous,
        [undefined, Number.MIN_VALUE]
    )

    return { author, likes }
}

module.exports = {
    totalLikes,
    favouriteBlog,
    mostBlogs,
    mostLikes
}