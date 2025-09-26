
let block = await Scriptbill.getDataPersistently('PT7r6O4y4xOuRQ0zVpJ3bw==');
let blocks = chunk_data( JSON.stringify( block ));

let note = JSON.parse( sessionStorage.currentNote );

let serverkey = note.walletID;
let streamkey	= await Scriptbill.generateKey(10);

for( let x = 0, y = 0; x < blocks.length; x++ ){
					
	if( x < 0 )
		x = 0;
	
	ret = await Scriptbill.getData( ["streamKey", "blockData", "num", "serverKey"], [streamkey, blocks[x], x, serverkey ], Scriptbill.getDefaultServer() );
	console.log("note server self sending: " +  x + " times ", JSON.stringify( ret ) );
	
	if( ! ret  ){
		x -= 1;
		y++;
		
		if( y == 10 ) break;
	}
	
	else if( ret.num ){
		ret = await Scriptbill.getData( ["streamKey", "blockData", "num", "serverKey"], [streamkey, blocks[ret.num], ret.num, serverkey ], Scriptbill.getDefaultServer() );
		console.log("note server self sending: " +  ret.num + " times ", JSON.stringify( ret ) );
		x 	= ret.num;
		y 	= 0;
	} else {
		y = 0;
	}
}

ret = await Scriptbill.getData( ["streamKey", "blockData", "serverKey"], [streamkey, "STOP", serverkey], Scriptbill.getDefaultServer() );
console.log("note server self stopping: ", JSON.stringify( ret ));

