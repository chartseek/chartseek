// 添加你的JavaScript代码
// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化ECharts实例
    const chartDom = document.getElementById('mainChart');
    const myChart = echarts.init(chartDom, 'dark'); // 使用dark主题
    
    // 1. 生成示例图表（全球增材制造发展指数）
    function renderGlobalIndexChart() {
        const option = {
            title: {
                text: '全球增材制造发展指数 (2015-2024)',
                subtext: '数据来源：模拟公开数据',
                left: 'center',
                textStyle: { color: '#f1f5f9' }
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'cross' },
                formatter: function(params) {
                    let result = `<div style="font-weight:bold;">${params[0].axisValue}年</div>`;
                    params.forEach(item => {
                        const value = item.value.toLocaleString();
                        result += `<div>
                            <span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${item.color}"></span>
                            ${item.seriesName}: <b>${value}</b>
                        </div>`;
                    });
                    return result;
                }
            },
            legend: {
                data: ['AMERICAS', 'APEC', 'EMEA'],
                top: 40,
                textStyle: { color: '#94a3b8' }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '10%',
                top: '20%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
                axisLine: { lineStyle: { color: '#334155' } },
                axisLabel: { color: '#94a3b8' }
            },
            yAxis: {
                type: 'value',
                name: '发展指数',
                axisLine: { lineStyle: { color: '#334155' } },
                axisLabel: { color: '#94a3b8', formatter: '{value}' },
                splitLine: { lineStyle: { color: '#1e293b', type: 'dashed' } }
            },
            series: [
                {
                    name: 'AMERICAS',
                    type: 'line',
                    smooth: true,
                    lineStyle: { width: 4 },
                    symbolSize: 8,
                    data: [1200, 1800, 2200, 2800, 3200, 3500, 4200, 4800, 5200, 5800],
                    itemStyle: { color: '#3a86ff' },
                    emphasis: { focus: 'series' }
                },
                {
                    name: 'APEC',
                    type: 'line',
                    smooth: true,
                    lineStyle: { width: 4 },
                    symbolSize: 8,
                    data: [800, 1100, 1500, 1900, 2300, 2700, 3200, 3800, 4300, 4900],
                    itemStyle: { color: '#10b981' },
                    emphasis: { focus: 'series' }
                },
                {
                    name: 'EMEA',
                    type: 'line',
                    smooth: true,
                    lineStyle: { width: 4 },
                    symbolSize: 8,
                    data: [1000, 1400, 1800, 2300, 2800, 3100, 3500, 3900, 4400, 5000],
                    itemStyle: { color: '#8b5cf6' },
                    emphasis: { focus: 'series' }
                }
            ]
        };
        
        myChart.setOption(option);
        return option;
    }
    
    // 初始渲染图表
    let currentOption = renderGlobalIndexChart();
    
    // 2. “生成洞察图表”按钮事件
    document.getElementById('generateChart').addEventListener('click', function() {
        const domain = document.getElementById('domain').value;
        const region = document.getElementById('region').value;
        const metric = document.getElementById('metric').value;
        
        // 根据选择更新图表标题
        const domainText = document.getElementById('domain').options[document.getElementById('domain').selectedIndex].text;
        const regionText = document.getElementById('region').options[document.getElementById('region').selectedIndex].text;
        const metricText = document.getElementById('metric').options[document.getElementById('metric').selectedIndex].text;
        
        document.getElementById('chartTitle').textContent = `${regionText}${domainText}${metricText}`;
        
        // 这里可以添加实际的数据请求逻辑
        // 现在先显示一个加载效果，然后更新图表
        myChart.showLoading();
        
        setTimeout(() => {
            // 模拟获取数据后更新图表
            currentOption.title.text = `${regionText}${domainText}${metricText}`;
            myChart.hideLoading();
            myChart.setOption(currentOption);
            
            // 简单提示
            alert(`已根据您的选择生成图表！\n领域：${domainText}\n地区：${regionText}\n指标：${metricText}\n\n（此演示使用模拟数据，实际开发中将连接真实数据源。）`);
        }, 800);
    });
    
    // 3. 全局搜索功能
    document.querySelector('.btn-search').addEventListener('click', performSearch);
    document.getElementById('globalSearch').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });
    
    function performSearch() {
        const query = document.getElementById('globalSearch').value.trim();
        if (!query) return;
        
        alert(`正在智能检索: "${query}"\n\n（此演示中搜索功能已触发，实际开发中将连接到Elasticsearch后端进行全文检索。）`);
        
        // 这里可以添加实际搜索逻辑
        // 例如：fetch(`/api/search?q=${query}`).then(...)
    }
    
    // 4. 重置筛选器
    document.getElementById('resetFilters').addEventListener('click', function() {
        document.getElementById('domain').selectedIndex = 0;
        document.getElementById('region').selectedIndex = 0;
        document.getElementById('metric').selectedIndex = 0;
        document.getElementById('chartTitle').textContent = '全球增材制造发展指数';
        
        // 重置图表到初始状态
        renderGlobalIndexChart();
    });
    
    // 5. 快速示例链接
    document.querySelectorAll('.quick-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const domain = this.dataset.domain;
            const region = this.dataset.region;
            const metric = this.dataset.metric;
            
            // 设置筛选器
            document.getElementById('domain').value = domain;
            document.getElementById('region').value = region;
            document.getElementById('metric').value = metric;
            
            // 模拟点击生成按钮
            document.getElementById('generateChart').click();
        });
    });
    
    // 6. 图表操作按钮
    document.getElementById('toggleView').addEventListener('click', function() {
        // 切换图表类型示例（折线图/柱状图）
        const series = currentOption.series;
        const newType = series[0].type === 'line' ? 'bar' : 'line';
        
        series.forEach(s => {
            s.type = newType;
        });
        
        currentOption.title.text += ` (${newType === 'bar' ? '柱状图' : '折线图'})`;
        myChart.setOption(currentOption);
        
        this.innerHTML = `<i class="fas fa-exchange-alt"></i> 切换为${newType === 'bar' ? '折线图' : '柱状图'}`;
    });
    
    document.getElementById('downloadChart').addEventListener('click', function() {
        // 下载图表为图片
        const url = myChart.getDataURL({
            type: 'png',
            pixelRatio: 2,
            backgroundColor: '#1e293b'
        });
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `ChartSeek_${new Date().toISOString().slice(0,10)}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
    
    // 7. 图表点击事件（下钻示例）
    myChart.on('click', function(params) {
        if (params.seriesType === 'line') {
            alert(`点击下钻提示：\n您点击了 ${params.seriesName} 在 ${params.name} 年的数据点。\n\n实际开发中，这将触发下钻查询，加载该地区/年份的公司列表或详细指标。`);
            
            // 这里可以添加下钻逻辑，例如：
            // window.location.href = `/drill-down?region=${params.seriesName}&year=${params.name}`;
        }
    });
    
    // 窗口大小变化时调整图表
    window.addEventListener('resize', function() {
        myChart.resize();
    });
});