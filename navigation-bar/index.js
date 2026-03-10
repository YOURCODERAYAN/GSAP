// first we have to animate the navbar content //

const tl = gsap.timeline();

tl.from('#headerleft',{

    opacity:0,
    y:-10,
    duration:0.4,
    delay:1,
    color:"white",

    
})


tl.from('#first',{
        opacity:0,
        y:-10,
        duration:0.4,
    
        
})
tl.from('#second',{
        opacity:0,
        y:-10,
        duration:0.4,
        
        
})
tl.from('#third',{
        opacity:0,
        y:-10,
        duration:0.4,
        
        
})
tl.from('#fourth',{
        opacity:0,
        y:-10,
        duration:0.4,
        
        
})

tl.from('#main',{

        opacity:0,
        duration:1,
        scale:0.4  
})


