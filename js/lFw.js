//lFramework
//html页面中 content="user-scalable=no, width=640" 也需要修改
var lFw={}
/* lFw.pageW=640
lFw.maxH=1280
lFw.minH=940//1040 */

lFw.pageW=4096
lFw.maxH=2160
lFw.minH=2160//1210

//使微信设置字体大小不影响h5
;(function () {
	if (typeof WeixinJSBridge == "object" && typeof WeixinJSBridge.invoke == "function") {
		handleFontSize();
	} else {
		document.addEventListener("WeixinJSBridgeReady", handleFontSize, false);
	}
	function handleFontSize() {
		// 设置网页字体为默认大小
		WeixinJSBridge.invoke('setFontSizeCallback', { 'fontSize': 0 });
		// 重写设置网页字体大小的事件
		WeixinJSBridge.on('menu:setfont', function () {
			WeixinJSBridge.invoke('setFontSizeCallback', { 'fontSize': 0 });
		});
	}
})();

//初始化
lFw.init=function () {
	window.urlObj = lu.urlToObj()//urlobj
	window.hashObj = lu.hashToObj()//hashObj
	
	document.title="";//标题
	document.body.style.overflow="hidden"
	
	//图片地址
	if(lu.isLAN()==true)
	{
		window.imgPath = "img/"
	}else{
		window.imgPath = "img/"
		//window.imgPath = '//lzy-campaign.oss-cn-qingdao.aliyuncs.com/fh_baby/'
	}

	
	
	if(lu.isLAN()==true && urlObj.debug==undefined) urlObj.debug=1
	
	//debugDiv
	window.debugDiv = lu.div(undefined,0,0,"100%")
	
	if(lu.isMobile()==true)
	{
		console.log("urlObj",JSON.stringify(urlObj));
	}else{
		console.log("urlObj",urlObj);
	}
	
	//debug按钮---------------------------------------
	if (urlObj.debug == 1) {
		lFw.initDebug(debugDiv)
	}

	//取消iphone双击屏幕事件
	document.body.addEventListener("touchend",pDefault,{ passive: false })
	document.body.addEventListener("touchstart",pDefault,{ passive: false })
	document.body.addEventListener("touchmove",pDefault,{ passive: false })
	//document.body.addEventListener("click",pDefault,{ passive: false })
	
	function pDefault (e) {
		
		var nodeName=e.target.nodeName.toLocaleLowerCase()
		//方向：true为横屏
		//var orientation = window.orientation==90||window.orientation==-90
		if(nodeName=="div" || nodeName=="img" || e.type=="touchmove")
		{
			//console.log("orientation",orientation);
			//只在能完整显示页面的时候启用
			//if(lFw.mainDiv.offsetHeight <= window.innerHeight || orientation==true)
			{
				if(e.target.id!="sc")
				{
					//console.log("取消默认事件");
					e.preventDefault()
				}
			}
		}
	}
	
}


//横屏提示
lFw.initOTip=function () {
	var oTip={}
	lFw.oTip=oTip
	
	oTip.BigW=lu.div(document.body,0,0,"100%",50,"#000")//扩充屏幕用防止ios放大场景
	lu.removeChild(oTip.BigW)
	
	oTip.tDiv=lu.div(undefined,"0%","0%","100%","100%","#333")//tipDiv
	oTip.tDiv.style.position="fixed"
	//var ass069=lu.img(imgPath+"ass069.jpg",mF_tipDiv,0,0,"100%")
	
	oTip.span=lu.span("为了更好体验，请使用锁屏浏览",oTip.tDiv,"50%","80%",20,"#fff")//tip文案
	oTip.span.style.width=lFw.pageW+"px"
	oTip.span.style.textAlign="center"
	TweenMax.to(oTip.span,0,{x:"-50%",y:"-50%"})
	
	//oTip.pic建议高度用百分比
	oTip.pic=lu.img(imgPath+"tip.png",oTip.tDiv,"50%","40%","auto","35%")
	TweenMax.to(oTip.pic,0,{x:"-50%",y:"-50%"})
	
	//if(lIsAndroid()==true) TweenMax.to([oTip.span],0,{scale:9/16})
	
	oTip.tl=new TimelineMax({repeat:-1,paused:true})//tip动画
	oTip.tl.to(oTip.pic,1,{rotation:90,ease:Power1.easeInOut})
	oTip.tl.to(oTip.pic,1,{rotation:0,ease:Power1.easeInOut})
	oTip.tl.render(0)
	
	oTip.ef=lu.enterFrame(function () {
		oTip.tDiv.style.width=window.innerWidth+"px"
		oTip.tDiv.style.height=window.innerHeight+"px"
	})
	
	window.addEventListener("onorientationchange",onOrientation)
	window.addEventListener("orientationchange",onOrientation)
	window.addEventListener("resize",onOrientation)
	
	function onOrientation () {
		console.log("lFw: onOrientationchange");
		
		if(window.orientation==90||window.orientation==-90)
		{
			document.body.appendChild(oTip.BigW)
			document.body.scrollTop=0
			document.body.appendChild(oTip.tDiv)
			
			oTip.ef.start()
			oTip.tl.play()

			TweenMax.to(lFw.mainDiv,0,{autoAlpha:0})
			
			
		}else{
			oTip.ef.stop()
			if(oTip.tl["stop"]!=undefined)
			{
				oTip.tl.stop()
			}else if(oTip.tl["pause"]!=undefined)
			{
				oTip.tl.pause()
			}
			
			

			lu.removeChild(oTip.tDiv)
			lu.removeChild(oTip.BigW)
			//document.body.appendChild(lFw.mainDiv)
			//lFw.mainDiv.style.display=""
			TweenMax.to(lFw.mainDiv,0,{autoAlpha:1})
		}
		
	}
	lFw.onOrientation=onOrientation
	onOrientation ()
}


/**
 * 音乐控制
用法：
	var mCtrl = lFw.music(mainDiv,586,14)
	mCtrl.autoPlay()
	
 * @param {Object} p
 * @param {Object} x
 * @param {Object} y
 */
lFw.music= function (p,x,y,waveColor) {
	if(x==undefined) x=lFw.pageW-30
	if(y==undefined) y=30
	if(waveColor==undefined) waveColor="#ff0000"
	
	var mDiv=lu.div(p,x,y,30,30,"rgba(255,0,0,0.0)")
	
	var musicUrl = imgPath+"music.mp3"
	
	var music = lAudio(musicUrl,false,true,onPlay,onPause)
	var music_howl = new Howl({
		src: [musicUrl],
		autoplay: false,
		loop: true,
		volume: 1,
		onplay :onPlay,
		onpause :onPause,
	});
	
	mDiv.music = music
	mDiv.music_howl = music_howl

		var curM=1
	if(lIsWeixin()==false)
	{
		curM=1
	}
	
	var styleWave=true
	if(styleWave)
	{
		//音波方式
		var mBtn = lMusicCtrl(5,6,4,30,3,waveColor)
		mDiv.appendChild(mBtn)
		var mbtnLine=lu.div(mBtn,0,32,28,3,waveColor)
		
		//投影
		/*var shadow = "1px 0px 0px 0px rgba(0, 0, 0,1)"
		for (var i = 0; i < mBtn.lineArr.length; i++) {
			TweenMax.to(mBtn.lineArr[i], 0.5, {boxShadow:shadow})
		}
		TweenMax.to(mbtnLine, 0.5, {boxShadow:shadow})*/
		
	}else{
		//按钮方式
		var m_off = lu.img(imgPath+"m_off.png",mDiv,0,0)
		var m_on = lu.img(imgPath+"m_on.png",mDiv,0,0)
		
		var mFrame = lFrameSimple([m_off,m_on])
	}
	
	function isPlaying () {
		if(curM==0){
			return !music.paused
		}else{
			return music_howl.playing()
		}
	}
	mDiv.isPlaying = isPlaying
	
	//改变颜色
	mDiv.changeColor=function (c) {
		for (var i = 0; i < mBtn.lineArr.length; i++) {
			mBtn.lineArr[i].style.background=c
		}
		mbtnLine.style.background=c
	}
	
	//由用户点击关闭。如果需要音乐恢复播放是可判断此项是否是由用户关闭
	mDiv.userPlay=true
	lu.btn(mDiv,function () {
		
		if(isPlaying ())
		{
			mDiv.stop()
			mDiv.userPlay=false
		}else{
			mDiv.play()
			mDiv.userPlay=true
		}
		
	},"none","none")

	
	lAddClickArea(mDiv)
	
	//播放时触发
	function onPlay () {
		document.removeEventListener("WeixinJSBridgeReady",mDiv.play)
		if(styleWave){
			mBtn.startAni()
		}else{
			mFrame.curId=1
		}
		document.body.removeEventListener("touchend",clickP)
		document.body.removeEventListener("touchstart",clickP)
		document.body.removeEventListener("click",clickP)
	}
	
	//播放时触发暂停时触发
	function onPause () {
		if(styleWave){
			mBtn.stopAni()
		}else{
			mFrame.curId=0
		}
	}
	
	//播放
	mDiv.play = function (checkUserP) {
		//本地模式时不会播放
		
		if(checkUserP==undefined) checkUserP=false
		
		if(checkUserP==true)
		{
			if(mDiv.userPlay==true)
			{
				run ()
			}else{
				console.log("mDiv:用户已手动关闭音乐");
			}
			
		}else{
			run ()
		}
		
		function run () {
			if(curM==0)
			{
				
				music.play()
			}else{
				
				if(music_howl.playing()==false) music_howl.play()
			}
		}
		console.log("lFw：music_curM",curM);
	}
	//停止
	mDiv.stop = function () {
		music.pause()
		music_howl.pause()
		curM=1
	}
	
	//设置自动播放(本地模式时不会播放)
	mDiv.autoPlay = function () {
		
		if(urlObj.debug!=1)
		{
			document.body.addEventListener("touchend",clickP)
			document.body.addEventListener("touchstart",clickP)
			document.body.addEventListener("click",clickP)

			mDiv.userPlay=true
			if(lIsAndroid()==true)
			{
				curM=1
			}else{
				curM=0
			}
			
			mDiv.play()
			document.addEventListener("WeixinJSBridgeReady",function () {
				music.play()
			})
			

		}
		
	}
	function clickP () {
		if(isPlaying()==false)
		{
			mDiv.play()
		}
		
		document.body.removeEventListener("touchend",clickP)
		document.body.removeEventListener("touchstart",clickP)
		document.body.removeEventListener("click",clickP)
	}
	
	return mDiv
}

//解决Howl第一次TouchStart不播放的bug
lFw.initHowl=function () {
	
	window.addEventListener("touchstart",playEpt)
	var ept = new Howl({
		src: [imgPath+"ept.mp3"],
		autoplay: false,
		loop: false,
		volume: 0.1
	});
	function playEpt ()
	{
		console.log("lFw.initHowl:playEpt");
		window.removeEventListener("touchstart",playEpt)
		ept.play()
		window.howlReady=true
	}
}

//debug按钮
lFw.initDebug=function (tDiv) {
	var debugObj={}
	
	debugObj.btnArr=[]
	debugObj.deBugDiv=lu.div(tDiv,"100%",500,0)
	TweenMax.to(debugObj.deBugDiv,0,{y:"-50%"})
	var curH=0
	//添加按钮
	debugObj.addBtn=function (btnName,onClick,btnSize,textSize) {
		if(btnSize==undefined) btnSize=55
		if(textSize==undefined) textSize=17
		debugObj.btnSize = btnSize
		
		var btn = lu.div(debugObj.deBugDiv, -btnSize-2, 0, btnSize, btnSize*0.6, "rgba(14,33,18,0.3)")
		btn.style.border = "1px solid rgba(63, 178, 63, 1)"
		btn.style.position="relative"
		btn.style.float="left"
		btn.style.borderRadius="5px"
		
		if(btnName!=undefined)
		{
			var sp = lu.span(btnName,btn,"50%","50%",textSize,"#f4fff4")
			sp.style.width=btnSize+"px"
			sp.style.textAlign="center"
			TweenMax.to(sp, 0, {textShadow:"1px 1px 3px rgba(0, 138, 11, 1)",x:"-50%",y:"-50%"});
		}

		btn.sp = sp
		
		if(onClick!=undefined) lu.btn(btn,onClick)
		
		debugObj.btnArr.push(btn)
		curH+=btnSize*0.8
		debugObj.deBugDiv.style.height=curH+"px"
		//debugObj.resize()

		return btn
	}
	
	//按下ctrl件并点击鼠标打印当前坐标
	document.body.addEventListener("touchend", onClick)
	document.body.addEventListener("mouseup", onClick)

	function onClick(e) {

		var te
		if (e.changedTouches == undefined) {
			te = e
		} else {
			te = e.changedTouches[0]
		}

		var mouseX = parseInt(te.clientX / window.resizeSc)
		var mouseY = parseInt(te.clientY / window.resizeSc)

		if (e.ctrlKey == true) {
			console.log("lFw: 坐标位置", "{x:"+mouseX + ",y:" + mouseY+"},",`${mouseX},${mouseY}`);
		}

	}
	
	debugObj.addBtn("up",function () {
		if(lFw.lFlipObj) lFw.lFlipObj.prev()
	})
	debugObj.addBtn("down",function () {
		if(lFw.lFlipObj) lFw.lFlipObj.next()
	})
	debugObj.addBtn("play",function () {
		if(lFw.lFlipObj) lFw.pageArr[lFw.lFlipObj.curId].playAni()
	})
	debugObj.addBtn("stop",function () {
		if(lFw.lFlipObj) lFw.pageArr[lFw.lFlipObj.curId].stopAni()
	})
	debugObj.addBtn("0.1x",function () {
		gsap.globalTimeline.timeScale(0.1);
	})
	debugObj.addBtn("0.5x",function () {
		gsap.globalTimeline.timeScale(0.5)
	})
	debugObj.addBtn("1x",function () {
		gsap.globalTimeline.timeScale(1)
	})
	debugObj.addBtn("5x",function () {
		gsap.globalTimeline.timeScale(5)
	})
	debugObj.addBtn("10x",function () {
		gsap.globalTimeline.timeScale(10)
	})
	debugObj.addBtn("50x",function () {
		gsap.globalTimeline.timeScale(50)
	})

	debugObj.addBtn("close",function () {
		TweenMax.to(window.debugDiv,0,{autoAlpha:0})
	})
	var ctrlObj
	debugObj.addBtn("ctrlT",function () {
		if(addTargeted==false)
		{
			addTargeted=true
			ctrlObj = lu.addTargetCtrl(document.body)
			document.body.addEventListener("mousemove", onM)
			document.body.addEventListener("keydown",onKD)
		}
	})
	var sc = debugObj.addBtn("1",function () {
		
	})
	var addTargeted=false
	//var line946 = lu.div(tDiv,0,lFw.minH,lFw.pageW,1,"rgba(255,0,0,0.1)")
	//line946.style.pointerEvents="none"
	
	
	var te
	var mouseX
	var mouseY
	var tempP
	function onM(e) {
		
		if (e.changedTouches == undefined) {
			te = e
		} else {
			te = e.changedTouches[0]
		}

		mouseX = parseInt(te.clientX / window.resizeSc)
		mouseY = parseInt(te.clientY / window.resizeSc)

	}
	function onKD (e) {
		if(e.code=="KeyP" && mouseX!=undefined && mouseY!=undefined && ctrlObj.curTarget!=undefined)
		{
			tempP = lGetGlobalPoint(ctrlObj.curTarget)
			
			console.log('相对位置：transformOrigin:"'+(mouseX - tempP.x)+"px "+(mouseY - tempP.y)+'px"');
		}
	}
	
	//键盘控制速度
	window.addEventListener("keydown",function (e) {
		//console.log(e);
		if(e.altKey==true)
		{
			if(e.key=="1")
			{
				TweenMax.globalTimeScale(1)
			}else if(e.key=="2"){
				TweenMax.globalTimeScale(5)
			}else if(e.key=="3"){
				TweenMax.globalTimeScale(10)
			}else if(e.key=="4"){
				TweenMax.globalTimeScale(100)
			}
		}
	})
}

//resize
lFw.initResize=function () {
	var mResize={}
	window.resizeSc=1
	var tH
	var wRect
	var lastTW
	
	var evt = document.createEvent('Event');
	evt.initEvent("lfwResize", false, false);
	
	var checkResize = lu.timesEf(function () {
		console.log("checkResize");
		resize()
	},0.2,20)
	
	window.addEventListener("onorientationchange",onEvent)
	window.addEventListener("orientationchange",onEvent)
	window.addEventListener("resize",onEvent)
	
	function onEvent() {
		checkResize.restart()
	}
	
	checkResize.restart()
	
	TweenMax.to(lFw.mainDiv,0,{autoAlpha:0})
	var frs=false

	function resize() {
		

		//console.log("resize");
		wRect=lu.windowRect()
		
		//wRect.height = parseInt(wRect.height/window.resizeSc)
		if(lastTW!=wRect.width+"_"+wRect.height)
		{
			
			var spN=0//缩放适配(-1:无缩放,0:先宽后高,1:定宽,2:定高)
			
			window.resizeSc = wRect.height/lFw.minH
			TweenMax.to(lFw.mainDiv,0,{scale:window.resizeSc,left:wRect.width/2-lFw.pageW*window.resizeSc/2,top:0,transformOrigin:'0% 0%'})

			//设置maindiv高
			tH=wRect.height/window.resizeSc
			tH=lu.numRange(tH,lFw.minH,lFw.maxH)
			lFw.mainDiv.style.height=tH+"px"
		
			lastTW=wRect.width+"_"+wRect.height
			//console.log("lFw：resize",JSON.stringify(wRect));
			
			window.wRect = wRect
			window.dispatchEvent(evt)
			//调用ui自适应
			
		}else{
			//自适应完毕后显示mainDiv，解决第一次加载闪烁问题
			if(frs==false)
			{
				var evt3 = document.createEvent('Event');
				evt3.initEvent("resizeCom", false, false);
				window.dispatchEvent(evt3)
				frs=true
				TweenMax.to(lFw.mainDiv,0.3,{autoAlpha:1})
			}
		}
		
		
	}
	lFw.resize = resize
}

//追踪代码
lFw.track = function(name,type) {
	
	if(type==undefined)	type='event'
	
	//来源追踪
	var pSt=""
	if(urlObj.v!=undefined && urlObj.v!="")
	{
		pSt+="_v"+urlObj.v
	}
	
	if(urlObj.f!=undefined && urlObj.f!="")
	{
		pSt+="_"+urlObj.f
	}
	
	if(window._hmt!=undefined)
	{
		console.log("lFw: track",name+pSt);
		_hmt.push(['_trackEvent', type+pSt, name, name+pSt])
	}else{
		console.log("lFw: 未安装百度检测",name+pSt);
	}
}

lFw.init()