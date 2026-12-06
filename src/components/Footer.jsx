import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">AZEL KEREN ARCE</p>
          <p className="footer-tagline">{portfolioData.brand.tagline}</p>
        </div>

        <div className="footer-right">
          <span>&copy; {currentYear} Azel Keren Arce. All rights reserved.</span>
          <a href="#home" className="back-to-top">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
