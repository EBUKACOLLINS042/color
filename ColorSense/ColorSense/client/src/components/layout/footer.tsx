import { Link } from "wouter";
import { Palette, Twitter, Github, Instagram } from "lucide-react";
import { SiDribbble } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Palette className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-white">ColorCraft</h3>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Professional color tools for designers and developers. Create stunning palettes, 
              extract colors from images, and master color theory.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-twitter">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-github">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-dribbble">
                <SiDribbble className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-instagram">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Tools</h4>
            <ul className="space-y-2">
              <li><Link href="/create-palette" data-testid="footer-link-palette-creator"><span className="text-gray-400 hover:text-white transition-colors">Palette Creator</span></Link></li>
              <li><Link href="/pick-from-image" data-testid="footer-link-image-picker"><span className="text-gray-400 hover:text-white transition-colors">Image Color Picker</span></Link></li>
              <li><Link href="/color-tools" data-testid="footer-link-converter"><span className="text-gray-400 hover:text-white transition-colors">Color Converter</span></Link></li>
              <li><Link href="/color-tools#contrast" data-testid="footer-link-contrast"><span className="text-gray-400 hover:text-white transition-colors">Contrast Checker</span></Link></li>
              <li><Link href="/mood-generator" data-testid="footer-link-mood"><span className="text-gray-400 hover:text-white transition-colors">Mood Generator</span></Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/learn-colors" data-testid="footer-link-theory"><span className="text-gray-400 hover:text-white transition-colors">Learn Color Theory</span></Link></li>
              <li><Link href="/blog" data-testid="footer-link-blog"><span className="text-gray-400 hover:text-white transition-colors">Blog</span></Link></li>
              <li><Link href="/explore-palettes/trending" data-testid="footer-link-trending"><span className="text-gray-400 hover:text-white transition-colors">Trending Palettes</span></Link></li>
              <li><Link href="/color-of-the-day" data-testid="footer-link-color-day"><span className="text-gray-400 hover:text-white transition-colors">Color of the Day</span></Link></li>
              <li><Link href="/about" data-testid="footer-link-about"><span className="text-gray-400 hover:text-white transition-colors">About Us</span></Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 ColorCraft. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" data-testid="footer-link-privacy"><span className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</span></Link>
            <Link href="/terms" data-testid="footer-link-terms"><span className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</span></Link>
            <Link href="/contact" data-testid="footer-link-contact"><span className="text-gray-400 hover:text-white text-sm transition-colors">Contact</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
