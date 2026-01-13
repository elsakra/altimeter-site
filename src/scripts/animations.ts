import { animate, inView, scroll } from '@motionone/dom';

// Intersection Observer for fade-in animations
const observeElements = () => {
  const elements = document.querySelectorAll<HTMLElement>('.animate-fade-in, .animate-slide-up');
  
  elements.forEach((element) => {
    inView(element, () => {
      if (element.classList.contains('animate-fade-in')) {
        animate(
          element,
          { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0px)'] },
          { duration: 0.6, easing: 'ease-out' }
        );
      } else if (element.classList.contains('animate-slide-up')) {
        animate(
          element,
          { opacity: [0, 1], transform: ['translateY(40px)', 'translateY(0px)'] },
          { duration: 0.8, easing: 'ease-out' }
        );
      }
    });
  });
};

// Staggered animations for card grids
const staggerCards = () => {
  const cardContainers = document.querySelectorAll<HTMLElement>('.grid');
  
  cardContainers.forEach((container) => {
    const cards = container.querySelectorAll<HTMLElement>('.group, .card');
    
    inView(container, () => {
      cards.forEach((card, index) => {
        animate(
          card,
          { 
            opacity: [0, 1], 
            transform: ['translateY(30px)', 'translateY(0px)'],
            scale: [0.95, 1]
          },
          { 
            duration: 0.5, 
            delay: index * 0.1,
            easing: 'ease-out'
          }
        );
      });
    });
  });
};

// Parallax effect for hero background elements
const parallaxElements = () => {
  const heroSection = document.querySelector<HTMLElement>('.min-h-screen');
  if (!heroSection) return;
  
  const floatingElements = heroSection.querySelectorAll<HTMLElement>('.animate-float');
  
  scroll(({ y }) => {
    const scrolled = y.current;
    
    floatingElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.2);
      const yPos = scrolled * speed;
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
};

// Smooth scroll for anchor links
const smoothScroll = () => {
  const links = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href')?.substring(1);
      if (!targetId) return;
      
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
};

// Enhanced button hover effects
const enhanceButtons = () => {
  const buttons = document.querySelectorAll<HTMLElement>('button, .btn, a[class*="bg-"]');
  
  buttons.forEach((button) => {
    button.addEventListener('mouseenter', () => {
      animate(
        button,
        { scale: 1.05 },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
    
    button.addEventListener('mouseleave', () => {
      animate(
        button,
        { scale: 1 },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
  });
};

// Form field focus animations
const enhanceForms = () => {
  const formFields = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select');
  
  formFields.forEach((field) => {
    field.addEventListener('focus', () => {
      animate(
        field,
        { scale: 1.02 },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
    
    field.addEventListener('blur', () => {
      animate(
        field,
        { scale: 1 },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
  });
};

// Respect user's motion preferences
const respectMotionPreferences = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Disable animations for users who prefer reduced motion
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
    return false;
  }
  
  return true;
};

// Initialize all animations
const initAnimations = () => {
  if (!respectMotionPreferences()) return;
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      observeElements();
      staggerCards();
      parallaxElements();
      smoothScroll();
      enhanceButtons();
      enhanceForms();
    });
  } else {
    observeElements();
    staggerCards();
    parallaxElements();
    smoothScroll();
    enhanceButtons();
    enhanceForms();
  }
};

// Start animations
initAnimations();

// Re-initialize on page navigation (for SPAs)
window.addEventListener('popstate', initAnimations);