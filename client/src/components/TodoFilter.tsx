import React from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { dummyCategories } from '@/lib/constants';

interface PostFilterProps {
  search: string;
  category: string;
  tag: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onTagChange: (value: string) => void;
  categories: typeof dummyCategories;
  tags: string[];
}

export const TodoFilter: React.FC<PostFilterProps> = ({
  search,
  category,
  tag,
  onSearchChange,
  onCategoryChange,
  onTagChange,
  categories,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="relative w-full md:w-1/3">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder="Search by title"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="w-full md:w-1/4">
        <Select
          value={category || 'all'}
          onValueChange={(value) =>
            onCategoryChange(value === 'all' ? '' : value)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* <div className="w-full md:w-1/4">
        <Select
          value={tag || 'all'}
          onValueChange={(value) => onTagChange(value === 'all' ? '' : value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Tags" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tags</SelectItem>
            {tags.map((tagItem) => (
              <SelectItem key={tagItem} value={tagItem}>
                {tagItem}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div> */}

      <div className="w-full md:w-1/4">
        <Input
          type="text"
          placeholder="Search by tag"
          value={tag}
          onChange={(e) => onTagChange(e.target.value)}
        />
      </div>
    </div>
  );
};
