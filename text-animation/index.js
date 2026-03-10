/*gsap.from('#first',{

        color:'green',
        duration:4,
        x:20,
        delay:2,
        opacity:0,
})
gsap.from('#second',{

        color:'green',
        duration:4,
        x:20,
        delay:6,
        opacity:0,
})
gsap.from('#third',{

        color:'green',
        duration:4,
        x:20,
        delay:11,
        opacity:0,
})*/
// we have used a property stagger//
gsap.from( 'h1' , {
        opacity:0,
        duration:2,
        delay:1,
        y:10,
        stagger:-1
})

