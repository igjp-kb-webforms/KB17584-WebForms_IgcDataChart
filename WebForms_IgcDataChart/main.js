import { ModuleManager } from "igniteui-webcomponents-core";
import {
    IgcCalloutLayerModule,
    IgcDataChartAnnotationModule,
    IgcDataChartCategoryCoreModule,
    IgcNumberAbbreviatorModule,
    IgcDataChartCategoryModule,
    IgcDataChartCoreModule,
    IgcDataChartInteractivityModule,
    IgcLegendModule
} from "igniteui-webcomponents-charts";

ModuleManager.register(
    IgcDataChartCoreModule,
    IgcDataChartCategoryCoreModule,
    IgcDataChartCategoryModule,
    IgcDataChartInteractivityModule,
    IgcDataChartAnnotationModule,
    IgcCalloutLayerModule,
    IgcNumberAbbreviatorModule,
    IgcLegendModule
);