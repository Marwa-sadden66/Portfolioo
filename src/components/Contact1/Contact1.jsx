

const Contact1 = ({h2contact , h1contact ,subh1contact , contactref}) => {
    const handleSubmit =(event)=>{
        event.preventDefault()
    }
  return (
    <div id="contact" className="flex flex-col justify-between gap-[56px] lg:px-[70px] px-5 pb-[94px] font-family" >
        <div className="title max-w-[551px]" ref={contactref}>
                <h3 className="font-medium text-xl text-hover">{h2contact}</h3>
                <h1 className="lg:font-semibold font-medium lg:text-[40px] text-2xl text-darkMode dark:text-lightMode">{h1contact}<span className="text-hover">{subh1contact}</span></h1>
        </div>
        <div className="container lg:flex justify-between">
            <div className="left flex flex-col gap-6">
                <div className="call flex gap-5 items-center pr-[152px] max-w-[386px] h-[104px] rounded-lg  shadow-lg shadow-[#D3D3D333] dark:shadow-none  ">
                    <div className="w-[61px] h-[56px] bg-hover  hover:bg-sky-700 rounded-lg flex justify-center items-center cursor-pointer">
                        <img src="/Portfolioo/assets/images/call.svg" alt="" />
                    </div>
                    <div className="">
                        <p className="text-colordate">Call me</p>
                        <p className="font-medium text-darkMode dark:text-lightMode">+963940907749</p>
                    </div>
                </div>
                <div className="email flex gap-5  items-center pr-[48px] max-w-[386px] h-[104px] rounded-lg ">
                    <div className="w-[61px] h-[56px] bg-hover  hover:bg-sky-700 rounded-lg flex justify-center items-center cursor-pointer">
                         <img src="/Portfolioo/assets/images/email.svg" alt="" />
                    </div>
                    <div className="">
                        <p className="text-colordate">Email me</p>
                        <p className="font-medium text-darkMode dark:text-lightMode">saddenmarwa@gmail.com</p>
                    </div>
                </div>
                <div className="site flex gap-5  items-center pr-[152px] max-w-[386px] h-[104px] rounded-lg ">
                    <div className="w-[61px] h-[56px] bg-hover  hover:bg-sky-700 rounded-lg flex justify-center items-center cursor-pointer">
                        <img src="/Portfolioo/assets/images/address.svg" alt="" />
                    </div>
                    <div className="">
                        <p className="text-colordate">Address</p>
                        <p className="font-medium text-darkMode dark:text-lightMode">Damascus,syria</p>
                    </div>
                </div>
            </div>
            
            <form onSubmit={handleSubmit} className=" lg:w-[50%] w-full flex flex-col gap-[24px]">
                <div className="flex flex-col lg:flex-row gap-[26px] w-full">
                    <input type="text" placeholder="Full name" className="border-1  border-colordate dark:text-colordate w-full h-[56px] rounded-lg grow-1 pl-[24px]"/>
                    <input type="email" placeholder="Your email" className="border-1 border-colordate  dark:text-colordate w-full h-[56px] rounded-lg grow-1 pl-[24px]"/>
                </div>
                <input type="number" placeholder="Phone number"  className="border-1 border-colordate  dark:text-colordate w-full  h-[56px] rounded-lg grow-1 pl-[24px] "/>
                <textarea name="" id="" className="border-1 border-colordate  dark:text-colordate rounded-lg grow-1 pl-[24px] w-full h-[170px] pt-4" placeholder="Message"></textarea>
                <input type="submit" value="Send Message" className="cursor-pointer w-[200px] h-[50px] rounded-lg bg-hover  hover:bg-sky-700 text-lightMode"/>
            </form>
            
        </div>
    </div>
  )
}

export default Contact1
