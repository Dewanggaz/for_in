let arr = [90,82,73,94,65]
let siswa = {
    1 : "udin" + " "+ arr[0],
    2 : "asep" + " "+ arr[1],
    3 : "ajaa" + " "+arr[2],
    4 : "lala" + " "+arr[3],
    5 : "asep" + " "+arr[4]
}


for (let kumpul in siswa){
    let nilai = arr[kumpul -1 ]
    console.log("ABSEN" , kumpul , siswa[kumpul]);
    if (nilai >= 91) {
        console.log("A");
        console.log("");
        
    }else if(nilai >= 81){
        console.log("B");
        console.log("");
        
    }else if(nilai >= 71){
        console.log("C");
        console.log("");
        
    }else if(nilai >= 61){
        console.log("D");
        console.log("");
        
    }else if(nilai <= 51){
        console.log("E");
        console.log("");
        
    }
    
}