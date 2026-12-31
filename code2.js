gdjs.ModCode = {};
gdjs.ModCode.localVariables = [];
gdjs.ModCode.idToCallbackMap = new Map();
gdjs.ModCode.GDBgObjects1= [];
gdjs.ModCode.GDBgObjects2= [];
gdjs.ModCode.GDBgObjects3= [];
gdjs.ModCode.GDtajukObjects1= [];
gdjs.ModCode.GDtajukObjects2= [];
gdjs.ModCode.GDtajukObjects3= [];
gdjs.ModCode.GDWIRAObjects1= [];
gdjs.ModCode.GDWIRAObjects2= [];
gdjs.ModCode.GDWIRAObjects3= [];
gdjs.ModCode.GDMisi_9595MerdekaObjects1= [];
gdjs.ModCode.GDMisi_9595MerdekaObjects2= [];
gdjs.ModCode.GDMisi_9595MerdekaObjects3= [];
gdjs.ModCode.GDtext_9595wiraObjects1= [];
gdjs.ModCode.GDtext_9595wiraObjects2= [];
gdjs.ModCode.GDtext_9595wiraObjects3= [];
gdjs.ModCode.GDtext_9595merdekaObjects1= [];
gdjs.ModCode.GDtext_9595merdekaObjects2= [];
gdjs.ModCode.GDtext_9595merdekaObjects3= [];
gdjs.ModCode.GDteks_9595rundinganObjects1= [];
gdjs.ModCode.GDteks_9595rundinganObjects2= [];
gdjs.ModCode.GDteks_9595rundinganObjects3= [];
gdjs.ModCode.GDtext_9595perangObjects1= [];
gdjs.ModCode.GDtext_9595perangObjects2= [];
gdjs.ModCode.GDtext_9595perangObjects3= [];
gdjs.ModCode.GDButang_9595homeObjects1= [];
gdjs.ModCode.GDButang_9595homeObjects2= [];
gdjs.ModCode.GDButang_9595homeObjects3= [];
gdjs.ModCode.GDE_9595buttonObjects1= [];
gdjs.ModCode.GDE_9595buttonObjects2= [];
gdjs.ModCode.GDE_9595buttonObjects3= [];
gdjs.ModCode.GDexitObjects1= [];
gdjs.ModCode.GDexitObjects2= [];
gdjs.ModCode.GDexitObjects3= [];
gdjs.ModCode.GDButton_9595HomeObjects1= [];
gdjs.ModCode.GDButton_9595HomeObjects2= [];
gdjs.ModCode.GDButton_9595HomeObjects3= [];
gdjs.ModCode.GDButton_9595NextObjects1= [];
gdjs.ModCode.GDButton_9595NextObjects2= [];
gdjs.ModCode.GDButton_9595NextObjects3= [];
gdjs.ModCode.GDButton_9595BackObjects1= [];
gdjs.ModCode.GDButton_9595BackObjects2= [];
gdjs.ModCode.GDButton_9595BackObjects3= [];
gdjs.ModCode.GDtetapanObjects1= [];
gdjs.ModCode.GDtetapanObjects2= [];
gdjs.ModCode.GDtetapanObjects3= [];
gdjs.ModCode.GDFadeBlackObjects1= [];
gdjs.ModCode.GDFadeBlackObjects2= [];
gdjs.ModCode.GDFadeBlackObjects3= [];
gdjs.ModCode.GDBackgroundTetapObjects1= [];
gdjs.ModCode.GDBackgroundTetapObjects2= [];
gdjs.ModCode.GDBackgroundTetapObjects3= [];
gdjs.ModCode.GDHomeObjects1= [];
gdjs.ModCode.GDHomeObjects2= [];
gdjs.ModCode.GDHomeObjects3= [];
gdjs.ModCode.GDnextObjects1= [];
gdjs.ModCode.GDnextObjects2= [];
gdjs.ModCode.GDnextObjects3= [];
gdjs.ModCode.GDbackObjects1= [];
gdjs.ModCode.GDbackObjects2= [];
gdjs.ModCode.GDbackObjects3= [];
gdjs.ModCode.GDbutton_9595bgObjects1= [];
gdjs.ModCode.GDbutton_9595bgObjects2= [];
gdjs.ModCode.GDbutton_9595bgObjects3= [];


gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDWIRAObjects1Objects = Hashtable.newFrom({"WIRA": gdjs.ModCode.GDWIRAObjects1});
gdjs.ModCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26325180);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 30 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cut scene Wira", false);
}
}

}


};gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDMisi_95959595MerdekaObjects1Objects = Hashtable.newFrom({"Misi_Merdeka": gdjs.ModCode.GDMisi_9595MerdekaObjects1});
gdjs.ModCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26328260);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.ModCode.GDMisi_9595MerdekaObjects1, gdjs.ModCode.GDMisi_9595MerdekaObjects2);

{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects2.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects2[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 4);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 30 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "VIDEO", false);
}
}

}


};gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDButang_95959595homeObjects1Objects = Hashtable.newFrom({"Butang_home": gdjs.ModCode.GDButang_9595homeObjects1});
gdjs.ModCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26330452);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.ModCode.GDButang_9595homeObjects1, gdjs.ModCode.GDButang_9595homeObjects2);

{for(var i = 0, len = gdjs.ModCode.GDButang_9595homeObjects2.length ;i < len;++i) {
    gdjs.ModCode.GDButang_9595homeObjects2[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 4);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "oxidvideos-soft-pop-sfx-433612.mp3", false, 30 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Interface Utama game", false);
}
}

}


};gdjs.ModCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Butang_home"), gdjs.ModCode.GDButang_9595homeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Misi_Merdeka"), gdjs.ModCode.GDMisi_9595MerdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("WIRA"), gdjs.ModCode.GDWIRAObjects1);
gdjs.copyArray(runtimeScene.getObjects("teks_rundingan"), gdjs.ModCode.GDteks_9595rundinganObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_merdeka"), gdjs.ModCode.GDtext_9595merdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_perang"), gdjs.ModCode.GDtext_9595perangObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_wira"), gdjs.ModCode.GDtext_9595wiraObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.ModCode.GDButang_9595homeObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDButang_9595homeObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.ModCode.GDWIRAObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDWIRAObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.ModCode.GDMisi_9595MerdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDMisi_9595MerdekaObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.ModCode.GDtext_9595wiraObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDtext_9595wiraObjects1[0].getPointY("")) - (( gdjs.ModCode.GDWIRAObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDWIRAObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber((( gdjs.ModCode.GDtext_9595merdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDtext_9595merdekaObjects1[0].getPointY("")) - (( gdjs.ModCode.GDMisi_9595MerdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDMisi_9595MerdekaObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber((( gdjs.ModCode.GDtext_9595perangObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDtext_9595perangObjects1[0].getPointY("")) - (( gdjs.ModCode.GDWIRAObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDWIRAObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber((( gdjs.ModCode.GDteks_9595rundinganObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDteks_9595rundinganObjects1[0].getPointY("")) - (( gdjs.ModCode.GDMisi_9595MerdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDMisi_9595MerdekaObjects1[0].getPointY("")));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Butang_home"), gdjs.ModCode.GDButang_9595homeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Misi_Merdeka"), gdjs.ModCode.GDMisi_9595MerdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("WIRA"), gdjs.ModCode.GDWIRAObjects1);
{for(var i = 0, len = gdjs.ModCode.GDButang_9595homeObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDButang_9595homeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.ModCode.GDWIRAObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDWIRAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.ModCode.GDButang_9595homeObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDButang_9595homeObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
}
}
{for(var i = 0, len = gdjs.ModCode.GDWIRAObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDWIRAObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
}
{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WIRA"), gdjs.ModCode.GDWIRAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDWIRAObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.ModCode.GDWIRAObjects1 */
{for(var i = 0, len = gdjs.ModCode.GDWIRAObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDWIRAObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
{for(var i = 0, len = gdjs.ModCode.GDWIRAObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDWIRAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
{for(var i = 0, len = gdjs.ModCode.GDWIRAObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDWIRAObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) - 4);
}
}

{ //Subevents
gdjs.ModCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Misi_Merdeka"), gdjs.ModCode.GDMisi_9595MerdekaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDMisi_95959595MerdekaObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.ModCode.GDMisi_9595MerdekaObjects1 */
{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
{for(var i = 0, len = gdjs.ModCode.GDMisi_9595MerdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDMisi_9595MerdekaObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) - 4);
}
}

{ //Subevents
gdjs.ModCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Butang_home"), gdjs.ModCode.GDButang_9595homeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ModCode.mapOfGDgdjs_9546ModCode_9546GDButang_95959595homeObjects1Objects, runtimeScene, false, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.ModCode.GDButang_9595homeObjects1 */
{for(var i = 0, len = gdjs.ModCode.GDButang_9595homeObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDButang_9595homeObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
{for(var i = 0, len = gdjs.ModCode.GDButang_9595homeObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDButang_9595homeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}

{ //Subevents
gdjs.ModCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Misi_Merdeka"), gdjs.ModCode.GDMisi_9595MerdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("WIRA"), gdjs.ModCode.GDWIRAObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_merdeka"), gdjs.ModCode.GDtext_9595merdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_wira"), gdjs.ModCode.GDtext_9595wiraObjects1);
{for(var i = 0, len = gdjs.ModCode.GDtext_9595wiraObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDtext_9595wiraObjects1[i].setY((( gdjs.ModCode.GDWIRAObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDWIRAObjects1[0].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)));
}
}
{for(var i = 0, len = gdjs.ModCode.GDtext_9595merdekaObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDtext_9595merdekaObjects1[i].setY((( gdjs.ModCode.GDMisi_9595MerdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDMisi_9595MerdekaObjects1[0].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Misi_Merdeka"), gdjs.ModCode.GDMisi_9595MerdekaObjects1);
gdjs.copyArray(runtimeScene.getObjects("WIRA"), gdjs.ModCode.GDWIRAObjects1);
gdjs.copyArray(runtimeScene.getObjects("teks_rundingan"), gdjs.ModCode.GDteks_9595rundinganObjects1);
gdjs.copyArray(runtimeScene.getObjects("text_perang"), gdjs.ModCode.GDtext_9595perangObjects1);
{for(var i = 0, len = gdjs.ModCode.GDtext_9595perangObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDtext_9595perangObjects1[i].setY((( gdjs.ModCode.GDWIRAObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDWIRAObjects1[0].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)));
}
}
{for(var i = 0, len = gdjs.ModCode.GDteks_9595rundinganObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDteks_9595rundinganObjects1[i].setY((( gdjs.ModCode.GDMisi_9595MerdekaObjects1.length === 0 ) ? 0 :gdjs.ModCode.GDMisi_9595MerdekaObjects1[0].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("tajuk"), gdjs.ModCode.GDtajukObjects1);
{for(var i = 0, len = gdjs.ModCode.GDtajukObjects1.length ;i < len;++i) {
    gdjs.ModCode.GDtajukObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Glow", "outerStrength", 3 + 2 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2));
}
}
}

}


};

gdjs.ModCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ModCode.GDBgObjects1.length = 0;
gdjs.ModCode.GDBgObjects2.length = 0;
gdjs.ModCode.GDBgObjects3.length = 0;
gdjs.ModCode.GDtajukObjects1.length = 0;
gdjs.ModCode.GDtajukObjects2.length = 0;
gdjs.ModCode.GDtajukObjects3.length = 0;
gdjs.ModCode.GDWIRAObjects1.length = 0;
gdjs.ModCode.GDWIRAObjects2.length = 0;
gdjs.ModCode.GDWIRAObjects3.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects1.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects2.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects3.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects1.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects2.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects3.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects1.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects2.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects3.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects1.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects2.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects3.length = 0;
gdjs.ModCode.GDtext_9595perangObjects1.length = 0;
gdjs.ModCode.GDtext_9595perangObjects2.length = 0;
gdjs.ModCode.GDtext_9595perangObjects3.length = 0;
gdjs.ModCode.GDButang_9595homeObjects1.length = 0;
gdjs.ModCode.GDButang_9595homeObjects2.length = 0;
gdjs.ModCode.GDButang_9595homeObjects3.length = 0;
gdjs.ModCode.GDE_9595buttonObjects1.length = 0;
gdjs.ModCode.GDE_9595buttonObjects2.length = 0;
gdjs.ModCode.GDE_9595buttonObjects3.length = 0;
gdjs.ModCode.GDexitObjects1.length = 0;
gdjs.ModCode.GDexitObjects2.length = 0;
gdjs.ModCode.GDexitObjects3.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects1.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects2.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects3.length = 0;
gdjs.ModCode.GDButton_9595NextObjects1.length = 0;
gdjs.ModCode.GDButton_9595NextObjects2.length = 0;
gdjs.ModCode.GDButton_9595NextObjects3.length = 0;
gdjs.ModCode.GDButton_9595BackObjects1.length = 0;
gdjs.ModCode.GDButton_9595BackObjects2.length = 0;
gdjs.ModCode.GDButton_9595BackObjects3.length = 0;
gdjs.ModCode.GDtetapanObjects1.length = 0;
gdjs.ModCode.GDtetapanObjects2.length = 0;
gdjs.ModCode.GDtetapanObjects3.length = 0;
gdjs.ModCode.GDFadeBlackObjects1.length = 0;
gdjs.ModCode.GDFadeBlackObjects2.length = 0;
gdjs.ModCode.GDFadeBlackObjects3.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects1.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects2.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects3.length = 0;
gdjs.ModCode.GDHomeObjects1.length = 0;
gdjs.ModCode.GDHomeObjects2.length = 0;
gdjs.ModCode.GDHomeObjects3.length = 0;
gdjs.ModCode.GDnextObjects1.length = 0;
gdjs.ModCode.GDnextObjects2.length = 0;
gdjs.ModCode.GDnextObjects3.length = 0;
gdjs.ModCode.GDbackObjects1.length = 0;
gdjs.ModCode.GDbackObjects2.length = 0;
gdjs.ModCode.GDbackObjects3.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects1.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects2.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects3.length = 0;

gdjs.ModCode.eventsList3(runtimeScene);
gdjs.ModCode.GDBgObjects1.length = 0;
gdjs.ModCode.GDBgObjects2.length = 0;
gdjs.ModCode.GDBgObjects3.length = 0;
gdjs.ModCode.GDtajukObjects1.length = 0;
gdjs.ModCode.GDtajukObjects2.length = 0;
gdjs.ModCode.GDtajukObjects3.length = 0;
gdjs.ModCode.GDWIRAObjects1.length = 0;
gdjs.ModCode.GDWIRAObjects2.length = 0;
gdjs.ModCode.GDWIRAObjects3.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects1.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects2.length = 0;
gdjs.ModCode.GDMisi_9595MerdekaObjects3.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects1.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects2.length = 0;
gdjs.ModCode.GDtext_9595wiraObjects3.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects1.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects2.length = 0;
gdjs.ModCode.GDtext_9595merdekaObjects3.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects1.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects2.length = 0;
gdjs.ModCode.GDteks_9595rundinganObjects3.length = 0;
gdjs.ModCode.GDtext_9595perangObjects1.length = 0;
gdjs.ModCode.GDtext_9595perangObjects2.length = 0;
gdjs.ModCode.GDtext_9595perangObjects3.length = 0;
gdjs.ModCode.GDButang_9595homeObjects1.length = 0;
gdjs.ModCode.GDButang_9595homeObjects2.length = 0;
gdjs.ModCode.GDButang_9595homeObjects3.length = 0;
gdjs.ModCode.GDE_9595buttonObjects1.length = 0;
gdjs.ModCode.GDE_9595buttonObjects2.length = 0;
gdjs.ModCode.GDE_9595buttonObjects3.length = 0;
gdjs.ModCode.GDexitObjects1.length = 0;
gdjs.ModCode.GDexitObjects2.length = 0;
gdjs.ModCode.GDexitObjects3.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects1.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects2.length = 0;
gdjs.ModCode.GDButton_9595HomeObjects3.length = 0;
gdjs.ModCode.GDButton_9595NextObjects1.length = 0;
gdjs.ModCode.GDButton_9595NextObjects2.length = 0;
gdjs.ModCode.GDButton_9595NextObjects3.length = 0;
gdjs.ModCode.GDButton_9595BackObjects1.length = 0;
gdjs.ModCode.GDButton_9595BackObjects2.length = 0;
gdjs.ModCode.GDButton_9595BackObjects3.length = 0;
gdjs.ModCode.GDtetapanObjects1.length = 0;
gdjs.ModCode.GDtetapanObjects2.length = 0;
gdjs.ModCode.GDtetapanObjects3.length = 0;
gdjs.ModCode.GDFadeBlackObjects1.length = 0;
gdjs.ModCode.GDFadeBlackObjects2.length = 0;
gdjs.ModCode.GDFadeBlackObjects3.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects1.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects2.length = 0;
gdjs.ModCode.GDBackgroundTetapObjects3.length = 0;
gdjs.ModCode.GDHomeObjects1.length = 0;
gdjs.ModCode.GDHomeObjects2.length = 0;
gdjs.ModCode.GDHomeObjects3.length = 0;
gdjs.ModCode.GDnextObjects1.length = 0;
gdjs.ModCode.GDnextObjects2.length = 0;
gdjs.ModCode.GDnextObjects3.length = 0;
gdjs.ModCode.GDbackObjects1.length = 0;
gdjs.ModCode.GDbackObjects2.length = 0;
gdjs.ModCode.GDbackObjects3.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects1.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects2.length = 0;
gdjs.ModCode.GDbutton_9595bgObjects3.length = 0;


return;

}

gdjs['ModCode'] = gdjs.ModCode;
