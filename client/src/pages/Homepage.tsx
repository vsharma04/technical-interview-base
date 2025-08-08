import { useEffect, useState } from 'react';
import { usePosts } from '@/hooks/usePosts';
import Loader from '@/components/ui/loader';
import { Button } from '@/components/ui/button';
import { TodoFilter } from '@/components/TodoFilter';
import { Modal } from '@/components/ui/Modal';
import { TodoCreateForm } from '@/components/TodoForm';
import TodosGrid from '@/components/TodosGrid';
import TodoDetailModal from '@/components/TodoDetailModal';
import { dummyCategories, dummyTags } from '@/lib/constants';

const HomePage = () => {
  const {
    isLoading,
    isError,
    filteredPosts,
    createTodo,
    search,
    setSearch,
    category,
    setCategory,
    tag,
    setTag,
  } = usePosts();

  const [createTodoOpen, setCreateTodoOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterOpen]);

  if (isLoading) return <Loader />;
  if (isError) return <div className="text-red-500">Failed to load posts.</div>;

  return (
    <>
      <div className="md:hidden flex justify-between sticky top-[70px] backdrop-blur-md py-4 w-full z-40">
        <div>
          <Button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2"
          >
            <span className="text-sm">Filters</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L15 13.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 019 17v-3.586L3.293 6.707A1 1 0 013 6V4z"
              />
            </svg>
          </Button>
        </div>
        <div>
          <Button
            onClick={() => {
              setIsFilterOpen(false);
              setCreateTodoOpen(true);
            }}
            className="w-full"
          >
            Create Todo
          </Button>
        </div>
      </div>
      <div className="flex flex-col w-full">
        <div className="hidden md:flex flex-col sm:flex-row gap-4 justify-between sticky top-[50px] backdrop-blur-lg py-4 sm:py-8 z-40">
          <div className="w-full sm:basis-[80%]">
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
          <div className="w-full sm:w-auto sm:basis-[20%] text-right">
            <Button
              className="w-full sm:w-auto"
              onClick={() => setCreateTodoOpen(true)}
            >
              Create Todo
            </Button>
          </div>
        </div>

        <TodosGrid posts={filteredPosts} onPostClick={setSelectedPost} />

        <Modal
          title="Create a New Todo"
          description="Fill in the details below"
          isOpen={createTodoOpen}
          onClose={() => setCreateTodoOpen(false)}
          size="xl"
        >
          <TodoCreateForm
            onCreate={(data) => {
              createTodo(data);
              setCreateTodoOpen(false);
            }}
          />
        </Modal>

        <TodoDetailModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-background z-50 transform transition-transform duration-300 ease-in-out shadow-lg ${
          isFilterOpen ? 'translate-x-0' : '-translate-x-full'
        } md:hidden p-4 space-y-4`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="text-muted-foreground"
          >
            ✕
          </button>
        </div>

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

      {isFilterOpen && (
        <div
          onClick={() => setIsFilterOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
        />
      )}
    </>
  );
};

export default HomePage;
