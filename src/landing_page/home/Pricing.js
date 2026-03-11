import React from 'react';
import './Pricing.css';

function Pricing() {
    return ( 
        <section className='pricing-section py-5'>
            <div className='container'>
                <div className='row align-items-start g-4 g-lg-5'>
                    <div className='col-12 col-lg-4'>
                        <h2 className='pricing-title'>Unbeatable Pricing</h2>
                        <p className='pricing-copy'>
                            With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
                        </p>
                        <a href='' className='pricing-link'>
                            See Pricing
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>
                    </div>

                    <div className='col-12 col-lg-8'>
                        <div className='pricing-points'>
                            <div className='pricing-point'>
                                <img src='media/pricing0.svg' alt='Free account opening' className='pricing-point-image' />
                                <p className='pricing-point-text'>Free account opening</p>
                            </div>

                            <div className='pricing-point'>
                                <img src='media/pricing0.svg' alt='Free equity delivery' className='pricing-point-image' />
                                <p className='pricing-point-text'>Free equity delivery and direct mutual funds</p>
                            </div>

                            <div className='pricing-point'>
                                <img src='media/intradayTrades.svg' alt='Intraday and F&O pricing' className='pricing-point-image' />
                                <p className='pricing-point-text'>Intraday and F&amp;O</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}

export default Pricing;