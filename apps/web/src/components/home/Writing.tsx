import { Link } from "react-router-dom"
import { Card, pillClass, RowArrow, rowClass, RowText } from "@/components/common/Card"
import { usePosts } from "@/lib/usePosts"

// Only rendered once real posts exist in the CMS.
export function Writing() {
  const posts = usePosts()
  if (!posts?.length) return null

  return (
    <Card
      id="writing"
      title="Writing"
      action={
        <Link to="/writing" className={pillClass}>
          All posts
        </Link>
      }
    >
      {posts.slice(0, 3).map((post) => (
        <Link key={post.id} to={`/writing/${post.slug}`} className={rowClass}>
          <RowText title={post.title}>
            {post.date} · {post.readTime}
          </RowText>
          <RowArrow />
        </Link>
      ))}
    </Card>
  )
}
