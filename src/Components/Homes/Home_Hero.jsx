import hero01 from '../../assets/hero01.jpg'
import pic02 from '../../assets/pic02.png'

export default  function Home_Hero(){
      return(
            <section className=' w-full overflow-hidden md:h-[50vh] lg:h-[93vh] bg-cover bg-center bg-no-repeat' style={{backgroundImage: `url(${hero01})`}}>
                  <main className=' mt-12 container'>
                        {/* Grid */}
                        <div className=' grid  grid-cols-1 md:grid-cols-2 gap-6'>
                              {/* text */}
                              <div className=' flex flex-col space-y-3 md:translate-y-24'>
                                    <span className=' text-sm text-yellow-500 uppercase' data-aos='fade-up' data-aos-delay="300"> we are builders</span>
                                    <h3 className=' text-white text-4xl font-bold capitalize' data-aos='fade-up'data-aos-delay="600">we will build your dreams</h3>
                                    <div className=' w-28 h-1 bg-yellow-500 rounded-full' data-aos='fade-up' data-aos-delay="900"></div>
                                    <p className=' text-gray-300 text-sm' data-aos='fade-up' data-aos-delay="1200">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas nobis perspiciatis officia, dolor sint earum impedit placeat nulla eos, facilis a cumque magnam rerum voluptatem dolorum quasi consectetur voluptatum rem blanditiis? Ut eligendi, beatae aliquid quod dolor quia impedit amet cumque optio obcaecati totam perspiciatis reiciendis odio?</p>
                                    <div className=' flex items-center gap-3' data-aos='fade-up' data-aos-delay="1500">
                                          <button className=' text-black font-bold bg-yellow-500 hover:bg-white/40 duration-300 transition-all py-2 px-7 hover:opacity-85 rounded-xl text-md capitalize'>read more</button>
                                          <button className=' text-white font-bold hover:text-blacktext-black hover:bg-yellow-500 duration-300 transition-all border-white border py-2 px-7 hover:opacity-85 rounded-xl text-md capitalize'>reach us</button>
                                    </div>
                              </div>
                              {/* img */}
                              <div className=' mt-7'data-aos-delay="900" data-aos='fade-up'>
                                    <img src={pic02} alt="Hero Image" className=' w-full h-96 md:h-[590px] md:max-w-[670px] lg:h-[610px]'/>
                              </div>
                        </div>
                  </main>
            </section>
      )
}