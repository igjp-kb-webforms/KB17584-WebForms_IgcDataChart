const sampleData = [
    { Date: "Jan 1, 2019", Revenue: 16914, Expenses: 10183 },
    { Date: "Mar 1, 2019", Revenue: 15077, Expenses: 12813 },
    { Date: "Jun 1, 2019", Revenue: 16886, Expenses: 14476 },
    { Date: "Sep 1, 2019", Revenue: 17652, Expenses: 11705 },
    { Date: "Jan 1, 2020", Revenue: 21082, Expenses: 14044 },
    { Date: "Mar 1, 2020", Revenue: 17737, Expenses: 12803 },
    { Date: "Jun 1, 2020", Revenue: 18687, Expenses: 13677 },
    { Date: "Sep 1, 2020", Revenue: 21470, Expenses: 13717 },
    { Date: "Jan 1, 2021", Revenue: 28072, Expenses: 17133 }
];

for (let i = 0; i < sampleData.length; i++) {
    const item = sampleData[i];
    item.Income = item.Revenue - item.Expenses;
    item.IncomePerRevenue = (item.Income / item.Revenue) * 100;
}

const chart = document.getElementById('chart');
chart.dataSource = sampleData;
chart.windowRect = { top: 0, left: 0, width: 0.5, height: 1 };