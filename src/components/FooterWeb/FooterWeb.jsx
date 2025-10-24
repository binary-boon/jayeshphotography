import React from 'react'
import Content from './FooterContent';

export default function FooterWeb() {
  return (
    <div 
        className='relative bg-[#F0E9DF]'
        style={{clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)"}}
    >
        {/* Desktop: Sticky reveal effect */}
        <div className='hidden md:block relative h-[calc(100vh+800px)] -top-[100vh]'>
            <div className='h-[800px] sticky top-[calc(100vh-800px)]'>
                <Content />
            </div>
        </div>

        {/* Mobile: Simple static footer with proper height */}
        <div className='block md:hidden relative min-h-[600px]'>
            <Content />
        </div>
    </div>
  )
}
