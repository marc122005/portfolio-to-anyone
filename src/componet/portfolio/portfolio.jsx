import React from 'react'
import './portfolio.css'
export default function portfolio() {
    return (
        <div>
            <section class="portfolio">

                <div class="portfolio-header">
                    <div class="title-box">
                        <h2>PORTFOLIO</h2>
                    </div>
                </div>

                <div class="portfolio-nav">
                    <span class="active">ALL</span>
                    <span>CODED</span>
                    <span>DESIGNED</span>
                </div>

                <div class="portfolio-grid">

                    <div class="item"><img src="https://images.unsplash.com/photo-1557683316-973673baf926" /></div>
                    <div class="item"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475" /></div>
                    <div class="item"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" /></div>
                    <div class="item"><img src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b" /></div>
                    <div class="item"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" /></div>
                    <div class="item"><img src="https://images.unsplash.com/photo-1557683316-973673baf926" /></div>

                </div>

                <p class="more">And many more to come!</p>

            </section>
        </div>
    )
}
