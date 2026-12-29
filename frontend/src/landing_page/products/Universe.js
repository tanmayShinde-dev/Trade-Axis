import React from 'react';

function Universe() {
    return ( 
        <div className="container mt-5">
            <div className="row text-center">
                
                    <h1>The Zerodha Universe</h1>
                    <p>Extend your trading and investment experience even further with our partner platforms</p>
                    
                
                <div className="col-4 mt-5">
                    <img src="media\images\zerodhaFundhouse.png" alt="" style={{height:"60px", width:"60%", containFit:"contain"}}/>
                    <p className="textismall text-muted">Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
                </div>
                <div className="col-4 mt-5">
                    <img src="media\images\sensibull-Logo.svg" alt="" style={{height:"60px", width:"60%", containFit:"contain"}}/>
                    <p className="textismall text-muted">Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
                </div>
                <div className="col-4 mt-5">
                    <img src="media\images\tijori.svg" alt="" style={{height:"60px", width:"60%", containFit:"contain"}} />
                    <p className="textismall text-muted">Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>
                </div>
                <div className="col-4 mt-5">
                    <img src="media\images\streakLogo.png" alt="" style={{height:"60px", width:"60%", containFit:"contain"}}/>
                    <p className="textismall text-muted">Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                </div>
                <div className="col-4 mt-5">
                    <img src="media\images\smallcaseLogo.png" alt="" style={{height:"60px", width:"60%", containFit:"contain"}}/>
                    <p className="textismall text-muted">Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
                </div>
                <div className="col-4 mt-5">
                    <img src="media\images\dittoLogo.png" alt="" style={{height:"60px", width:"60%", containFit:"contain"}}/>
                    <p className="textismall text-muted">Personalized advice on life and health insurance. No spam and no mis-selling.</p>
                </div>

                <button className='p-2 btn btn-primary fs-5 mt-5' style={{width:"20%", margin:"auto"}}>Signup Now</button>

            </div>
        </div>
     );
}

export default Universe;