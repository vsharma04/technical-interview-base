import { Modal } from '@/components/ui/Modal';
import { IPostCardProps, Post } from '@/components/TodoCard';
import { Badge } from './ui/badge';
import { getColor } from '@/lib/utils';
import { dummyCategories } from '@/lib/constants';
import { useAuth } from '@/context/AuthContext';

interface Props {
  post: Post | null;
  onClose: () => void;
}

const TodoDetailModal = ({ post, onClose }: Props) => {
  const { user } = useAuth();

  return (
    <Modal
      title={post?.title || ''}
      description={`Posted By: ${user}`}
      isOpen={!!post}
      onClose={onClose}
      size="sm"
    >
      <div>
        <Badge
          variant="outline"
          className={`${getColor(
            post?.category as (typeof dummyCategories)[number]
          )} text-white px-4 py-2 text-xs rounded-full shadow`}
        >
          {post?.category}
        </Badge>
      </div>
      {post && post.tags.length > 0 && (
        <div className="mt-2">
          <div className="flex flex-wrap gap-2 mt-4">
            {post?.tags.map((tag) => (
              <Badge
                key={crypto.randomUUID()}
                variant="outline"
                className="bg-muted text-foreground border border-gray-300 rounded-full px-3 py-1 text-xs"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      )}
      <p className="text-sm text-muted-foreground mt-4">{post?.body}</p>
    </Modal>
  );
};

export default TodoDetailModal;
