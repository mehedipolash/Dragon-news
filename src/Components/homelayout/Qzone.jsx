import React from 'react';
import swimming from '../../assets/swimming.png'
import playground from '../../assets/playground.png'
import class1 from '../../assets/class1.png'


const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mb-5'>qzone</h2>
            <div className='space-y-5'>
               <img src={swimming} alt="" />
               <img src={class1} alt="" />
               <img src={playground} alt="" />
            </div>
        </div>
    );
};

export default Qzone;