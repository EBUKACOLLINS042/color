import { useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Palette, 
  Code, 
  Eye, 
  Heart, 
  GraduationCap,
  ArrowRight,
  Clock,
  User
} from "lucide-react";
import { Link } from "wouter";

const learningTopics = [
  {
    id: "color-theory-basics",
    title: "Color Theory Basics",
    icon: Palette,
    description: "Learn the fundamental principles of color theory, including the color wheel, primary, secondary, and tertiary colors.",
    difficulty: "Beginner",
    duration: "15 min read",
    topics: ["Primary, Secondary & Tertiary Colors", "Color Temperature & Mood", "Color Relationships"],
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: "hex-codes",
    title: "Understanding HEX Codes",
    icon: Code,
    description: "Demystify hexadecimal color codes and learn how to read and write them like a pro.",
    difficulty: "Beginner",
    duration: "10 min read",
    topics: ["HEX Code Structure", "Converting Between Color Formats", "Shorthand HEX Codes"],
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: "color-schemes",
    title: "Choosing Color Schemes",
    icon: Palette,
    description: "Master the art of creating harmonious color schemes for any design project.",
    difficulty: "Intermediate",
    duration: "20 min read",
    topics: ["Monochromatic Schemes", "Complementary Colors", "Triadic & Split-Complementary"],
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    id: "accessibility",
    title: "Color Accessibility",
    icon: Eye,
    description: "Ensure your designs are accessible to everyone with proper contrast ratios and color choices.",
    difficulty: "Intermediate",
    duration: "18 min read",
    topics: ["WCAG Guidelines", "Contrast Ratios", "Color Blindness Considerations"],
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    id: "psychology",
    title: "Psychology of Color",
    icon: Heart,
    description: "Understand how colors affect emotions and behavior in design and marketing.",
    difficulty: "Advanced",
    duration: "25 min read",
    topics: ["Emotional Color Associations", "Cultural Color Meanings", "Brand Color Strategy"],
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    id: "glossary",
    title: "Color Glossary",
    icon: BookOpen,
    description: "Quick reference for all color-related terms and definitions you need to know.",
    difficulty: "Reference",
    duration: "Quick reference",
    topics: ["Hue, Saturation, Lightness", "Tints, Tones, Shades", "Color Space Terminology"],
    color: "text-gray-600",
    bgColor: "bg-gray-100",
  },
];

const featuredContent = {
  title: "The Complete Guide to Color Harmony",
  description: "Dive deep into the mathematical relationships between colors and learn how to create visually pleasing combinations that work every time.",
  duration: "12 min read",
  difficulty: "Beginner Friendly",
  author: "Color Theory Expert",
  topics: ["Mathematical Color Relationships", "Harmony Rules", "Practical Applications", "Real-world Examples"],
};

export default function LearnColors() {
  const params = useParams();
  const selectedTopic = params.topic;

  // If a specific topic is selected, show detailed content
  if (selectedTopic) {
    const topic = learningTopics.find(t => t.id === selectedTopic);
    
    if (!topic) {
      return (
        <div className="min-h-screen bg-gray-50 py-8" data-testid="topic-not-found">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Topic Not Found</h1>
              <p className="text-gray-600 mb-6">The learning topic you're looking for doesn't exist.</p>
              <Link href="/learn-colors">
                <Button>Back to Learning Hub</Button>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 py-8" data-testid={`learn-topic-${selectedTopic}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8" data-testid="breadcrumb">
            <Link href="/learn-colors" className="text-primary hover:text-primary/80">
              Learn Colors
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-900">{topic.title}</span>
          </nav>

          {/* Topic Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex p-3 rounded-lg ${topic.bgColor} mb-4`}>
              <topic.icon className={`h-8 w-8 ${topic.color}`} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="topic-title">
              {topic.title}
            </h1>
            <p className="text-lg text-gray-600 mb-4" data-testid="topic-description">
              {topic.description}
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {topic.duration}
              </span>
              <span className="flex items-center">
                <GraduationCap className="h-4 w-4 mr-1" />
                {topic.difficulty}
              </span>
            </div>
          </div>

          {/* Topic Content */}
          <Card data-testid="topic-content">
            <CardContent className="p-8">
              <div className="prose max-w-none">
                <h2>What You'll Learn</h2>
                <ul>
                  {topic.topics.map((topicItem, index) => (
                    <li key={index}>{topicItem}</li>
                  ))}
                </ul>

                <h2>Introduction</h2>
                <p>
                  This comprehensive guide will teach you everything you need to know about {topic.title.toLowerCase()}. 
                  Whether you're a beginner or looking to expand your knowledge, this content is designed to provide 
                  practical insights you can apply immediately.
                </p>

                <h2>Getting Started</h2>
                <p>
                  Color theory forms the foundation of all visual design. Understanding these principles will help you 
                  make informed decisions about color choices in your projects and create more effective, appealing designs.
                </p>

                <blockquote>
                  "Color is a power which directly influences the soul." - Wassily Kandinsky
                </blockquote>

                <h2>Key Concepts</h2>
                <p>
                  The topics covered in this guide include fundamental concepts that every designer should master. 
                  We'll explore both the theoretical foundations and practical applications of color in design.
                </p>

                <h2>Practical Applications</h2>
                <p>
                  Learn how to apply these concepts in real-world scenarios, from web design to branding, 
                  print design to digital interfaces.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Topics */}
          <Card className="mt-8" data-testid="related-topics">
            <CardHeader>
              <CardTitle>Related Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {learningTopics
                  .filter(t => t.id !== selectedTopic)
                  .slice(0, 4)
                  .map((relatedTopic) => (
                    <Link key={relatedTopic.id} href={`/learn-colors/${relatedTopic.id}`}>
                      <Card className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`related-topic-${relatedTopic.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${relatedTopic.bgColor}`}>
                              <relatedTopic.icon className={`h-5 w-5 ${relatedTopic.color}`} />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900">{relatedTopic.title}</h3>
                              <p className="text-sm text-gray-600">{relatedTopic.duration}</p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main learning hub
  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="learn-colors-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="page-title">
            Learn Color Theory
          </h1>
          <p className="text-lg text-gray-600" data-testid="page-description">
            Master the fundamentals of color design with our comprehensive guides
          </p>
        </div>

        {/* Learning Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {learningTopics.map((topic) => (
            <Card key={topic.id} className="hover:shadow-md transition-shadow" data-testid={`topic-card-${topic.id}`}>
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${topic.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <topic.icon className={`${topic.color} h-6 w-6`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid={`topic-title-${topic.id}`}>
                  {topic.title}
                </h3>
                <p className="text-gray-600 mb-4" data-testid={`topic-description-${topic.id}`}>
                  {topic.description}
                </p>
                
                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {topic.duration}
                  </span>
                  <Badge variant="outline" className="text-xs" data-testid={`topic-difficulty-${topic.id}`}>
                    {topic.difficulty}
                  </Badge>
                </div>

                <ul className="text-sm text-gray-600 space-y-1 mb-6">
                  {topic.topics.map((topicItem, index) => (
                    <li key={index} data-testid={`topic-item-${topic.id}-${index}`}>
                      • {topicItem}
                    </li>
                  ))}
                </ul>

                <Link href={`/learn-colors/${topic.id}`}>
                  <Button 
                    variant="link" 
                    className={`${topic.color} p-0 h-auto font-medium`}
                    data-testid={`topic-link-${topic.id}`}
                  >
                    Start Learning <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Guide */}
        <Card className="bg-gradient-to-r from-primary/5 to-purple-500/5" data-testid="featured-guide">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="outline" className="border-primary text-primary mb-4" data-testid="featured-badge">
                  FEATURED GUIDE
                </Badge>
                <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid="featured-title">
                  {featuredContent.title}
                </h3>
                <p className="text-gray-600 mb-6" data-testid="featured-description">
                  {featuredContent.description}
                </p>
                <div className="flex items-center space-x-4 mb-6 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {featuredContent.duration}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-1" />
                    {featuredContent.difficulty}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {featuredContent.author}
                  </span>
                </div>
                <Button data-testid="featured-button">
                  Read Full Guide
                </Button>
              </div>
              <div className="relative">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    "#FF6B6B", "#4ECDC4", "#45B7D1",
                    "#96CEB4", "#FFEAA7", "#DDA0DD",
                    "#98D8C8", "#F06292", "#AED581"
                  ].map((color, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg shadow-lg"
                      style={{ backgroundColor: color }}
                      data-testid={`featured-color-${index}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
