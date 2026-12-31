gdjs.InfoCode = {};
gdjs.InfoCode.localVariables = [];
gdjs.InfoCode.idToCallbackMap = new Map();
gdjs.InfoCode.GDINFOObjects1= [];
gdjs.InfoCode.GDINFOObjects2= [];
gdjs.InfoCode.GDINFOObjects3= [];
gdjs.InfoCode.GDRingkasObjects1= [];
gdjs.InfoCode.GDRingkasObjects2= [];
gdjs.InfoCode.GDRingkasObjects3= [];
gdjs.InfoCode.GDCreditObjects1= [];
gdjs.InfoCode.GDCreditObjects2= [];
gdjs.InfoCode.GDCreditObjects3= [];
gdjs.InfoCode.GDTajukObjects1= [];
gdjs.InfoCode.GDTajukObjects2= [];
gdjs.InfoCode.GDTajukObjects3= [];
gdjs.InfoCode.GDDeveloper1Objects1= [];
gdjs.InfoCode.GDDeveloper1Objects2= [];
gdjs.InfoCode.GDDeveloper1Objects3= [];
gdjs.InfoCode.GDPembangun1Objects1= [];
gdjs.InfoCode.GDPembangun1Objects2= [];
gdjs.InfoCode.GDPembangun1Objects3= [];
gdjs.InfoCode.GDBiodataObjects1= [];
gdjs.InfoCode.GDBiodataObjects2= [];
gdjs.InfoCode.GDBiodataObjects3= [];
gdjs.InfoCode.GDDeveloper2Objects1= [];
gdjs.InfoCode.GDDeveloper2Objects2= [];
gdjs.InfoCode.GDDeveloper2Objects3= [];
gdjs.InfoCode.GDPembangun2Objects1= [];
gdjs.InfoCode.GDPembangun2Objects2= [];
gdjs.InfoCode.GDPembangun2Objects3= [];
gdjs.InfoCode.GDBiodata2Objects1= [];
gdjs.InfoCode.GDBiodata2Objects2= [];
gdjs.InfoCode.GDBiodata2Objects3= [];
gdjs.InfoCode.GDPapan_9595RingkasanObjects1= [];
gdjs.InfoCode.GDPapan_9595RingkasanObjects2= [];
gdjs.InfoCode.GDPapan_9595RingkasanObjects3= [];
gdjs.InfoCode.GDPapan_9595KreditObjects1= [];
gdjs.InfoCode.GDPapan_9595KreditObjects2= [];
gdjs.InfoCode.GDPapan_9595KreditObjects3= [];
gdjs.InfoCode.GDBoxObjects1= [];
gdjs.InfoCode.GDBoxObjects2= [];
gdjs.InfoCode.GDBoxObjects3= [];
gdjs.InfoCode.GDTAJUKObjects1= [];
gdjs.InfoCode.GDTAJUKObjects2= [];
gdjs.InfoCode.GDTAJUKObjects3= [];
gdjs.InfoCode.GDIsi1Objects1= [];
gdjs.InfoCode.GDIsi1Objects2= [];
gdjs.InfoCode.GDIsi1Objects3= [];
gdjs.InfoCode.GDIsi2Objects1= [];
gdjs.InfoCode.GDIsi2Objects2= [];
gdjs.InfoCode.GDIsi2Objects3= [];
gdjs.InfoCode.GDTAJUK2Objects1= [];
gdjs.InfoCode.GDTAJUK2Objects2= [];
gdjs.InfoCode.GDTAJUK2Objects3= [];
gdjs.InfoCode.GDINFO2Objects1= [];
gdjs.InfoCode.GDINFO2Objects2= [];
gdjs.InfoCode.GDINFO2Objects3= [];
gdjs.InfoCode.GDhiasanObjects1= [];
gdjs.InfoCode.GDhiasanObjects2= [];
gdjs.InfoCode.GDhiasanObjects3= [];
gdjs.InfoCode.GDE_9595buttonObjects1= [];
gdjs.InfoCode.GDE_9595buttonObjects2= [];
gdjs.InfoCode.GDE_9595buttonObjects3= [];
gdjs.InfoCode.GDexitObjects1= [];
gdjs.InfoCode.GDexitObjects2= [];
gdjs.InfoCode.GDexitObjects3= [];
gdjs.InfoCode.GDButton_9595HomeObjects1= [];
gdjs.InfoCode.GDButton_9595HomeObjects2= [];
gdjs.InfoCode.GDButton_9595HomeObjects3= [];
gdjs.InfoCode.GDButton_9595NextObjects1= [];
gdjs.InfoCode.GDButton_9595NextObjects2= [];
gdjs.InfoCode.GDButton_9595NextObjects3= [];
gdjs.InfoCode.GDButton_9595BackObjects1= [];
gdjs.InfoCode.GDButton_9595BackObjects2= [];
gdjs.InfoCode.GDButton_9595BackObjects3= [];
gdjs.InfoCode.GDtetapanObjects1= [];
gdjs.InfoCode.GDtetapanObjects2= [];
gdjs.InfoCode.GDtetapanObjects3= [];
gdjs.InfoCode.GDFadeBlackObjects1= [];
gdjs.InfoCode.GDFadeBlackObjects2= [];
gdjs.InfoCode.GDFadeBlackObjects3= [];
gdjs.InfoCode.GDBackgroundTetapObjects1= [];
gdjs.InfoCode.GDBackgroundTetapObjects2= [];
gdjs.InfoCode.GDBackgroundTetapObjects3= [];
gdjs.InfoCode.GDHomeObjects1= [];
gdjs.InfoCode.GDHomeObjects2= [];
gdjs.InfoCode.GDHomeObjects3= [];
gdjs.InfoCode.GDnextObjects1= [];
gdjs.InfoCode.GDnextObjects2= [];
gdjs.InfoCode.GDnextObjects3= [];
gdjs.InfoCode.GDbackObjects1= [];
gdjs.InfoCode.GDbackObjects2= [];
gdjs.InfoCode.GDbackObjects3= [];
gdjs.InfoCode.GDbutton_9595bgObjects1= [];
gdjs.InfoCode.GDbutton_9595bgObjects2= [];
gdjs.InfoCode.GDbutton_9595bgObjects3= [];


gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDPapan_95959595RingkasanObjects1Objects = Hashtable.newFrom({"Papan_Ringkasan": gdjs.InfoCode.GDPapan_9595RingkasanObjects1});
gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDPapan_95959595KreditObjects1Objects = Hashtable.newFrom({"Papan_Kredit": gdjs.InfoCode.GDPapan_9595KreditObjects1});
gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDnextObjects1Objects = Hashtable.newFrom({"next": gdjs.InfoCode.GDnextObjects1});
gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDbackObjects1Objects = Hashtable.newFrom({"back": gdjs.InfoCode.GDbackObjects1});
gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDHomeObjects1Objects = Hashtable.newFrom({"Home": gdjs.InfoCode.GDHomeObjects1});
gdjs.InfoCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Isi1"), gdjs.InfoCode.GDIsi1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Isi2"), gdjs.InfoCode.GDIsi2Objects2);
gdjs.copyArray(gdjs.InfoCode.GDTAJUKObjects1, gdjs.InfoCode.GDTAJUKObjects2);

gdjs.copyArray(runtimeScene.getObjects("TAJUK2"), gdjs.InfoCode.GDTAJUK2Objects2);
gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects2);
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects2);
{for(var i = 0, len = gdjs.InfoCode.GDIsi1Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi1Objects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUKObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUKObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDIsi2Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi2Objects2[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUK2Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUK2Objects2[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Isi1"), gdjs.InfoCode.GDIsi1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Isi2"), gdjs.InfoCode.GDIsi2Objects1);
/* Reuse gdjs.InfoCode.GDTAJUKObjects1 */
gdjs.copyArray(runtimeScene.getObjects("TAJUK2"), gdjs.InfoCode.GDTAJUK2Objects1);
gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);
{for(var i = 0, len = gdjs.InfoCode.GDIsi2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUK2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUK2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDIsi1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUKObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUKObjects1[i].hide();
}
}
}

}


};gdjs.InfoCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Biodata"), gdjs.InfoCode.GDBiodataObjects2);
gdjs.copyArray(runtimeScene.getObjects("Biodata2"), gdjs.InfoCode.GDBiodata2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Developer1"), gdjs.InfoCode.GDDeveloper1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Developer2"), gdjs.InfoCode.GDDeveloper2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pembangun1"), gdjs.InfoCode.GDPembangun1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pembangun2"), gdjs.InfoCode.GDPembangun2Objects2);
gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects2);
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects2);
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper1Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper1Objects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun1Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun1Objects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodataObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodataObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper2Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper2Objects2[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun2Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun2Objects2[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodata2Objects2.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodata2Objects2[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects2.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects2[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Biodata"), gdjs.InfoCode.GDBiodataObjects1);
gdjs.copyArray(runtimeScene.getObjects("Biodata2"), gdjs.InfoCode.GDBiodata2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Developer1"), gdjs.InfoCode.GDDeveloper1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Developer2"), gdjs.InfoCode.GDDeveloper2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pembangun1"), gdjs.InfoCode.GDPembangun1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pembangun2"), gdjs.InfoCode.GDPembangun2Objects1);
gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodata2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodata2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodataObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodataObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun1Objects1[i].hide();
}
}
}

}


};gdjs.InfoCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Button_Back"), gdjs.InfoCode.GDButton_9595BackObjects1);
gdjs.copyArray(runtimeScene.getObjects("Button_Next"), gdjs.InfoCode.GDButton_9595NextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{for(var i = 0, len = gdjs.InfoCode.GDButton_9595NextObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDButton_9595NextObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDButton_9595BackObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDButton_9595BackObjects1[i].getBehavior("Effect").enableEffect("Cahaya", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Ringkasan"), gdjs.InfoCode.GDPapan_9595RingkasanObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDPapan_95959595RingkasanObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Kredit"), gdjs.InfoCode.GDPapan_9595KreditObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDPapan_95959595KreditObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDnextObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDnextObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDnextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDnextObjects1[k] = gdjs.InfoCode.GDnextObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDnextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDbackObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDbackObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDbackObjects1[k] = gdjs.InfoCode.GDbackObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDbackObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.InfoCode.GDHomeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InfoCode.mapOfGDgdjs_9546InfoCode_9546GDHomeObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Interface Utama game", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.InfoCode.GDHomeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Papan_Kredit"), gdjs.InfoCode.GDPapan_9595KreditObjects1);
gdjs.copyArray(runtimeScene.getObjects("Papan_Ringkasan"), gdjs.InfoCode.GDPapan_9595RingkasanObjects1);
gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);
{for(var i = 0, len = gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPapan_9595KreditObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPapan_9595KreditObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDHomeObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDHomeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Kredit"), gdjs.InfoCode.GDPapan_9595KreditObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDPapan_9595KreditObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDPapan_9595KreditObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDPapan_9595KreditObjects1[k] = gdjs.InfoCode.GDPapan_9595KreditObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDPapan_9595KreditObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26383124);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Kredit"), gdjs.InfoCode.GDPapan_9595KreditObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDPapan_9595KreditObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDPapan_9595KreditObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDPapan_9595KreditObjects1[k] = gdjs.InfoCode.GDPapan_9595KreditObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDPapan_9595KreditObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InfoCode.GDPapan_9595KreditObjects1 */
{for(var i = 0, len = gdjs.InfoCode.GDPapan_9595KreditObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPapan_9595KreditObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Ringkasan"), gdjs.InfoCode.GDPapan_9595RingkasanObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDPapan_9595RingkasanObjects1[k] = gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26384924);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papan_Ringkasan"), gdjs.InfoCode.GDPapan_9595RingkasanObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDPapan_9595RingkasanObjects1[k] = gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InfoCode.GDPapan_9595RingkasanObjects1 */
{for(var i = 0, len = gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPapan_9595RingkasanObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDbackObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDbackObjects1[k] = gdjs.InfoCode.GDbackObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDbackObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InfoCode.GDbackObjects1 */
{for(var i = 0, len = gdjs.InfoCode.GDbackObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDbackObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.InfoCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDbackObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDbackObjects1[k] = gdjs.InfoCode.GDbackObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDbackObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26387092);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDnextObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDnextObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDnextObjects1[k] = gdjs.InfoCode.GDnextObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDnextObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InfoCode.GDnextObjects1 */
{for(var i = 0, len = gdjs.InfoCode.GDnextObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDnextObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.InfoCode.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDnextObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDnextObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDnextObjects1[k] = gdjs.InfoCode.GDnextObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDnextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26388876);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.InfoCode.GDHomeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDHomeObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDHomeObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDHomeObjects1[k] = gdjs.InfoCode.GDHomeObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDHomeObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(26389124);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hover_Menu", false, 20, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Home"), gdjs.InfoCode.GDHomeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InfoCode.GDHomeObjects1.length;i<l;++i) {
    if ( gdjs.InfoCode.GDHomeObjects1[i].isCollidingWithPoint(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)) ) {
        isConditionTrue_0 = true;
        gdjs.InfoCode.GDHomeObjects1[k] = gdjs.InfoCode.GDHomeObjects1[i];
        ++k;
    }
}
gdjs.InfoCode.GDHomeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InfoCode.GDHomeObjects1 */
{for(var i = 0, len = gdjs.InfoCode.GDHomeObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDHomeObjects1[i].getBehavior("Effect").setEffectDoubleParameter("Cahaya", "brightness", 1.35);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Biodata"), gdjs.InfoCode.GDBiodataObjects1);
gdjs.copyArray(runtimeScene.getObjects("Biodata2"), gdjs.InfoCode.GDBiodata2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Developer1"), gdjs.InfoCode.GDDeveloper1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Developer2"), gdjs.InfoCode.GDDeveloper2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pembangun1"), gdjs.InfoCode.GDPembangun1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pembangun2"), gdjs.InfoCode.GDPembangun2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Ringkas"), gdjs.InfoCode.GDRingkasObjects1);
gdjs.copyArray(runtimeScene.getObjects("TAJUK"), gdjs.InfoCode.GDTAJUKObjects1);
gdjs.copyArray(runtimeScene.getObjects("hiasan"), gdjs.InfoCode.GDhiasanObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "Ringkasan");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Kredit");
}
{for(var i = 0, len = gdjs.InfoCode.GDRingkasObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDRingkasObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUKObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUKObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDDeveloper2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDDeveloper2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDPembangun2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDPembangun2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodataObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodataObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDBiodata2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDBiodata2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDhiasanObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDhiasanObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.InfoCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Credit"), gdjs.InfoCode.GDCreditObjects1);
gdjs.copyArray(runtimeScene.getObjects("Isi1"), gdjs.InfoCode.GDIsi1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Isi2"), gdjs.InfoCode.GDIsi2Objects1);
gdjs.copyArray(runtimeScene.getObjects("TAJUK"), gdjs.InfoCode.GDTAJUKObjects1);
gdjs.copyArray(runtimeScene.getObjects("TAJUK2"), gdjs.InfoCode.GDTAJUK2Objects1);
gdjs.copyArray(runtimeScene.getObjects("hiasan"), gdjs.InfoCode.GDhiasanObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "Kredit");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Ringkasan");
}
{for(var i = 0, len = gdjs.InfoCode.GDCreditObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDCreditObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.InfoCode.GDIsi1Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUKObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUKObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDTAJUK2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDTAJUK2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDIsi2Objects1.length ;i < len;++i) {
    gdjs.InfoCode.GDIsi2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.InfoCode.GDhiasanObjects1.length ;i < len;++i) {
    gdjs.InfoCode.GDhiasanObjects1[i].hide();
}
}

{ //Subevents
gdjs.InfoCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.InfoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.InfoCode.GDINFOObjects1.length = 0;
gdjs.InfoCode.GDINFOObjects2.length = 0;
gdjs.InfoCode.GDINFOObjects3.length = 0;
gdjs.InfoCode.GDRingkasObjects1.length = 0;
gdjs.InfoCode.GDRingkasObjects2.length = 0;
gdjs.InfoCode.GDRingkasObjects3.length = 0;
gdjs.InfoCode.GDCreditObjects1.length = 0;
gdjs.InfoCode.GDCreditObjects2.length = 0;
gdjs.InfoCode.GDCreditObjects3.length = 0;
gdjs.InfoCode.GDTajukObjects1.length = 0;
gdjs.InfoCode.GDTajukObjects2.length = 0;
gdjs.InfoCode.GDTajukObjects3.length = 0;
gdjs.InfoCode.GDDeveloper1Objects1.length = 0;
gdjs.InfoCode.GDDeveloper1Objects2.length = 0;
gdjs.InfoCode.GDDeveloper1Objects3.length = 0;
gdjs.InfoCode.GDPembangun1Objects1.length = 0;
gdjs.InfoCode.GDPembangun1Objects2.length = 0;
gdjs.InfoCode.GDPembangun1Objects3.length = 0;
gdjs.InfoCode.GDBiodataObjects1.length = 0;
gdjs.InfoCode.GDBiodataObjects2.length = 0;
gdjs.InfoCode.GDBiodataObjects3.length = 0;
gdjs.InfoCode.GDDeveloper2Objects1.length = 0;
gdjs.InfoCode.GDDeveloper2Objects2.length = 0;
gdjs.InfoCode.GDDeveloper2Objects3.length = 0;
gdjs.InfoCode.GDPembangun2Objects1.length = 0;
gdjs.InfoCode.GDPembangun2Objects2.length = 0;
gdjs.InfoCode.GDPembangun2Objects3.length = 0;
gdjs.InfoCode.GDBiodata2Objects1.length = 0;
gdjs.InfoCode.GDBiodata2Objects2.length = 0;
gdjs.InfoCode.GDBiodata2Objects3.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects2.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects3.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects1.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects2.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects3.length = 0;
gdjs.InfoCode.GDBoxObjects1.length = 0;
gdjs.InfoCode.GDBoxObjects2.length = 0;
gdjs.InfoCode.GDBoxObjects3.length = 0;
gdjs.InfoCode.GDTAJUKObjects1.length = 0;
gdjs.InfoCode.GDTAJUKObjects2.length = 0;
gdjs.InfoCode.GDTAJUKObjects3.length = 0;
gdjs.InfoCode.GDIsi1Objects1.length = 0;
gdjs.InfoCode.GDIsi1Objects2.length = 0;
gdjs.InfoCode.GDIsi1Objects3.length = 0;
gdjs.InfoCode.GDIsi2Objects1.length = 0;
gdjs.InfoCode.GDIsi2Objects2.length = 0;
gdjs.InfoCode.GDIsi2Objects3.length = 0;
gdjs.InfoCode.GDTAJUK2Objects1.length = 0;
gdjs.InfoCode.GDTAJUK2Objects2.length = 0;
gdjs.InfoCode.GDTAJUK2Objects3.length = 0;
gdjs.InfoCode.GDINFO2Objects1.length = 0;
gdjs.InfoCode.GDINFO2Objects2.length = 0;
gdjs.InfoCode.GDINFO2Objects3.length = 0;
gdjs.InfoCode.GDhiasanObjects1.length = 0;
gdjs.InfoCode.GDhiasanObjects2.length = 0;
gdjs.InfoCode.GDhiasanObjects3.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects1.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects2.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects3.length = 0;
gdjs.InfoCode.GDexitObjects1.length = 0;
gdjs.InfoCode.GDexitObjects2.length = 0;
gdjs.InfoCode.GDexitObjects3.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects1.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects2.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects3.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects1.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects2.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects3.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects1.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects2.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects3.length = 0;
gdjs.InfoCode.GDtetapanObjects1.length = 0;
gdjs.InfoCode.GDtetapanObjects2.length = 0;
gdjs.InfoCode.GDtetapanObjects3.length = 0;
gdjs.InfoCode.GDFadeBlackObjects1.length = 0;
gdjs.InfoCode.GDFadeBlackObjects2.length = 0;
gdjs.InfoCode.GDFadeBlackObjects3.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects1.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects2.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects3.length = 0;
gdjs.InfoCode.GDHomeObjects1.length = 0;
gdjs.InfoCode.GDHomeObjects2.length = 0;
gdjs.InfoCode.GDHomeObjects3.length = 0;
gdjs.InfoCode.GDnextObjects1.length = 0;
gdjs.InfoCode.GDnextObjects2.length = 0;
gdjs.InfoCode.GDnextObjects3.length = 0;
gdjs.InfoCode.GDbackObjects1.length = 0;
gdjs.InfoCode.GDbackObjects2.length = 0;
gdjs.InfoCode.GDbackObjects3.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects1.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects2.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects3.length = 0;

gdjs.InfoCode.eventsList2(runtimeScene);
gdjs.InfoCode.GDINFOObjects1.length = 0;
gdjs.InfoCode.GDINFOObjects2.length = 0;
gdjs.InfoCode.GDINFOObjects3.length = 0;
gdjs.InfoCode.GDRingkasObjects1.length = 0;
gdjs.InfoCode.GDRingkasObjects2.length = 0;
gdjs.InfoCode.GDRingkasObjects3.length = 0;
gdjs.InfoCode.GDCreditObjects1.length = 0;
gdjs.InfoCode.GDCreditObjects2.length = 0;
gdjs.InfoCode.GDCreditObjects3.length = 0;
gdjs.InfoCode.GDTajukObjects1.length = 0;
gdjs.InfoCode.GDTajukObjects2.length = 0;
gdjs.InfoCode.GDTajukObjects3.length = 0;
gdjs.InfoCode.GDDeveloper1Objects1.length = 0;
gdjs.InfoCode.GDDeveloper1Objects2.length = 0;
gdjs.InfoCode.GDDeveloper1Objects3.length = 0;
gdjs.InfoCode.GDPembangun1Objects1.length = 0;
gdjs.InfoCode.GDPembangun1Objects2.length = 0;
gdjs.InfoCode.GDPembangun1Objects3.length = 0;
gdjs.InfoCode.GDBiodataObjects1.length = 0;
gdjs.InfoCode.GDBiodataObjects2.length = 0;
gdjs.InfoCode.GDBiodataObjects3.length = 0;
gdjs.InfoCode.GDDeveloper2Objects1.length = 0;
gdjs.InfoCode.GDDeveloper2Objects2.length = 0;
gdjs.InfoCode.GDDeveloper2Objects3.length = 0;
gdjs.InfoCode.GDPembangun2Objects1.length = 0;
gdjs.InfoCode.GDPembangun2Objects2.length = 0;
gdjs.InfoCode.GDPembangun2Objects3.length = 0;
gdjs.InfoCode.GDBiodata2Objects1.length = 0;
gdjs.InfoCode.GDBiodata2Objects2.length = 0;
gdjs.InfoCode.GDBiodata2Objects3.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects1.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects2.length = 0;
gdjs.InfoCode.GDPapan_9595RingkasanObjects3.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects1.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects2.length = 0;
gdjs.InfoCode.GDPapan_9595KreditObjects3.length = 0;
gdjs.InfoCode.GDBoxObjects1.length = 0;
gdjs.InfoCode.GDBoxObjects2.length = 0;
gdjs.InfoCode.GDBoxObjects3.length = 0;
gdjs.InfoCode.GDTAJUKObjects1.length = 0;
gdjs.InfoCode.GDTAJUKObjects2.length = 0;
gdjs.InfoCode.GDTAJUKObjects3.length = 0;
gdjs.InfoCode.GDIsi1Objects1.length = 0;
gdjs.InfoCode.GDIsi1Objects2.length = 0;
gdjs.InfoCode.GDIsi1Objects3.length = 0;
gdjs.InfoCode.GDIsi2Objects1.length = 0;
gdjs.InfoCode.GDIsi2Objects2.length = 0;
gdjs.InfoCode.GDIsi2Objects3.length = 0;
gdjs.InfoCode.GDTAJUK2Objects1.length = 0;
gdjs.InfoCode.GDTAJUK2Objects2.length = 0;
gdjs.InfoCode.GDTAJUK2Objects3.length = 0;
gdjs.InfoCode.GDINFO2Objects1.length = 0;
gdjs.InfoCode.GDINFO2Objects2.length = 0;
gdjs.InfoCode.GDINFO2Objects3.length = 0;
gdjs.InfoCode.GDhiasanObjects1.length = 0;
gdjs.InfoCode.GDhiasanObjects2.length = 0;
gdjs.InfoCode.GDhiasanObjects3.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects1.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects2.length = 0;
gdjs.InfoCode.GDE_9595buttonObjects3.length = 0;
gdjs.InfoCode.GDexitObjects1.length = 0;
gdjs.InfoCode.GDexitObjects2.length = 0;
gdjs.InfoCode.GDexitObjects3.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects1.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects2.length = 0;
gdjs.InfoCode.GDButton_9595HomeObjects3.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects1.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects2.length = 0;
gdjs.InfoCode.GDButton_9595NextObjects3.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects1.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects2.length = 0;
gdjs.InfoCode.GDButton_9595BackObjects3.length = 0;
gdjs.InfoCode.GDtetapanObjects1.length = 0;
gdjs.InfoCode.GDtetapanObjects2.length = 0;
gdjs.InfoCode.GDtetapanObjects3.length = 0;
gdjs.InfoCode.GDFadeBlackObjects1.length = 0;
gdjs.InfoCode.GDFadeBlackObjects2.length = 0;
gdjs.InfoCode.GDFadeBlackObjects3.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects1.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects2.length = 0;
gdjs.InfoCode.GDBackgroundTetapObjects3.length = 0;
gdjs.InfoCode.GDHomeObjects1.length = 0;
gdjs.InfoCode.GDHomeObjects2.length = 0;
gdjs.InfoCode.GDHomeObjects3.length = 0;
gdjs.InfoCode.GDnextObjects1.length = 0;
gdjs.InfoCode.GDnextObjects2.length = 0;
gdjs.InfoCode.GDnextObjects3.length = 0;
gdjs.InfoCode.GDbackObjects1.length = 0;
gdjs.InfoCode.GDbackObjects2.length = 0;
gdjs.InfoCode.GDbackObjects3.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects1.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects2.length = 0;
gdjs.InfoCode.GDbutton_9595bgObjects3.length = 0;


return;

}

gdjs['InfoCode'] = gdjs.InfoCode;
