import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import ExplorePalettes from "@/pages/explore-palettes";
import CreatePalette from "@/pages/create-palette";
import PickFromImage from "@/pages/pick-from-image";
import ColorTools from "@/pages/color-tools";
import MoodGenerator from "@/pages/mood-generator";
import LearnColors from "@/pages/learn-colors";
import ColorLibrary from "@/pages/color-library";
import ColorDetails from "@/pages/color-details";
import PaletteVisualizer from "@/pages/palette-visualizer";
import ColorOfTheDay from "@/pages/color-of-the-day";
import Blog from "@/pages/blog";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/explore-palettes" component={ExplorePalettes} />
          <Route path="/explore-palettes/:category" component={ExplorePalettes} />
          <Route path="/create-palette" component={CreatePalette} />
          <Route path="/pick-from-image" component={PickFromImage} />
          <Route path="/color-tools" component={ColorTools} />
          <Route path="/mood-generator" component={MoodGenerator} />
          <Route path="/learn-colors" component={LearnColors} />
          <Route path="/color-library" component={ColorLibrary} />
          <Route path="/color-details/:name" component={ColorDetails} />
          <Route path="/palette-visualizer" component={PaletteVisualizer} />
          <Route path="/color-of-the-day" component={ColorOfTheDay} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={Blog} />
          <Route path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;