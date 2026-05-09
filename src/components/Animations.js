import React from "react";

export const useScrollAnimation = () => {
  const ref = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return [ref, isVisible];
};

export const fadeInUp = {
  hidden: { opacity: 0, transform: "translateY(30px)" },
  visible: { 
    opacity: 1, 
    transform: "translateY(0)",
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const fadeInLeft = {
  hidden: { opacity: 0, transform: "translateX(-30px)" },
  visible: { 
    opacity: 1, 
    transform: "translateX(0)",
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const fadeInRight = {
  hidden: { opacity: 0, transform: "translateX(30px)" },
  visible: { 
    opacity: 1, 
    transform: "translateX(0)",
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const scaleIn = {
  hidden: { opacity: 0, transform: "scale(0.9)" },
  visible: { 
    opacity: 1, 
    transform: "scale(1)",
    transition: { duration: 0.5, ease: "easeOut" }
  }
};