gdjs.Exit_32ScreenCode = {};
gdjs.Exit_32ScreenCode.localVariables = [];
gdjs.Exit_32ScreenCode.idToCallbackMap = new Map();
gdjs.Exit_32ScreenCode.GDBGObjects1= [];
gdjs.Exit_32ScreenCode.GDBGObjects2= [];
gdjs.Exit_32ScreenCode.GDBGObjects3= [];
gdjs.Exit_32ScreenCode.GDTajukObjects1= [];
gdjs.Exit_32ScreenCode.GDTajukObjects2= [];
gdjs.Exit_32ScreenCode.GDTajukObjects3= [];
gdjs.Exit_32ScreenCode.GDSubTajukObjects1= [];
gdjs.Exit_32ScreenCode.GDSubTajukObjects2= [];
gdjs.Exit_32ScreenCode.GDSubTajukObjects3= [];
gdjs.Exit_32ScreenCode.GDIsiObjects1= [];
gdjs.Exit_32ScreenCode.GDIsiObjects2= [];
gdjs.Exit_32ScreenCode.GDIsiObjects3= [];
gdjs.Exit_32ScreenCode.GDIsi2Objects1= [];
gdjs.Exit_32ScreenCode.GDIsi2Objects2= [];
gdjs.Exit_32ScreenCode.GDIsi2Objects3= [];
gdjs.Exit_32ScreenCode.GDIsi3Objects1= [];
gdjs.Exit_32ScreenCode.GDIsi3Objects2= [];
gdjs.Exit_32ScreenCode.GDIsi3Objects3= [];
gdjs.Exit_32ScreenCode.GDIsi4Objects1= [];
gdjs.Exit_32ScreenCode.GDIsi4Objects2= [];
gdjs.Exit_32ScreenCode.GDIsi4Objects3= [];
gdjs.Exit_32ScreenCode.GDIsi5Objects1= [];
gdjs.Exit_32ScreenCode.GDIsi5Objects2= [];
gdjs.Exit_32ScreenCode.GDIsi5Objects3= [];
gdjs.Exit_32ScreenCode.GDtickObjects1= [];
gdjs.Exit_32ScreenCode.GDtickObjects2= [];
gdjs.Exit_32ScreenCode.GDtickObjects3= [];
gdjs.Exit_32ScreenCode.GDdividerObjects1= [];
gdjs.Exit_32ScreenCode.GDdividerObjects2= [];
gdjs.Exit_32ScreenCode.GDdividerObjects3= [];
gdjs.Exit_32ScreenCode.GDMerpatiObjects1= [];
gdjs.Exit_32ScreenCode.GDMerpatiObjects2= [];
gdjs.Exit_32ScreenCode.GDMerpatiObjects3= [];
gdjs.Exit_32ScreenCode.GDdiamondObjects1= [];
gdjs.Exit_32ScreenCode.GDdiamondObjects2= [];
gdjs.Exit_32ScreenCode.GDdiamondObjects3= [];
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects1= [];
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects2= [];
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects3= [];
gdjs.Exit_32ScreenCode.GDexitObjects1= [];
gdjs.Exit_32ScreenCode.GDexitObjects2= [];
gdjs.Exit_32ScreenCode.GDexitObjects3= [];
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1= [];
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects2= [];
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects3= [];
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects1= [];
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects2= [];
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects3= [];
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects1= [];
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects2= [];
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects3= [];
gdjs.Exit_32ScreenCode.GDtetapanObjects1= [];
gdjs.Exit_32ScreenCode.GDtetapanObjects2= [];
gdjs.Exit_32ScreenCode.GDtetapanObjects3= [];
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1= [];
gdjs.Exit_32ScreenCode.GDFadeBlackObjects2= [];
gdjs.Exit_32ScreenCode.GDFadeBlackObjects3= [];
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects1= [];
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects2= [];
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects3= [];
gdjs.Exit_32ScreenCode.GDHomeObjects1= [];
gdjs.Exit_32ScreenCode.GDHomeObjects2= [];
gdjs.Exit_32ScreenCode.GDHomeObjects3= [];
gdjs.Exit_32ScreenCode.GDnextObjects1= [];
gdjs.Exit_32ScreenCode.GDnextObjects2= [];
gdjs.Exit_32ScreenCode.GDnextObjects3= [];
gdjs.Exit_32ScreenCode.GDbackObjects1= [];
gdjs.Exit_32ScreenCode.GDbackObjects2= [];
gdjs.Exit_32ScreenCode.GDbackObjects3= [];
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects1= [];
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects2= [];
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects3= [];


gdjs.Exit_32ScreenCode.mapOfGDgdjs_9546Exit_959532ScreenCode_9546GDButton_95959595HomeObjects1Objects = Hashtable.newFrom({"Button_Home": gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1});
gdjs.Exit_32ScreenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28163220);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28165188);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


};gdjs.Exit_32ScreenCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Exit_32ScreenCode.GDFadeBlackObjects1);
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "FadeIn", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, false);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 11);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "03_BGM_Penamat.mp3", 10, true, 30 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)), 1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Button_Home"), gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1);
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Home"), gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Exit_32ScreenCode.mapOfGDgdjs_9546Exit_959532ScreenCode_9546GDButton_95959595HomeObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1 */
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.5);
}
}

{ //Subevents
gdjs.Exit_32ScreenCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_Home"), gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1);
gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Exit_32ScreenCode.GDFadeBlackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length;i<l;++i) {
    if ( gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[k] = gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1[i];
        ++k;
    }
}
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length;i<l;++i) {
    if ( gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Tween").hasFinished("FadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[k] = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i];
        ++k;
    }
}
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length;i<l;++i) {
    if ( !(gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Tween").hasFinished("FadeOut")) ) {
        isConditionTrue_0 = true;
        gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[k] = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i];
        ++k;
    }
}
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Exit_32ScreenCode.GDFadeBlackObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "FadeOut", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FadeBlack"), gdjs.Exit_32ScreenCode.GDFadeBlackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length;i<l;++i) {
    if ( gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i].getBehavior("Tween").hasFinished("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[k] = gdjs.Exit_32ScreenCode.GDFadeBlackObjects1[i];
        ++k;
    }
}
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setBoolean(false);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Interface Utama game", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Merpati"), gdjs.Exit_32ScreenCode.GDMerpatiObjects1);
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i].setX(gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i].getX() + (90 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Merpati"), gdjs.Exit_32ScreenCode.GDMerpatiObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length;i<l;++i) {
    if ( gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i].getX() > 1280 ) {
        isConditionTrue_0 = true;
        gdjs.Exit_32ScreenCode.GDMerpatiObjects1[k] = gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i];
        ++k;
    }
}
gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Exit_32ScreenCode.GDMerpatiObjects1 */
{for(var i = 0, len = gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length ;i < len;++i) {
    gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i].setX(-((gdjs.Exit_32ScreenCode.GDMerpatiObjects1[i].getWidth())));
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Exit_32ScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Exit_32ScreenCode.GDBGObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDBGObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDBGObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects3.length = 0;

gdjs.Exit_32ScreenCode.eventsList1(runtimeScene);
gdjs.Exit_32ScreenCode.GDBGObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDBGObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDBGObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDTajukObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDSubTajukObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsiObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi2Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi3Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi4Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects1.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects2.length = 0;
gdjs.Exit_32ScreenCode.GDIsi5Objects3.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDtickObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDdividerObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDMerpatiObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDdiamondObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDE_9595buttonObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDexitObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595HomeObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595NextObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDButton_9595BackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDtetapanObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDFadeBlackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDBackgroundTetapObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDHomeObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDnextObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDbackObjects3.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects2.length = 0;
gdjs.Exit_32ScreenCode.GDbutton_9595bgObjects3.length = 0;


return;

}

gdjs['Exit_32ScreenCode'] = gdjs.Exit_32ScreenCode;
