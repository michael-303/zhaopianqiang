$(window).ready(function () {
	var pageColor="#fff"
	
	//mainJs md5 解决图片缓存问题
	if(window.jsmd5!=undefined)	lu.imgLoaderInfo.globalParam = window.jsmd5
	
	//主div---------------------------------------
	var mainDiv = lu.div(document.body, 0, 0, lFw.pageW, lFw.maxH)
	mainDiv.style.overflow = "hidden"
	mainDiv.id="mainDiv"
	lFw.mainDiv=mainDiv
	
	
	//页面---------------------------------------
	var pageDiv=lu.div(mainDiv,0,0)

	//解决Howl播放问题
	lFw.initHowl()
	
	//音乐控制---------------------------------------
	//var mCtrl = lFw.music(mainDiv,689,20,"#fff")
	//mCtrl.autoPlay()

	
	//pop---------------------------------------
	var popDiv = lPop(mainDiv)
	
	//文字弹窗---------------------------------------

	popDiv.sysPopInit()
	//lSysPop.textPop("标题","内容")
	//lSysPop.qPop("问题弹窗")
	/* 
	lSysPop.showIpt(function(e1,e2) {
		console.log(e1,e2);
	},{title:"标题",content:"已经输入的"})

	lSysPop.showMenu(["简单的选项1","简单的选项2"],function (arr) {console.log("结果",arr);})
    lSysPop.showMenu([
        {content:"长文案一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十"},
        {content:"<img src='https://www.baidu.com/img/PCtm_d9c8750bed0b3c7d089fa7d55720d6cf.png'></img>"},
        {content:"图片",items:[
            {content:"单张"},
            {content:"三连"},
            {content:"轮播",items:[
                {content:"1"},
                {content:"3"},
            ]},
        ]},
    ],function (arr) {console.log("结果",arr);}) 
	*/


	//gsap.ticker.fps(60);
	

	//loading---------------------------------------
	
	var lloading = popDiv.loadingInit({
		color:"rgba(255,255,255,1)",
		bgColor:"rgba(0,0,0,0.5)",
		black:"rgba(0,0,0,0.5)",
	})
	//lloading.show()

	//lToast
	var ltoast = popDiv.toastInit()
	//ltoast.show("请选择背景")

	//debugDiv------------
	// mainDiv.appendChild(window.debugDiv)
	
	//横屏提示---------------------------------------
	//lFw.initOTip()

	//點擊效果------------------------------------------------
	var clickEfJson = 
	{
		tName:"div",id:"mouseEF",style:"position:fixed;left:0px;top:0px;pointer-events:none",items:[
			{tName:"div",iopName:"cEFGrp",style:"position:absolute;left:0px;top:0px;",items:[
				{tName:"div",iopName:"sip",style:"position:absolute;left:0px;top:0px;width:50px;height:50px;border: 3px solid #fff;border-radius: 100%;"},
			]},
		]
	}

	var clickEfDiv = lu.bJsonParse(clickEfJson,mainDiv)
	TweenMax.to(clickEfDiv.cEFGrp.sip,0,{scale:lFw.pageW/750,x:"-50%",y:"-50%"})

	//pop音效
	if(true)
	{
		var ef01 = new Howl({src: [imgPath+"ef01.mp3"],autoplay: false,loop: false,volume: 1});
		var ef01_audio = lu.audio(imgPath+"ef01.mp3")
		var ef02 = new Howl({src: [imgPath+"ef02.mp3"],autoplay: false,loop: false,volume: 1});
		var ef04 = new Howl({src: [imgPath+"ef03.mp3"],autoplay: false,loop: false,volume: 1});
		window.addEventListener("lfw_showTextPop",playEF01)
		window.addEventListener("lfw_closeTextPop",playEF02)
		window.addEventListener("lpopOpen",playEF01)
		window.addEventListener("lpopClose",playEF02)
		window.addEventListener("lSysPopShow",playEF01)
		window.addEventListener("lSysPopClose",playEF02)

		/* function stopcEf() {
			ef04.stop()
			ef01.stop()
			ef02.stop()
			ef01_audio.pause()
		} */

		function playEF01 (e) {
			if(e!=undefined && e.content!=undefined && e.content.soundEf==false) return
			ef04.stop()
			if(window.howlReady==true){efPlay(ef01)}else{efPlay(ef01_audio)}
		}
		function playEF02(e) {
			if(e!=undefined && e.content!=undefined && e.content.soundEf==false) return
			ef04.stop()
			efPlay(ef02)
		}

		TweenMax.to(clickEfDiv.cEFGrp,0,{scale:0,autoAlpha:1})

		var mouseqTl = new TimelineMax({repeat:-0,paused:true})
		mouseqTl.to(clickEfDiv.cEFGrp,0.4,{scale:2})
		mouseqTl.to(clickEfDiv.cEFGrp,0.3,{autoAlpha:0},"-=0.3")
		mouseqTl.render(0)

		//mouseqTl.play()
		var mouseEf={}
		mouseEf.t = 0
		mouseEf.curt

		/* window.addEventListener("lbtn_click",function(e) {
			console.log(e);
			if(e.pm!=undefined)
			{
				e=e.pm
			} 
			//stopcEf()
			mouseEf.curt = new Date().getTime()
			if(mouseEf.curt-mouseEf.t<250){
				return
			}
			mouseEf.t = mouseEf.curt

			if(e.currentTarget!=undefined && e.currentTarget.soundEf==false){
				return
			}

			if(e.currentTarget!=undefined && e.currentTarget.soundEf!=undefined){
				efPlay(e.currentTarget.soundEf)
			}else{
				efPlay(ef04)
			}
		
			var te
			if (e.changedTouches == undefined) {
				te = e
			} else {
				te = e.changedTouches[0]
			}
			
			var mouseX = parseInt(te.clientX / window.resizeSc)
			var mouseY = parseInt(te.clientY / window.resizeSc)

			//console.log(mouseX,mouseY);
			
			mouseX -= parseInt(mainDiv.style.left)/ window.resizeSc
			mouseY -= parseInt(mainDiv.style.top)/ window.resizeSc

			TweenMax.to(clickEfDiv.cEFGrp,0,{left:mouseX,top:mouseY})
			mouseqTl.restart() 
			
		}) */
	}
	
	//openid
	/*var storageOpenid=localStorage.getItem("vox_openid")
	if(lIsLAN()==false && storageOpenid!=decodeURIComponent(urlObj.openid))
	{
		window.location.href="http://www.voxverbi.com/weixin_oauth/index.php?pid=eba01ddc054ddf7bc25152c074c732f7";
	}
	
	if(urlObj.openid==undefined){
		
		urlObj.openid="91g1g2+bxUn7dQduJ3csevYEKLn6Z3hNjFM4f4J6A3SPCPNLz6QIAcwAhCIcaNxwShSxVLlS6ouGWHJPKFzhaT3q9dWloUsuCBv9KxUbt9LY8Z3LfxXYmn0CdTCSN2Q0"
	}
	localStorage.setItem("vox_cur_openid",urlObj.openid)
	
	*/
	
	/*
	if(urlObj.nickname==undefined)  urlObj.nickname="%2540%25E4%25BE%25A8%25E5%2585%258B"
	if(urlObj.headimg==undefined)  urlObj.headimg="http%3A%2F%2Fthirdwx.qlogo.cn%2Fmmopen%2Fvi_32%2FPiajxSqBRaEIqd8VBfa2qgSKGQG5BO1WoMNLQj3wcIoU7NLJnJHS2eWU0OfFMOO6bZ9lX6zOh4ahOkyp6RGum1A%2F132"
	
	urlObj.nickname = decodeURIComponent(decodeURIComponent(urlObj.nickname))
	urlObj.nickname=urlObj.nickname.substr(0,9);
	urlObj.headimg = decodeURIComponent(decodeURIComponent(urlObj.headimg))
	*/
	
	//var ef01 = new Howl({src: [imgPath+"ef01.mp3"],autoplay: false,loop: false,volume: 1});
	var ef03 = new Howl({src: [imgPath+"ef03.mp3"],autoplay: false,loop: false,volume: 1});
	//var ef07 = new Howl({src: [imgPath+"ef07.mp3"],autoplay: false,loop: false,volume: 1});

	// 推出
	var ef09 = new Howl({src: [imgPath+"ef16.mp3"],autoplay: false,loop: false,volume: 0.5});
	//var ef10 = new Howl({src: [imgPath+"ef10.mp3"],autoplay: false,loop: false,volume: 0.5});
	//进入
	var ef11 = new Howl({src: [imgPath+"ef14.mp3"],autoplay: false,loop: false,volume: 0.5});
	var ef15 = new Howl({src: [imgPath+"ef15.mp3"],autoplay: false,loop: false,volume: 1});
	var ef17 = new Howl({src: [imgPath+"ef15.mp3"],autoplay: false,loop: false,volume: 0.5});
	var ef18 = new Howl({src: [imgPath+"ef18.mp3"],autoplay: false,loop: false,volume: 0.5});
	//var ef13 = new Howl({src: [imgPath+"ef13.mp3"],autoplay: false,loop: false,volume: 0.5});
	//var ef01 = lu.audio(imgPath+"ef01.mp3")

	//======================
	function efPlay(t) {
		//
		try {
			if(mCtrl.isPlaying()||lIsLAN())
			{
				//playEdArr.push(t)
				t.play()
			}
		} catch (error) {
			t.play()
		}
	}

	//測試按鈕======================
	if(false)
	{
		var testBDiv = lu.div(mainDiv,0,0)
		testBDiv.style.zIndex=1
		var testB = lu.div(mainDiv,0,0,111,111,'rgba(255,0,0,0.0)')
		lBtn(testB,function (e) {
			TweenMax.to(testBDiv,0.2,{autoAlpha:1,x:0})
			TweenMax.to(testB,0,{autoAlpha:0})
		})
		testBDiv.id="testBDiv"
		testBDiv.style.cssText+="z-index:1;color:#000;display: flex;flex-direction: column;font-size:20px;width:350px;height:100%;background-image: linear-gradient(to right,rgba(0,0,0,0.8),rgba(0,0,0,0.8), rgba(0,0,0,0));"
		var divclass1 =  lCss ("#testBDiv span")
		divclass1.style.cssText=`color:#fff;`
		//TweenMax.to(testBDiv,0,{autoAlpha:1})
		var divclass2 =  lCss ("#testBDiv div")
		divclass2.style.cssText=`font-size:20px;margin-bottom: 6px;width:95px;padding: 3px;border:1px solid #2a4729;background:#ebe9e5;border-radius: 5px;text-align: center;`
	
		testBDiv.innerHTML=`
		<span>测试:</span>
		<div>关闭</div>
		<span id="test_sp"></span>
		`
		TweenMax.to(testBDiv,0,{autoAlpha:0,x:-100})
		lBtn(testBDiv,function (e) {
			TweenMax.to(testBDiv,0.2,{autoAlpha:0,x:-100})
			TweenMax.to(testB,0,{autoAlpha:1})
			if(e.target.nodeName=="DIV" && e.target.parentNode==testBDiv)
			{
				var name = e.target.innerHTML
				if(name=="清除数据")
				{
				}
			}
		})
	}

	//ajax==================================================================
	var baseUrl = ""
	var uInfo={}
	function ajax(url,op) {
		if(op==undefined) op={}
		if(window.offline==true)
		{
			if(op.su!=undefined) op.su()
			return
		}
		if(op.data==undefined) op.data={}
		if(uInfo.openid!=undefined){
			op.data.openid=uInfo.openid
		}

		if(uInfo.userid!=undefined) op.data.userid=uInfo.userid


		lloading.show()

		//op.sObj.iv=timeMD5()
		//op.sObj.token=getUserToken(op.sObj.iv)
		
		var ajaxType = url === "data.json" ? "get" : "post";

		$.ajax({
			type: ajaxType,
			async: true,
			data:op.data,
			url:baseUrl+url,
			beforeSend: function (xhr) {
				if(op.head!==undefined)
				{
					for(var key in op.head)
					{
						console.log(key,op.head[key]);
						xhr.setRequestHeader(key,op.head[key])
					}
				}
			},
			//url:baseUrl+"abc.html",
			dataType: 'json',
			success: function (d) {
				console.log("ajax======================================");
				console.log(baseUrl+url);
				console.log(JSON.stringify(op.data));
				console.log(d);

				// Fix: Ensure we correctly interpret d.data vs d
				var isLocalJson = url === "data.json" && (d.data || d.constructor === Array || d.constructor === Object);

				if(isLocalJson || d.code == 0 || d.code==200 || d.success == true || d.Success==true || d.code==undefined)
				{
					if(op.su!=undefined) op.su(d)
				}else{
					
					if(op.fail!=undefined)
					{
						op.fail(d)
					}else{
						if(typeof lSysPop !== 'undefined' && lSysPop.textPop) {
							lSysPop.textPop(d.msg,"",op.afterFailClick)
						} else {
							console.error(d.msg);
						}
						if(op.afterFail!=undefined) op.afterFail()
						//lSysPop.textPop(d.msg)
						//showInfo(d.msg,op.fail_click)
					}
					//txtPop.showErrText(d.msg,"index.php/api/sephora/user/get")
				}
				lloading.close()

				if(op.com!=undefined) op.com()
			},
			error: function (e,e2,e3,e4,e5) {
				console.log(e,e2,e3,e4,e5,this);
				lloading.close()
				
				if(typeof lSysPop !== 'undefined' && lSysPop.textPop) {
					lSysPop.textPop("网络错误请稍后再试",url,function(e) {
						if(e=="重试") ajax(url,op)
					},{eBtnName:"重试",qBtn:true})
				} else {
					console.error("网络错误请稍后再试", url);
				}

				if(op.error!=undefined) op.error()
				//lSysPop.textPop("网络错误请稍后再试")
				//showInfo("网络错误请稍后再试")
				if(op.com!=undefined) op.com()
			}
		});
	}

	//多重加载对象==================================================================
	var multiLoad= lu.multiLoad([1,0.3],function(p,p2) {
		console.log(p2,multiLoad.pArr,lu.imgLoaderInfo.totalNum+"/"+lu.imgLoaderInfo.curNum);
		
		if(loadSp) loadSp.innerHTML=parseInt(p*100)+"%"
	},function() {
		//加载完成
		lFw.track("加载完成===========")
		if(onLoadCom!=undefined) onLoadCom()
	})

	//主页面加载变化时候
	lu.imgLoaderInfo.onProgress=function (p,i,t) 
	{
		var tP = 0.9//加载比例
		//根据加载比例计算新的加载进度
		var p = i/(lu.imgLoaderInfo.totalNum*tP)
		p=lu.numRange(p,0,1)
		
		multiLoad.setP(0,p)
	}
	
	//最短加载时间
	var loadMinTime={num:0,time:1.5}
	if(urlObj.debug==true) loadMinTime.time=0.1
	TweenMax.to(loadMinTime,loadMinTime.time,{num:1,onUpdate:function() {
		multiLoad.setP(1,loadMinTime.num)
	},ease:Power0.easeNone})


	//=========================================================================
	var curFlipPage
	var flipPageArr=[]

	// MARK: loading
	//loading==================================================================
	var loadingPop = true
	var loading = lu.div(pageDiv,0,0,lFw.pageW,lFw.maxH)
	curFlipPage = loading;curFlipPage.aniArr=[];

	//字
	var loadSp = lu.span("0%", loading, 0, 740, 22, "#efc423")
	loadSp.style.width = "100%"
	loadSp.style.textAlign = "center"

	//圈
	var lc = lu.loadingCircle(loading, lFw.pageW/2, 700, {
		color: "#efc423",
		bgColor: "#232330"
	})
	curFlipPage.aniArr.push(lc)

	//免框
	var ldImgArr=loading.querySelectorAll("img")
	TweenMax.to(ldImgArr,0,{autoAlpha:0})
	for (var i = 0; i < ldImgArr.length; i++) {
		ldImgArr[i].addEventListener("load",function (e) {
			TweenMax.to(e.currentTarget,0.3,{autoAlpha:1})
		})
	}

	//加載完成調用
	function onLoadCom() {
		if(1)
		{
			if(loadingPop==true)
			{
					if (loading.popObj) loading.popObj.close()
				flipPageArr[0].playAni()
			}else{
				if(pageSec.curId==0)
				{
					pageSec.next()
				}
			}
		}
	}

	loading.playAni=function () {
		console.log("loading.playAni");
		playPageAniArr(this)
		
	}
	loading.stopAni=function () {
		console.log("loading.stopAni");
		stopPageAniArr(this)
	}

	if(loadingPop==true) {
		loading.onOpen = loading.playAni
		loading.onClose = loading.stopAni
		loading.soundEf=false
			if (typeof popDiv !== "undefined") {
				popDiv.addZDY(loading,{bgColor:"rgba(0,0,0,0.7)"})
				//loading.popObj.open()
			} else {
				console.log("popDiv is undefined, cannot addZDY loading to it");
			}
	}else{
		flipPageArr.push(curFlipPage);
		loading.playAni()
	}

	//------------------------------------------------

	// MARK: pData
	var pData={
		row:6,//行数
		gapW:20,//横向间隔
		gapH:20,//纵向间隔
		topGap:20,//顶部间隔
		btmGap:20,//底部间隔
		scW:4096,//横向总宽度
		scH:lFw.maxH,//纵向总高度
		safeW:600,//安全宽度
		spring:0.003,friction: 0.95,
		sl_r:1000,
		sl_no_r:1000,//一般半径
		sl_sm_r:400,//小半径
		sl_show_r:1500,//大半径，图片展示
		sPicW:1300,
		sPicH:1300,
	}

	pData.smPicH = (lFw.maxH-pData.gapH*(pData.row-1)-pData.topGap-pData.btmGap )/pData.row
	
	window.pData = pData


	const fontFace = `
	@font-face {
		font-family: 'f1';
		src: url('${imgPath}f1.otf');
	}
	@font-face {
		font-family: 'f2';
		src: url('${imgPath}f2.ttf');
	}
	`;
	
	// 创建一个 <style> 元素
	const style = document.createElement('style');
	style.type = 'text/css';
	
	// 将字体规则添加到 <style> 元素中
	if (style.styleSheet) {
		// 这是为了兼容IE
		style.styleSheet.cssText = fontFace;
	} else {
		style.appendChild(document.createTextNode(fontFace));
	}
	
	// 将 <style> 元素添加到 <head> 中
	document.head.appendChild(style);


	// 定时刷新
	if(urlObj.rfTime!=undefined && isNaN(parseFloat(urlObj.rfTime))==false)
	{
		urlObj.rfTime = parseFloat(urlObj.rfTime)
		
		setTimeout(() => {
			window.location.reload()
		}, urlObj.rfTime*1000);
	}

	// MARK: p1
	//p1==================================================================
	var p1 = lu.div(pageDiv,0,0,lFw.pageW,lFw.maxH,pageColor)
	curFlipPage = p1;curFlipPage.aniArr=[];flipPageArr.push(curFlipPage)

	//初始化pixi并将canvas添加到p1中
	var pixi = new PIXI.Application({
		resolution:1,
		width:lFw.pageW,height:lFw.maxH,backgroundAlpha: 0//背景透明
	})
	p1.appendChild(pixi.view)

	//__PIXI_APP_INIT__
	window.__PIXI_DEVTOOLS__ = {
		app: pixi,
		// If you are not using a pixi app, you can pass the renderer and stage directly
		// renderer: myRenderer,
		// stage: myStage,
	  };
	
	

	var tp={}
	var pxD1 = lpx.container(pixi.stage,0,0)
	var pxD2 = lpx.container(pixi.stage,0,0)
	var bg = lpx.sprite(imgPath+"bg2.png",pxD1,0,0,pData.scW,pData.scH)
	
	pxD2.alpha = 0
	//TweenMax.to([pxD1,pxD2],0,{tScale:0.5,x:700})

	tp.dbP1 = lpx.rect(pxD2,0,0,10,10,0xff0000,1)
	lpx.setCenByPt(tp.dbP1,5,5)
	tp.dbP2 = new PIXI.Graphics();
	tp.dbP2.lineStyle(5, 0xde3249, 1); // draw a circle, set the lineStyle to zero so the circle doesn't have an outline
	//tp.dbP2.beginFill(0xde3249, 1);
	tp.dbP2.drawCircle(0, 0, pData.sl_r);
	tp.dbP2.endFill();
	pxD2.addChild(tp.dbP2);

	tp.line1 = lpx.rect(pxD2,0,0,2,pData.scH,0xff0000,1)
	tp.line1 = lpx.rect(pxD2,pData.scW,0,2,pData.scH,0xff0000,1)

	pData.slRect = lpx.rect(pxD1,0,0,444,444,0xffffff,1)
	pData.slRect2 = lpx.rect(pxD1,0,0,444,444,0xbd8b34,1)
	pData.slRect3 = lpx.rect(pxD1,0,0,444,444,0x000000,0.5)

	TweenMax.to([pData.slRect,pData.slRect2,pData.slRect3],0,{autoAlpha:0})

	pData.slRect3.filters=[
		new PIXI.BlurFilter(100,17),//模糊,质量
	]

	//lpx.setCenByPt(tp.dbP2,pData.sl_r,pData.sl_r)


	pxD1.interactive = true;
	
	pxD1.on("mousedown",scDown)
	pxD1.on("touchstart",scDown)
	pxD1.on("mouseup",scUp)
	pxD1.on("touchend",scUp)
	pxD1.on("pointerupoutside",scUp)
	pxD1.on("mousemove",scMove)
	pxD1.on("touchmove",scMove)
	
	pData.isDown = false

	// MARK: mouse
	function scDown(e) {
		pData.mouseX = e.globalX
		pData.mouseY = e.globalY
		//console.log("scDown",e.globalX,e.globalY,e.screenX,e.screenY);
		pData.isDown = true
		
		TweenMax.to([pData.slRect,pData.slRect2,pData.slRect3],0.3,{autoAlpha:1})

		pData.ef_hdl_lc = true
		pData.ef_hdl_sm_r = true
		pData.ef_hdl_slPic = true
		pData.ef_hdl_roll = false
		pData.ef_hdl_wave = true
	}

	function scMove(e) {
		pData.mouseX = e.globalX
		pData.mouseY = e.globalY
		tp.dbP1.x = e.globalX
		tp.dbP1.y = e.globalY
		tp.dbP2.x = e.globalX
		tp.dbP2.y = e.globalY

		if(pData.isDown==true)
		{
			//console.log("scMove");
		}
	}

	function scUp(e) {
		console.log("scUp",pData.slPic);

		if(pData.slPic==null) return

		pData.ef_hdl_slPic = false
		pData.ef_hdl_sm_r = false
		pData.ef_hdl_roll = true
		pData.ef_hdl_wave = false

		pData.isDown = false
		/* 
		for (var i = 0; i < pData.allPicArr.length; i++){
			tp.tPic = pData.allPicArr[i]
			tp.tPic.onEf = false
			tp.tPic.e_alpha = 1
			tp.tPic.e_scale = tp.tPic.showSc
		}
		pData.slPic = null */

		var time = 1.5

		TweenMax.to(pData,time,{
			mouseX:pData.scW/2,
			mouseY:pData.scH/2,
			sl_r:pData.sl_show_r,ease:"power4.out",
		})
		pData.curCf = cfArr[pData.slPic.oObj.grpId]
		pData.curCf.style.display=""
		TweenMax.to(pData.curCf,0,{autoAlpha:1})

		TweenMax.to(cfDiv,0,{scale:0.3,autoAlpha:0,left:pData.slPic.x_q,top:pData.slPic.y_q})
		TweenMax.to(cfDiv,0.1,{autoAlpha:1})
		//console.log("pData.slPic.x",pData.slPic.x,pData.slPic.y);
		TweenMax.to(cfDiv,time,{scale:1,autoAlpha:1,left:pData.scW/2,top:pData.scH/2-200,ease:"power4.out"})

		pData.playef_ef18 = false
		pData.curCf.lcf.turnToPage(pData.slPic.oObj.picId,0)
		//pData.curCf.loadBig()
		
		pData.playef_ef18 = true
		pData.curCf.onShow()


		//TweenMax.to(pData.slPic,time,{tScale:1,autoAlpha:1})
		TweenMax.to([pData.slRect,pData.slRect2,pData.slRect3],time/2,{autoAlpha:0,ease:"power4.out"})

		pData.slPic=null

		pxD1.interactive = false;
		//TweenMax.to(pData.curCf,time,{scale:1,ease:"back.out",delay:0.2,autoAlpha:1})
		TweenMax.delayedCall(time,function () {
			TweenMax.to([area1,area2],0,{autoAlpha:1})
		})

		efPlay(ef11)
		
		efPlay(ef15)
		//qTl.play()
	}

	pData.spd = urlObj.spd
	pData.spd = parseFloat(pData.spd)
	if(pData.spd==undefined || isNaN(pData.spd)) pData.spd=-1


	//var crect = lpx.rect(pxD1,0,0,pData.scW,lFw.maxH,0xfbfaf8,1)
	
	//MARK: init
	function init(){

		// 创建行数组
		pData.picArr = []
		pData.allPicArr = []
		for (var i = 0; i < pData.row; i++) {
			pData.picArr[i]=[]
			pData.picArr[i].th=i*(pData.smPicH+pData.gapH)+pData.topGap
			//console.log(pData.picArr[i].th);
			pData.picArr[i].tw=0
			if(i%2==0)
			{
				pData.picArr[i].vx = pData.spd
			}else{
				pData.picArr[i].vx = pData.spd+0.05
			}
			//console.log(pData.picArr[i].vx,i%2);
			
		}
		/* pData.picArr[0].vx=-0.1
		pData.picArr[9].vx=-0.1
		pData.picArr[1].vx=-0.2
		pData.picArr[8].vx=-0.2
		pData.picArr[2].vx=-0.3
		pData.picArr[7].vx=-0.3
		pData.picArr[3].vx=-0.4
		pData.picArr[6].vx=-0.4
		pData.picArr[4].vx=-0.5
		pData.picArr[5].vx=-0.5 */
		
		
		// 创建缩量图
		tp.curR=0
		tp.tI=0
		tp.rowI=0
		pData.totN=0
		pData.totW = 0
		pData.row_safeW = pData.scW + pData.safeW // 标准安全边界
		//pData.pic_average_edge = 0 //图片平均边界

		
		for (var i = 0; i < pData.allData.length; i++){
			tp.obj = pData.allData[i].thumbnail
			//if(tp.obj=="") tp.obj={}
				if (tp.obj.height) {
					tp.obj.showSc = pData.smPicH/tp.obj.height
					tp.obj.showH = pData.smPicH
					tp.obj.showW =tp.obj.showSc * tp.obj.width
				} else {
					tp.obj.showSc = 1
					tp.obj.showH = pData.smPicH
					tp.obj.showW = pData.smPicH
				}

			//console.log(i,tp.obj);

			pData.totW += tp.obj.showW+pData.gapW
		}
		//pData.pic_average_edge = pData.totW/pData.row
		//console.log("pData.pic_average_edge",pData.pic_average_edge);
		//console.log("pData.row_safeW",pData.row_safeW);

		//用较大的值
		//pData.row_safeW = Math.max(pData.pic_average_edge,pData.row_safeW)


		for (var i = 0; i < pData.row; i++) {
			//tp.rowI = i%pData.data.length
			for (var j = 0; j < 100; j++) {
				//pData.data[tp.rowI].length
				//console.log(tp.rowI,j);

				tp.tRow = addPicToRow(j,i)
				if(j > pData.data[i%pData.data.length].length-2 && tp.tRow.tw > pData.row_safeW)
				{
					//console.log(i,j,tp.tRow.tw , pData.row_safeW);
					break
				}

				//if(tp.tRow.tw > pData.row_safeW && j > pData.data[i%pData.data.length].length)
			}
		}

		/* for (var i = 0; i < 1000; i++) {
			//console.log(pData.allData[i].thumbnail);
			
			addPicToRow(tp.tI,tp.rowI)

			tp.tArr = pData.picArr[tp.rowI]

			tp.tI+=1
			tp.tI = tp.tI%pData.allData.length


			if(tp.tArr.tw >= pData.row_safeW)
			{
				tp.rowI+=1

				if(tp.rowI>=pData.row)
				{
					break
				}
			}
		} */

		// 解决第一行点不到的问题，
		//把一行的所有点都加到最后一行,再把最后一行的所有点都加到第一行

		/* var firstPicIdArr=[]
		for (var i = 0; i < pData.picArr[0].length; i++) {
			//console.log(pData.picArr[0][i].allPicId);
			firstPicIdArr.push(pData.picArr[0][i].allPicId)
			//addPicToRow(pData.picArr[0][i].allPicId,pData.picArr.length-1)
		}
		//最后一行
		var lastPicIdArr=[]
		for (var i = 0; i < pData.picArr[pData.row-1].length; i++) {
			//console.log(pData.picArr[pData.row-1][i].allPicId);
			lastPicIdArr.push(pData.picArr[pData.row-1][i].allPicId)
		}
		for (var i = 0; i < firstPicIdArr.length; i++) {
			addPicToRow(firstPicIdArr[i],pData.row-1)
		}
		for (var i = 0; i < lastPicIdArr.length; i++) {
			addPicToRow(lastPicIdArr[i],0)
		} */


		/**
		 * 把图片添加到行中
		 *
		 * @param {*} tI 图片id（allData中的idx）
		 * @param {*} rowI 行id
		 */
		function addPicToRow(tI,rowI){
			tp.m_rowI = rowI%pData.data.length

			tI = tI%pData.data[tp.m_rowI].length
			tp.obj = pData.data[tp.m_rowI][tI].thumbnail
			
			//console.log("addPicToRow",tp.obj);
				if (tp.obj.height) {
					tp.sc = pData.smPicH/tp.obj.height
				} else {
					tp.sc = 1
				}
			tp.tArr = pData.picArr[rowI]
			//console.log("tp.tArr",tp.tArr);

			tp.pic = lpx.container(pxD1,0,0)
			tp.opic = lpx.sprite(tp.obj.url,tp.pic,-tp.obj.showW/2,-tp.obj.showH/2,tp.obj.showW,tp.obj.showH)
			tp.pic.opic = tp.opic
			tp.pic.showSc = 1
			tp.pic.showH = tp.obj.showH
			tp.pic.showW = tp.obj.showW
			//console.log("tp.pic.showH",tp.pic.showH);
			tp.pic.x = tp.tArr.tw+tp.obj.showW/2
			tp.pic.y = tp.tArr.th+tp.obj.showH/2
			tp.pic.vx = 0
			tp.pic.vy = 0
			tp.pic.vave_y = 0
			tp.pic.vave_x = 0
			tp.pic.oObj = pData.data[tp.m_rowI][tI]
			addWave(tp.pic)

			//lpx.setCenter(tp.opic)
			tp.tArr.push(tp.pic)
			pData.allPicArr.push(tp.pic)

			tp.pic.x_q = tp.pic.x
			tp.pic.y_q = tp.pic.y

			tp.pic.smPicLoadCom = false
			//tp.pic.e_scale=0.1

			var tPic = tp.pic
			tp.opic.texture.baseTexture.on('loaded',function(){
				tPic.smPicLoadCom = true
				tPic.e_scale=1
			});

			//lu.multiP(tp.pic,"x","mx")
			//lu.multiP(tp.pic,"y","my")
			tp.tArr.tw+=tp.pic.width+pData.gapW

			return tp.tArr
		}

		pData.ef_hdl_roll = true

		efTl.play()
	}


	


	// ef
	var efTl = gsap.timeline({repeat:-1,paused:true})
	efTl.to({},1,{
		onUpdate(){
			
			// 计算力场
			if(pData.ef_hdl_lc==true) handle_slEf()

			// 选择图片
			if(pData.ef_hdl_slPic==true) checkSlPic()

			// 滚动
			if(pData.ef_hdl_roll==true) efRoll()
			// ease
			ef_ease()
		}
	})

	//MARK: 计算力场
	function handle_slEf(){
		
		for (var i = 0; i < pData.allPicArr.length; i++){

			tp.tPic = pData.allPicArr[i]

			tp.tPic.mouseD = lu.pDistance({x:pData.mouseX,y:pData.mouseY},{x:tp.tPic.x_q,y:tp.tPic.y_q},true)
			
			if(tp.tPic.mouseD < pData.sl_sm_r && pData.ef_hdl_sm_r==true)
			{
				// 小半径
				tp.tPic.onEf = true
				tp.tPic.mouseD_rat = tp.tPic.mouseD / pData.sl_sm_r//对象距离与影响半径的比值,离鼠标越近值越小

				tp.tPic.e_alpha = 1 - tp.tPic.mouseD_rat
				tp.tPic.e_scale = tp.tPic.showSc * (1-tp.tPic.mouseD_rat*0.2)

				tp.tPic.x_ef = tp.tPic.x_q
				tp.tPic.y_ef = tp.tPic.y_q

			}else if(tp.tPic.mouseD < pData.sl_r)
			{
				// 大半径
				tp.tPic.onEf = true
				tp.tPic.mouseAg = lu.vectorToAngleByP({x:pData.mouseX,y:pData.mouseY},{x:tp.tPic.x_q,y:tp.tPic.y_q})
				tp.tPic.mouseD_rat = tp.tPic.mouseD / pData.sl_r//对象距离与影响半径的比值
				
				tp.tPic.sl_r_pt = lu.angleToVectorByP({x:pData.mouseX,y:pData.mouseY},tp.tPic.mouseAg,pData.sl_r*0.6 + tp.tPic.mouseD_rat * pData.sl_r * 0.4 )
				tp.tPic.e_alpha = 0.5 + tp.tPic.mouseD_rat * 0.5
				tp.tPic.e_scale = tp.tPic.showSc * tp.tPic.mouseD_rat
				
				tp.tPic.x_ef = tp.tPic.sl_r_pt.x
				tp.tPic.y_ef = tp.tPic.sl_r_pt.y

			}else{
				tp.tPic.onEf = false
				tp.tPic.x_ef = tp.tPic.x_q
				tp.tPic.y_ef = tp.tPic.y_q
				tp.tPic.e_alpha = 1
				tp.tPic.e_scale = tp.tPic.showSc
				tp.tPic.vx = 0
				tp.tPic.vy = 0
			}
		}

		//遍历 pData.allPicArr 找出 onEf == true 且 mouseD最小的那个
	}

	// MARK: 检查选中图片
	function checkSlPic(){
		tp.minMouseD = pData.scW
		tp.slPic = null
		for (var i = 0; i < pData.allPicArr.length; i++){
			tp.tPic = pData.allPicArr[i]
			if(tp.tPic.onEf==true)
			{
				if(tp.tPic.mouseD < tp.minMouseD)
				{
					tp.minMouseD = tp.tPic.mouseD
					tp.slPic = tp.tPic
				}
			}
		}

		if(tp.slPic!=null)
		{
			tp.slPic.e_alpha = 1
			tp.slPic.e_scale = tp.slPic.showSc * 1.2
			tp.slPic.x = tp.slPic.x_q
			tp.slPic.y = tp.slPic.y_q
			tp.slPic.vx =0
			tp.slPic.vy =0
			lpx.sendToTop(tp.slPic)

			if(pData.slPic == undefined || tp.slPic!=pData.slPic)
			{
				
				pData.slPic = tp.slPic

				pData.slPic.addChild(pData.slRect3)
				pData.slPic.addChild(pData.slRect2)
				pData.slPic.addChild(pData.slRect)
				pData.slRect.width = pData.slPic.opic.width+10
				pData.slRect.height = pData.slPic.opic.height+10
				pData.slRect.x = pData.slPic.opic.x-5
				pData.slRect.y = pData.slPic.opic.y-5

				pData.slRect2.width = pData.slPic.opic.width+20
				pData.slRect2.height = pData.slPic.opic.height+20
				pData.slRect2.x = pData.slPic.opic.x-10
				pData.slRect2.y = pData.slPic.opic.y-10

				pData.slRect3.width = pData.slPic.opic.width+20
				pData.slRect3.height = pData.slPic.opic.height+20
				pData.slRect3.x = pData.slPic.opic.x-10
				pData.slRect3.y = pData.slPic.opic.y-10

				lpx.sendToTop(pData.slPic.opic)

				
				if(tp.playEf03_time == undefined || tp.playEf03_time + 70 < new Date().getTime())
				{
					efPlay(ef03)
					tp.playEf03_time = new Date().getTime()
				}
				

				
			}
		}
	}


	// MARK: 滚动
	function efRoll(){
		for (var i = 0; i < pData.picArr.length; i++) {
				
			for (var j = 0; j < pData.picArr[i].length; j++) {
				pData.picArr[i][j].x_q += pData.picArr[i].vx

				//判断是否出屏幕
				//if()
			}

			covering(i, i+2)

			//判断出界
			/* if(pData.picArr[i].vx>0){
				//if(i==0) console.log(pData.picArr[i][0].mx1);
				tp.firstEl = pData.picArr[i][0]
				if(tp.firstEl.x_q + pData.gapW - tp.firstEl.width/2 >0 ){
					tp.lastEl = pData.picArr[i].pop()
					tp.lastEl.x_q = tp.firstEl.x_q-tp.firstEl.width/2 - pData.gapW - tp.lastEl.width/2
					tp.lastEl.x = tp.lastEl.x_q
					pData.picArr[i].unshift(tp.lastEl)
					//console.log("tp.lastEl.x_q",tp.lastEl.x_q);
					//qTl.pause()
				}
			}else{
				tp.lastEl = pData.picArr[i][pData.picArr[i].length - 1];
				if(tp.lastEl.x_q + tp.lastEl.width / 2 + pData.gapW < pData.scW) {
					tp.firstEl = pData.picArr[i].shift();
					tp.firstEl.x_q = tp.lastEl.x_q + tp.lastEl.width / 2 + pData.gapW + tp.firstEl.width / 2;
					tp.firstEl.x = tp.firstEl.x_q
					pData.picArr[i].push(tp.firstEl);
				}
			} */
			
		}

		/**
		 * 
		 * @param {*} tid 需要补位的数组tid
		 * @param {*} cid 补位的数组的id
		 * @returns 补位的对象
		 */
		function covering(tid, cid) {

			tid = tid%pData.picArr.length
			cid = cid%pData.picArr.length

			const vx_tid = pData.picArr[tid].vx;

			if (vx_tid > 0) {
				tp.lastEl = pData.picArr[tid][0]

				if(tp.lastEl.x_q + pData.gapW - tp.lastEl.showW/2 >0 ){

					
					tp.coverEl = getCoverObj(cid)
					tp.coverEl.x_q = tp.lastEl.x_q - tp.lastEl.showW/2 - pData.gapW - tp.coverEl.showW/2
					tp.coverEl.x = tp.coverEl.x_q
					tp.coverEl.y_q = pData.picArr[tid].th + pData.smPicH/2
					tp.coverEl.y = tp.coverEl.y_q
					pData.picArr[tid].unshift(tp.coverEl)
				}

			}else if (vx_tid < 0) {
				tp.lastEl = pData.picArr[tid][pData.picArr[tid].length - 1];

				if(tp.lastEl.x_q + tp.lastEl.showW / 2 + pData.gapW < pData.scW) {
					tp.coverEl = getCoverObj(cid)
					tp.coverEl.x_q = tp.lastEl.x_q + tp.lastEl.showW / 2 + pData.gapW + tp.coverEl.showW/2;
					tp.coverEl.x = tp.coverEl.x_q
					tp.coverEl.y_q = pData.picArr[tid].th + pData.smPicH/2
					tp.coverEl.y = tp.coverEl.y_q
					pData.picArr[tid].push(tp.coverEl);
				}
			}
		}

		function getCoverObj(cid) {
			const vx_cid = pData.picArr[cid].vx;  // 获取 cid 数组的 vx
			if (vx_cid < 0) {  // cid 向左移动，从后面获取
				return pData.picArr[cid].shift();  // 移除第一个元素
			} else if (vx_cid > 0) {  // cid 向右移动，从前面获取
				return pData.picArr[cid].pop();  // 移除最后一个元素
			}
			return null;  // 如果 vx_cid 为 0，返回 null
		}
	}

	// MARK: Ease
	function ef_ease(){
		for (var i = 0; i < pData.allPicArr.length; i++) {

			if(pData.allPicArr[i].onEf==true)
			{

				//pData.allPicArr[i].y_ef += pData.allPicArr[i].vave_y
				if(pData.allPicArr[i] == pData.slPic || pData.ef_hdl_wave==false)
				{
					pData.allPicArr[i].vave_x = 0
					pData.allPicArr[i].vave_y = 0
				}
				// 受ef影响
				//pData.allPicArr[i].x += (pData.allPicArr[i].x_ef - pData.allPicArr[i].x)*0.05
				//pData.allPicArr[i].y += (pData.allPicArr[i].y_ef - pData.allPicArr[i].y)*0.05
				tp.ax = ((pData.allPicArr[i].x_ef + pData.allPicArr[i].vave_x) - pData.allPicArr[i].x) * pData.spring
				pData.allPicArr[i].vx += tp.ax
				pData.allPicArr[i].vx *= pData.friction
				pData.allPicArr[i].x += pData.allPicArr[i].vx

				tp.ay = ((pData.allPicArr[i].y_ef + pData.allPicArr[i].vave_y) - pData.allPicArr[i].y) * pData.spring
				pData.allPicArr[i].vy += tp.ay
				pData.allPicArr[i].vy *= pData.friction
				pData.allPicArr[i].y += pData.allPicArr[i].vy

				


			}else{
				pData.allPicArr[i].x += (pData.allPicArr[i].x_q - pData.allPicArr[i].x)*0.05
				pData.allPicArr[i].y += (pData.allPicArr[i].y_q - pData.allPicArr[i].y)*0.05
			}

			//if(pData.allPicArr[i].smPicLoadCom==false) pData.allPicArr[i].e_scale=0.4

			if(pData.allPicArr[i].e_alpha==undefined) pData.allPicArr[i].e_alpha=1
			if(pData.allPicArr[i].e_scale==undefined) pData.allPicArr[i].e_scale=pData.allPicArr[i].showSc

			pData.allPicArr[i].alpha += (pData.allPicArr[i].e_alpha - pData.allPicArr[i].alpha)*0.1
			pData.allPicArr[i].tScale += (pData.allPicArr[i].e_scale - pData.allPicArr[i].tScale)*0.1
			
			//pData.allPicArr[i].y += pData.allPicArr[i].vave_y
		}
	}

	// MARK: 加载/处理数据
	loadD()
	function loadD(){
		pData.rUrl= urlObj.rUrl
		if(pData.rUrl==undefined || pData.rUrl=="") pData.rUrl = "data.json"

		ajax(pData.rUrl,{
			su(d){
				pData.oData = d.data

				var newOrderArr=[]
				// 数据处理
				//所有数据都推送到pData.allData
				pData.allData=[]
				pData.grpData=[]

				// obj转换成数组
				var newArr=[]
				for (var name in pData.oData) {
					//console.log(name,pData.data[name]);
					newArr.push(pData.oData[name])
				}
				pData.oData = newArr

				var curGrpId = 0
				for (var j = 0; j < pData.oData.length; j++) {

					for (var i = 0; i < pData.oData[j].length; i++) {

						pData.grpData[curGrpId] = []

						for (var k = 0; k < pData.oData[j][i].material.length; k++) {
							if(newOrderArr[j]==undefined){
								newOrderArr[j]=[]
							}

							pData.oData[j][i].material[k].description = pData.oData[j][i].description
							pData.oData[j][i].material[k].title = pData.oData[j][i].title
							//pData.oData[j][i].material[k].picId = k
							//pData.oData[j][i].material[k].grpId = curGrpId


							try {
								if(typeof pData.oData[j][i].material[k].image === 'string'){
									pData.oData[j][i].material[k].image = JSON.parse(pData.oData[j][i].material[k].image)
								}
							} catch (error) {
								pData.oData[j][i].material[k].image={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}
							}

							if(!pData.oData[j][i].material[k].image || typeof pData.oData[j][i].material[k].image !== 'object'){
								pData.oData[j][i].material[k].image={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}
							}

							if(pData.oData[j][i].material[k].image.width == undefined) pData.oData[j][i].material[k].image.width = 500;
							if(pData.oData[j][i].material[k].image.height == undefined) pData.oData[j][i].material[k].image.height = 800;

							try {
								if(typeof pData.oData[j][i].material[k].thumbnail === 'string'){
									pData.oData[j][i].material[k].thumbnail = JSON.parse(pData.oData[j][i].material[k].thumbnail)
								}
							} catch (error) {
								pData.oData[j][i].material[k].thumbnail={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}
							}

							if(!pData.oData[j][i].material[k].thumbnail || typeof pData.oData[j][i].material[k].thumbnail !== 'object'){
								pData.oData[j][i].material[k].thumbnail={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}
							}

								if(pData.oData[j][i].material[k].thumbnail.width == undefined) pData.oData[j][i].material[k].thumbnail.width = 500;
								if(pData.oData[j][i].material[k].thumbnail.height == undefined) pData.oData[j][i].material[k].thumbnail.height = 800;

							try {
								if(typeof pData.oData[j][i].material[k].video === 'string' && pData.oData[j][i].material[k].video !== ''){
									pData.oData[j][i].material[k].video = JSON.parse(pData.oData[j][i].material[k].video)
								}
							} catch (error) {
								pData.oData[j][i].material[k].video=""
							}


							newOrderArr[j].push(pData.oData[j][i].material[k])
							pData.allData.push(pData.oData[j][i].material[k])
							pData.grpData[curGrpId].push(pData.oData[j][i].material[k])
						}

						//buiCf(curGrpId)

						curGrpId+=1
					}
				}

				pData.data = newOrderArr

				console.log("===============",newOrderArr);


				for (var i = 0; i < pData.data.length; i++) {

					for (var j = 0; j < pData.data[i].length; j++) {
						pData.data[i][j].picId = j
						pData.data[i][j].grpId = i
					}

					buiCf(i)
				}
				for (var i = 0; i < cfArr.length; i++) {
					cfArr[i].style.display="none"
				}
				console.log("cfArr",cfArr);
				init() 


				

/* 
				for (var j = 0; j < pData.data.length; j++) {
					//pData.data[pName]
					//console.log(pName,pData.data[pName]);
		
					for (var i = 0; i < pData.data[j].material.length; i++) {

						try {
							pData.data[j].material[i].thumbnail = JSON.parse(pData.data[j].material[i].thumbnail)
						} catch (error) {
							pData.data[j].material[i].thumbnail={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}

						}

						try {
							pData.data[j].material[i].image = JSON.parse(pData.data[j].material[i].image)
						} catch (error) {
							pData.data[j].material[i].image={"url":"img/wh.png","name":"6.jpg","width":256,"height":256}
						}

						if(pData.data[j].material[i].video!=undefined && pData.data[j].material[i].video!="")
						{
							try {
								pData.data[j].material[i].video = JSON.parse(pData.data[j].material[i].video)
							} catch (error) {
								pData.data[j].material[i].video=""
							}
						}

						//console.log("===================",i,j,pData.data[j].material[i].thumbnail);

						pData.data[j].material[i].grpId = j
						pData.data[j].material[i].picId = i
						//pData.data[pName][i].group = pName
						//console.log(pData.data[pName][i]);
						pData.allData.push(pData.data[j].material[i])

						
					}

					buiCf(j)
				}

				TweenMax.to(cfArr,0,{autoAlpha:0})
				console.log("pData.allData",pData.allData);
				init() 

 */

			}
		})
	}
	
	function addWave(tpp){
		tpp.waveTl = gsap.timeline({repeat:-1,paused:true})
		tpp.waveTl.to(tpp,lu.rr(4,6),{
			onUpdate(){
				this.targets()[0].vave_y =  this.ratio * (20) 
				//console.log(this.targets()[0].vave_y);
			},ease:lu.yoyoEaseInOut_pw2
		})
		tpp.waveTl.play()
		//pData.allPicArr[0].play()
		tpp.waveTl.progress(Math.random())

		tpp.waveTl2 = gsap.timeline({repeat:-1,paused:true})
		tpp.waveTl2.to(tpp,lu.rr(4,6),{
			onUpdate(){
				this.targets()[0].vave_x =  this.ratio * (20) 
			},ease:lu.yoyoEaseInOut_pw2
		})
		tpp.waveTl2.play()
		tpp.waveTl.progress(Math.random())
	}

	//curFlipPage.aniArr.push(qTl)

	function addCSS(cssString) {
		var style = document.createElement('style');
		style.type = 'text/css';
		style.textContent = cssString;
		document.head.appendChild(style);
	}
	
	// 使用示例：将所有 p 元素的背景色设置为浅灰色
	addCSS(`
		.desc p {
			margin-block: 0px;
		}
	`);

	// MARK: 恢复滚动
	var cfDiv = lu.div(p1,pData.scW/2,900,1,1)
	pData.cfDiv = cfDiv

	var area1 = lu.div(p1,0,0,pData.scW/2-pData.sPicW/2-400,pData.scH,'rgba(255,0,0,0.0)')
	var area2 = lu.div(p1,pData.scW/2+pData.sPicW/2+400,0,pData.scW/2,pData.scH,'rgba(255,0,0,0.0)')
	
	TweenMax.to([area1,area2],0,{autoAlpha:0})
	lu.btn([area1,area2],function () {
		console.log(123);

		TweenMax.to([area1,area2],0,{autoAlpha:0})

		TweenMax.to(cfDiv,0.3,{autoAlpha:0,scale:0.3})
		
		for (var i = 0; i < cfArr.length; i++) {
			cfArr[i].style.display="none"
		}

		pxD1.interactive = true;

		for (var i = 0; i < pData.allPicArr.length; i++){
			pData.allPicArr[i].onEf = false
			pData.allPicArr[i].e_alpha = 1
			pData.allPicArr[i].e_scale = 1
		}

		TweenMax.to(pData,0.3,{
			sl_r:pData.sl_no_r,
		})

		pData.ef_hdl_lc = false

		if(pData.curPlayVideo!=undefined)
		{
			pData.curPlayVideo.pause()
			pData.curPlayVideo = undefined
		}
		efPlay(ef09)
		efPlay(ef17)
	})

	
	var cfArr=[]
	// MARK: coverFlow
	function buiCf(idx){

		//var tDArr = pData.grpData
		var tDArr = pData.data
		
		if(tDArr[idx]==undefined || tDArr[idx].length==0)
		{
			return
		}

		console.log("pData.data[idx]",tDArr[idx]);

		if(cfArr[idx]!=undefined)
		{
			return cfArr[idx]
		}
		

		//config
		var pDiv = lu.div(cfDiv,-pData.sPicW/2,0,pData.sPicW,1)
		pDiv.tData = tDArr[idx]


		//连接2个数组
		//pDiv.tData.material = pDiv.tData.material.concat(pDiv.tData.material)
		//pDiv.tData.material = pDiv.tData.material.concat(pDiv.tData.material)

		var mArr = tDArr[idx]


		//console.log("pDiv.tData.material",mArr);
		pDiv.imgGrp = lu.div(pDiv,0,0)
		pDiv.imgGrp.id = "imgGrp"
		var pArr=[
			{left:0-680-40,autoAlpha:0,scale:0.3},
			{left:0-520-40,autoAlpha:1,scale:0.4},
			{left:0-360-40,autoAlpha:1,scale:0.5},
			{left:0,autoAlpha:1,scale:1},
			{left:0+360+40,autoAlpha:1,scale:0.5},
			{left:0+520+40,autoAlpha:1,scale:0.4},
			{left:0+680+40,autoAlpha:0,scale:0.3}
		]

		if(mArr.length<pArr.length)
		{
			var misN = pArr.length-mArr.length
			for (var i = 0; i < misN; i++) {
				mArr.push(mArr[i%mArr.length])
			}
		}

		
		pDiv.imgDivArr = []
		var imgD
		
		//console.log("mArr======",mArr);
		for (var i = 0; i < mArr.length; i++) {
			
			
			//
			tp.tpD = mArr[i]
			//console.log("tData",idx,tp.tpD);
			
			//tp.tpD.image.height *=2

			pDiv.imgDivArr[i] = lu.div(pDiv.imgGrp,0,0,pData.sPicW,pData.sPicH)
			//pDiv.imgDivArr[i].style.cssText+="box-shadow: 0px 0px 70px rgba(0, 0, 0, 0.5);overflow:hidden;"

			pDiv.imgDivArr[i].oObj = tp.tpD

			//pDiv.imgDivArr[i].d1 = lu.div(pDiv.imgDivArr[i],0,0,tp.tpD.image.width,tp.tpD.image.height)
			tp.scW = pData.sPicW/tp.tpD.image.width
			tp.scH = pData.sPicH/tp.tpD.image.height
			tp.sc = Math.min(tp.scW,tp.scH)

			//pDiv.imgDivArr[i].loadSp = lu.span("loading...",pDiv.imgDivArr[i],0,0,33,'rgba(0,0,0,0.2)')
			//TweenMax.to(pDiv.imgDivArr[i].loadSp,0,{left:"50%",x:"-50%",top:"50%",y:"-50%"})

			//tp.tpD.image.url
			//console.log("tp.tpD.thumbnail.url",tp.tpD.thumbnail,tp.tpD.thumbnail.url);
			pDiv.imgDivArr[i].sw = lu.div(pDiv.imgDivArr[i],0,0,tp.tpD.image.width*tp.sc,tp.tpD.image.height*tp.sc)
			pDiv.imgDivArr[i].smimg = lu.img(tp.tpD.thumbnail.url,pDiv.imgDivArr[i],0,0,tp.tpD.image.width*tp.sc,tp.tpD.image.height*tp.sc)
			pDiv.imgDivArr[i].img = lu.img(undefined,pDiv.imgDivArr[i],0,0,tp.tpD.image.width*tp.sc,tp.tpD.image.height*tp.sc)
			TweenMax.to(pDiv.imgDivArr[i].img,0,{top:"50%",y:"-50%",left:"50%",x:"-50%"})
			TweenMax.to(pDiv.imgDivArr[i].smimg,0,{top:"50%",y:"-50%",left:"50%",x:"-50%"})
			TweenMax.to(pDiv.imgDivArr[i].sw,0,{top:"50%",y:"-50%",left:"50%",x:"-50%"})

			pDiv.imgDivArr[i].sw.style.cssText+="box-shadow: 0px 0px 70px rgba(0, 0, 0, 0.5);overflow:hidden;"

			if(mArr[i].video!="")
			{
				
				try {
					mArr[i].video = JSON.parse(mArr[i].video)
				} catch (error) {
					
				}
				//console.log("mArr[i].video",mArr[i].video,tp.tpD.image,tp.tpD.image.width,tp.tpD.image.width*tp.sc);
				//mArr[i].video.url
				pDiv.imgDivArr[i].video = lu.video(undefined,pDiv.imgDivArr[i],0,0,tp.tpD.image.width*tp.sc,tp.tpD.image.height*tp.sc)

				//pDiv.imgDivArr[i].video.tSrc = mArr[i].video
				//显示控制条
				pDiv.imgDivArr[i].video.controls = false
				// 循环播放
				pDiv.imgDivArr[i].video.loop = true
				//iphone 不自动全屏
				pDiv.imgDivArr[i].video.setAttribute('playsinline', '');
				pDiv.imgDivArr[i].video.setAttribute('webkit-playsinline', '');
				pDiv.imgDivArr[i].video.style.cssText+=`
				
				`

				if(tp.tpD.image.height*tp.sc>pData.sPicH){
					pDiv.imgDivArr[i].video.style.height = pData.sPicH+"px"
				}

				TweenMax.to(pDiv.imgDivArr[i].video,0,{autoAlpha:0})

				pDiv.imgDivArr[i].video.style.pointerEvents = "none";
				pDiv.imgDivArr[i].video.style.background="rgba(0,0,0,0)";
				pDiv.imgDivArr[i].video.muted = true; // Auto-play requires mute in many modern browsers

				TweenMax.to(pDiv.imgDivArr[i].video,0,{left:"50%",x:"-50%",top:"50%",y:"-50%"})

				//监听pDiv.imgDivArr[i].video的播放状态
				pDiv.imgDivArr[i].video.addEventListener("play", function(){
					TweenMax.to(this,0.5,{autoAlpha:1,ease:"power2.in",background:"rgba(0,0,0,1)"})
				});
			}

			

			/* if(tp.tpD.image.height*tp.sc<pData.sPicH){
				pDiv.imgDivArr[i].style.height = tp.tpD.image.height*tp.sc +"px"
			}
			if(tp.tpD.image.width*tp.sc<pData.sPicW){
				pDiv.imgDivArr[i].style.width = tp.tpD.image.width*tp.sc +"px"
			} */

			pDiv.imgDivArr[i].style.top = -pDiv.imgDivArr[i].offsetHeight/2+"px"

			
		}

		pDiv.sp1 = lu.span("123123",pDiv,pData.sPicW/2 - 1500/2,730-30,54,"#000")
		pDiv.sp1.style.cssText+=`
		width:1500px;font-weight:bold;
		font-family:f2,f1;
		text-align:center;
		`

		pDiv.sp2 = lu.span("123123",pDiv,pData.sPicW/2 - 1500/2,830-30,30,"#000")
		pDiv.sp2.style.width = "1500px"
		pDiv.sp2.style.cssText+=`
		font-weight:bold;font-family:f2,f1;
		text-align:center;
		`
		pDiv.sp2.classList.add("desc")

		// 去掉标题
		//TweenMax.to(pDiv.sp1,0,{autoAlpha:0})
		//TweenMax.to(pDiv.sp2,0,{top:730})
		
		


		var p = undefined//按钮父级
		var swipeP//手势区域
		


		//var area  = lu.div(pDiv,1000+110,1100,110,110,"#ff0000")
		
		var lcf = lCoverFlow(pDiv.imgDivArr,pArr,[0,3,5,6,4,2,1],3,true)

		pDiv.lcf = lcf
		//pDiv.area = lu.div(pDiv,0,0,1700,1000,"rgba(255,0,0,0.0)")
		//TweenMax.to(pDiv.area,0,{left:pData.sPicW/2-1700/2,top:-1000/2})

		lcf.addDrag(pDiv.imgGrp,"x")


		pDiv.stopAllVideo = function(excludeVideo){
			for (var i = 0; i < pDiv.imgDivArr.length; i++) {
				if(pDiv.imgDivArr[i].video!=undefined)
				{
					const videoEl = pDiv.imgDivArr[i].video;
					if (excludeVideo && videoEl === excludeVideo) {
						continue;
					}
					TweenMax.to(videoEl, 0.5, {
						autoAlpha: 0,
						background: "rgba(0,0,0,0)",
						onComplete: function() {
							videoEl.pause();
							videoEl.style.pointerEvents = "none";
						}
					});
				}
			}
		}

		//pDiv.area.style.zIndex=1
		lcf.onChange=function(num)
		{
			//
			//pDiv.imgDivArr[(num+3)%pDiv.imgDivArr.length].video.play()
			var tImg = pDiv.imgDivArr[(num)%pDiv.imgDivArr.length]
			//console.log(num,tImg)//当前页
			pDiv.onShow()
			if(pData.playef_ef18==true) efPlay(ef18)
		}

		pDiv.onShow=function(){
			var tId = (lcf.curPageId)%pDiv.imgDivArr.length
			var tImg = pDiv.imgDivArr[tId]
			pDiv.stopAllVideo(tImg.video)

			pDiv.sp1.innerHTML = tImg.oObj.title
			if(pDiv.sp1.innerHTML=="") pDiv.sp1.innerHTML = "请添加标题"
			pDiv.sp2.innerHTML = tImg.oObj.description
			if(pDiv.sp2.innerHTML=="") pDiv.sp2.innerHTML = "请添加描述"

			if(tImg.img.src=="" || tImg.img.src==undefined)
			{
				tImg.img.src = mArr[tId].image.url
			}

			if(tImg.video!=undefined)
			{
				if(tImg.video.src=="") tImg.video.src = mArr[tId].video.url
				// 从头播放
				tImg.video.currentTime = 0
				var playPromise = tImg.video.play();
				if (playPromise !== undefined) {
					playPromise.then(_ => {}).catch(error => {
						console.log("Auto-play prevented:", error);
					});
				}
				pData.curPlayVideo = tImg.video

				console.log(tImg.video);

				tImg.video.style.pointerEvents = "";
			}
		}

		pDiv.loadBig = function(){

			if(pDiv.isLoadBig == true)
			{
				return
			}

			pDiv.isLoadBig = true

			for (var i = 0; i < mArr.length; i++) {
				pDiv.imgDivArr[i].img.src = mArr[i].image.url

				if(mArr[i].video!="")
				{
					//pDiv.imgDivArr[i].video.src = mArr[i].video.url
				}
			}

		}

		//console.log(lcf);
		//temp1.turnToPage(0)

		cfArr[idx] = pDiv
		//console.log(cfArr);
		return pDiv
	}


	p1.playAni=function () {
		playPageAniArr(this)
		
	}
	p1.stopAni=function () {
		stopPageAniArr(this)
	}


	
	//自适应代码
	window.addEventListener("lfwResize",uiResize)
	var curWinH
	var r_fixTop
	var r_top
	var r_bottom
	function uiResize () {
		curWinH = window.wRect.height/window.resizeSc
		curWinH = lu.numRange(curWinH,lFw.minH,lFw.maxH)
		//curWinH = curWinH/window.resizeSc

		r_fixTop = (curWinH-lFw.maxH)*0.5//使页面居中的修正Top
		r_top = -r_fixTop//在修正的页面中的上沿
		r_bottom = r_fixTop+curWinH//在修正的页面中的下沿
		//按百分比调节局顶0，居中0.5，或局底部1,或者自由设定
		
		TweenMax.to([pageDiv],0,{top:r_fixTop})
		//TweenMax.to([popDiv],0,{height:curWinH})

		//TweenMax.to([],0,{y:r_top})

		//优先切除顶部，切除到1100后开始切除底部
		//TweenMax.to([target],0,{top:Math.max(1100,curWinH)-lFw.maxH})
		
		//优先切除底部，切除到1100后开始切除顶部
		//TweenMax.to([target],0,{top:Math.min(1170,curWinH)-1170})
	}
	
	//页面控制---------------------------------------
	var pageSec = lu.sec(flipPageArr,{
		secInEf:function (t,i,e) {
			var time = 0.8
			if(e.isInit==true) time=0//初始化时立即渲染为完成状态
			TweenMax.to(t,0,{scale:0.8})
			TweenMax.to(t,time,{autoAlpha:1,scale:1,ease:Power2.easeOut})
		},
		secOutEf:function (t,i,e) {
			var time = 0.4
			if(e.isInit==true) time=0//初始化时立即渲染为完成状态
			TweenMax.to(t,time,{autoAlpha:0,scale:1.2,transformOrigin:'50% 50%'})
		},
	})

	lFw.lFlipObj = pageSec

	function stopPageAniArr (page) {
		if(page["aniArr"]!=undefined)
		{
			for (var i = 0; i < page.aniArr.length; i++) {
				
				if(page.aniArr[i]["stop"]!=undefined)
				{
					page.aniArr[i].stop()
				}else if(page.aniArr[i]["pause"]!=undefined)
				{
					page.aniArr[i].pause()
				}
			}
		}
	}
	function playPageAniArr (page) {
		if(page["aniArr"]!=undefined)
		{
			for (var i = 0; i < page.aniArr.length; i++) {
				if(page.aniArr[i]["restart"]!=undefined)
				{
					page.aniArr[i].restart()
				}else if(page.aniArr[i]["play"]!=undefined)
				{
					page.aniArr[i].play()
				}else if(page.aniArr[i]["start"]!=undefined)
				{
					page.aniArr[i].start()
				}
			}
		}
	} 


	//页面逻辑---------------------------------------
	//flipPageArr[0].playAni()
	lFw.track("进入网站")

	//lFlipObj.turnToPage(1,0)
	
	//代理
	var proxy=function(name) {
		return eval(name)
	}
	
	window.proxy = proxy
	
	//自适应
	lFw.initResize()
	
})


