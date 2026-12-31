gdjs.Keluar_32gameCode = {};
gdjs.Keluar_32gameCode.localVariables = [];
gdjs.Keluar_32gameCode.idToCallbackMap = new Map();
gdjs.Keluar_32gameCode.GDBGObjects1= [];
gdjs.Keluar_32gameCode.GDBGObjects2= [];
gdjs.Keluar_32gameCode.GDPLATFORMObjects1= [];
gdjs.Keluar_32gameCode.GDPLATFORMObjects2= [];
gdjs.Keluar_32gameCode.GDMIKOObjects1= [];
gdjs.Keluar_32gameCode.GDMIKOObjects2= [];
gdjs.Keluar_32gameCode.GDawanObjects1= [];
gdjs.Keluar_32gameCode.GDawanObjects2= [];
gdjs.Keluar_32gameCode.GDawan2Objects1= [];
gdjs.Keluar_32gameCode.GDawan2Objects2= [];
gdjs.Keluar_32gameCode.GDawan3Objects1= [];
gdjs.Keluar_32gameCode.GDawan3Objects2= [];
gdjs.Keluar_32gameCode.GDDaunkelapaObjects1= [];
gdjs.Keluar_32gameCode.GDDaunkelapaObjects2= [];
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1= [];
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects2= [];
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects1= [];
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects2= [];
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects1= [];
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects2= [];
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1= [];
gdjs.Keluar_32gameCode.GDButton_9595YAObjects2= [];
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1= [];
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects2= [];
gdjs.Keluar_32gameCode.GDTextObjects1= [];
gdjs.Keluar_32gameCode.GDTextObjects2= [];
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects1= [];
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects2= [];
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects1= [];
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects2= [];
gdjs.Keluar_32gameCode.GDText_9595YaObjects1= [];
gdjs.Keluar_32gameCode.GDText_9595YaObjects2= [];
gdjs.Keluar_32gameCode.GDText_9595TidakObjects1= [];
gdjs.Keluar_32gameCode.GDText_9595TidakObjects2= [];
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1= [];
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects2= [];
gdjs.Keluar_32gameCode.GDE_9595buttonObjects1= [];
gdjs.Keluar_32gameCode.GDE_9595buttonObjects2= [];
gdjs.Keluar_32gameCode.GDexitObjects1= [];
gdjs.Keluar_32gameCode.GDexitObjects2= [];
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects1= [];
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects2= [];
gdjs.Keluar_32gameCode.GDButton_9595NextObjects1= [];
gdjs.Keluar_32gameCode.GDButton_9595NextObjects2= [];
gdjs.Keluar_32gameCode.GDButton_9595BackObjects1= [];
gdjs.Keluar_32gameCode.GDButton_9595BackObjects2= [];
gdjs.Keluar_32gameCode.GDtetapanObjects1= [];
gdjs.Keluar_32gameCode.GDtetapanObjects2= [];
gdjs.Keluar_32gameCode.GDFadeBlackObjects1= [];
gdjs.Keluar_32gameCode.GDFadeBlackObjects2= [];
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects1= [];
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects2= [];
gdjs.Keluar_32gameCode.GDHomeObjects1= [];
gdjs.Keluar_32gameCode.GDHomeObjects2= [];
gdjs.Keluar_32gameCode.GDnextObjects1= [];
gdjs.Keluar_32gameCode.GDnextObjects2= [];
gdjs.Keluar_32gameCode.GDbackObjects1= [];
gdjs.Keluar_32gameCode.GDbackObjects2= [];
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects1= [];
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects2= [];


gdjs.Keluar_32gameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.Keluar_32gameCode.GDMIKOObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.Keluar_32gameCode.GDawanObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.Keluar_32gameCode.GDawan2Objects1);
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.Keluar_32gameCode.GDawan3Objects1);
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "../FYP1/Fun Adventure.mp3", 2, true, 35, 1);
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDMIKOObjects1[i].getBehavior("Animation").setAnimationName("hadap_depan");
}
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDMIKOObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.Keluar_32gameCode.GDMIKOObjects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDMIKOObjects1[0].getBehavior("Scale").getScaleY()));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.Keluar_32gameCode.GDawanObjects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDawanObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.Keluar_32gameCode.GDawan2Objects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDawan2Objects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.Keluar_32gameCode.GDawan3Objects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDawan3Objects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber((( gdjs.Keluar_32gameCode.GDMIKOObjects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDMIKOObjects1[0].getPointY("")) + (( gdjs.Keluar_32gameCode.GDMIKOObjects1.length === 0 ) ? 0 :gdjs.Keluar_32gameCode.GDMIKOObjects1[0].getHeight()));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.Keluar_32gameCode.GDMIKOObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDMIKOObjects1[i].setAnimationFrame(Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.5) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.65) + Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.1) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.25));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.Keluar_32gameCode.GDawanObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDawanObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDawanObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.8) * 4);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.Keluar_32gameCode.GDawan2Objects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDawan2Objects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDawan2Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.7 + 1.5) * 3);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.Keluar_32gameCode.GDawan3Objects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDawan3Objects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDawan3Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.9 + 2.2) * 5);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa"), gdjs.Keluar_32gameCode.GDDaunkelapaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa2"), gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDDaunkelapaObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDDaunkelapaObjects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.2) * 1.5);
}
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.0 + 1.5) * 1.2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Button_YA"), gdjs.Keluar_32gameCode.GDButton_9595YAObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Button_YA"), gdjs.Keluar_32gameCode.GDButton_9595YAObjects1);
gdjs.copyArray(runtimeScene.getObjects("Button_tidak"), gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaYa", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaTidak", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_YA"), gdjs.Keluar_32gameCode.GDButton_9595YAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Keluar_32gameCode.GDButton_9595YAObjects1 */
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaYa", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_YA"), gdjs.Keluar_32gameCode.GDButton_9595YAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29158340);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_tidak"), gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1 */
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaTidak", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_tidak"), gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29159868);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.Keluar_32gameCode.GDMIKOObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDMIKOObjects1[i].getBehavior("Scale").setScaleY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) * (1 + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2) * 0.015));
}
}
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDMIKOObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(7)) - (gdjs.Keluar_32gameCode.GDMIKOObjects1[i].getHeight()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_YA"), gdjs.Keluar_32gameCode.GDButton_9595YAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595YAObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29161700);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Bunyi Klik ya dan tidak.mp3", false, 40, 1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeMula");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeMula") > 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FADE_HITAM"), gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1);
{for(var i = 0, len = gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1.length ;i < len;++i) {
    gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1[i].getBehavior("Opacity").setOpacity(Math.min(255, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "FadeMula") * 510));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeMula") >= 0.5;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Button_tidak"), gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length;i<l;++i) {
    if ( gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[k] = gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1[i];
        ++k;
    }
}
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29164844);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Bunyi Klik ya dan tidak.mp3", false, 40, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu misi merdeka", false);
}
}

}


};

gdjs.Keluar_32gameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Keluar_32gameCode.GDBGObjects1.length = 0;
gdjs.Keluar_32gameCode.GDBGObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPLATFORMObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPLATFORMObjects2.length = 0;
gdjs.Keluar_32gameCode.GDMIKOObjects1.length = 0;
gdjs.Keluar_32gameCode.GDMIKOObjects2.length = 0;
gdjs.Keluar_32gameCode.GDawanObjects1.length = 0;
gdjs.Keluar_32gameCode.GDawanObjects2.length = 0;
gdjs.Keluar_32gameCode.GDawan2Objects1.length = 0;
gdjs.Keluar_32gameCode.GDawan2Objects2.length = 0;
gdjs.Keluar_32gameCode.GDawan3Objects1.length = 0;
gdjs.Keluar_32gameCode.GDawan3Objects2.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapaObjects1.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapaObjects2.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects2.length = 0;
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects1.length = 0;
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595YAObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects2.length = 0;
gdjs.Keluar_32gameCode.GDTextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDTextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595YaObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595YaObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595TidakObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595TidakObjects2.length = 0;
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1.length = 0;
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects2.length = 0;
gdjs.Keluar_32gameCode.GDE_9595buttonObjects1.length = 0;
gdjs.Keluar_32gameCode.GDE_9595buttonObjects2.length = 0;
gdjs.Keluar_32gameCode.GDexitObjects1.length = 0;
gdjs.Keluar_32gameCode.GDexitObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595NextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595NextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595BackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595BackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDtetapanObjects1.length = 0;
gdjs.Keluar_32gameCode.GDtetapanObjects2.length = 0;
gdjs.Keluar_32gameCode.GDFadeBlackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDFadeBlackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Keluar_32gameCode.GDHomeObjects1.length = 0;
gdjs.Keluar_32gameCode.GDHomeObjects2.length = 0;
gdjs.Keluar_32gameCode.GDnextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDnextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDbackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDbackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Keluar_32gameCode.eventsList0(runtimeScene);
gdjs.Keluar_32gameCode.GDBGObjects1.length = 0;
gdjs.Keluar_32gameCode.GDBGObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPLATFORMObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPLATFORMObjects2.length = 0;
gdjs.Keluar_32gameCode.GDMIKOObjects1.length = 0;
gdjs.Keluar_32gameCode.GDMIKOObjects2.length = 0;
gdjs.Keluar_32gameCode.GDawanObjects1.length = 0;
gdjs.Keluar_32gameCode.GDawanObjects2.length = 0;
gdjs.Keluar_32gameCode.GDawan2Objects1.length = 0;
gdjs.Keluar_32gameCode.GDawan2Objects2.length = 0;
gdjs.Keluar_32gameCode.GDawan3Objects1.length = 0;
gdjs.Keluar_32gameCode.GDawan3Objects2.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapaObjects1.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapaObjects2.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects1.length = 0;
gdjs.Keluar_32gameCode.GDDaunkelapa2Objects2.length = 0;
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects1.length = 0;
gdjs.Keluar_32gameCode.GDDARK_9595BGObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPop_9595Up_9595keluar_9595gameObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595YAObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595YAObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595tidakObjects2.length = 0;
gdjs.Keluar_32gameCode.GDTextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDTextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects1.length = 0;
gdjs.Keluar_32gameCode.GDPapan_9595LogObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595Log_9595KeluarObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595YaObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595YaObjects2.length = 0;
gdjs.Keluar_32gameCode.GDText_9595TidakObjects1.length = 0;
gdjs.Keluar_32gameCode.GDText_9595TidakObjects2.length = 0;
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects1.length = 0;
gdjs.Keluar_32gameCode.GDFADE_9595HITAMObjects2.length = 0;
gdjs.Keluar_32gameCode.GDE_9595buttonObjects1.length = 0;
gdjs.Keluar_32gameCode.GDE_9595buttonObjects2.length = 0;
gdjs.Keluar_32gameCode.GDexitObjects1.length = 0;
gdjs.Keluar_32gameCode.GDexitObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595NextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595NextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595BackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDButton_9595BackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDtetapanObjects1.length = 0;
gdjs.Keluar_32gameCode.GDtetapanObjects2.length = 0;
gdjs.Keluar_32gameCode.GDFadeBlackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDFadeBlackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Keluar_32gameCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Keluar_32gameCode.GDHomeObjects1.length = 0;
gdjs.Keluar_32gameCode.GDHomeObjects2.length = 0;
gdjs.Keluar_32gameCode.GDnextObjects1.length = 0;
gdjs.Keluar_32gameCode.GDnextObjects2.length = 0;
gdjs.Keluar_32gameCode.GDbackObjects1.length = 0;
gdjs.Keluar_32gameCode.GDbackObjects2.length = 0;
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Keluar_32gameCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Keluar_32gameCode'] = gdjs.Keluar_32gameCode;
