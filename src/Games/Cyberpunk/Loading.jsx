import React from 'react';

export const Loading = ({ leaving }) => (
    <div className='cp-loading' role='status'>
        <div>
            <p className='cp-loading-title'>{leaving ? 'Disconnecting' : 'Breach protocol'}</p>
            <div className='cp-loading-bar'><span /></div>
            <p className='cp-loading-code' aria-hidden='true'>1C 55 BD E9 7A 55 1C FF BD 1C E9 55</p>
        </div>
    </div>
);
