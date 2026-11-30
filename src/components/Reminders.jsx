import start1 from '../assets/images/graphics/start-1.png'
import reminder1 from '../assets/images/graphics/reminder-1.png'
import reminder2 from '../assets/images/graphics/reminder-2.png'
import reminder3 from '../assets/images/graphics/reminder-3.png'
// import reminder4 from '../assets/images/graphics/reminder-4.png'
// import reminder5 from '../assets/images/graphics/reminder-5.png'
import feet from '../assets/images/graphics/feet.png'
import poolSign from '../assets/images/graphics/pool-sign.png'


const Reminders = () => {
    return (
        <>
        <section className='min-h-[100vh] !py-0'>
            <div>
                <div className='container'>
                   
                
                    <h1 className="text-3xl text-center">
                        Reminders for the Big Day
                    </h1>
                </div>
                
                <div className="grid grid-cols-3 mt-[3rem]">
                    <div className='flex relative flex items-center'>
                        <img src={reminder1} alt="" className='relative mt-[-57px] scale-[1.7] ml-[-40px] h-[180px]' />
                    </div>
                    <div className='flex flex-col col-span-2 justify-center items-end pe-5 ms-3'>
                         <h3 className="text-2xl font-semibold">
                            Baptism Attendance
                        </h3>
                        <div className="mb-2">
                            <h4 className="text-lg font-semibold text-end">Godparents & Sponsors:</h4>
                            <p className='text-end'>
                                Godparents and sponsors are required to attend the Baptism ceremony and should wear white attire.
                            </p>
                        </div>
                        <div className="mb-2">
                            <h4 className="text-lg font-semibold text-end">Other Guests:</h4>
                            <p className='text-end'>
                                 Other guests are welcome to proceed directly to the reception venue.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 ">
                    <div className='flex flex-col justify-center ps-5 pe-1'>
                        <h3 className='text-2xl mt-5'>Gift Preferences</h3>
                        <p>Your presence is already a gift! However,  if you’d like to bless Kirsten with something extra, we welcome gifts in kind or monetary gifts.</p>
                    </div>
                    <div className='flex items-center relative'>
                        <img src={reminder2} alt="" className='relative h-[200px] scale-[1.2] ms-[25px] mt-7' />
                    </div>
                </div>
                <div className="grid grid-cols-2 mt-7">
                    <div className='flex relative flex-col justify-between'>
                        <img src={reminder3} alt="" className='h-[200px] relative scale-[1.3] pt-5 ml-[-30px]'/>
                        <img src={poolSign} alt="" className="pb-3 relative"/>
                    </div>
                    <div className='flex flex-col justify-center'>
                        <div className="mt-0 ms-1 me-5 text-end">
                            <h3 className="text-2xl font-semibold">
                                Dress Code
                            </h3>

                            <div className="mb-2">
                                <h4 className="text-lg font-semibold">Little Guests:</h4>
                                <p>
                                    Kiddie costumes! Come dressed as your favorite character.
                                </p>
                            </div>

                            <div className="mb-2">
                                <h4 className="text-lg font-semibold">Adult Guests:</h4>
                                <p>
                                    Anything pink and comfy! Dress comfortably and enjoy the celebration.
                                </p>
                            </div>

                            <div className="mb-2">
                                <h4 className="text-lg font-semibold">Pool Attire:</h4>
                                <p>
                                    Guests who wish to enjoy the pool are kindly requested to bring appropriate swimwear.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
     
        </>
    );
}

export default Reminders;