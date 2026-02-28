import Image from "next/image";

export default function sectionTwo() {
  return (
    <section className="bg-[#FFFFFF] pb-20">
      <div className="relative bg-[#E7E9F8] mr-6 xl:mr-20 py-24 overflow-hidden">

        <div className="absolute inset-0 opacity-30 pointer-events-none bg-[#E7E9F8] " />
        <div className="relative px-6 lg:px-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-4xl md:text-[2.5rem] font-bold text-gray-900 leading-[3.5rem]">
              Much enjoyable{" "}
              <span className="text-[#B42AB5] relative inline-block">
                sessions

                <Image
                  src="/undercurl.png"
                  alt="underline"
                  width={120}
                  height={12}
                  className="absolute h-14 left-2 top-full mt-[-7] w-full h-auto pointer-events-none select-none"
                />
              </span>{" "}
              wraps in
            </h1>

            <p className="mt-6 text-gray-500 text-[1rem] max-w-[28rem] font-medium">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
              Velit officia consequat duis
            </p>

            <div className="flex items-center gap-3 my-8">
              <Image
                src="/icon4.png"
                alt="certificate"
                width={60}
                height={60}
              />
              <span className="text-[#B42AB5] font-semibold">
                Certificate included
              </span>
            </div>
          </div>


          <div className="flex justify-center lg:justify-end mr-10">

            <div className="relative w-[200px]">


              <div className="bg-gradient-to-b from-[#344AC1] to-[#B42AB5] text-white rounded-lg shadow-xl overflow-hidden text-center h-[330px] ">


                <div className="py-10 px-6">
                  <div className="text-[3.5rem] font-bold"><span className="font-medium">₹</span>199</div>
                  <div className="text-[1.3rem]">Per head</div>

                  <div className="mt-4 inline-block border border-yellow-300 text-yellow-300 text-xs px-3 py-2 rounded-full">
                    60% OFF
                  </div>
                </div>

                <div className="relative h-6 flex items-center justify-center">
                  <div className="absolute inset-x-2 top-1/2 border-t-4 border-dashed border-white/50" />
                  <div className="absolute -left-5 w-6 h-6 bg-[#E7E9F8] rounded-full"></div>

                  <div className="absolute -right-5 w-6 h-6 bg-[#E7E9F8] rounded-full"></div>

                </div>

                <div className=" py-4 font-medium cursor-pointer tracking-[.2rem]">
                  GET NOW
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}