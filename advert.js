chrome.runtime.onMessage.addListener( function( message, sender, sendResponse ){
	if( message.currentNote ){
		sessionStorage.currentSiteNote = JSON.stringify( message.currentNote );
	}
});

async function insertAds(){	
		
	let invest 	= document.querySelector("#scriptbill-investment");
	let  note 	= false;
	if( sessionStorage.currentSiteNote )
		note 		= JSON.parse( sessionStorage.currentSiteNote );
	
	else {
		await chrome.runtime.sendMessage("get-current-note");
		
		
		if( sessionStorage.currentSiteNote )
			note 		= JSON.parse( sessionStorage.currentSiteNote );
	}
	
	let url = new URL( location.href );
	url.search = "";
	url.searchParams.set("scriptbillPing", "true");
	let data = await fetch( url.href ).then( resp =>{
		let text = resp.text();
		if( Scriptbill.isJsonable( text ) )
			return JSON.parse( text );
		
		return text;
	});
	
	if( typeof data == "object" && data.isScriptbillServer ) return;
	
	
	if( ! invest && ! sessionStorage.ScriptbillInvestmentCancelled ){
		invest 	= document.createElement("div");
		invest.setAttribute("id", "scriptbill-investment");
		invest.setAttribute("draggable", "true");
		invest.setAttribute("style", "position:fixed; top:10%; right:5%; padding:5px; background-color:transparent; color:#3e3e3e;z-index:450504095;cursor:pointer;font-weight:700;border: 2px solid #3e3e3e;touch-action:none;");
		invest.innerText 	= "Claim Website";
		invest.ondragend = function(e){
			this.style.top = e.clientY + "px"; 
			this.style.left = e.clientX + "px";
			this.style.right = "";
		}
		invest.ontouchend = function(e){
			this.style.top = e.clientY + "px"; 
			this.style.left = e.clientX + "px";
			this.style.right = "";
		}
		
		invest.onmouseover = function(){
			let cancel = document.getElementById("script-inv-cancel");
			let isThere = !! cancel;
			
			if( ! cancel )
				cancel = invest.cloneNode(true);
			
			let style = getComputedStyle(invest);
			cancel.style.top = "calc(" + invest.style.top + " - " + style.height + ")";
			cancel.setAttribute("id", "script-inv-cancel");
			cancel.style.backgroundColor = "#65dde3";
			cancel.innerText = "Not Interested";
			cancel.onclick = function(){
				this.remove();
				invest.remove();
				sessionStorage.ScriptbillInvestmentCancelled = true;
			}
			
			if( ! isThere )
				document.body.appendChild( cancel);
			
			else {
				cancel.style.left    = invest.style.left;
				cancel.style.right   = invest.style.right;
				cancel.style.display = "block";
			}
		}
		
		invest.ontouchstart = function(){
			let cancel = document.getElementById("script-inv-cancel");
			let isThere = !! cancel;
			
			if( ! cancel )
				cancel = invest.cloneNode(true);
			
			let style = getComputedStyle(invest);
			cancel.style.top = "calc(" + invest.style.top + " - " + style.height + ")";
			cancel.setAttribute("id", "script-inv-cancel");
			cancel.style.backgroundColor = "#65dde3";
			cancel.innerText = "Not Interested";
			cancel.onclick = function(){
				this.remove();
				invest.remove();
				sessionStorage.ScriptbillInvestmentCancelled = true;
			}
			
			if( ! isThere )
				document.body.appendChild( cancel);
			
			else {
				cancel.style.left    = invest.style.left;
				cancel.style.right   = invest.style.right;
				cancel.style.display = "block";
			}
		}
		
		invest.onmouseout = function(e){
			let cancel = document.getElementById("script-inv-cancel");
			let style = getComputedStyle(cancel);
			if( cancel ){
				cancel.onmouseover = function(){
					cancel.style.display = "block";
				}
				
				cancel.onmouseout = function(){
					cancel.style.display = "none";
				}
				
				cancel.style.display = "none";
			}
		}
		invest.ontouchmove = function(e){
			let cancel = document.getElementById("script-inv-cancel");
			let style = getComputedStyle(cancel);
			if( cancel ){
				cancel.ontouchstart = function(){
					cancel.style.display = "block";
				}
				
				cancel.ontouchmove = function(e){
					if( e.clientY >= this.offsetTop && e.clientX <= this.offsetLeft )
						cancel.style.display = "none";
				}
				
				if( e.clientY >= this.offsetTop && e.clientX <= this.offsetLeft )
					cancel.style.display = "none";
			}
		}
		let site 			= await Scriptbill.getData(["getBudget", "webUrl"], ["TRUE", location.origin], Scriptbill.getDefaultServer());
		
		if( site && ( site.isSelling == "false" || ! site.isSelling ) ){
			invest.innerText 	= "Buy or Sell Stock";
			invest.addEventListener("click", async function(){
				//code to sell or Buy the site stocks
				let url 	= chrome.runtime.getURL("HTML/buyStocks.html");
				url 		= new URL( url );
				url.searchParams.set("url", location.origin );
				chrome.runtime.sendMessage({openUrl:url.href});
			}, false);		
		}
		else {
			if( site && site.isSelling == "true" )
				invest.innerText 		= "Buy Website";
			
			let accountData = null;
			
			if( note && note.accountData && Scriptbill.isJsonable( accountData ) ){
				accountData 		= JSON.parse( note.accountData );
			}
			
			if( accountData && accountData.owner && accountData.owner == location.origin ){
				invest.innerText 	= "Create Adverts";
				invest.addEventListener("click", async function(){
					//code to sell the site to the recipient
					let url 	= chrome.runtime.getURL("HTML/create-advert.html");
					url 		= new URL( url );
					let isProduct = confirm("Is this page a product page? if true click ok else click cancel");
					
					if( isProduct ){
						let product 		= await Scriptbill.getData(["getProduct", "url"], ["true", location.href], Scriptbill.getDefaultServer());
						
						if( product && product.productID ){
							url.searchParams.set("productID", product.productID );
							url.searchParams.set("url", location.origin );
							chrome.runtime.sendMessage({openUrl:url.href});
						} else {
							let url 	= chrome.runtime.getURL("HTML/sell-product.html");
							url 		= new URL( url );
							url.searchParams.set("url", location.href );
							chrome.runtime.sendMessage({openUrl:url.href});
						}
					} else {
						url.searchParams.set("url", location.origin );
						chrome.runtime.sendMessage({openUrl:url.href});
					}					
					
				}, false);
			} else {
				invest.addEventListener("click", async function(){
					
					//code to sell the site to the recipient
					let url 	= chrome.runtime.getURL("HTML/buyWebsite.html");
					url 		= new URL( url );
					url.searchParams.set("url", location.origin );
					chrome.runtime.sendMessage({openUrl:url.href});
				}, false);
			}
		}
		
		document.body.appendChild( invest );			
	}
}
insertAds();