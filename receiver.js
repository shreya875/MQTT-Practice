const mqtt = require('mqtt');
const brokerUrl = 'mqtt://test.mosquitto.org/'

const client = mqtt.connect(brokerUrl);

const topics = [
    'factory1/line1/cnc1/temperature',
    'factory1/line1/cnc1/vibration'
]

client.on('connect',()=>{
    console.log("Connected to broker")
    client.subscribe(topics,(err)=>{
        if(!err){
            console.log("Subscribed to topic")
        }else{
            console.log("Failed to subscribe")
        }
    })
})

client.on('message',(topic,message)=>{
    const value = parseFloat(message.toString);

    if(topic.includes('temperature')){
        console.log("Temp:", value)
    }

    if(topic.includes('vibration')){
        console.log("Vibration:", value)
    }
})