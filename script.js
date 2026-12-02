function updateclock(){
    const clock=document.getElementById('clock');
    if(clock){
        clock.innerHTML=new Date().toLocaleTimeString();
    }
}
updateclock();
setInterval(updateclock,1000);

//====rover data========//
//stores information about all six rovers
const rovers=[

   { id:"R-01",zone:"Library",status:"online",battery:92,temperature:32,distance:2.4},
 { id:"R-02",zone:"Admin block",status:"online",battery:82,temperature:42,distance:2},
 { id:"R-03",zone:"Hostel",status:"online",battery:59,temperature:30,distance:5.3},
 { id:"R-04",zone:"R&d",status:"offline",battery:79,temperature:32,distance:1.7},
 { id:"R-05",zone:"FED",status:"offline",battery:85,temperature:38,distance:1.4},
 { id:"R-06",zone:"Canteen",status:"online",battery:30,temperature:46,distance:3},

];
//------------
//update  the kpi dash board
//-------------
function updateDashboard(){
    //change online count
    const online=rovers.filter(rover=>rover.status==="online").length;
    const onlineCount=document.getElementById("online-count");
    onlineCount.textContent=online+"/"+ rovers.length;
    //-----------------
 //calculate average battery
 //-------------------

 const totalBattery=rovers.reduce((sum,rover)=>sum+rover.battery,0);
 const average=totalBattery/rovers.length;
 const averageBattery=document.getElementById("average-battery");
 averageBattery.textContent=Math.round(average)+ "%";

  //-----------------
 //calculate average battery
 //-------------------
const alertCount=rovers.reduce((count,rover)=>{
return count+
           (rover.battery<20?1:0)+
           (rover.temperature>35?1:0);

},0);
const alertElement=document.getElementById("alert-count");
alertElement.textContent=alertCount;

}

updateDashboard();