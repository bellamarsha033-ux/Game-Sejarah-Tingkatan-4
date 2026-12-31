gdjs.NaikbenderaCode = {};
gdjs.NaikbenderaCode.localVariables = [];
gdjs.NaikbenderaCode.idToCallbackMap = new Map();
gdjs.NaikbenderaCode.GDBGObjects1= [];
gdjs.NaikbenderaCode.GDBGObjects2= [];
gdjs.NaikbenderaCode.GDPLATFORMObjects1= [];
gdjs.NaikbenderaCode.GDPLATFORMObjects2= [];
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1= [];
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects2= [];
gdjs.NaikbenderaCode.GDMIKOObjects1= [];
gdjs.NaikbenderaCode.GDMIKOObjects2= [];
gdjs.NaikbenderaCode.GDawanObjects1= [];
gdjs.NaikbenderaCode.GDawanObjects2= [];
gdjs.NaikbenderaCode.GDawan2Objects1= [];
gdjs.NaikbenderaCode.GDawan2Objects2= [];
gdjs.NaikbenderaCode.GDawan3Objects1= [];
gdjs.NaikbenderaCode.GDawan3Objects2= [];
gdjs.NaikbenderaCode.GDDaunkelapaObjects1= [];
gdjs.NaikbenderaCode.GDDaunkelapaObjects2= [];
gdjs.NaikbenderaCode.GDDaunkelapa2Objects1= [];
gdjs.NaikbenderaCode.GDDaunkelapa2Objects2= [];
gdjs.NaikbenderaCode.GDTiangBenderaObjects1= [];
gdjs.NaikbenderaCode.GDTiangBenderaObjects2= [];
gdjs.NaikbenderaCode.GDbenderaObjects1= [];
gdjs.NaikbenderaCode.GDbenderaObjects2= [];
gdjs.NaikbenderaCode.GDE_9595buttonObjects1= [];
gdjs.NaikbenderaCode.GDE_9595buttonObjects2= [];
gdjs.NaikbenderaCode.GDexitObjects1= [];
gdjs.NaikbenderaCode.GDexitObjects2= [];
gdjs.NaikbenderaCode.GDButton_9595HomeObjects1= [];
gdjs.NaikbenderaCode.GDButton_9595HomeObjects2= [];
gdjs.NaikbenderaCode.GDButton_9595NextObjects1= [];
gdjs.NaikbenderaCode.GDButton_9595NextObjects2= [];
gdjs.NaikbenderaCode.GDButton_9595BackObjects1= [];
gdjs.NaikbenderaCode.GDButton_9595BackObjects2= [];
gdjs.NaikbenderaCode.GDtetapanObjects1= [];
gdjs.NaikbenderaCode.GDtetapanObjects2= [];
gdjs.NaikbenderaCode.GDFadeBlackObjects1= [];
gdjs.NaikbenderaCode.GDFadeBlackObjects2= [];
gdjs.NaikbenderaCode.GDBackgroundTetapObjects1= [];
gdjs.NaikbenderaCode.GDBackgroundTetapObjects2= [];
gdjs.NaikbenderaCode.GDHomeObjects1= [];
gdjs.NaikbenderaCode.GDHomeObjects2= [];
gdjs.NaikbenderaCode.GDnextObjects1= [];
gdjs.NaikbenderaCode.GDnextObjects2= [];
gdjs.NaikbenderaCode.GDbackObjects1= [];
gdjs.NaikbenderaCode.GDbackObjects2= [];
gdjs.NaikbenderaCode.GDbutton_9595bgObjects1= [];
gdjs.NaikbenderaCode.GDbutton_9595bgObjects2= [];


gdjs.NaikbenderaCode.mapOfGDgdjs_9546NaikbenderaCode_9546GDbenderaObjects1Objects = Hashtable.newFrom({"bendera": gdjs.NaikbenderaCode.GDbenderaObjects1});
gdjs.NaikbenderaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.NaikbenderaCode.GDMIKOObjects1);
gdjs.copyArray(runtimeScene.getObjects("TOK_LEMBAH"), gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.NaikbenderaCode.GDawanObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.NaikbenderaCode.GDawan2Objects1);
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.NaikbenderaCode.GDawan3Objects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").setAnimationName("hadap_kanan");
}
}
{for(var i = 0, len = gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "../FYP1/Fun Adventure.mp3", 2, true, 35, 1);
}
{for(var i = 0, len = gdjs.NaikbenderaCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDMIKOObjects1[i].getBehavior("Animation").setAnimationName("hadap_kiri");
}
}
{for(var i = 0, len = gdjs.NaikbenderaCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDMIKOObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.NaikbenderaCode.GDMIKOObjects1.length === 0 ) ? 0 :gdjs.NaikbenderaCode.GDMIKOObjects1[0].getBehavior("Scale").getScaleY()));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.NaikbenderaCode.GDawanObjects1.length === 0 ) ? 0 :gdjs.NaikbenderaCode.GDawanObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.NaikbenderaCode.GDawan2Objects1.length === 0 ) ? 0 :gdjs.NaikbenderaCode.GDawan2Objects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.NaikbenderaCode.GDawan3Objects1.length === 0 ) ? 0 :gdjs.NaikbenderaCode.GDawan3Objects1[0].getPointY("")));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.NaikbenderaCode.GDMIKOObjects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDMIKOObjects1[i].setAnimationFrame(Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.5) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.65) + Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.1) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.25));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.NaikbenderaCode.GDawanObjects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDawanObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDawanObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.8) * 4);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.NaikbenderaCode.GDawan2Objects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDawan2Objects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDawan2Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.7 + 1.5) * 3);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.NaikbenderaCode.GDawan3Objects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDawan3Objects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDawan3Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.9 + 2.2) * 5);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa"), gdjs.NaikbenderaCode.GDDaunkelapaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa2"), gdjs.NaikbenderaCode.GDDaunkelapa2Objects1);
{for(var i = 0, len = gdjs.NaikbenderaCode.GDDaunkelapaObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDDaunkelapaObjects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.2) * 1.5);
}
}
{for(var i = 0, len = gdjs.NaikbenderaCode.GDDaunkelapa2Objects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDDaunkelapa2Objects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.0 + 1.5) * 1.2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bendera"), gdjs.NaikbenderaCode.GDbenderaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.NaikbenderaCode.mapOfGDgdjs_9546NaikbenderaCode_9546GDbenderaObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(29261220);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.NaikbenderaCode.GDbenderaObjects1 */
{for(var i = 0, len = gdjs.NaikbenderaCode.GDbenderaObjects1.length ;i < len;++i) {
    gdjs.NaikbenderaCode.GDbenderaObjects1[i].getBehavior("Tween").addObjectPositionYTween2("NaikBendera", 80, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 5, false);
}
}
}

}


};

gdjs.NaikbenderaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.NaikbenderaCode.GDBGObjects1.length = 0;
gdjs.NaikbenderaCode.GDBGObjects2.length = 0;
gdjs.NaikbenderaCode.GDPLATFORMObjects1.length = 0;
gdjs.NaikbenderaCode.GDPLATFORMObjects2.length = 0;
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1.length = 0;
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects2.length = 0;
gdjs.NaikbenderaCode.GDMIKOObjects1.length = 0;
gdjs.NaikbenderaCode.GDMIKOObjects2.length = 0;
gdjs.NaikbenderaCode.GDawanObjects1.length = 0;
gdjs.NaikbenderaCode.GDawanObjects2.length = 0;
gdjs.NaikbenderaCode.GDawan2Objects1.length = 0;
gdjs.NaikbenderaCode.GDawan2Objects2.length = 0;
gdjs.NaikbenderaCode.GDawan3Objects1.length = 0;
gdjs.NaikbenderaCode.GDawan3Objects2.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapaObjects1.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapaObjects2.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapa2Objects1.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapa2Objects2.length = 0;
gdjs.NaikbenderaCode.GDTiangBenderaObjects1.length = 0;
gdjs.NaikbenderaCode.GDTiangBenderaObjects2.length = 0;
gdjs.NaikbenderaCode.GDbenderaObjects1.length = 0;
gdjs.NaikbenderaCode.GDbenderaObjects2.length = 0;
gdjs.NaikbenderaCode.GDE_9595buttonObjects1.length = 0;
gdjs.NaikbenderaCode.GDE_9595buttonObjects2.length = 0;
gdjs.NaikbenderaCode.GDexitObjects1.length = 0;
gdjs.NaikbenderaCode.GDexitObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595HomeObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595HomeObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595NextObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595NextObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595BackObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595BackObjects2.length = 0;
gdjs.NaikbenderaCode.GDtetapanObjects1.length = 0;
gdjs.NaikbenderaCode.GDtetapanObjects2.length = 0;
gdjs.NaikbenderaCode.GDFadeBlackObjects1.length = 0;
gdjs.NaikbenderaCode.GDFadeBlackObjects2.length = 0;
gdjs.NaikbenderaCode.GDBackgroundTetapObjects1.length = 0;
gdjs.NaikbenderaCode.GDBackgroundTetapObjects2.length = 0;
gdjs.NaikbenderaCode.GDHomeObjects1.length = 0;
gdjs.NaikbenderaCode.GDHomeObjects2.length = 0;
gdjs.NaikbenderaCode.GDnextObjects1.length = 0;
gdjs.NaikbenderaCode.GDnextObjects2.length = 0;
gdjs.NaikbenderaCode.GDbackObjects1.length = 0;
gdjs.NaikbenderaCode.GDbackObjects2.length = 0;
gdjs.NaikbenderaCode.GDbutton_9595bgObjects1.length = 0;
gdjs.NaikbenderaCode.GDbutton_9595bgObjects2.length = 0;

gdjs.NaikbenderaCode.eventsList0(runtimeScene);
gdjs.NaikbenderaCode.GDBGObjects1.length = 0;
gdjs.NaikbenderaCode.GDBGObjects2.length = 0;
gdjs.NaikbenderaCode.GDPLATFORMObjects1.length = 0;
gdjs.NaikbenderaCode.GDPLATFORMObjects2.length = 0;
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects1.length = 0;
gdjs.NaikbenderaCode.GDTOK_9595LEMBAHObjects2.length = 0;
gdjs.NaikbenderaCode.GDMIKOObjects1.length = 0;
gdjs.NaikbenderaCode.GDMIKOObjects2.length = 0;
gdjs.NaikbenderaCode.GDawanObjects1.length = 0;
gdjs.NaikbenderaCode.GDawanObjects2.length = 0;
gdjs.NaikbenderaCode.GDawan2Objects1.length = 0;
gdjs.NaikbenderaCode.GDawan2Objects2.length = 0;
gdjs.NaikbenderaCode.GDawan3Objects1.length = 0;
gdjs.NaikbenderaCode.GDawan3Objects2.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapaObjects1.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapaObjects2.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapa2Objects1.length = 0;
gdjs.NaikbenderaCode.GDDaunkelapa2Objects2.length = 0;
gdjs.NaikbenderaCode.GDTiangBenderaObjects1.length = 0;
gdjs.NaikbenderaCode.GDTiangBenderaObjects2.length = 0;
gdjs.NaikbenderaCode.GDbenderaObjects1.length = 0;
gdjs.NaikbenderaCode.GDbenderaObjects2.length = 0;
gdjs.NaikbenderaCode.GDE_9595buttonObjects1.length = 0;
gdjs.NaikbenderaCode.GDE_9595buttonObjects2.length = 0;
gdjs.NaikbenderaCode.GDexitObjects1.length = 0;
gdjs.NaikbenderaCode.GDexitObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595HomeObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595HomeObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595NextObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595NextObjects2.length = 0;
gdjs.NaikbenderaCode.GDButton_9595BackObjects1.length = 0;
gdjs.NaikbenderaCode.GDButton_9595BackObjects2.length = 0;
gdjs.NaikbenderaCode.GDtetapanObjects1.length = 0;
gdjs.NaikbenderaCode.GDtetapanObjects2.length = 0;
gdjs.NaikbenderaCode.GDFadeBlackObjects1.length = 0;
gdjs.NaikbenderaCode.GDFadeBlackObjects2.length = 0;
gdjs.NaikbenderaCode.GDBackgroundTetapObjects1.length = 0;
gdjs.NaikbenderaCode.GDBackgroundTetapObjects2.length = 0;
gdjs.NaikbenderaCode.GDHomeObjects1.length = 0;
gdjs.NaikbenderaCode.GDHomeObjects2.length = 0;
gdjs.NaikbenderaCode.GDnextObjects1.length = 0;
gdjs.NaikbenderaCode.GDnextObjects2.length = 0;
gdjs.NaikbenderaCode.GDbackObjects1.length = 0;
gdjs.NaikbenderaCode.GDbackObjects2.length = 0;
gdjs.NaikbenderaCode.GDbutton_9595bgObjects1.length = 0;
gdjs.NaikbenderaCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['NaikbenderaCode'] = gdjs.NaikbenderaCode;
