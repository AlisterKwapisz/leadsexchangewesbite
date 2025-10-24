import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { format } from "date-fns";
import DOMPurify from "dompurify";

interface BlogCardProps {
  id: string;
  title: string;
  content: string;
  featuredImageUrl?: string;
  publishedAt: string;
  slug: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  showAdminControls?: boolean;
}

const BlogCard = ({
  title,
  content,
  featuredImageUrl,
  publishedAt,
  slug,
  onEdit,
  onDelete,
  showAdminControls,
  id,
}: BlogCardProps) => {
  const navigate = useNavigate();

  // Create excerpt from content (first 150 characters)
  const getExcerpt = (html: string) => {
    const text = html.replace(/<[^>]*>/g, "");
    return text.length > 150 ? text.substring(0, 150) + "..." : text;
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      {featuredImageUrl && (
        <div className="w-full h-48 overflow-hidden">
          <img
            src={featuredImageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="line-clamp-2">{title}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {format(new Date(publishedAt), "MMM dd, yyyy")}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">
          {getExcerpt(content)}
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button
          onClick={() => navigate(`/blog/${slug}`)}
          className="flex-1"
        >
          Read More
        </Button>
        {showAdminControls && (
          <>
            <Button
              variant="outline"
              onClick={() => onEdit?.(id)}
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              onClick={() => onDelete?.(id)}
            >
              Delete
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
};

export default BlogCard;