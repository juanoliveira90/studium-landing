export default function TopBar()
{
    return (
      <nav className="w-full px-4 py-3 md:p-4 flex items-center justify-between font-sans">
        <img 
          src="/logo.png"
          alt="Studium"
          className="h-16 w-16 md:ml-16 md:h-24 md:w-24"
        />
        <ul className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 font-medium">
          <li><a href="#">Home</a></li>
          <li><a href="#features">How it works?</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Docs</a></li>
        </ul>
        {/* Buttons */}
        <div className="flex items-center gap-3 md:gap-8 md:mr-16 ">
          <button className="cursor-pointer text-sm md:text-base">Log in</button>  
          <button className="border-2 border-solid rounded-lg px-4 py-2 md:py-3 md:px-8 bg-[#293828] text-neutral-50 text-sm md:text-base cursor-pointer">Begin for free</button>  
        </div>
      </nav>
    )
}
