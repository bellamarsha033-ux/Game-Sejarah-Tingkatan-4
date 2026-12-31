gdjs.itemCode = {};
gdjs.itemCode.localVariables = [];
gdjs.itemCode.idToCallbackMap = new Map();


gdjs.itemCode.eventsList0 = function(runtimeScene) {

};

gdjs.itemCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.itemCode.eventsList0(runtimeScene);


return;

}

gdjs['itemCode'] = gdjs.itemCode;
