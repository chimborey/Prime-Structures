import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
export default function Navbar() {
      // Scroll Function
      const [scrolled, setScrollled] = useState(false);
      useEffect(() => {
            const handldeScroll = () => {
                  setScrollled(window.scrollY > 50);
            }
            window.addEventListener("scroll", handldeScroll);
            return () => {
                  window.removeEventListener("scroll", handldeScroll);
            };
      }, []);
      // menuList
      const menuList = [
            {
                  name: "Home",
                  path: "/"
            },
            {
                  name: "about",
                  path: "/about"
            },
            {
                  name: "services",
                  path: "/services"
            },
            {
                  name: "project",
                  path: "/project"
            },
            {
                  name: "contact",
                  path: "/contact"
            },

      ]
      // ClickMenu Function
      const [clickMenu, setClickMenu] = useState(false);

      return (
            <section className={` w-full fixed top-0 left-0 z-50 border-b border-white ${scrolled ? "bg-blue-900" : "bg-transparent"}`}>
                  <main className=" flex justify-between items-center h-14 container" data-aos-delay="900" data-aos="fade-down">
                        {/* logo */}
                        <Link to={'/'}>
                              <h3 className=" text-md md:text-2xl font-bold text-black">Prime <span className=" text-yellow-600">Structures</span></h3>
                        </Link>
                        {/* menuList */}
                        <div className=" py-14 hidden md:block">
                              <div className=" flex justify-between items-center gap-7">
                                    {menuList.map((item, index) => (
                                          <Link to={item.path} key={index} className=" text-md font-bold capitalize text-black hover:text-yellow-600 transition duration-300">{item.name}</Link>
                                    ))}
                              </div>
                        </div>
                        {/* clickMenu */}
                        <div className=" flex items-center gap-3">

                              <button className=" py-2 px-7 rounded-full bg-yellow-500 text-black capitalize text-md">book now</button>

                              <button className=" md:hidden" onClick={() => setClickMenu(!clickMenu)}>
                                    {
                                          clickMenu ?
                                                <MdOutlineCloseFullscreen size={25} className=" text-black hover:opacity-55 hover:scale-95" />
                                                :
                                                <CiMenuFries size={25} className=" text-black hover:opacity-55 hover:scale-95" />
                                    }
                              </button>
                        </div>
                  </main>
                  {/* clickMenu for mobile */}
                  <div className={` w-full absolute md:hidden top-14 left-0 bg-blue-900 py-14 duration-300 transition-all ${clickMenu ? "-translate-x-0" : "translate-x-full"}`}>
                        <div className=" flex flex-col justify-center items-center space-y-3">
                              {menuList.map((item, index) => (
                                    <Link to={item.path} key={index} className=" text-md font-bold capitalize text-black hover:text-yellow-600 transition duration-300">{item.name}</Link>
                              ))}
                        </div>
                  </div>
            </section>
      )
}