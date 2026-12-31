gdjs.Interface_32Utama_32gameCode = {};
gdjs.Interface_32Utama_32gameCode.localVariables = [];
gdjs.Interface_32Utama_32gameCode.idToCallbackMap = new Map();
gdjs.Interface_32Utama_32gameCode.GDBgObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBgObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDtajukObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDtajukObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDexitObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDexitObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDHomeObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDHomeObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDnextObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDnextObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDbackObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDbackObjects2= [];
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects1= [];
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects2= [];


gdjs.Interface_32Utama_32gameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isSoundOnChannelPlaying(runtimeScene, 30));
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "aberrantrealities-midnight-pagoda-552304.mp3", 30, true, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5)), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_MULA"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Mod", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_INFO"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Info", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_TETAPAN"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Tetapan Wira", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_KELUAR"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_MULA"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1 */
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaMula", "brightness", 1.35);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BUTTON_INFO"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1);
gdjs.copyArray(runtimeScene.getObjects("BUTTON_KELUAR"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1);
gdjs.copyArray(runtimeScene.getObjects("BUTTON_MULA"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1);
gdjs.copyArray(runtimeScene.getObjects("BUTTON_TETAPAN"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1);
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaMula", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaInfo", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahayatetapan", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahayakeluar", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_MULA"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1 */
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaMula", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_MULA"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26251436);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_INFO"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1 */
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaInfo", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_INFO"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26253876);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_TETAPAN"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1 */
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahayatetapan", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_TETAPAN"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26255676);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_KELUAR"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1 */
{for(var i = 0, len = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length ;i < len;++i) {
    gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahayakeluar", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON_KELUAR"), gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length;i<l;++i) {
    if ( gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[k] = gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1[i];
        ++k;
    }
}
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26256628);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4)), 1);
}
}

}


};

gdjs.Interface_32Utama_32gameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Interface_32Utama_32gameCode.GDBgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBgObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtajukObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtajukObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDexitObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDexitObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDHomeObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDHomeObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDnextObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDnextObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Interface_32Utama_32gameCode.eventsList0(runtimeScene);
gdjs.Interface_32Utama_32gameCode.GDBgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBgObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtajukObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtajukObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595MULAObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595MULAObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595INFOObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595TETAPANObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDTEXT_9595KELUARObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595INFOObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595TETAPANObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBUTTON_9595KELUARObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDDARKbgObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDE_9595buttonObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDexitObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDexitObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595NextObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDButton_9595BackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDtetapanObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDFadeBlackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDHomeObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDHomeObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDnextObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDnextObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbackObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbackObjects2.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Interface_32Utama_32gameCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Interface_32Utama_32gameCode'] = gdjs.Interface_32Utama_32gameCode;
