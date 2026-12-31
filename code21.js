gdjs.Nota_32Misi_32MerdekaCode = {};
gdjs.Nota_32Misi_32MerdekaCode.localVariables = [];
gdjs.Nota_32Misi_32MerdekaCode.idToCallbackMap = new Map();
gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects2= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects1= [];
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects2= [];


gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDButang_95959595seterusnyaObjects1Objects = Hashtable.newFrom({"Butang_seterusnya": gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects1});
gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDbutang_95959595kembaliObjects1Objects = Hashtable.newFrom({"butang_kembali": gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects1});
gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDbutang_95959595homeObjects1Objects = Hashtable.newFrom({"butang_home": gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects1});
gdjs.Nota_32Misi_32MerdekaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Nota_Grafik"), gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1);
{for(var i = 0, len = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length ;i < len;++i) {
    gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Butang_seterusnya"), gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Nota_Grafik"), gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDButang_95959595seterusnyaObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length;i<l;++i) {
    if ( gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").getAnimationIndex() < 2 ) {
        isConditionTrue_0 = true;
        gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[k] = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i];
        ++k;
    }
}
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1 */
{for(var i = 0, len = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length ;i < len;++i) {
    gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").getAnimationIndex() + (1));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "../FYP1/Bunyi Klik ya dan tidak.mp3", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Nota_Grafik"), gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1);
gdjs.copyArray(runtimeScene.getObjects("butang_kembali"), gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDbutang_95959595kembaliObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length;i<l;++i) {
    if ( gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").getAnimationIndex() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[k] = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i];
        ++k;
    }
}
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1 */
{for(var i = 0, len = gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length ;i < len;++i) {
    gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1[i].getBehavior("Animation").getAnimationIndex() - (1));
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "../FYP1/Bunyi Klik ya dan tidak.mp3", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("butang_home"), gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Nota_32Misi_32MerdekaCode.mapOfGDgdjs_9546Nota_959532Misi_959532MerdekaCode_9546GDbutang_95959595homeObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "../FYP1/Bunyi Klik ya dan tidak.mp3", false, 50, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu misi merdeka", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Nota_32Misi_32MerdekaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects2.length = 0;

gdjs.Nota_32Misi_32MerdekaCode.eventsList0(runtimeScene);
gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBG_9595NOTAObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDNota_9595GrafikObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595kembaliObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButang_9595seterusnyaObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutang_9595homeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDE_9595buttonObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDexitObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595HomeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595NextObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDButton_9595BackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDtetapanObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDFadeBlackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDBackgroundTetapObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDHomeObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDnextObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbackObjects2.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects1.length = 0;
gdjs.Nota_32Misi_32MerdekaCode.GDbutton_9595bgObjects2.length = 0;


return;

}

gdjs['Nota_32Misi_32MerdekaCode'] = gdjs.Nota_32Misi_32MerdekaCode;
