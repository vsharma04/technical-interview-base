import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { getColor } from '@/lib/utils';
import { dummyCategories } from '@/lib/constants';

export interface Post {
  id?: number;
  title?: string;
  body: string;
  userId: number;
  category: string;
  tags: string[];
}

export interface IPostCardProps {
  post: Post;
  onClick?: () => void;
}

const TodoCard = ({ post, onClick }: IPostCardProps) => {
  const { user } = useAuth();

  return (
    <Card
      className="relative bg-card text-card-foreground shadow-md cursor-pointer hover:border-white transition border border-border p-4"
      onClick={onClick}
    >
      <div className="absolute top-4 right-4">
        <Badge
          variant="outline"
          className={`${getColor(
            post.category as (typeof dummyCategories)[number]
          )} text-white font-bold px-4 py-2 text-xs rounded-full shadow`}
        >
          {post.category}
        </Badge>
      </div>

      <CardHeader className="p-0 pb-2">
        <CardTitle className="text-lg font-semibold pr-[80px]">
          {post.title}
        </CardTitle>

        <div className="text-xs text-muted-foreground">
          Posted by {user}
        </div>

        {post.tags.length > 0 && (
          <div>
            <div className="flex flex-wrap gap-2 mt-2">
              {post.tags.map((tag) => (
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
      </CardHeader>

      <CardContent className="pt-2">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {post.body}
        </p>
      </CardContent>
    </Card>
  );
};

export default TodoCard;
