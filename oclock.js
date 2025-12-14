const day = document.querySelector(".day")
const mon = document.querySelector(".mon")
const year = document.querySelector(".year")
const hour = document.querySelector(".hour")
const minut = document.querySelector(".minut")
const second = document.querySelector(".second")
const ampm = document.querySelector(".ampm")


const month =["Jan", "Feb", "March", "April", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec",]


const oclock = ()=>{
  let datetime = new Date ()
  day.textContent = datetime.getDate()
  mon.textContent = month[datetime.getMonth()]
  year.textContent = datetime.getFullYear()
  hour.textContent = datetime.getHours() + ":"
  minut.textContent = datetime.getMinutes() + ":"
  second.textContent = datetime.getSeconds()
  datetime.getSeconds() < 10 ? second.textContent = `0${datetime.getSeconds()}` : second.textContent = datetime.getSeconds()
  datetime.getMinutes() < 10 ? minut.textContent = `0${datetime.getMinutes()}` : minut.textContent = datetime.getMinutes() + " : "
  if(datetime.getHours() % 12 <10){
    hour.textContent = `0${datetime.getHours() % 12}` + " : "
  }
  else{
    hour.textContent = datetime.getHours() + ":"
  }
  datetime.getHours() > 12 ? ampm.textContent = "pm" : ampm.textContent = "am"
}
  
setInterval(oclock)