import React from 'react';
import './Stats.css';

function Stats() {
    return (
        <section className='stats-section py-5 mt-5'>
            <div className='container'>
                <div className='row align-items-center g-4 g-lg-5'>
                    <div className='col-12 col-lg-6'>
                        <h2 className='stats-title'>Trust with confidence</h2>

                        <div className='stats-item'>
                            <h3 className='stats-item-title'>Customer-first always</h3>
                            <p className='stats-item-copy'>
                                That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
                            </p>
                        </div>

                        <div className='stats-item'>
                            <h3 className='stats-item-title'>No spam or gimmicks</h3>
                            <p className='stats-item-copy'>
                                No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.
                            </p>
                        </div>

                        <div className='stats-item'>
                            <h3 className='stats-item-title'>The Zerodha universe</h3>
                            <p className='stats-item-copy'>
                                Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
                            </p>
                        </div>

                        <div className='stats-item'>
                            <h3 className='stats-item-title'>Do better with money</h3>
                            <p className='stats-item-copy'>
                                With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
                            </p>
                        </div>
                    </div>

                    <div className='col-12 col-lg-6 text-center'>
                        <img
                            src='media/ecosystem.png'
                            alt='Zerodha ecosystem products'
                            className='img-fluid stats-image'
                        />
                        <a href='' className='stats-products-link'>
                            Explore Our Products
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>
                        <a href=''className='Kite-demo p-5'>
                            Try Kite Demo
                            <i className='fa-solid fa-arrow-right-long' aria-hidden='true'></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Stats;