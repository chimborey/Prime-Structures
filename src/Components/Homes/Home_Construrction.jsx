
export default function Home_Construrction() {
      return (
            <section className=" w-full overflow-hidden py-14 bg-orange-950/45">
                  <main className=" mt-12 container">
                        {/* grid */}
                        <div className=" grid-cols-1 md:grid-cols-2 gap-6 grid">

                              <div className=' flex flex-col space-y-3'>
                                    <span className=' text-sm text-yellow-500 uppercase' data-aos='fade-up' data-aos-delay="300"> welcome to</span>
                                    <h3 className=' text-white text-4xl font-bold capitalize' data-aos='fade-up' data-aos-delay="600">construction website</h3>
                                    <div className=' w-28 h-1 bg-yellow-500 rounded-full' data-aos='fade-up' data-aos-delay="1200"></div>
                                    <p className=' text-gray-300 text-xl' data-aos='fade-up' data-aos-delay="900">We are the leader with 25 years of experience in the construction market!</p>
                              </div>

                              <div className=" flex flex-col space-y-3">
                                    <p className=' text-gray-300 text-sm' data-aos='fade-up' data-aos-delay="600">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas nobis perspiciatis officia, dolor sint earum impedit placeat nulla eos, facilis a cumque magnam rerum voluptatem dolorum quasi consectetur voluptatum rem blanditiis? Ut eligendi, beatae aliquid quod dolor quia impedit amet cumque optio obcaecati totam perspiciatis reiciendis odio?</p>
                                    <div className=' flex items-center gap-3' data-aos='fade-up' data-aos-delay="900">
                                          <button className=' text-black font-bold bg-yellow-500 hover:bg-white/40 duration-300 transition-all py-2 px-7 hover:opacity-85 rounded-xl text-md capitalize'>read more</button>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}