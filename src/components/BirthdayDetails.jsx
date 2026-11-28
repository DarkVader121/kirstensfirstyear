// import trumpet from '../assets/images/graphics/trumpet.png'
import church from '../assets/images/graphics/church.png'
import stars from '../assets/images/graphics/stars.png'
import baby from '../assets/images/graphics/baby-2.png'
import balloon from '../assets/images/graphics/balloon.png'
import smallCircle from '../assets/images/graphics/small-circle.png'


const BirthdayDetails = () => {

    return (
        <>
        <section className="block min-h-[50vh] !pb-7">
            
            <div className="grid grid-cols-3">
                <div className="w-full flex justify-start">
                    <img
                        src={church}
                        alt=""
                        className="mt-[5rem] ms-[-1rem] scale-[2] ml-[-45px] max-h-[170px]"
                    />
                </div>
                <div className="col-span-2 flex flex-col items-end pe-5">
                    <h3 className='text-2xl'>Church Location</h3>
                    <p className='text-end'>Archdiocesan Shrine of St. Thérèse of the Child Jesus</p>
                    <a
                        href="https://maps.app.goo.gl/3XhTn46iuSzNBEzW8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary mt-3 w-max"
                    >
                        Get Location
                    </a>
                    <div className='w-full flex justify-end'>
                        <img src={stars} alt="" className='mt-5 h-[200px] me-[-50px]' />
                    </div>
                </div>
                <div className="col-span-3">
                    
                </div>
            </div>
            <div className="grid grid-cols-3">
                <div className="w-full flex justify-start">
                    <img
                        src={baby}
                        alt=""
                        className="ms-[-1rem] scale-[1.7] mt-[50px] ml-[-50px] max-h-[140px]"
                    />
                </div>
                <div className="col-span-2 flex flex-col items-end px-5">
                    <div className='flex items-center gap-2 ms-[-10px] mt-3'>
                       
                    <h3 className='text-2xl'>Birthday Celebration</h3>
                    </div>
                    <p className='ms-[-50px] text-end'>The Privè by the Sea in  Vistamar Beach & Residential Estates</p>
                     <a
                        href="https://maps.app.goo.gl/hWZRCUvzURDy4P2A7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary mt-3 w-max"
                    >
                        Get Location
                    </a>
                    <div className='w-full flex justify-end'>
                        <img src={smallCircle} alt="" className='mt-5' />
                    </div>
                </div>
            </div>
        </section>
      </>
    );
}

export default BirthdayDetails;