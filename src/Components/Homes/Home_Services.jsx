import iocn01 from "../../assets/icon01.jpg"
import iocn02 from "../../assets/icon02.png"
import iocn03 from "../../assets/icon03.png"
import iocn04 from "../../assets/icon04.jpg"
import iocn05 from "../../assets/icon05.png"
import iocn06 from "../../assets/icon06.png"

export default function Home_Services() {
      const servicesData = [
            {
                  img: iocn01,
                  name: "building renovation",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            },
            {
                  img: iocn02,
                  name: " construction Service ",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            },
            {
                  img: iocn03,
                  name: "design & planning",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            },
            {
                  img: iocn04,
                  name: "documentation",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            },
            {
                  img: iocn05,
                  name: "interior design",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            },
            {
                  img: iocn06,
                  name: "customer support",
                  desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate."
            }
      ]
      return (
            <section className=" w-full overflow-hidden py-14">
                  <main className=" mt-12 container">

                        <div className=" flex flex-col space-y-3 justify-center items-center">
                              <span className=" text-md text-yellow-500 uppercase" data-aos="fade-up" data-aos-delay="300">special offer</span>
                              <h3 className=" text-2xl font-bold text-black uppercase" data-aos="fade-up" data-aos-delay="600">our best services</h3>
                              <div className=" w-28 h-1 rounded-xl bg-yellow-500" data-aos="fade-up" data-aos-delay="900"/>
                        </div>

                        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12" data-aos="fade-up" data-aos-delay="600">
                              {servicesData.map((service, index) => (
                                    <div key={index} className=" bg-white p-6 flex items-center gap-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                                          <img src={service.img} alt={service.name} className=" w-16 h-16 p-2 object-cover rounded-lg mb-4" />
                                          <div className=" flex flex-col space-y-3">
                                                <h4 className=" capitalize text-xl font-bold text-black mb-2">{service.name}</h4>
                                                <p className=" text-gray-600">{service.desc}</p>
                                          </div>
                                    </div>
                              ))}
                        </div>
                  </main>
            </section>
      )
}