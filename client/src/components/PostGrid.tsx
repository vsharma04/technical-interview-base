import PostCard, { IPostCardProps } from '@/components/PostCard';

interface Props {
  posts: IPostCardProps['post'][];
  onPostClick: (post: IPostCardProps['post']) => void;
}

const PostGrid = ({ posts, onPostClick }: Props) => {
  if (posts.length === 0) {
    return (
      <div className="relative col-span-1 sm:col-span-2 lg:col-span-3 text-center text-muted-foreground border border-dashed border-gray-300 py-10 rounded-md">
        No posts found.
      </div>
    );
  }

  return (
    <div className="-z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-4 lg:p-0">
      {posts.slice(-15).map((post) => (
        <PostCard
          key={crypto.randomUUID()}
          post={post}
          onClick={() => onPostClick(post)}
        />
      ))}
    </div>
  );
};

export default PostGrid;
