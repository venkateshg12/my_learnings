import { WebSocket, WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

let senderSocket: null | WebSocket = null;
let receiveSocket: null | WebSocket = null;

wss.on('connection', function connection(ws) {
    ws.on('error', console.error);

    ws.on('message', function message(data: any) {
        const message = JSON.parse(data);
        console.log(message);
        // identify as sender
        // identify as receiver
        // create offer
        // create answer
        // add ice candidate

        if (message.type === "sender") {
            console.log("sender set");
            senderSocket = ws;
        } else if (message.type === "receiver") {
            console.log("receiver set");
            receiveSocket = ws;
        } else if (message.type === "createOffer") {
            if(ws !== senderSocket){
                return;
            }
            console.log("Offer Recived");
            
            receiveSocket?.send(JSON.stringify({ type: "createOffer", sdp: message.sdp }));
        } else if (message.type === "createAnswer") {
            if(ws !== receiveSocket) {
                return;
            }
            console.log("answer received");
            
            senderSocket?.send(JSON.stringify({ type: "createAnswer", sdp: message.sdp }));
        } else if (message.type === "iceCandidate") {
            if (ws == senderSocket) {
                receiveSocket?.send(JSON.stringify({ type: 'iceCandidate', candidate: message.candidate }));
            } else if (ws == receiveSocket) {
                senderSocket?.send(JSON.stringify({ type: 'iceCandidate', candidate: message.candidate }))
            }
        }
    });

    ws.send('something');
});