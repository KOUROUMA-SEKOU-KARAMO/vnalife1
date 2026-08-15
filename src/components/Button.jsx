

export default function Button({className,rest,handleClick,children}){
     return (
         <button  
         onClick={handleClick}
         className={`btn ${className}`} 
         >
              {children}
         </button>
     )
}