import React from 'react';
function Awards() {
    return ( 
         <div className='container py-5'>
            <div className='row align-items-center g-4 g-lg-5'>
                <div className='col-12 col-lg-5 ps-lg-0 pe-lg-4 mb-4 mb-lg-0 text-center text-lg-start'>
                    <img src='media/largestBroker.svg' alt='Largest stock broker award' className='img-fluid d-block mx-auto mx-lg-0' />
                </div>
                <div className='col-12 col-lg-7'>
                    <h1 className='fw-semibold mb-3'>Largest stock broker in India</h1>
                    <p className='fs-5 mb-4'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row g-3'>
                        <div className='col-12 col-md-6'>
                            <ul className='mb-0 ps-3'>
                                <li className='mb-3 fs-5'>Futures and Options</li>
                                <li className='mb-3 fs-5'>Commodity derivatives</li>
                                <li className='fs-5'>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-12 col-md-6'>
                            <ul className='mb-0 ps-3'>
                                <li className='mb-3 fs-5'>Stocks and IPOs</li>
                                <li className='mb-3 fs-5'>Direct mutual funds</li>
                                <li className='fs-5'>Bonds and Govt. securities</li>
                            </ul>
                        </div>
                        <div className='col-12 mt-3 mt-md-4'>
                            <img src='media/pressLogos.png' alt='Featured in press' className='img-fluid d-block w-100' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Awards;