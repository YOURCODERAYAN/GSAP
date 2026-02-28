/*gsap.to('#first',{

    x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4

})
gsap.to('#second',{

    x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4

})
gsap.to('#third',{

    x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4


})

gsap.from('h1', {
        opacity:0,
        y:20,
        scale:0.6,

})*/
// we have to learn timeline where we used timeline at a synchronus way//
// means after box 1 animates then the animation of box 2 starts after that the box3
// in this way the whole procedure works//


let timeline = gsap.timeline();

timeline.from('h1',{

        opacity:0,
        y:20,
        scale:0.7
})




timeline.to('#first',{
     x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4


})


timeline.to('#second',{
     x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4

})

timeline.to('#third' ,{
        x:1000,
    duration:3,
    delay:2,
    rotate:360,
    repeat:1,
    yoyo:true,
    borderRadius:'100px',
    scale:0.4

})



