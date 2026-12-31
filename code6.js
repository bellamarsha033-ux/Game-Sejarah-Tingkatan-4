gdjs.Cara_32bermainCode = {};
gdjs.Cara_32bermainCode.localVariables = [];
gdjs.Cara_32bermainCode.idToCallbackMap = new Map();
gdjs.Cara_32bermainCode.GDtableObjects1= [];
gdjs.Cara_32bermainCode.GDtableObjects2= [];
gdjs.Cara_32bermainCode.GDtableObjects3= [];
gdjs.Cara_32bermainCode.GDBG2Objects1= [];
gdjs.Cara_32bermainCode.GDBG2Objects2= [];
gdjs.Cara_32bermainCode.GDBG2Objects3= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects1= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects2= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects3= [];
gdjs.Cara_32bermainCode.GDE_9595buttonObjects1= [];
gdjs.Cara_32bermainCode.GDE_9595buttonObjects2= [];
gdjs.Cara_32bermainCode.GDE_9595buttonObjects3= [];
gdjs.Cara_32bermainCode.GDexitObjects1= [];
gdjs.Cara_32bermainCode.GDexitObjects2= [];
gdjs.Cara_32bermainCode.GDexitObjects3= [];
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects1= [];
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects2= [];
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects3= [];
gdjs.Cara_32bermainCode.GDButton_9595NextObjects1= [];
gdjs.Cara_32bermainCode.GDButton_9595NextObjects2= [];
gdjs.Cara_32bermainCode.GDButton_9595NextObjects3= [];
gdjs.Cara_32bermainCode.GDButton_9595BackObjects1= [];
gdjs.Cara_32bermainCode.GDButton_9595BackObjects2= [];
gdjs.Cara_32bermainCode.GDButton_9595BackObjects3= [];
gdjs.Cara_32bermainCode.GDtetapanObjects1= [];
gdjs.Cara_32bermainCode.GDtetapanObjects2= [];
gdjs.Cara_32bermainCode.GDtetapanObjects3= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects1= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects2= [];
gdjs.Cara_32bermainCode.GDFadeBlackObjects3= [];
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects1= [];
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects2= [];
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects3= [];
gdjs.Cara_32bermainCode.GDHomeObjects1= [];
gdjs.Cara_32bermainCode.GDHomeObjects2= [];
gdjs.Cara_32bermainCode.GDHomeObjects3= [];
gdjs.Cara_32bermainCode.GDnextObjects1= [];
gdjs.Cara_32bermainCode.GDnextObjects2= [];
gdjs.Cara_32bermainCode.GDnextObjects3= [];
gdjs.Cara_32bermainCode.GDbackObjects1= [];
gdjs.Cara_32bermainCode.GDbackObjects2= [];
gdjs.Cara_32bermainCode.GDbackObjects3= [];
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects1= [];
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects2= [];
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects3= [];


gdjs.Cara_32bermainCode.mapOfGDgdjs_9546Cara_959532bermainCode_9546GDexitObjects1Objects = Hashtable.newFrom({"exit": gdjs.Cara_32bermainCode.GDexitObjects1});
gdjs.Cara_32bermainCode.mapOfGDgdjs_9546Cara_959532bermainCode_9546GDexitObjects1Objects = Hashtable.newFrom({"exit": gdjs.Cara_32bermainCode.GDexitObjects1});
gdjs.Cara_32bermainCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26551692);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26552028);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Cara_32bermainCode.GDFadeBlackObjects1);
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDFadeBlackObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "FadeOut", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.0, false);
}
}
}

}


};gdjs.Cara_32bermainCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Cara_32bermainCode.GDFadeBlackObjects1);
{gdjs.evtTools.sound.preloadSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3");
}
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDFadeBlackObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "bg_soundWira.mp3", 10, true, 25 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)), 1);
}
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDFadeBlackObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "FadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.5, false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("exit"), gdjs.Cara_32bermainCode.GDexitObjects1);
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDexitObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDexitObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("exit"), gdjs.Cara_32bermainCode.GDexitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Cara_32bermainCode.mapOfGDgdjs_9546Cara_959532bermainCode_9546GDexitObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Cara_32bermainCode.GDexitObjects1 */
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDexitObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDexitObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("exit"), gdjs.Cara_32bermainCode.GDexitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Cara_32bermainCode.mapOfGDgdjs_9546Cara_959532bermainCode_9546GDexitObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Cara_32bermainCode.GDexitObjects1 */
{for(var i = 0, len = gdjs.Cara_32bermainCode.GDexitObjects1.length ;i < len;++i) {
    gdjs.Cara_32bermainCode.GDexitObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}

{ //Subevents
gdjs.Cara_32bermainCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Cara_32bermainCode.GDFadeBlackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length;i<l;++i) {
    if ( gdjs.Cara_32bermainCode.GDFadeBlackObjects1[i].getBehavior("Tween").hasFinished("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.Cara_32bermainCode.GDFadeBlackObjects1[k] = gdjs.Cara_32bermainCode.GDFadeBlackObjects1[i];
        ++k;
    }
}
gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Wira Diari (Level 1 )", false);
}
}

}


};

gdjs.Cara_32bermainCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cara_32bermainCode.GDtableObjects1.length = 0;
gdjs.Cara_32bermainCode.GDtableObjects2.length = 0;
gdjs.Cara_32bermainCode.GDtableObjects3.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects1.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects2.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects3.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects3.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects1.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects2.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects1.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects2.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects3.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects3.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects1.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects2.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects3.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects1.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects2.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects3.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects2.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects3.length = 0;

gdjs.Cara_32bermainCode.eventsList1(runtimeScene);
gdjs.Cara_32bermainCode.GDtableObjects1.length = 0;
gdjs.Cara_32bermainCode.GDtableObjects2.length = 0;
gdjs.Cara_32bermainCode.GDtableObjects3.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects1.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects2.length = 0;
gdjs.Cara_32bermainCode.GDBG2Objects3.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects1.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects2.length = 0;
gdjs.Cara_32bermainCode.GDE_9595buttonObjects3.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects1.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects2.length = 0;
gdjs.Cara_32bermainCode.GDexitObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595HomeObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595NextObjects3.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDButton_9595BackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects1.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects2.length = 0;
gdjs.Cara_32bermainCode.GDtetapanObjects3.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDFadeBlackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Cara_32bermainCode.GDBackgroundTetapObjects3.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects1.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects2.length = 0;
gdjs.Cara_32bermainCode.GDHomeObjects3.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects1.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects2.length = 0;
gdjs.Cara_32bermainCode.GDnextObjects3.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects1.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects2.length = 0;
gdjs.Cara_32bermainCode.GDbackObjects3.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects2.length = 0;
gdjs.Cara_32bermainCode.GDbutton_9595bgObjects3.length = 0;


return;

}

gdjs['Cara_32bermainCode'] = gdjs.Cara_32bermainCode;
