gdjs.Ending_32Cut_32scenesCode = {};
gdjs.Ending_32Cut_32scenesCode.localVariables = [];
gdjs.Ending_32Cut_32scenesCode.idToCallbackMap = new Map();
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDexitObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDexitObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDnextObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDnextObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDbackObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDbackObjects2= [];
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects1= [];
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects2= [];


gdjs.Ending_32Cut_32scenesCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cut__Scene"), gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1);
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{for(var i = 0, len = gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1.length ;i < len;++i) {
    gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cut__Scene"), gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1.length;i<l;++i) {
    if ( gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1[k] = gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1[i];
        ++k;
    }
}
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Exit Screen", false);
}
}

}


};

gdjs.Ending_32Cut_32scenesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDexitObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDexitObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDnextObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDnextObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Ending_32Cut_32scenesCode.eventsList0(runtimeScene);
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDCut_9595_9595SceneObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDE_9595buttonObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDexitObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDexitObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595NextObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDButton_9595BackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDtetapanObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDFadeBlackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDHomeObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDnextObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDnextObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbackObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbackObjects2.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Ending_32Cut_32scenesCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Ending_32Cut_32scenesCode'] = gdjs.Ending_32Cut_32scenesCode;
