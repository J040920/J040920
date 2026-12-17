var canvas=document.getElementById("stars"),ctx=canvas.getContext("2d"),stars=[];
    function resize(){
      var r=window.devicePixelRatio||1;canvas.width=innerWidth*r;canvas.height=innerHeight*r;
      canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";ctx.setTransform(r,0,0,r,0,0);
      stars=[];for(var i=0;i<140;i++)stars.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.2+.2,s:Math.random()*.12+.03,a:Math.random()*.5+.12});
    }
    function draw(){
      ctx.clearRect(0,0,innerWidth,innerHeight);
      stars.forEach(function(star){star.y+=star.s;if(star.y>innerHeight+2){star.y=-2;star.x=Math.random()*innerWidth}ctx.beginPath();ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fillStyle="rgba(151,190,255,"+star.a+")";ctx.fill()});
      requestAnimationFrame(draw);
    }
    resize();draw();addEventListener("resize",resize);

    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting)entry.target.classList.add("visible")})},{threshold:.08});
    document.querySelectorAll(".reveal").forEach(function(item){observer.observe(item)});
    document.querySelectorAll(".panel").forEach(function(card){
      card.addEventListener("mousemove",function(event){
        if(innerWidth<760)return;
        var rect=card.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
        card.style.transform="perspective(900px) rotateX("+(-y*3)+"deg) rotateY("+(-x*4)+"deg)";
      });
      card.addEventListener("mouseleave",function(){card.style.transform=""});
    });
  