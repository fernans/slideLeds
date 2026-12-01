/*
// FORCE show devtools to debug
var gui = require("nw.gui");
var win = gui.Window.get();
win.showDevTools();
//*/

var dataPath="";
var dataPathUrl="";
var cwd="";
try {
    dataPath=process.execPath;
    dataPath=dataPath.substr(0,dataPath.lastIndexOf("\\"));
    dataPath=dataPath.substr(0,dataPath.lastIndexOf("\\")+1)+"data\\";
    console.log(dataPath);
    dataPathUrl=dataPath.replace(/\\/g, "/");
    cwd=process.cwd();
    console.log(cwd);
} catch(e) {};


$(function() { 
    loadConfig();
});
  

// ------------------------------------------------------------------- CONFIG
var config={
    stageWidth: 1280,
    stageHeight: 720,
    fullscreen: false,
    debug: false,
    serial: {
        port: "COM4",
        baud: 9600
    },
    colores: [
    ]
};

function loadConfig() {
    console.log("load config...");
    // FIRST: load config file
    var fs=require("fs");
    fs.readFile(dataPath+"config.json", 'utf8', function (err,data) {
        if (err) {
            return console.log(err);
        } else {
            data=JSON.parse(data);
            if (data) {
                for (c in data) {
                    config[c]=data[c];
                }
                console.log("config loaded")
                // ----------------------------------- Aplicar configuracion
                var gui = require("nw.gui");
                var win = gui.Window.get();
                if (data.debug) {
                    // show devtools to debug
                    win.showDevTools();
                }

                if (config.fullscreen) {
                    win.enterFullscreen();
                } else {
                    win.leaveFullscreen();
                    win.width=config.stageWidth;
                    win.height=config.stageHeight;
                    win.setPosition("center");
                    win.setResizable(false);
                }   
            }
        }
       init();
    });
}

function init() {
    
    $(document).on("keydown",keydown);
    
    // crear elementos
    var template=`<div></div>`;
    
    var container=$(".container");
    for (var c=0;c<config.colores.length;c++) {
        $(template).css("background-image","url('"+dataPathUrl+config.colores[c].url+"')").appendTo(container); 
    }
    
    // beforeChange (event, slick, currentSlide, nextSlide) *** Antes del Cambio ***
    $(".container").slick(
        {
            draggable: false,
            arrows: true,
            fade: true,
            speed: 0,
            prevArrow: "#prev",
            nextArrow: "#next",
            swipe: false
        }).on("afterChange",
        function(event, slick, currentSlide){
            var color=config.colores[currentSlide];
            if (color) {
                arduino_sendRGB(color.r, color.g, color.b);
                console.log("diapo:"+currentSlide+" = "+color.r+", "+color.g+" ,"+color.b);
            }
        });
    
    // init arduino/serial
    init_arduino(); 
};

// ------------------------------------------------------------------------------- KEYDOWN
function keydown(e) {
    var char=String.fromCharCode(e.which);
    if (e.which==27) {  // ESC = salir
            window.close();
    }
}




// ----------------------------------------- ARDUINO
var arduino;

function init_arduino() {
    //require("serialport");
    var SerialPort = require("serialport").SerialPort;
    
    arduino = new SerialPort(config.serial.port,{
       baudrate: config.serial.baud
    });
    
    arduino.on("open", function() {
        console.log("serial port open: "+config.serial.port+"@"+config.serial.baud);
        
        // NO SE ESPERA RECIBIR NADA DESDE ARDUINO
        /*
        serialPort.on("data", function(data) {
            console.log("serial data received ("+data.length+"): "+data+"   ["+data[0]+"]");
        });
        //*/
        
        arduino.on("close", function() {
           alert("serial port closed: "+config.serial.port+"@"+config.serial.baud);
        });

	  setTimeout(arduino_sendInicial, 3000);
    });
    
    arduino.on("error", function(e) {
        alert("ERROR CONECTANDO CON ARDUINO\n"+e);   
    });
}

function arduino_sendInicial() {
    if (arduino && arduino.isOpen()) {
        arduino.write(new Buffer([0,0,0]), function(err,results) {
            if (err) console.log("   err_sendFinal: "+err);
        })
    }
}
function arduino_sendRGB(r,g,b) {
    if (arduino && arduino.isOpen()) {
        arduino.write(new Buffer([r,g,b]), function(err,results) {
            if (err) console.log("   err_rgb: "+err);
        })
    }
}


