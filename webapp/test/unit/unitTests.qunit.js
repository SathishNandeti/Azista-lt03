/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/zls03/zls03/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
