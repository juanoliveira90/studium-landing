import { MoveRight } from "lucide-react"

export default function Hero()
{
  return (
    <div className="flex flex-col lg:flex-row px-4 py-7 md:px-16 md:py-12 md:gap-12">
      {/* First Section (h1, p, buttons) */}
      <div className="flex-1 lg:ml-48">
        <h1 className="font-serif text-4xl max-w-2xl md:text-7xl font-semibold leading-tight text-stone-800 mb-4 md:mb-6">
          Organize your studies,
          be more productive.
        </h1>
        <p className="font-sans text-stone-600 text-lg md:text-xl font-medium font-lg mb-8 md:mb-10">
          Studium helps you plan, focus and track your progress
          in one beautiful space.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
          <a className="border-2 border-solid rounded-lg py-4 px-8 bg-[#293828] text-neutral-50" href="https://app.studium-web.com">
            Begin for free
          </a>  
          <a href="#features" className="cursor-pointer inline-flex items-center justify-center gap-2 text-sm">
            See how it works 
            <MoveRight className="h-4 w-4 translate-y-0.5"/></a>
        </div>
      </div>

      {/* Preview */}
      <div className="hidden xl:[@media_(min-aspect-ratio:16/9)]:block flex-2 aspect-video overflow-hidden rounded-lg border border-stone-300 bg-white shadow-sm">
        <img
          src="/dashboard_preview.png"
          alt="Studium dashboard preview"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
