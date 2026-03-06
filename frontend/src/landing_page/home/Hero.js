import React from 'react';
 function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
                <img src='media/images/homeHero.png' alt='Hero Image' className='mb-3'/>
                <h1 className='mt-3'>Invest in everthings</h1>
                <p>Online plateform to invest in stocks ,derivatives , mutual funds, and more</p>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%" , margin:"0 auto"}}>SignUp Now</button>
            </div>

        </div>
     );
 }
 
 export default Hero;