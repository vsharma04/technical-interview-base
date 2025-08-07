import { useState, useMemo } from 'react';
import Loader from '@/components/ui/loader';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import PostCard, { Post } from '@/components/PostCard';
import { IPostCardProps } from '@/components/PostCard';
import { TodoCreateForm } from '@/components/TodoForm';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { TodoFilter } from '@/components/TodoFilter';
import { dummyCategories, dummyTags } from '@/lib/constants';

const fetchPosts = async () => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
  const modifiedPosts = res.data.map((post: IPostCardProps['post']) => ({
    ...post,
    category:
      dummyCategories[Math.floor(Math.random() * dummyCategories.length)],
    tags: Array.from(
      { length: 2 },
      () => dummyTags[Math.floor(Math.random() * dummyTags.length)]
    ),
  }));
  return modifiedPosts;
};

const HomePage = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');

  const {
    data: posts = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5,
  });

  const createPostMutation = useMutation({
    mutationFn: async (newPost: IPostCardProps['post']) => {
      return new Promise((resolve) => setTimeout(() => resolve(newPost), 500));
    },
    onSuccess: (newPost) => {
      queryClient.setQueryData(['posts'], (oldPosts: any) => [
        ...(oldPosts || []),
        newPost,
      ]);
    },
  });

  const handleCreateTodo = (data: {
    title: string;
    body: string;
    category: string;
    tags: string[];
  }) => {
    const newPost: IPostCardProps['post'] = {
      ...data,
      userId: 1,
    };

    createPostMutation.mutate(newPost);
    setCreateTodoOpen(false);
  };

  const [selectedPost, setSelectedPost] = useState<
    IPostCardProps['post'] | null
  >(null);
  const [createTodoOpen, setCreateTodoOpen] = useState(false);

  const filteredPosts = useMemo(() => {
    return posts.filter((post: Post) => {
      const matchesSearch =
        post.title!.toLowerCase().includes(search.toLowerCase()) ||
        post.body.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category ? post.category === category : true;
      const matchesTag = tag
        ? post.tags.some((t: string) =>
            t.toLowerCase().includes(tag.toLowerCase())
          )
        : true;

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [search, category, tag, posts]);

  if (isLoading) return <Loader />;
  if (isError) return <div className="text-red-500">Failed to load posts.</div>;

  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between sticky top-[50px] z-40 backdrop-blur-lg p-8">
        <div className="basis-[80%]">
          <TodoFilter
            search={search}
            category={category}
            tag={tag}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
            onTagChange={setTag}
            categories={dummyCategories}
            tags={dummyTags}
          />
        </div>
        <div className="basis-[20%] text-right">
          <Button onClick={() => setCreateTodoOpen(true)}>Create Todo</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 lg:p-0">
        {filteredPosts.length > 0 ? (
          filteredPosts
            .slice(-5)
            .map((post: IPostCardProps['post']) => (
              <PostCard
                key={crypto.randomUUID()}
                post={post}
                onClick={() => setSelectedPost(post)}
              />
            ))
        ) : (
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center text-muted-foreground border border-dashed border-gray-300 py-10 rounded-md">
            No posts found.
          </div>
        )}
      </div>

      <Modal
        title="Create a New Todo"
        description="Fill in the details below"
        isOpen={createTodoOpen}
        onClose={() => setCreateTodoOpen(false)}
        size="xl"
      >
        <TodoCreateForm onCreate={handleCreateTodo} />
      </Modal>

      <Modal
        title={selectedPost?.title || ''}
        description={`User ID: ${selectedPost?.userId}`}
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        size="sm"
      >
        <p className="text-sm text-muted-foreground mt-2">
          {selectedPost?.body}
        </p>
      </Modal>
    </div>
  );
};

export default HomePage;
