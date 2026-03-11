import React from 'react';
import './Education.css';

function Education() {
    return (
        <section className='education-section py-5'>
            <div className='container'>
                <div className='row align-items-center g-4 g-lg-5'>
                    <div className='col-12 col-lg-5'>
                        <img src='media/education.svg' alt='Market education' className='education-image' />
                    </div>

                    <div className='col-12 col-lg-7'>
                        <h2 className='education-title'>Free and open market education</h2>

                        <p className='education-copy'>
                            Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.
                        </p>
                        <a href='' className='education-link'>
                            Varsity
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>

                        <p className='education-copy'>
                            TradingQ&amp;A, the most active trading and investment community in India for all your market related queries.
                        </p>
                        <a href='' className='education-link'>
                            TradingQ&amp;A
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Education;