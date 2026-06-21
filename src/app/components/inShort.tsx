import { BookOpen, Feather, GraduationCap } from "lucide-react";

export default function inShort()
{
    return (
      <div className="flex flex-row py-12 ml-48">
        {/*Main text*/}
        <div className="flex flex-col w-92 ml-16">
             {/* Eyebrow 
            <p className="text-xs tracking-[0.2em] text-[#a08c5b] uppercase mb-3">
              Focus, consistensy, growth.
            </p>*/}
            <h2 className="font-serif text-5xl font-semibold w-md">
              Small steps, big results.
            </h2>
            <p className="text-base mt-4">
              Studium is designed to help you be more efficient with the time you spend studying
            </p>
        </div>
        
        {/*Topics*/}
        <div className="flex flex-row ml-52 gap-6">
          <div className="flex flex-col items-center max-w-48 mr-12">
            <BookOpen size={48} className="mb-4 text-[#c0a882]"/>
            <h1 className="font-serif font-semibold text-xl">
              Clarity
            </h1>
            <p className="text-sm mt-4 indent-2">See everything in one place and always know whats next.</p>
          </div>

          <div className="border-l border-[#e7d2b0] shadow-sm"/>
            
          <div className="flex flex-col items-center max-w-48 ml-12 mr-12">
            <Feather size={48} className="mb-4 text-[#c0a882]"/>
            <h1 className="font-serif font-semibold text-xl">
              Consistency
            </h1>
            <p className="text-sm mt-4 indent-2">Build routines that stick and reduce procrastination.</p>
          </div>            
          
          <div className="border-l border-[#e7d2b0] shadow-sm"/>

          <div className="flex flex-col items-center max-w-48 ml-12">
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