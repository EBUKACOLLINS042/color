import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Search, Menu, Palette } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/explore-palettes", label: "Explore" },
  { href: "/create-palette", label: "Create" },
  { href: "/palette-visualizer", label: "Visualizer" },
  { href: "/color-tools", label: "Tools" },
  { href: "/learn-colors", label: "Learn" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [location] = useLocation();
  const isMobile = useIsMobile();

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50" data-testid="header">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" data-testid="link-home">
                <div className="flex items-center space-x-2">
                  <Palette className="h-8 w-8 text-primary" />
                  <h1 className="text-2xl font-bold text-primary">ColorCraft</h1>
                </div>
              </Link>
            </div>

            {!isMobile && (
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-4">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} data-testid={`link-${item.label.toLowerCase()}`}>
                      <span
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive(item.href)
                            ? "text-primary bg-primary/10"
                            : "text-gray-600 hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" data-testid="button-search">
                <Search className="h-5 w-5" />
              </Button>
              <Button data-testid="button-signin">Sign In</Button>
            </div>
          </div>

          {isMobile && (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} data-testid={`mobile-link-${item.label.toLowerCase()}`}>
                      <span
                        className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                          isActive(item.href)
                            ? "text-primary bg-primary/10"
                            : "text-gray-600 hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                  <div className="pt-4 border-t">
                    <Button className="w-full" data-testid="mobile-button-signin">Sign In</Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </nav>
    </header>
  );
}