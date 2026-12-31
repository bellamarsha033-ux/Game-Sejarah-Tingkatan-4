gdjs.Cut_32scene_32WiraCode = {};
gdjs.Cut_32scene_32WiraCode.localVariables = [];
gdjs.Cut_32scene_32WiraCode.idToCallbackMap = new Map();
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDexitObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDexitObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDHomeObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDHomeObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDnextObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDnextObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDbackObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDbackObjects2= [];
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects1= [];
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects2= [];


gdjs.Cut_32scene_32WiraCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cut_scene"), gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].play();
}
}
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cut_scene"), gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length;i<l;++i) {
    if ( gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[k] = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i];
        ++k;
    }
}
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cara bermain", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cut_scene"), gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length;i<l;++i) {
    if ( gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].getCurrentTime() >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[k] = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i];
        ++k;
    }
}
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1 */
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].pause();
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cara bermain", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cut_scene"), gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length;i<l;++i) {
    if ( gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].getCurrentTime() >= 4 ) {
        isConditionTrue_0 = true;
        gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[k] = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i];
        ++k;
    }
}
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1[i].getBehavior("Opacity").setOpacity(180 + 75 * Math.cos(gdjs.toRad(((( gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length === 0 ) ? 0 :gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[0].getCurrentTime()) - 4) * 120)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cut_scene"), gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length;i<l;++i) {
    if ( gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].getCurrentTime() >= (gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i].getDuration()) - 2 ) {
        isConditionTrue_0 = true;
        gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[k] = gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1[i];
        ++k;
    }
}
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1[i].hide();
}
}
}

}


};

gdjs.Cut_32scene_32WiraCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDexitObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDexitObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDHomeObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDHomeObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDnextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDnextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Cut_32scene_32WiraCode.eventsList0(runtimeScene);
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDCut_9595sceneObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDSkiptextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDexitObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDexitObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDtetapanObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDFadeBlackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDHomeObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDHomeObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDnextObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDnextObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbackObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbackObjects2.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cut_32scene_32WiraCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Cut_32scene_32WiraCode'] = gdjs.Cut_32scene_32WiraCode;
