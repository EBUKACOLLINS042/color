import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Palette, 
  Heart, 
  Users, 
  Target, 
  Mail, 
  MapPin, 
  Globe,
  Github,
  Twitter
} from "lucide-react";
import { Link } from "wouter";

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Founder & Color Theorist",
    description: "10+ years in color psychology and design education",
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Lead Developer",
    description: "Full-stack developer with a passion for accessible design",
    avatar: "MC",
  },
  {
    name: "Emma Davis",
    role: "UX Designer",
    description: "Specializes in user-centered design and color accessibility",
    avatar: "ED",
  },
  {
    name: "Alex Rodriguez",
    role: "Content Creator",
    description: "Creates educational content and tutorials for designers",
    avatar: "AR",
  },
];

const features = [
  {
    icon: Palette,
    title: "Professional Tools",
    description: "Industry-standard color tools for designers and developers",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Built by designers, for designers, with community feedback",
  },
  {
    icon: Heart,
    title: "Accessibility First",
    description: "Every tool includes accessibility features and WCAG compliance",
  },
  {
    icon: Target,
    title: "Education Focused",
    description: "Comprehensive learning resources to master color theory",
  },
];

const stats = [
  { label: "Active Users", value: "50K+" },
  { label: "Palettes Created", value: "500K+" },
  { label: "Colors Extracted", value: "2M+" },
  { label: "Learning Articles", value: "100+" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-8" data-testid="about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Palette className="h-12 w-12 text-primary mr-3" />
            <h1 className="text-4xl font-bold text-gray-900" data-testid="page-title">
              About ColorCraft
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="page-description">
            We're building the world's most comprehensive platform for color design tools, 
            education, and community collaboration.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-12" data-testid="mission-statement">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 max-w-4xl mx-auto">
                To democratize color design by providing powerful, accessible tools and educational 
                resources that empower designers, developers, and creators worldwide to make better 
                color decisions and create more inclusive, beautiful designs.
              </p>
              <div className="flex justify-center space-x-8 text-center">
                {stats.map((stat, index) => (
                  <div key={index} data-testid={`stat-${index}`}>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What We Do */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8" data-testid="features-title">
            What We Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center" data-testid={`feature-${index}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <Card className="mb-12" data-testid="our-story">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    ColorCraft was born from a simple observation: while color is fundamental to all 
                    visual design, most designers lack access to comprehensive, professional-grade 
                    color tools and education.
                  </p>
                  <p>
                    Founded in 2023 by a team of designers, developers, and color theorists, we set 
                    out to build the platform we wished existed when we were starting our careers.
                  </p>
                  <p>
                    Today, ColorCraft serves thousands of designers worldwide, from students learning 
                    color theory basics to professionals working on enterprise-level design systems.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4",
                    "#FFEAA7", "#DDA0DD", "#98D8C8", "#F06292",
                    "#AED581", "#FFB74D", "#81C784", "#64B5F6"
                  ].map((color, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg shadow-sm"
                      style={{ backgroundColor: color }}
                      data-testid={`story-color-${index}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8" data-testid="team-title">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center" data-testid={`team-member-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-semibold text-lg">{member.avatar}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1" data-testid={`member-name-${index}`}>
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary mb-2" data-testid={`member-role-${index}`}>
                    {member.role}
                  </p>
                  <p className="text-xs text-gray-600" data-testid={`member-description-${index}`}>
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values */}
        <Card className="mb-12" data-testid="our-values">
          <CardHeader>
            <CardTitle className="text-center">Our Values</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Accessibility</h3>
                <p className="text-sm text-gray-600">
                  We believe great design should be accessible to everyone, regardless of visual abilities.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Community</h3>
                <p className="text-sm text-gray-600">
                  Our platform is built by designers, for designers, with continuous community input.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">
                  We strive to provide professional-grade tools that meet the highest industry standards.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card data-testid="contact-info">
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">hello@colorcraft.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">San Francisco, CA</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <p className="text-sm text-gray-600">colorcraft.com</p>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm font-medium text-gray-900 mb-2">Follow Us</p>
                <div className="flex space-x-3">
                  <Button variant="outline" size="sm" data-testid="social-twitter">
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" data-testid="social-github">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="community-links">
            <CardHeader>
              <CardTitle>Join Our Community</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Connect with other designers, share your work, and get feedback from the community.
              </p>
              
              <div className="space-y-3">
                <Link href="/explore-palettes">
                  <Button variant="outline" className="w-full justify-start" data-testid="link-community-palettes">
                    <Palette className="h-4 w-4 mr-2" />
                    Browse Community Palettes
                  </Button>
                </Link>
                
                <Link href="/blog">
                  <Button variant="outline" className="w-full justify-start" data-testid="link-blog">
                    <Heart className="h-4 w-4 mr-2" />
                    Read Our Blog
                  </Button>
                </Link>
                
                <Link href="/learn-colors">
                  <Button variant="outline" className="w-full justify-start" data-testid="link-learn">
                    <Users className="h-4 w-4 mr-2" />
                    Learn Color Theory
                  </Button>
                </Link>
              </div>

              <div className="pt-4 border-t">
                <Badge variant="outline" className="mb-2">Coming Soon</Badge>
                <p className="text-sm text-gray-600">
                  Designer Discord community, live workshops, and collaboration features.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
