import { Modal } from '@/components/ui/Modal';
import { IPostCardProps } from '@/components/PostCard';

interface Props {
  post: IPostCardProps['post'] | null;
  onClose: () => void;
}

const PostDetailModal = ({ post, onClose }: Props) => {
  return (
    <Modal
      title={post?.title || ''}
      description={`User ID: ${post?.userId}`}
      isOpen={!!post}
      onClose={onClose}
      size="sm"
    >
      <p className="text-sm text-muted-foreground mt-2">{post?.body}</p>
    </Modal>
  );
};

export default PostDetailModal;
