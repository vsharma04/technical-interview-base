import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useMemo } from 'react';
import { dummyCategories, dummyTags } from '@/lib/constants';
import { IPostCardProps, Post } from '@/components/TodoCard';

const fetchPosts = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/posts')
    return res.data.map((post: IPostCardProps["post"]) => ({
        ...post,
        category: dummyCategories[Math.floor(Math.random() * dummyCategories.length)],
        tags: Array.from({ length: 2 }, () => dummyTags[Math.floor(Math.random() * dummyTags.length)])
    }))
}

export const usePosts = () => {
    const queryClient = useQueryClient();
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [tag, setTag] = useState('');

    const { data: posts = [], isLoading, isError } = useQuery({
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

    const filteredPosts = useMemo(() => {
        return posts.filter((post: Post) => {
            const matchesSearch =
                post.title?.toLowerCase().includes(search.toLowerCase()) ||
                post.body.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = category ? post.category === category : true;
            const matchesTag = tag
                ? post.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase()))
                : true;

            return matchesSearch && matchesCategory && matchesTag;
        });
    }, [search, category, tag, posts]);

    const createTodo = (data: {
        title: string;
        body: string;
        category: string;
        tags: string[];
    }) => {
        const newPost = {
            ...data,
            userId: 1,
        };
        createPostMutation.mutate(newPost);
    };

    return {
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
    };

}