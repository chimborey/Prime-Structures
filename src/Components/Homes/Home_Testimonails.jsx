import contact01 from '../../assets/contact01.jpg'
import contact02 from '../../assets/contact02.jpg'
import contact03 from '../../assets/contact03.jpg'
export default function Home_Testimonails() {
      const contactData = [
            {
                  img: contact01,
                  name: "John Doe",
                  position: "contractor",
                  dsec: "John is a fantastic contractor who completed our project with exceptional quality. He was professional, reliable, and a pleasure to work with throughout the entire process."
            },
            {
                  img: contact02,
                  name: "Jane Smith",
                  position: "architect",
                  dsec: "Jane is an exceptional architect who delivered our project on time and within budget. Her attention to detail and creativity exceeded our expectations."
            },
            {
                  img: contact03,
                  name: "Michael Johnson",
                  position: "builder",
                  dsec: "Michael is a skilled builder who transformed our vision into reality. His professionalism and dedication made the entire process smooth and successful."
            },
      ]
      return (
            <section className=" w-full overflow-hidden py-14 bg-orange-950/75">
                  <main className=" mt-12 container">

                        <div className=" flex flex-col space-y-3 justify-center items-center">
                              <span className=" text-md text-yellow-500 uppercase" data-aos="fade-up" data-aos-delay="300">Testimonails</span>
                              <h3 className=" text-2xl font-bold text-black uppercase" data-aos="fade-up" data-aos-delay="600">what our clients say</h3>
                              <div className=" w-28 h-1 rounded-xl bg-yellow-500" data-aos="fade-up" data-aos-delay="900" />
                        </div>

                        <div className=" grid grid-cols-1 md:grid-cols-3 gap-12 mt-12" data-aos="fade-up" data-aos-delay="600">
                              {contactData.map((contact, index) => (
                                    <div key={index} className=" p-6 hover:bg-yellow-500 rounded-lg border-2 relative border-white shadow-md" data-aos="fade-up" data-aos-delay={1200 + index * 300}>
                                          <p className=" text-white mt-4">{contact.dsec}</p>
                                          <div className=" flex items-center absolute -bottom-10 left-24 mx-auto">
                                                <img src={contact.img} alt={contact.name} className=" w-16 h-16 rounded-full object-cover" />
                                                <div>
                                                      <h4 className=" text-md font-bold text-black">{contact.name}</h4>
                                                      <p className=" text-yellow-500">{contact.position}</p>
                                                </div>
                                          </div>
                                    </div>
                              ))}
                        </div>
                  </main>
            </section>
      )
}