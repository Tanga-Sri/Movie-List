import react from 'react'

function Banner() {
    return (

        <div
            className="image"
            style={{

                backgroundImage:
                    'url("https://images.thedirect.com/media/article_full/avengers-status.jpg")',
                backgroundRepeat: "no-repeat",
            }}

        >
            <div className='bannerdivtext'>Avengers</div>


        </div>


    )
}
export default Banner