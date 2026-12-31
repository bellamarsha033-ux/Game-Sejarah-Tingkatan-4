gdjs.VIDEOCode = {};
gdjs.VIDEOCode.localVariables = [];
gdjs.VIDEOCode.idToCallbackMap = new Map();
gdjs.VIDEOCode.GDVidIntroObjects1= [];
gdjs.VIDEOCode.GDVidIntroObjects2= [];
gdjs.VIDEOCode.GDE_9595buttonObjects1= [];
gdjs.VIDEOCode.GDE_9595buttonObjects2= [];
gdjs.VIDEOCode.GDexitObjects1= [];
gdjs.VIDEOCode.GDexitObjects2= [];
gdjs.VIDEOCode.GDButton_9595HomeObjects1= [];
gdjs.VIDEOCode.GDButton_9595HomeObjects2= [];
gdjs.VIDEOCode.GDButton_9595NextObjects1= [];
gdjs.VIDEOCode.GDButton_9595NextObjects2= [];
gdjs.VIDEOCode.GDButton_9595BackObjects1= [];
gdjs.VIDEOCode.GDButton_9595BackObjects2= [];
gdjs.VIDEOCode.GDtetapanObjects1= [];
gdjs.VIDEOCode.GDtetapanObjects2= [];
gdjs.VIDEOCode.GDFadeBlackObjects1= [];
gdjs.VIDEOCode.GDFadeBlackObjects2= [];
gdjs.VIDEOCode.GDBackgroundTetapObjects1= [];
gdjs.VIDEOCode.GDBackgroundTetapObjects2= [];
gdjs.VIDEOCode.GDHomeObjects1= [];
gdjs.VIDEOCode.GDHomeObjects2= [];
gdjs.VIDEOCode.GDnextObjects1= [];
gdjs.VIDEOCode.GDnextObjects2= [];
gdjs.VIDEOCode.GDbackObjects1= [];
gdjs.VIDEOCode.GDbackObjects2= [];
gdjs.VIDEOCode.GDbutton_9595bgObjects1= [];
gdjs.VIDEOCode.GDbutton_9595bgObjects2= [];


gdjs.VIDEOCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("VidIntro"), gdjs.VIDEOCode.GDVidIntroObjects1);
{for(var i = 0, len = gdjs.VIDEOCode.GDVidIntroObjects1.length ;i < len;++i) {
    gdjs.VIDEOCode.GDVidIntroObjects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("VidIntro"), gdjs.VIDEOCode.GDVidIntroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.VIDEOCode.GDVidIntroObjects1.length;i<l;++i) {
    if ( gdjs.VIDEOCode.GDVidIntroObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.VIDEOCode.GDVidIntroObjects1[k] = gdjs.VIDEOCode.GDVidIntroObjects1[i];
        ++k;
    }
}
gdjs.VIDEOCode.GDVidIntroObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Selamat datang ke 1956", false);
}
}

}


};

gdjs.VIDEOCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.VIDEOCode.GDVidIntroObjects1.length = 0;
gdjs.VIDEOCode.GDVidIntroObjects2.length = 0;
gdjs.VIDEOCode.GDE_9595buttonObjects1.length = 0;
gdjs.VIDEOCode.GDE_9595buttonObjects2.length = 0;
gdjs.VIDEOCode.GDexitObjects1.length = 0;
gdjs.VIDEOCode.GDexitObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595HomeObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595HomeObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595NextObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595NextObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595BackObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595BackObjects2.length = 0;
gdjs.VIDEOCode.GDtetapanObjects1.length = 0;
gdjs.VIDEOCode.GDtetapanObjects2.length = 0;
gdjs.VIDEOCode.GDFadeBlackObjects1.length = 0;
gdjs.VIDEOCode.GDFadeBlackObjects2.length = 0;
gdjs.VIDEOCode.GDBackgroundTetapObjects1.length = 0;
gdjs.VIDEOCode.GDBackgroundTetapObjects2.length = 0;
gdjs.VIDEOCode.GDHomeObjects1.length = 0;
gdjs.VIDEOCode.GDHomeObjects2.length = 0;
gdjs.VIDEOCode.GDnextObjects1.length = 0;
gdjs.VIDEOCode.GDnextObjects2.length = 0;
gdjs.VIDEOCode.GDbackObjects1.length = 0;
gdjs.VIDEOCode.GDbackObjects2.length = 0;
gdjs.VIDEOCode.GDbutton_9595bgObjects1.length = 0;
gdjs.VIDEOCode.GDbutton_9595bgObjects2.length = 0;

gdjs.VIDEOCode.eventsList0(runtimeScene);
gdjs.VIDEOCode.GDVidIntroObjects1.length = 0;
gdjs.VIDEOCode.GDVidIntroObjects2.length = 0;
gdjs.VIDEOCode.GDE_9595buttonObjects1.length = 0;
gdjs.VIDEOCode.GDE_9595buttonObjects2.length = 0;
gdjs.VIDEOCode.GDexitObjects1.length = 0;
gdjs.VIDEOCode.GDexitObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595HomeObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595HomeObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595NextObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595NextObjects2.length = 0;
gdjs.VIDEOCode.GDButton_9595BackObjects1.length = 0;
gdjs.VIDEOCode.GDButton_9595BackObjects2.length = 0;
gdjs.VIDEOCode.GDtetapanObjects1.length = 0;
gdjs.VIDEOCode.GDtetapanObjects2.length = 0;
gdjs.VIDEOCode.GDFadeBlackObjects1.length = 0;
gdjs.VIDEOCode.GDFadeBlackObjects2.length = 0;
gdjs.VIDEOCode.GDBackgroundTetapObjects1.length = 0;
gdjs.VIDEOCode.GDBackgroundTetapObjects2.length = 0;
gdjs.VIDEOCode.GDHomeObjects1.length = 0;
gdjs.VIDEOCode.GDHomeObjects2.length = 0;
gdjs.VIDEOCode.GDnextObjects1.length = 0;
gdjs.VIDEOCode.GDnextObjects2.length = 0;
gdjs.VIDEOCode.GDbackObjects1.length = 0;
gdjs.VIDEOCode.GDbackObjects2.length = 0;
gdjs.VIDEOCode.GDbutton_9595bgObjects1.length = 0;
gdjs.VIDEOCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['VIDEOCode'] = gdjs.VIDEOCode;
