const EventEmitter=requre('events');

const ud= new EventEmitter()

ud.on('greet',(name)=>{
    console.log(`Hello there 2B ${name}`)
})


ud.on('exit',(num)=>{
    console.log(`thanqu for visit ${num}`)
})

ud.emit(`greet`,"utkarsh")
ud.exit(`exit`,100)





