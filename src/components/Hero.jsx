import cutoffs from '../assets/images/graphics/birthday things 1.png'
import cross from '../assets/images/graphics/cross.png'
import cake from '../assets/images/graphics/cake.png'
import baby from '../assets/images/graphics/baby.png'

const Hero = () => {

    return (
        <>
           <section className="h-auto w-[100%] overflow-x-clip !py-0 flex flex-col gap-5 relative">
                <div>
                    <div className="grid grid-cols-3 w-full justify-between">
                        <div className="col-span-2">
                            
                        </div>
                        <div className="w-full flex justify-end">
                            <img src={cross} alt="" className="w-[150px] me-[-20px]"/>
                        </div>
                    </div>
                    <div className="container">
                        <p className="mt-[-8.5rem]">Join us as we celebrate</p>
                        <h1 className="mt-5 text-5xl bebu-ribbon">Kirsten's</h1>
                        <h1 className="text-3xl">Baptism & 1st Birthday</h1>
                        <p className="mt-3 pe-5">
                            With hearts full of love and gratitude, we invite you to celebrate a very special day as our little girl receives her first blessing and turns ONE!
                        </p>

                
                        <h1 className="text-xl mt-5">Save the Date:  </h1>
                        <p className=""> January 22, 2027</p>
                        <p>Baptism at 9:00am </p>
                        <p>Birthday Party at 11am</p>

                        <a href="https://forms.gle/aYVjbot6cL8jdvyX9" class="btn btn-primary mt-5 relative z-5" >
                            RSVP HERE
                        </a>
                    </div>
                </div>
                <div className="relative mt-[-6rem]">
                    <img
                        src={cake}
                        alt=""
                        className="absolute w-[150px] bottom-[-12px] left-[-12px] z-1"
                    />
                    <img src={baby} alt="" className="w-full block relative me-[-0.3rem]"/>
                </div>
           </section>
      </>
    );
}

export default Hero;