import React from 'react';
function Hero() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='media/homeHero.png' alt='Hero image'></img>
                <h1 className='mt-5'>Invest in Everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <div className='d-flex justify-content-center mt-4'>
                    <button className='btn btn-primary btn-lg px-5 py-3 fw-semibold rounded-3 shadow-sm'>Signup Now</button>
                </div>
            </div>
        </div>
     );
}

export default Hero;