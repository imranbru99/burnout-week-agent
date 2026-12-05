import { PostForm } from "@/components/forms";
import { savePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  const user = await requirePermission("blog.write");
  return (
    <div className="stack">
      <h1>New journal post</h1>
      <PostForm
        action={savePost}
        defaults={{ title: "", slug: "", excerpt: "", content: "", authorName: user.name, published: false }}
      />
    </div>
  );
}
