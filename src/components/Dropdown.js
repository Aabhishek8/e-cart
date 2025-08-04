import React, { useState } from "react";

const Dropdown = ({ buttonLabel, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOutsideClick = (e) => {
    if (isOpen && !e.target.closest(".dropdown")) {
      setIsOpen(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div className="dropdown" onClick={toggleDropdown}>
      <button className="btn btn-secondary dropdown-toggle" type="button">
        {buttonLabel}
      </button>
      {isOpen && (
        <div className="dropdown-menu show">
          {children}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
