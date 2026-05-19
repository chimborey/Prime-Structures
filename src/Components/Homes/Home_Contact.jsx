import footer from '../../assets/footer.jpg'
export default function Home_Contact() {
      return (
            <section className=' w-full overflow-hidden md:h-[50vh] lg:h-[93vh] bg-cover bg-center bg-no-repeat' style={{backgroundImage: `url(${footer})`}}>
                  <main className=' mt-12 container'>
                        {/* Grid */}
                        <div className=' grid  grid-cols-1 md:grid-cols-2 gap-6'>
                              {/* text */}
                              <div className=' flex flex-col space-y-3 md:translate-y-44'>
                                    <span className=' text-sm text-yellow-500 uppercase' data-aos='fade-up' data-aos-delay="300"> contact us</span>
                                    <h3 className=' text-white text-4xl font-bold capitalize' data-aos='fade-up' data-aos-delay="600">reach us for any query</h3>
                                    <div className=' w-28 h-1 bg-yellow-500 rounded-full' data-aos='fade-up' data-aos-delay="900"></div>
                                    <p className=' text-gray-500 text-xl' data-aos='fade-up' data-aos-delay="1200"> We are the leader with 25 years of experience in the construction market!</p>
                              </div>
                              {/* form  */}
                              <form action="" className=' flex flex-col space-y-4 md:translate-y-44' data-aos='fade-up' data-aos-delay="1500">
                                    <input type="text" placeholder='Your Name' className=' bg-transparent border-b px-3 rounded-lg border-white py-2 focus:outline-none focus:border-yellow-500' data-aos='fade-up' data-aos-delay="1500" />
                                    <input type="email" placeholder='Your Email' className=' bg-transparent border-b px-3 rounded-lg border-white py-2 focus:outline-none focus:border-yellow-500' data-aos='fade-up' data-aos-delay="1800" />
                                    <textarea placeholder='Your Message' className=' bg-transparent border-b px-3 rounded-lg border-white py-2 focus:outline-none focus:border-yellow-500' data-aos='fade-up' data-aos-delay="2100"></textarea>
                                    <button className=' text-black font-bold bg-yellow-500 hover:bg-white/40 duration-300 transition-all py-2 px-7 hover:opacity-85 rounded-xl text-md capitalize' data-aos='fade-up' data-aos-delay="2400">send message</button>
                              </form>
                        </div>
                  </main>
            </section>
      )
}