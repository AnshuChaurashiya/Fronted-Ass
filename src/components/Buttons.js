const Button = ({ children }) => {
    return (
      <button
        className="px-4 flex py-2 bg-[#fcb5b5] border border-red-600 text-red-500 rounded-lg text-[12px] hover:bg-red-600 cursor-pointer  hover:text-white transition-colors duration-200">
        {children}
      </button>
    ); 
  };
  
  export default Button;
  