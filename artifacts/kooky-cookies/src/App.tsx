import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { AnimatePresence } from 'framer-motion';

import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import About from '@/pages/About';
import Corporate from '@/pages/Corporate';
import FAQ from '@/pages/FAQ';

const queryClient = new QueryClient();

function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex flex-col items-center justify-center bg-background text-foreground text-center px-4">
      <h1 className="text-6xl font-display font-bold mb-4 text-primary">404</h1>
      <p className="text-xl mb-8">Looks like someone took a bite out of this page.</p>
      <a href="/" className="bg-secondary text-background px-8 py-4 rounded-full font-bold hover:bg-secondary/90 transition-colors">
        Back to the Bakery
      </a>
    </div>
  );
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/shop" component={Shop} />
            <Route path="/about" component={About} />
            <Route path="/corporate" component={Corporate} />
            <Route path="/faq" component={FAQ} />
            <Route component={NotFound} />
          </Switch>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
