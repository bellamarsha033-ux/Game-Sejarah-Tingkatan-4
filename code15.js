gdjs.Dialog_32npc1Code = {};
gdjs.Dialog_32npc1Code.localVariables = [];
gdjs.Dialog_32npc1Code.idToCallbackMap = new Map();
gdjs.Dialog_32npc1Code.GDBGObjects1= [];
gdjs.Dialog_32npc1Code.GDBGObjects2= [];
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects1= [];
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects2= [];
gdjs.Dialog_32npc1Code.GDPLATFORMObjects1= [];
gdjs.Dialog_32npc1Code.GDPLATFORMObjects2= [];
gdjs.Dialog_32npc1Code.GDBUTTONObjects1= [];
gdjs.Dialog_32npc1Code.GDBUTTONObjects2= [];
gdjs.Dialog_32npc1Code.GDYAObjects1= [];
gdjs.Dialog_32npc1Code.GDYAObjects2= [];
gdjs.Dialog_32npc1Code.GDTEXTObjects1= [];
gdjs.Dialog_32npc1Code.GDTEXTObjects2= [];
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1= [];
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects2= [];
gdjs.Dialog_32npc1Code.GDMIKOObjects1= [];
gdjs.Dialog_32npc1Code.GDMIKOObjects2= [];
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects1= [];
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects2= [];
gdjs.Dialog_32npc1Code.GDawanObjects1= [];
gdjs.Dialog_32npc1Code.GDawanObjects2= [];
gdjs.Dialog_32npc1Code.GDawan2Objects1= [];
gdjs.Dialog_32npc1Code.GDawan2Objects2= [];
gdjs.Dialog_32npc1Code.GDawan3Objects1= [];
gdjs.Dialog_32npc1Code.GDawan3Objects2= [];
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1= [];
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects2= [];
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1= [];
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects2= [];
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1= [];
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects2= [];
gdjs.Dialog_32npc1Code.GDBenderaObjects1= [];
gdjs.Dialog_32npc1Code.GDBenderaObjects2= [];
gdjs.Dialog_32npc1Code.GDManggaObjects1= [];
gdjs.Dialog_32npc1Code.GDManggaObjects2= [];
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects1= [];
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects2= [];
gdjs.Dialog_32npc1Code.GDexitObjects1= [];
gdjs.Dialog_32npc1Code.GDexitObjects2= [];
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects1= [];
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects2= [];
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects1= [];
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects2= [];
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects1= [];
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects2= [];
gdjs.Dialog_32npc1Code.GDtetapanObjects1= [];
gdjs.Dialog_32npc1Code.GDtetapanObjects2= [];
gdjs.Dialog_32npc1Code.GDFadeBlackObjects1= [];
gdjs.Dialog_32npc1Code.GDFadeBlackObjects2= [];
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects1= [];
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects2= [];
gdjs.Dialog_32npc1Code.GDHomeObjects1= [];
gdjs.Dialog_32npc1Code.GDHomeObjects2= [];
gdjs.Dialog_32npc1Code.GDnextObjects1= [];
gdjs.Dialog_32npc1Code.GDnextObjects2= [];
gdjs.Dialog_32npc1Code.GDbackObjects1= [];
gdjs.Dialog_32npc1Code.GDbackObjects2= [];
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects1= [];
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects2= [];


gdjs.Dialog_32npc1Code.mapOfGDgdjs_9546Dialog_959532npc1Code_9546GDBUTTONObjects1Objects = Hashtable.newFrom({"BUTTON": gdjs.Dialog_32npc1Code.GDBUTTONObjects1});
gdjs.Dialog_32npc1Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bendera"), gdjs.Dialog_32npc1Code.GDBenderaObjects1);
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.Dialog_32npc1Code.GDMIKOObjects1);
gdjs.copyArray(runtimeScene.getObjects("TEXT"), gdjs.Dialog_32npc1Code.GDTEXTObjects1);
gdjs.copyArray(runtimeScene.getObjects("TEXT_SOALAN_"), gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("TOK_LEMBAH"), gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1);
gdjs.copyArray(runtimeScene.getObjects("YA"), gdjs.Dialog_32npc1Code.GDYAObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.Dialog_32npc1Code.GDawanObjects1);
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.Dialog_32npc1Code.GDawan2Objects1);
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.Dialog_32npc1Code.GDawan3Objects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").setAnimationName("hadap_kanan");
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "terkininpc1.mp3", 7, false, 100, 1);
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXTObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXTObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDYAObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDYAObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "../FYP1/Fun Adventure.mp3", 2, true, 35, 1);
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDMIKOObjects1[i].getBehavior("Animation").setAnimationName("hadap_kiri");
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDMIKOObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.Dialog_32npc1Code.GDMIKOObjects1.length === 0 ) ? 0 :gdjs.Dialog_32npc1Code.GDMIKOObjects1[0].getBehavior("Scale").getScaleY()));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.Dialog_32npc1Code.GDawanObjects1.length === 0 ) ? 0 :gdjs.Dialog_32npc1Code.GDawanObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.Dialog_32npc1Code.GDawan2Objects1.length === 0 ) ? 0 :gdjs.Dialog_32npc1Code.GDawan2Objects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.Dialog_32npc1Code.GDawan3Objects1.length === 0 ) ? 0 :gdjs.Dialog_32npc1Code.GDawan3Objects1[0].getPointY("")));
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDYAObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDYAObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBenderaObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBenderaObjects1[i].getBehavior("Effect").enableEffect("GlowBendera", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelPlaying(runtimeScene, 7);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TEXT"), gdjs.Dialog_32npc1Code.GDTEXTObjects1);
gdjs.copyArray(runtimeScene.getObjects("TOK_LEMBAH"), gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").resumeAnimation();
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXTObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXTObjects1[i].getBehavior("Text").setText(gdjs.evtTools.string.subStr("Akhirnya kamu tiba, Miko!" + gdjs.evtTools.string.newLine() + "Tok perlukan bantuan kamu untuk membuka" + gdjs.evtTools.string.newLine() + "kunci Bendera. Selesaikan kedua-dua" + gdjs.evtTools.string.newLine() + "misi agar bendera ini kembali bersinar.", 0, Math.floor(gdjs.evtTools.sound.getSoundOnChannelPlayingOffset(runtimeScene, 7) * 15)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelStopped(runtimeScene, 7);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26908196);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);
gdjs.copyArray(runtimeScene.getObjects("TEXT"), gdjs.Dialog_32npc1Code.GDTEXTObjects1);
gdjs.copyArray(runtimeScene.getObjects("TEXT_SOALAN_"), gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("TOK_LEMBAH"), gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1);
gdjs.copyArray(runtimeScene.getObjects("YA"), gdjs.Dialog_32npc1Code.GDYAObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1[i].setAnimationFrame(0);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXTObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXTObjects1[i].getBehavior("Text").setText("Akhirnya kamu tiba, Miko!" + gdjs.evtTools.string.newLine() + "Tok perlukan bantuan kamu untuk membuka" + gdjs.evtTools.string.newLine() + "kunci Bendera. Selesaikan kedua-dua" + gdjs.evtTools.string.newLine() + "misi agar bendera ini kembali bersinar.");
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDYAObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDYAObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].hide(false);
}
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 2, 30);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "YaFade");
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelStopped(runtimeScene, 7);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);
gdjs.copyArray(runtimeScene.getObjects("YA"), gdjs.Dialog_32npc1Code.GDYAObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].getBehavior("Opacity").setOpacity(Math.min(255, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "YaFade") * 212.5) - 30 * (1 - Math.cos(Math.max(0, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "YaFade") - 1.2) * 3)));
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDYAObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDYAObjects1[i].getBehavior("Opacity").setOpacity(Math.min(255, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "YaFade") * 212.5) - 30 * (1 - Math.cos(Math.max(0, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "YaFade") - 1.2) * 3)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MIKO"), gdjs.Dialog_32npc1Code.GDMIKOObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDMIKOObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDMIKOObjects1[i].setAnimationFrame(Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.5) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 2.65) + Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.1) - Math.floor(gdjs.evtTools.common.mod(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene), 4.2) / 3.25));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan"), gdjs.Dialog_32npc1Code.GDawanObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDawanObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDawanObjects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.8) * 4);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan2"), gdjs.Dialog_32npc1Code.GDawan2Objects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDawan2Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDawan2Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.7 + 1.5) * 3);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("awan3"), gdjs.Dialog_32npc1Code.GDawan3Objects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDawan3Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDawan3Objects1[i].setY(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 0.9 + 2.2) * 5);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa"), gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Daunkelapa2"), gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.2) * 1.5);
}
}
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1[i].setAngle(Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.0 + 1.5) * 1.2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelStopped(runtimeScene, 7);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dialog_32npc1Code.mapOfGDgdjs_9546Dialog_959532npc1Code_9546GDBUTTONObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "../FYP1/Bunyi Klik ya dan tidak.mp3", false, 80, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Video2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isSoundOnChannelPlaying(runtimeScene, 7);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.sound.getSoundOnChannelPlayingOffset(runtimeScene, 7) > 11);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TEXT_SOALAN_"), gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TEXT_SOALAN_"), gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[k] = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28309988);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SoalanFade");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TEXT_SOALAN_"), gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[k] = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1 */
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1[i].getBehavior("Opacity").setOpacity(Math.min(1, gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "SoalanFade") / 1.5) * (215 + 40 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 3)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaYa", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDBUTTONObjects1[k] = gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Dialog_32npc1Code.GDBUTTONObjects1 */
{for(var i = 0, len = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length ;i < len;++i) {
    gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CahayaYa", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDBUTTONObjects1[k] = gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28312580);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BUTTON"), gdjs.Dialog_32npc1Code.GDBUTTONObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDBUTTONObjects1[k] = gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length;i<l;++i) {
    if ( gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Dialog_32npc1Code.GDBUTTONObjects1[k] = gdjs.Dialog_32npc1Code.GDBUTTONObjects1[i];
        ++k;
    }
}
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = k;
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "../FYP1/Bunyi Klik ya dan tidak.mp3", false, 50, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Misi 1", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Dialog_32npc1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Dialog_32npc1Code.GDBGObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBGObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDPLATFORMObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDPLATFORMObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBUTTONObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDYAObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDYAObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTEXTObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDTEXTObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDMIKOObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDMIKOObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDawanObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDawanObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDawan2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDawan2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDawan3Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDawan3Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDBenderaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBenderaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDManggaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDManggaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDexitObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDexitObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDtetapanObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDtetapanObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDFadeBlackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDFadeBlackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDHomeObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDHomeObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDnextObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDnextObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDbackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDbackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects2.length = 0;

gdjs.Dialog_32npc1Code.eventsList0(runtimeScene);
gdjs.Dialog_32npc1Code.GDBGObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBGObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDKOTAK_9595DIALOGObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDPLATFORMObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDPLATFORMObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDBUTTONObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBUTTONObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDYAObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDYAObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTEXTObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDTEXTObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAHObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDMIKOObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDMIKOObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDTOK_9595LEMBAH2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDawanObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDawanObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDawan2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDawan2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDawan3Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDawan3Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDDaunkelapa2Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects1.length = 0;
gdjs.Dialog_32npc1Code.GDTEXT_9595SOALAN_9595Objects2.length = 0;
gdjs.Dialog_32npc1Code.GDBenderaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBenderaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDManggaObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDManggaObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDE_9595buttonObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDexitObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDexitObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595HomeObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595NextObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDButton_9595BackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDtetapanObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDtetapanObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDFadeBlackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDFadeBlackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDBackgroundTetapObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDHomeObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDHomeObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDnextObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDnextObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDbackObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDbackObjects2.length = 0;
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects1.length = 0;
gdjs.Dialog_32npc1Code.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Dialog_32npc1Code'] = gdjs.Dialog_32npc1Code;
