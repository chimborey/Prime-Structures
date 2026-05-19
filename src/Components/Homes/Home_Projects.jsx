import image01 from "../../assets/image01.jpg"
import image02 from "../../assets/image02.jpg"
import image03 from "../../assets/image03.jpg"
import image04 from "../../assets/image04.jpg"
import image05 from "../../assets/image05.jpg"
import image06 from "../../assets/image06.jpg"
export default function Home_Projects() {
      const projectsData = [
            {
                  img: image01,
            },
            {
                  img: image02,
            },
            {
                  img: image03,
            },
            {
                  img: image04,
            },
            {
                  img: image05,
            },
            {
                  img: image06,
            },
      ]
      return (
            <section className=" w-full overflow-hidden py-14 bg-orange-950/75">

                  <main className=" mt-12 container">
                        
                        <div className=" flex flex-col space-y-3 justify-center items-center">
                              <span className=" text-md text-yellow-500 uppercase" data-aos="fade-up" data-aos-delay="300">portfolio</span>
                              <h3 className=" text-2xl font-bold text-black uppercase" data-aos="fade-up" data-aos-delay="600">our best projects</h3>
                              <div className=" w-28 h-1 rounded-xl bg-yellow-500" data-aos="fade-up" data-aos-delay="900" />
                        </div>


                  </main>
                  <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12" data-aos="fade-up" data-aos-delay="600">
                        {projectsData.map((item, index) => (
                              <div key={index} className="">
                                    <img src={item.img} alt="" className=" w-full h-full object-cover lg:w-[600px] md:h-[300px]" />
                              </div>
                        ))}
                  </div>
            </section>
      )
}