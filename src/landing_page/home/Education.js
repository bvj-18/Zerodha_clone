import React from 'react';
function Education() {
    return ( 
        <section className='pricing-section py-5'>
            <div className='container'>
                <div className='row align-items-start g-4 g-lg-5'>
                    <div className='col-12 col-lg-4'>
                        <img src='media/education.svg'/>
                    </div>

                    <div className='col-12 col-lg-8'>
                        <div className='Market-Education'>
                            <h1>Free and open market education</h1>
                            <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>

                             <a href='' className=' Varsity-link'>
                            Varsity
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i></a>

                            <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>

                            <a href='' className=' Q&A-link'>
                            TradingQ&A
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>
                           

                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}

export default Education;