gdjs.Cut_32Scenes_32openingCode = {};
gdjs.Cut_32Scenes_32openingCode.localVariables = [];
gdjs.Cut_32Scenes_32openingCode.idToCallbackMap = new Map();
gdjs.Cut_32Scenes_32openingCode.GDGambarObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDGambarObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDexitObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDexitObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDnextObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDnextObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDbackObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDbackObjects2= [];
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects1= [];
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects2= [];


gdjs.Cut_32Scenes_32openingCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Opening"), gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1);
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length ;i < len;++i) {
    gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[i].play();
}
}
{for(var i = 0, len = gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SkipDelay");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Opening"), gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length;i<l;++i) {
    if ( gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[k] = gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[i];
        ++k;
    }
}
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Interface Utama game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "SkipDelay") >= 4;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Opening"), gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1);
{for(var i = 0, len = gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length ;i < len;++i) {
    gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[i].pause();
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Interface Utama game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "SkipDelay") >= 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1[i].getBehavior("Opacity").setOpacity(180 + 75 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Opening"), gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length === 0 ) ? 0 :gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[0].getCurrentTime()) >= (( gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length === 0 ) ? 0 :gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[0].getDuration()) - 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length === 0 ) ? 0 :gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1[0].getDuration()) > 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Skiptext"), gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1);
{for(var i = 0, len = gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1.length ;i < len;++i) {
    gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1[i].hide();
}
}
}

}


};

gdjs.Cut_32Scenes_32openingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cut_32Scenes_32openingCode.GDGambarObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDGambarObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDexitObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDexitObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDnextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDnextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Cut_32Scenes_32openingCode.eventsList0(runtimeScene);
gdjs.Cut_32Scenes_32openingCode.GDGambarObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDGambarObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFade_9595BlackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDOpeningObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDSkiptextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewSpriteObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDNewTextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDexitObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDexitObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDtetapanObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDFadeBlackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDHomeObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDnextObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDnextObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbackObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbackObjects2.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cut_32Scenes_32openingCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Cut_32Scenes_32openingCode'] = gdjs.Cut_32Scenes_32openingCode;
