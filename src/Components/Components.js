import { Navbar } from './Navbar';
import { Home } from './Home';
import { Projects } from './Projects';
import { MainPage } from './MainPage';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { About } from './About';
import { ScrollToTopButton } from './ScrollToTopButton';
import { AnimatedRoutes } from './AnimatedRoutes';

// NotFound and PortalMario are lazy-loaded in AnimatedRoutes so they stay out
// of the main bundle; don't re-export them (or Resume) here.
export { 
    Navbar, 
    MainPage, 
    Contact, 
    Footer, 
    About, 
    Projects, 
    ScrollToTopButton, 
    AnimatedRoutes, 
    Home
}
