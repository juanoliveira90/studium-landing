import { BookOpen, Feather, GraduationCap } from "lucide-react";

export default function inShort()
{
    return (
      <div className="flex flex-col lg:flex-row px-4 py-7 md:py-12 lg:ml-48">
        {/*Main text*/}
        <div className="flex flex-col w-fit lg:w-92 lg:ml-16">
             {/* Eyebrow 
            <p className="text-xs tracking-[0.2em] text-[#a08c5b] uppercase mb-3">
              Focus, consistency, growth.
            </p>*/}
            <h2 className="font-serif text-3xl max-w-3xl md:text-5xl font-semibold w-md leading-tight">
              Small steps, big results.
            </h2>
            <p className="text-base mt-4 max-w-80">
              Studium is designed to help you be more efficient with the time you spend studying.
            </p>
        </div>
        
        {/*Topics*/}
        <div className="flex flex-col items-center lg:flex-row lg:ml-52 gap-6">
          <div className="flex flex-col items-center text-center mt-6 max-w-48 lg:ml-12 lg:mr-12">
            <BookOpen size={48} className="mb-4 text-[#c0a882]"/>
            <h1 className="font-serif font-semibold text-xl">
              Clarity
            </h1>
            <p className="text-sm mt-4 indent-2">See everything in one place and always know whats next.</p>
          </div>

          <div className="border-l border-[#e7d2b0] shadow-sm"/>
            
          <div className="flex flex-col items-center text-center max-w-48 lg:ml-12 lg:mr-12">
            <Feather size={48} className="mb-4 text-[#c0a882]"/>
            <h1 className="font-serif font-semibold text-xl">
              Consistency
            </h1>
            <p className="text-sm mt-4 indent-2">Build routines that stick and reduce procrastination.</p>
          </div>            
          
          <div className="border-l border-[#e7d2b0] shadow-sm"/>

          <div className="flex flex-col items-center text-center max-w-48 lg:ml-12">
            <GraduationCap size={48} className="mb-4 text-[#c0a882]"/>
            <h1 className="font-serif font-semibold text-xl">
              Planning
            </h1>
            <p className="text-sm mt-4 indent-2">Break all your subjects into topics with tasks.</p>
          </div>            
        </div>

      </div>
    )
}
