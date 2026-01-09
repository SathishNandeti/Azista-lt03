sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ndc/BarcodeScanner",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (
    Controller,
    BarcodeScanner,
    MessageToast,
    JSONModel
) {
    "use strict";

    return Controller.extend("com.zls03.zls03.controller.HomePage", {


        onInit: function () {

            this.getView().setModel(new JSONModel({ results: [] }));



        },
        onAfterRendering: function () {
            var oStorageBinInput = this.byId("idStorageBin");
            if (oStorageBinInput) {
                oStorageBinInput.focus();
            }
        },



        onSubmit: function () {
            this.onSearch();
            // this.byId("idStorageBin").setValue("");
            // this.byId("idStorageType").setValue("");

            this.byId("idStorageBin").focus();
        },

        //  Scanner Function
        onScanStorageBin: function () {
            var that = this;

            BarcodeScanner.scan(
                function (oResult) {
                    if (!oResult.cancelled) {
                        // Set scanned value to Storage Bin input
                        that.byId("idStorageBin").setValue(oResult.text);

                        MessageToast.show("Scanned: " + oResult.text);

                        // OPTIONAL: Auto-search after scan
                        that.onSearch();
                    }
                },
                function (oError) {
                    MessageToast.show("Scanning failed");
                }
            );
        },

        // Manual / Scan Search (Common)
        onSearch: function () {
            var oView = this.getView();
            var oODataModel = this.getOwnerComponent().getModel();

            var sStorageType = oView.byId("idStorageType").getValue();
            var sStorageBin = oView.byId("idStorageBin").getValue();

            if (!sStorageType || !sStorageBin) {
                MessageToast.show("Enter Storage Type and Storage Bin");
                return;
            }

            // Correct OData filter (STRING SAFE)
            var sFilter =
                "Lgtyp eq '" + sStorageType + "' and " +
                "Lgpla eq '" + sStorageBin + "'";

            oODataModel.read("/LQUASet", {
                urlParameters: {
                    "$filter": sFilter
                },
                success: function (oData) {
                    oView.getModel().setProperty("/results", oData.results);
                    // MessageToast.show("Data ");
                },
                error: function (oError) {
                    MessageToast.show("Invalid Storage Type or Storage Bin");
                    console.error(oError);
                }
            });
        }
    });
});
