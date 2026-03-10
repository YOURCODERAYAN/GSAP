// now we want to implement scroll Trigger a plugin in Gsap//
// we can use this as whwnever we scroll the page and at the specific time the animation
// will trigger and can be visible //

// and this also helps  when the user scrolls the page at the right time the animation will occur//


gsap.from('#page1 #box1' , {


        opacity:0,
        duration:1,
        delay:0.6,
        rotate:360,
        scale:0.3,
        borderRadius:'150px',
        scrollTrigger:{

                trigger:'#page1 #box1',
                scroller:'body',
                markers:true,
                start:'top 60%',
                end:'top 30%',
                
        }
        
})
gsap.from('#page2 #box2' , {


        opacity:0,
        duration:1,
        delay:0.6,
        rotate:360,
        scale:0.3,
        borderRadius:'150px',
        scrollTrigger:{
                trigger:'#page2 #box2',
                scroller:'body',
                markers:true,
                start:'top 60%',
                end:'top 30%'

        }
        
})
gsap.from('#page3 #box3' , {


        opacity:0,
        duration:1,
        delay:0.6,
        rotate:360,
        scale:0.3,
        borderRadius:'150px',
        scrollTrigger:{

                trigger:'#page3 #box3',
                scroller:'body',
                markers:true,
                start:'top 60%',
                end:'top 30%'

        }
        
})