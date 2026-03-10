/*gsap.from('#page1 #first',{

        opacity:0,
        x:-500,
        duration:2,
        delay:1,
        scrollTrigger:{

            trigger:'#page1  #first',
            scroller:'body',
            markers:true,
            start:'top 10%',
            end:'top 30%',



        }


})


gsap.from('#page1 #first2',{

        opacity:0,
        x:500,
        duration:2,
        delay:1,
        scrollTrigger:{

            trigger:'#page1 #first2',
            scroller:'body',
            markers:true,
            start:'top 10%',
            end:'top 30%',


        }



})*/


let tl = gsap.timeline({
    scrollTrigger:{
        trigger:'#page1',
        scroller:'body',
        markers:true,
        start:'top top',
        end:'+=100%',
        pin:true,
        scrub:1
    }
});


tl.from('#first1',{

        opacity:0,
        duration:1,
        delay:1,
        x:-500
})
tl.from('#first2',{

        opacity:0,
        duration:1,
        delay:1,
        x:-500
})





let te = gsap.timeline({
    scrollTrigger:{
        trigger:'#page3',
        scroller:'body',
        markers:true,
        start:'top top',
        end:'+=100%',
        pin:true,
        scrub:1
    }
});


te.from('#third',{

        opacity:0,
        duration:1,
        delay:1,
        x:-500
})
te.from('#third2',{

        opacity:0,
        duration:1,
        delay:1,
        x:500
})





