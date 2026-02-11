import React from 'react'
function Page({ handlePrev, handleNext, pageNo }) {
    return (
        <div className='page'>

            <div className='pg2' onClick={handlePrev}><i className="fa-solid fa-arrow-left"></i></div>
            <div>{pageNo}</div>
            <div className='pg1' onClick={handleNext}><i className="fa-solid fa-arrow-right"></i></div>

        </div>
    )
}
export default Page