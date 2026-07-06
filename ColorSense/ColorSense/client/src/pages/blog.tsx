import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, User, Clock, Search, ArrowRight, Tag } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { BlogPost } from "@shared/schema";

const categories = [
  { id: "all", label: "All Articles", count: 0 },
  { id: "trends", label: "Design Trends", count: 0 },
  { id: "accessibility", label: "Accessibility", count: 0 },
  { id: "branding", label: "Branding", count: 0 },
  { id: "tutorials", label: "Tutorials", count: 0 },
  { id: "theory", label: "Color Theory", count: 0 },
];

export default function Blog() {
  const params = useParams();
  const slug = params.slug;
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // If viewing a specific blog post
  if (slug) {
    const { data: blogPost, isLoading } = useQuery<BlogPost>({
      queryKey: ["/api/blog", slug],
    });

    if (isLoading) {
      return (
        <div className="min-h-screen bg-gray-50 py-8" data-testid="blog-post-loading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-4 w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded mb-8 w-1/2"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (!blogPost) {
      return (
        <div className="min-h-screen bg-gray-50 py-8" data-testid="blog-post-not-found">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
              <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
              <Link href="/blog">
                <Button>Back to Blog</Button>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 py-8" data-testid={`blog-post-${slug}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8" data-testid="breadcrumb">
            <Link href="/blog" className="text-primary hover:text-primary/80">
              Blog
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900">{blogPost.title}</span>
          </nav>

          {/* Article Header */}
          <div className="mb-8">
            <Badge variant="outline" className="mb-4" data-testid="article-category">
              {blogPost.category.toUpperCase()}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="article-title">
              {blogPost.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6" data-testid="article-excerpt">
              {blogPost.excerpt}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                {blogPost.author}
              </span>
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(blogPost.publishedAt!).toLocaleDateString()}
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                5 min read
              </span>
            </div>
          </div>

          {/* Article Content */}
          <Card data-testid="article-content">
            <CardContent className="p-8">
              <div className="prose max-w-none">
                <p>{blogPost.content}</p>
                
                {/* Expanded content for demonstration */}
                <h2>Introduction</h2>
                <p>
                  Color plays a fundamental role in design, influencing everything from user experience 
                  to brand perception. Understanding the latest trends and best practices is essential 
                  for creating effective, modern designs.
                </p>

                <h2>Key Principles</h2>
                <p>
                  When working with color in design, there are several key principles to keep in mind. 
                  These guidelines will help you make informed decisions and create more impactful designs.
                </p>

                <blockquote>
                  "Color is not just a visual element—it's a powerful communication tool that can 
                  influence emotions, behaviors, and perceptions."
                </blockquote>

                <h2>Practical Applications</h2>
                <p>
                  Let's explore how these concepts apply in real-world scenarios, from web design 
                  to branding initiatives.
                </p>

                <h2>Conclusion</h2>
                <p>
                  Mastering color in design is an ongoing journey. By understanding these fundamentals 
                  and staying current with trends, you'll be better equipped to create compelling, 
                  effective designs.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Articles */}
          <Card className="mt-8" data-testid="related-articles">
            <CardHeader>
              <CardTitle>Related Articles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link href="/blog/accessible-color-systems">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer" data-testid="related-article-1">
                    <CardContent className="p-4">
                      <Badge variant="outline" className="mb-2">ACCESSIBILITY</Badge>
                      <h3 className="font-semibold text-gray-900 mb-2">Building Accessible Color Systems</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        A comprehensive guide to creating color palettes that work for everyone.
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        Michael Chen
                        <span className="mx-2">•</span>
                        <Clock className="h-3 w-3 mr-1" />
                        8 min read
                      </div>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/blog/psychology-brand-colors">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer" data-testid="related-article-2">
                    <CardContent className="p-4">
                      <Badge variant="outline" className="mb-2">BRANDING</Badge>
                      <h3 className="font-semibold text-gray-900 mb-2">Psychology of Brand Colors</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        How different colors influence consumer behavior and brand perception.
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        Emma Davis
                        <span className="mx-2">•</span>
                        <Clock className="h-3 w-3 mr-1" />
                        12 min read
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Blog listing page
  const { data: blogPosts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog", selectedCategory === "all" ? undefined : selectedCategory],
  });

  const filteredPosts = blogPosts?.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="blog-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Latest Color Insights
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Stay updated with the latest trends, tips, and techniques in color design
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="max-w-md mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="search-articles"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full"
                data-testid={`category-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse" data-testid={`blog-skeleton-${i}`}>
                <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-3 w-1/4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-md transition-shadow" data-testid={`blog-post-${post.slug}`}>
                <div 
                  className="h-48 bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center"
                  data-testid={`blog-image-${post.slug}`}
                >
                  <div className="text-center">
                    <Tag className="h-12 w-12 text-primary mx-auto mb-2" />
                    <Badge variant="outline" className="bg-white/80">
                      {post.category.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Badge variant="outline" className="text-xs" data-testid={`post-category-${post.slug}`}>
                      {post.category.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-gray-500" data-testid={`post-date-${post.slug}`}>
                      {new Date(post.publishedAt!).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid={`post-title-${post.slug}`}>
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4" data-testid={`post-excerpt-${post.slug}`}>
                    {post.excerpt}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600" data-testid={`post-author-${post.slug}`}>
                        {post.author}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="link" className="p-0 h-auto" data-testid={`post-link-${post.slug}`}>
                        Read More <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-posts">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or browse a different category.
            </p>
            <Button onClick={() => setSearchTerm("")} data-testid="clear-search">
              Clear Search
            </Button>
          </div>
        )}

        {/* Load More */}
        {!isLoading && filteredPosts.length > 0 && filteredPosts.length >= 6 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" data-testid="load-more-posts">
              Load More Articles
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
