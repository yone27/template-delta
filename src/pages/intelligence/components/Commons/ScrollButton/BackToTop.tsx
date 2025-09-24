import { useEffect, useState } from "react";
import { FaArrowCircleUp } from "react-icons/fa";

interface Props {
  scrollContainer: HTMLElement | null;  // Permite manejar casos en los que el contenedor no está disponible inicialmente
}

const BackToTop: React.FC<Props> = ({ scrollContainer }) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    if (scrollContainer && scrollContainer.scrollTop > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, [scrollContainer]);

  const scrollToTop = () => {
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      <button
        onClick={scrollToTop}
        style={{
          position: "fixed",
          bottom: "130px",
          right: "35px",
          border: "none",
          borderRadius: "25px",
          cursor: isVisible ? "pointer" : "none",
          pointerEvents: isVisible ? "auto" : "none",  // Deshabilitar clic cuando no es visible
          zIndex: 1300,
          opacity: isVisible ? 1 : 0,  // Control de la opacidad
          transition: "opacity 0.5s ease-in-out",  // Transición suave
          background: "white",
        }}
      >
        <FaArrowCircleUp fontSize={"50px"} color="#00568e" />
      </button>
    </div>
  );
};

export default BackToTop;
