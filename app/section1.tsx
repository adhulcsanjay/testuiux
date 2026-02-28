import Image from "next/image";
import { Play } from "lucide-react";

export default function SectionOne() {
  return (
    <section className="relative bg-[#FFFFFF] min-h-screen py-16 overflow-hidden">
      <div className="px-6 md:px-24 grid xl:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-[2.5rem] font-bold text-gray-900 leading-[3.5rem]">
            We make it the way <br />
            your{" "}
            <span className="text-[#B42AB5] relative inline-block">
              child

              <Image
                src="/undercurl.png"
                alt="underline"
                width={120}
                height={12}
                className="absolute h-14 left-2 top-full mt-[-7] w-full h-auto pointer-events-none select-none"
              />
            </span>{" "}
            loves it
          </h1>

          <p className="mt-6 text-gray-500 text-[1rem] max-w-[28rem] font-medium">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis
          </p>

          <button className="mt-8 flex items-center gap-4 text-[#B42AB5] font-semibold group text-[.9rem]">
            <span className="w-14 h-14 flex items-center justify-center rounded-full bg-[#B42AB5] text-white group-hover:scale-110 transition ">
              <Play size={20} fill="white" />
            </span>
            Discover now
          </button>

          <div
            className="absolute right-16 top-1 hidden lg:block"
          >
            <Image
              src="/arrow.png"
              alt="underline"
              width={1200}
              height={1200}
              className="w-[9rem] left-2 top-full mt-[-7] pointer-events-none select-none"
            />
          </div>
        </div>

        <div className="relative md:relative grid grid-cols-1 gap-4 md:block h-auto md:h-[620px] max-w-full md:max-w-[40rem]">


          <div className="relative md:absolute md:top-0 md:right-4 bg-[#388A7C] text-white py-6 px-4 md:py-12 md:px-6 w-full md:w-[19.5rem] md:h-[17.5rem] shadow-lg">
            <Image src="/icon2.png"
              alt="underline"
              width={1200}
              height={1200}
              className="w-8 md:w-[2.5rem] mb-2 pointer-events-none select-none" />

            <h3 className="font-medium text-sm mb-2">Exploring skills</h3>
            <p className="text-xs text-white/80 md:pr-8">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. 
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. </p>
          </div>

          <div className="relative md:absolute md:top-46 md:left-12">

            <Image src="/verticalcurl.png"
              alt="vertical line" width={50}
              height={50}
              className="hidden md:block absolute top-28 right-6 z-0 pointer-events-none select-none" />

            <div className="relative z-10 bg-[#344AC1] text-white py-6 px-4 md:py-12 md:px-6 w-full md:w-[13.5rem] md:h-[15rem] shadow-lg">
              <Image src="/icon1.png"
                alt="icon" width={48}
                height={48}
                className="w-8 md:w-11 mb-3" />

              <h3 className="font-medium text-sm mb-2">Guidance</h3>
              <p className="text-xs text-white/80">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. </p>
            </div>

          </div>


          <div className="relative md:absolute md:right-16 md:bottom-10 bg-[#151517] text-white py-6 px-4 md:py-12 md:px-6 w-full md:w-[16.5rem] md:h-[17.5rem] shadow-lg">
            <Image src="/icon3.png"
              alt="underline"
              width={1200}
              height={1200}
              className="w-8 md:w-[2.5rem] mb-2 pointer-events-none select-none" />

            <h3 className="font-medium text-sm mb-2">Decision making</h3>
            <p className="text-xs text-white/70 md:pr-8">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. </p>
          </div>


          <div className="hidden md:block absolute top-24 left-56 w-15 h-15 bg-yellow-400 rounded-tl-full"></div>
          <div className="hidden md:block absolute bottom-70 right-0 w-9 h-9 bg-purple-600 rounded-br-full"></div>

        </div>
      </div>
    </section>
  );
}
