const flow = document.querySelector('#page1');
const move = document.querySelector('#pointer');
const scale = document.querySelector('.image');

flow.addEventListener('mousemove',function(dets){

   gsap.to(move,{

        x:dets.x,
        y:dets.y,
        duration:1,
        ease:'power3.out'
   })
});


scale.addEventListener('mouseenter',function(){

        gsap.to(move,{

            scale:0.6,
            overwrite:true,
        });
})

scale.addEventListener('mouseleave',function(){

            gsap.to(move,{

                    scale:0.2,
                    overwrite:true,
            })
})


