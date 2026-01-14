<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="WebForm1.aspx.cs" Inherits="WebForms_IgcDataChart.WebForm1" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title></title>
</head>
<body>
    <form id="form1" runat="server">
        <igc-data-chart id="chart" width="800px" height="500px"
            horizontal-view-scrollbar-mode="persistent"
            is-horizontal-zoom-enabled="true">
            <igc-category-x-axis id="xAxis" name="xAxis" label="Date" overlap="0" gap="0.1" use-clustering-mode="true"></igc-category-x-axis>
            <igc-numeric-y-axis id="yAxis" name="yAxis" minimum-value="0">
            </igc-numeric-y-axis>
            <igc-numeric-y-axis id="yAxis2" name="yAxis2" minimum-value="0" label-location="OutsideRight" label-horizontal-alignment="Left">
            </igc-numeric-y-axis>
            <igc-column-series name="series1" x-axis-name="xAxis" y-axis-name="yAxis" value-member-path="Revenue"
                title="Revenue" marker-type="Hidden">
            </igc-column-series>
            <igc-column-series name="series2" x-axis-name="xAxis" y-axis-name="yAxis" value-member-path="Expenses"
                title="Expenses" marker-type="Hidden">
            </igc-column-series>
            <igc-line-series name="series3" x-axis-name="xAxis" y-axis-name="yAxis2" value-member-path="IncomePerRevenue"
                title="Income / Revenue %" marker-type="Circle">
            </igc-line-series>
        </igc-data-chart>

        <script type="module" src="Scripts/dist/app.js"></script>
        <script type="module" src="Scripts/JavaScript.js"></script>
    </form>
</body>
</html>
