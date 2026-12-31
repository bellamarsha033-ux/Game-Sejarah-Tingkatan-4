gdjs.xjadiCode = {};
gdjs.xjadiCode.localVariables = [];
gdjs.xjadiCode.idToCallbackMap = new Map();
gdjs.xjadiCode.GDBg_9595setingObjects1= [];
gdjs.xjadiCode.GDBg_9595setingObjects2= [];
gdjs.xjadiCode.GDpapan_9595tetapanObjects1= [];
gdjs.xjadiCode.GDpapan_9595tetapanObjects2= [];
gdjs.xjadiCode.GDpapan_9595tajukObjects1= [];
gdjs.xjadiCode.GDpapan_9595tajukObjects2= [];
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects1= [];
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects2= [];
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects1= [];
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects2= [];
gdjs.xjadiCode.GDBUTANG_9595ONObjects1= [];
gdjs.xjadiCode.GDBUTANG_9595ONObjects2= [];
gdjs.xjadiCode.GDBUTANG_9595OFFObjects1= [];
gdjs.xjadiCode.GDBUTANG_9595OFFObjects2= [];
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects1= [];
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects2= [];
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects1= [];
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects2= [];
gdjs.xjadiCode.GDIkon_9595speakerObjects1= [];
gdjs.xjadiCode.GDIkon_9595speakerObjects2= [];
gdjs.xjadiCode.GDBunyi_9595LatarObjects1= [];
gdjs.xjadiCode.GDBunyi_9595LatarObjects2= [];
gdjs.xjadiCode.GDONmusicObjects1= [];
gdjs.xjadiCode.GDONmusicObjects2= [];
gdjs.xjadiCode.GDOFFmusicObjects1= [];
gdjs.xjadiCode.GDOFFmusicObjects2= [];
gdjs.xjadiCode.GDE_9595buttonObjects1= [];
gdjs.xjadiCode.GDE_9595buttonObjects2= [];
gdjs.xjadiCode.GDexitObjects1= [];
gdjs.xjadiCode.GDexitObjects2= [];
gdjs.xjadiCode.GDButton_9595HomeObjects1= [];
gdjs.xjadiCode.GDButton_9595HomeObjects2= [];
gdjs.xjadiCode.GDButton_9595NextObjects1= [];
gdjs.xjadiCode.GDButton_9595NextObjects2= [];
gdjs.xjadiCode.GDButton_9595BackObjects1= [];
gdjs.xjadiCode.GDButton_9595BackObjects2= [];
gdjs.xjadiCode.GDtetapanObjects1= [];
gdjs.xjadiCode.GDtetapanObjects2= [];
gdjs.xjadiCode.GDFadeBlackObjects1= [];
gdjs.xjadiCode.GDFadeBlackObjects2= [];
gdjs.xjadiCode.GDBackgroundTetapObjects1= [];
gdjs.xjadiCode.GDBackgroundTetapObjects2= [];
gdjs.xjadiCode.GDHomeObjects1= [];
gdjs.xjadiCode.GDHomeObjects2= [];
gdjs.xjadiCode.GDnextObjects1= [];
gdjs.xjadiCode.GDnextObjects2= [];
gdjs.xjadiCode.GDbackObjects1= [];
gdjs.xjadiCode.GDbackObjects2= [];
gdjs.xjadiCode.GDbutton_9595bgObjects1= [];
gdjs.xjadiCode.GDbutton_9595bgObjects2= [];


gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDBUTANG_95959595ONObjects1Objects = Hashtable.newFrom({"BUTANG_ON": gdjs.xjadiCode.GDBUTANG_9595ONObjects1});
gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDBUTANG_95959595OFFObjects1Objects = Hashtable.newFrom({"BUTANG_OFF": gdjs.xjadiCode.GDBUTANG_9595OFFObjects1});
gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDONmusicObjects1Objects = Hashtable.newFrom({"ONmusic": gdjs.xjadiCode.GDONmusicObjects1});
gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDOFFmusicObjects1Objects = Hashtable.newFrom({"OFFmusic": gdjs.xjadiCode.GDOFFmusicObjects1});
gdjs.xjadiCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BUTANG_ON"), gdjs.xjadiCode.GDBUTANG_9595ONObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDBUTANG_95959595ONObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTANG_OFF"), gdjs.xjadiCode.GDBUTANG_9595OFFObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDBUTANG_95959595OFFObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BUTANG_OFF"), gdjs.xjadiCode.GDBUTANG_9595OFFObjects1);
gdjs.copyArray(runtimeScene.getObjects("BUTANG_ON"), gdjs.xjadiCode.GDBUTANG_9595ONObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ikon_speaker"), gdjs.xjadiCode.GDIkon_9595speakerObjects1);
{for(var i = 0, len = gdjs.xjadiCode.GDBUTANG_9595ONObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDBUTANG_9595ONObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaON", "saturation", 1);
}
}
{for(var i = 0, len = gdjs.xjadiCode.GDBUTANG_9595OFFObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDBUTANG_9595OFFObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaOFF", "saturation", 0);
}
}
{for(var i = 0, len = gdjs.xjadiCode.GDIkon_9595speakerObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDIkon_9595speakerObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BUTANG_OFF"), gdjs.xjadiCode.GDBUTANG_9595OFFObjects1);
gdjs.copyArray(runtimeScene.getObjects("BUTANG_ON"), gdjs.xjadiCode.GDBUTANG_9595ONObjects1);
{for(var i = 0, len = gdjs.xjadiCode.GDBUTANG_9595ONObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDBUTANG_9595ONObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaON", "saturation", 0);
}
}
{for(var i = 0, len = gdjs.xjadiCode.GDBUTANG_9595OFFObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDBUTANG_9595OFFObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaOFF", "saturation", 1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ONmusic"), gdjs.xjadiCode.GDONmusicObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDONmusicObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OFFmusic"), gdjs.xjadiCode.GDOFFmusicObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.xjadiCode.mapOfGDgdjs_9546xjadiCode_9546GDOFFmusicObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OFFmusic"), gdjs.xjadiCode.GDOFFmusicObjects1);
gdjs.copyArray(runtimeScene.getObjects("ONmusic"), gdjs.xjadiCode.GDONmusicObjects1);
{for(var i = 0, len = gdjs.xjadiCode.GDONmusicObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDONmusicObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaON", "saturation", 1);
}
}
{for(var i = 0, len = gdjs.xjadiCode.GDOFFmusicObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDOFFmusicObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaOFF", "saturation", 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("OFFmusic"), gdjs.xjadiCode.GDOFFmusicObjects1);
gdjs.copyArray(runtimeScene.getObjects("ONmusic"), gdjs.xjadiCode.GDONmusicObjects1);
{for(var i = 0, len = gdjs.xjadiCode.GDONmusicObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDONmusicObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaON", "saturation", 0);
}
}
{for(var i = 0, len = gdjs.xjadiCode.GDOFFmusicObjects1.length ;i < len;++i) {
    gdjs.xjadiCode.GDOFFmusicObjects1[i].getBehavior("Effect").setEffectDoubleParameter("WarnaOFF", "saturation", 1);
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

gdjs.xjadiCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.xjadiCode.GDBg_9595setingObjects1.length = 0;
gdjs.xjadiCode.GDBg_9595setingObjects2.length = 0;
gdjs.xjadiCode.GDpapan_9595tetapanObjects1.length = 0;
gdjs.xjadiCode.GDpapan_9595tetapanObjects2.length = 0;
gdjs.xjadiCode.GDpapan_9595tajukObjects1.length = 0;
gdjs.xjadiCode.GDpapan_9595tajukObjects2.length = 0;
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects1.length = 0;
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects2.length = 0;
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects1.length = 0;
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects2.length = 0;
gdjs.xjadiCode.GDBUTANG_9595ONObjects1.length = 0;
gdjs.xjadiCode.GDBUTANG_9595ONObjects2.length = 0;
gdjs.xjadiCode.GDBUTANG_9595OFFObjects1.length = 0;
gdjs.xjadiCode.GDBUTANG_9595OFFObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects2.length = 0;
gdjs.xjadiCode.GDIkon_9595speakerObjects1.length = 0;
gdjs.xjadiCode.GDIkon_9595speakerObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595LatarObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595LatarObjects2.length = 0;
gdjs.xjadiCode.GDONmusicObjects1.length = 0;
gdjs.xjadiCode.GDONmusicObjects2.length = 0;
gdjs.xjadiCode.GDOFFmusicObjects1.length = 0;
gdjs.xjadiCode.GDOFFmusicObjects2.length = 0;
gdjs.xjadiCode.GDE_9595buttonObjects1.length = 0;
gdjs.xjadiCode.GDE_9595buttonObjects2.length = 0;
gdjs.xjadiCode.GDexitObjects1.length = 0;
gdjs.xjadiCode.GDexitObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595HomeObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595HomeObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595NextObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595NextObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595BackObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595BackObjects2.length = 0;
gdjs.xjadiCode.GDtetapanObjects1.length = 0;
gdjs.xjadiCode.GDtetapanObjects2.length = 0;
gdjs.xjadiCode.GDFadeBlackObjects1.length = 0;
gdjs.xjadiCode.GDFadeBlackObjects2.length = 0;
gdjs.xjadiCode.GDBackgroundTetapObjects1.length = 0;
gdjs.xjadiCode.GDBackgroundTetapObjects2.length = 0;
gdjs.xjadiCode.GDHomeObjects1.length = 0;
gdjs.xjadiCode.GDHomeObjects2.length = 0;
gdjs.xjadiCode.GDnextObjects1.length = 0;
gdjs.xjadiCode.GDnextObjects2.length = 0;
gdjs.xjadiCode.GDbackObjects1.length = 0;
gdjs.xjadiCode.GDbackObjects2.length = 0;
gdjs.xjadiCode.GDbutton_9595bgObjects1.length = 0;
gdjs.xjadiCode.GDbutton_9595bgObjects2.length = 0;

gdjs.xjadiCode.eventsList0(runtimeScene);
gdjs.xjadiCode.GDBg_9595setingObjects1.length = 0;
gdjs.xjadiCode.GDBg_9595setingObjects2.length = 0;
gdjs.xjadiCode.GDpapan_9595tetapanObjects1.length = 0;
gdjs.xjadiCode.GDpapan_9595tetapanObjects2.length = 0;
gdjs.xjadiCode.GDpapan_9595tajukObjects1.length = 0;
gdjs.xjadiCode.GDpapan_9595tajukObjects2.length = 0;
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects1.length = 0;
gdjs.xjadiCode.GDTEXT_9595TETAPANObjects2.length = 0;
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects1.length = 0;
gdjs.xjadiCode.GDBUNYI_9595PERMAINANObjects2.length = 0;
gdjs.xjadiCode.GDBUTANG_9595ONObjects1.length = 0;
gdjs.xjadiCode.GDBUTANG_9595ONObjects2.length = 0;
gdjs.xjadiCode.GDBUTANG_9595OFFObjects1.length = 0;
gdjs.xjadiCode.GDBUTANG_9595OFFObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595diaktifkanObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595dinyahaktifkanObjects2.length = 0;
gdjs.xjadiCode.GDIkon_9595speakerObjects1.length = 0;
gdjs.xjadiCode.GDIkon_9595speakerObjects2.length = 0;
gdjs.xjadiCode.GDBunyi_9595LatarObjects1.length = 0;
gdjs.xjadiCode.GDBunyi_9595LatarObjects2.length = 0;
gdjs.xjadiCode.GDONmusicObjects1.length = 0;
gdjs.xjadiCode.GDONmusicObjects2.length = 0;
gdjs.xjadiCode.GDOFFmusicObjects1.length = 0;
gdjs.xjadiCode.GDOFFmusicObjects2.length = 0;
gdjs.xjadiCode.GDE_9595buttonObjects1.length = 0;
gdjs.xjadiCode.GDE_9595buttonObjects2.length = 0;
gdjs.xjadiCode.GDexitObjects1.length = 0;
gdjs.xjadiCode.GDexitObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595HomeObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595HomeObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595NextObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595NextObjects2.length = 0;
gdjs.xjadiCode.GDButton_9595BackObjects1.length = 0;
gdjs.xjadiCode.GDButton_9595BackObjects2.length = 0;
gdjs.xjadiCode.GDtetapanObjects1.length = 0;
gdjs.xjadiCode.GDtetapanObjects2.length = 0;
gdjs.xjadiCode.GDFadeBlackObjects1.length = 0;
gdjs.xjadiCode.GDFadeBlackObjects2.length = 0;
gdjs.xjadiCode.GDBackgroundTetapObjects1.length = 0;
gdjs.xjadiCode.GDBackgroundTetapObjects2.length = 0;
gdjs.xjadiCode.GDHomeObjects1.length = 0;
gdjs.xjadiCode.GDHomeObjects2.length = 0;
gdjs.xjadiCode.GDnextObjects1.length = 0;
gdjs.xjadiCode.GDnextObjects2.length = 0;
gdjs.xjadiCode.GDbackObjects1.length = 0;
gdjs.xjadiCode.GDbackObjects2.length = 0;
gdjs.xjadiCode.GDbutton_9595bgObjects1.length = 0;
gdjs.xjadiCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['xjadiCode'] = gdjs.xjadiCode;
