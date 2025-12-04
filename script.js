// DOM元素
const newsList = document.getElementById('newsList');
const newsDetail = document.getElementById('newsDetail');
const detailContent = document.getElementById('detailContent');
const relatedList = document.getElementById('relatedList');
const backBtn = document.getElementById('backBtn');
const regionSelect = document.getElementById('region');
const fieldSelect = document.getElementById('field');
const industrySelect = document.getElementById('industry');
const blurBackground = document.getElementById('blurBackground');
const originalModal = document.getElementById('originalModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

// 当前显示的新闻列表
let currentNews = [];
// 当前查看的新闻
let currentViewingNews = null;
// 自动更新标志位
let autoUpdateEnabled = true;
// 更新定时器
let updateTimer = null;

// 模拟实时新闻数据生成
function generateMockNews() {
    const regions = ['亚洲', '欧洲', '北美洲', '南美洲', '非洲', '大洋洲', '南极洲'];
    const fields = ['科技', '财经', '体育', '娱乐', '教育', '健康', '环境'];
    const industries = ['互联网', '金融', '制造业', '医疗', '媒体', '教育', '体育'];
    // 各国权威媒体信源
    const sources = [
        // 中国
        '新华社', '人民日报', '中央电视台', '中国日报',
        // 美国
        '纽约时报', '华盛顿邮报', '华尔街日报', '美联社',
        // 英国
        '泰晤士报', '卫报', '金融时报', '路透社',
        // 法国
        '费加罗报', '世界报',
        // 德国
        '明镜周刊', '图片报',
        // 日本
        '读卖新闻', '朝日新闻',
        // 俄罗斯
        '今日俄罗斯', '塔斯社',
        // 其他
        '法新社', '共同社', '彭博社'
    ];
    
    // 生成新闻图片URL
    const generateImageUrl = function() {
        const imageIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const randomId = imageIds[Math.floor(Math.random() * imageIds.length)];
        return 'https://picsum.photos/id/' + randomId + '/800/400';
    };
    
    // 生成模拟原链接
    const generateOriginalUrl = function(source) {
        // 根据不同信源生成不同的域名
        const domainMap = {
            '新华社': 'xinhuanet.com',
            '人民日报': 'people.com.cn',
            '中央电视台': 'cctv.com',
            '中国日报': 'chinadaily.com.cn',
            '纽约时报': 'nytimes.com',
            '华盛顿邮报': 'washingtonpost.com',
            '华尔街日报': 'wsj.com',
            '美联社': 'apnews.com',
            '泰晤士报': 'thetimes.co.uk',
            '卫报': 'theguardian.com',
            '金融时报': 'ft.com',
            '路透社': 'reuters.com',
            '费加罗报': 'lefigaro.fr',
            '世界报': 'lemonde.fr',
            '明镜周刊': 'spiegel.de',
            '图片报': 'bild.de',
            '读卖新闻': 'yomiuri.co.jp',
            '朝日新闻': 'asahi.com',
            '今日俄罗斯': 'rt.com',
            '塔斯社': 'tass.com',
            '法新社': 'afp.com',
            '共同社': 'kyodonews.net',
            '彭博社': 'bloomberg.com'
        };
        
        const domain = domainMap[source] || 'news.example.com';
        return 'https://' + domain + '/article/' + Math.floor(Math.random() * 1000000);
    };
    
    // 生成模拟新闻
    const news = [];
    for (let i = 1; i <= 20; i++) {
        const hasImage = Math.random() > 0.3; // 70%的新闻有图片
        const hasChart = Math.random() > 0.7; // 30%的新闻有图表
        const source = sources[Math.floor(Math.random() * sources.length)];
        const originalTitle = 'Breaking News: ' + fields[Math.floor(Math.random() * fields.length)] + ' Update ' + i;
        
        news.push({
            id: i,
            title: fields[Math.floor(Math.random() * fields.length)] + '领域重大突破，' + regions[Math.floor(Math.random() * regions.length)] + '引领全球发展',
            originalTitle: originalTitle,
            content: '近日，' + regions[Math.floor(Math.random() * regions.length)] + '在' + fields[Math.floor(Math.random() * fields.length)] + '领域取得重大突破，引起了全球范围内的广泛关注。\n\n据' + source + '报道，这一突破将对' + industries[Math.floor(Math.random() * industries.length)] + '行业产生深远影响，预计将推动相关产业实现跨越式发展。\n\n专家表示，这一成果的取得得益于长期的科研投入和国际合作，标志着该领域的发展进入了一个新阶段。未来，随着技术的不断成熟和应用范围的扩大，将为人类社会带来更多福祉。',
            originalContent: 'Breaking news from ' + regions[Math.floor(Math.random() * regions.length)] + ': A major breakthrough in the ' + fields[Math.floor(Math.random() * fields.length)] + ' field has been announced, attracting widespread attention globally.\n\nAccording to ' + source + ', this breakthrough will have a profound impact on the ' + industries[Math.floor(Math.random() * industries.length)] + ' industry, expected to drive leapfrog development in related sectors.\n\nExperts say this achievement is due to long-term research investment and international cooperation, marking a new stage in the development of this field. In the future, with the continuous maturity of technology and expansion of application scope, it will bring more benefits to human society.',
            excerpt: fields[Math.floor(Math.random() * fields.length)] + '领域取得重大突破，将对全球' + industries[Math.floor(Math.random() * industries.length)] + '行业产生深远影响。',
            region: regions[Math.floor(Math.random() * regions.length)],
            field: fields[Math.floor(Math.random() * fields.length)],
            industry: industries[Math.floor(Math.random() * industries.length)],
            date: new Date().toISOString().split('T')[0],
            source: source,
            image: hasImage ? generateImageUrl() : null,
            chart: hasChart ? generateImageUrl() : null,
            originalUrl: generateOriginalUrl(source) // 添加原链接字段
        });
    }
    
    return news;
}

// 初始化页面
function init() {
    // 生成模拟新闻数据
    currentNews = generateMockNews();
    renderNewsList(currentNews);
    addEventListeners();
    
    // 启动自动更新定时器
    startAutoUpdate();
}

// 启动自动更新
function startAutoUpdate() {
    if (updateTimer) {
        clearInterval(updateTimer);
    }
    autoUpdateEnabled = true;
    updateTimer = setInterval(function() {
        if (autoUpdateEnabled) {
            updateNews();
        }
    }, 30000);
}

// 暂停自动更新
function pauseAutoUpdate() {
    autoUpdateEnabled = false;
}

// 更新新闻
function updateNews() {
    const newNews = generateMockNews();
    currentNews = newNews;
    renderNewsList(currentNews);
}

// 添加事件监听器
function addEventListeners() {
    // 筛选条件变化事件
    regionSelect.addEventListener('change', handleFilterChange);
    fieldSelect.addEventListener('change', handleFilterChange);
    industrySelect.addEventListener('change', handleFilterChange);
    
    // 返回按钮事件
    backBtn.addEventListener('click', goBackToList);
    
    // 模态框事件
    closeModal.addEventListener('click', closeOriginalModal);
    blurBackground.addEventListener('click', closeOriginalModal);
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && originalModal.classList.contains('active')) {
            closeOriginalModal();
        }
    });
}

// 处理筛选条件变化
function handleFilterChange() {
    const region = regionSelect.value;
    const field = fieldSelect.value;
    const industry = industrySelect.value;
    
    // 筛选新闻
    const filteredNews = currentNews.filter(function(news) {
        return (!region || news.region === region) &&
               (!field || news.field === field) &&
               (!industry || news.industry === industry);
    });
    
    // 重新渲染新闻列表
    renderNewsList(filteredNews);
}

// 渲染新闻列表
function renderNewsList(news) {
    if (news.length === 0) {
        newsList.innerHTML = '<div class="empty-state"><div class="icon">📰</div><p>暂无符合条件的新闻</p></div>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < news.length; i++) {
        const item = news[i];
        html += '<div class="news-card" data-id="' + item.id + '">';
        html += '<div class="card-header">';
        if (item.image) {
            html += '<img src="' + item.image + '" alt="新闻图片" style="width: 100%; height: 100%; object-fit: cover;">';
        } else {
            html += getNewsIcon(item.field);
        }
        html += '</div>';
        html += '<div class="card-content">';
        html += '<h3 class="card-title">' + item.title + '</h3>';
        html += '<div class="card-meta">';
        html += '<span>' + item.region + '</span>';
        html += '<span>' + item.field + '</span>';
        html += '<span>' + item.industry + '</span>';
        html += '<span>' + item.date + '</span>';
        html += '</div>';
        html += '<p class="card-excerpt">' + item.excerpt + '</p>';
        html += '</div>';
        html += '</div>';
    }
    
    newsList.innerHTML = html;
    
    // 为新闻卡片添加点击事件
    const cards = document.querySelectorAll('.news-card');
    for (let i = 0; i < cards.length; i++) {
        cards[i].addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            showNewsDetail(id);
        });
    }
    
    // 添加文字动画
    animateText();
}

// 获取新闻领域对应的图标
function getNewsIcon(field) {
    const iconMap = {
        '科技': '🔬',
        '财经': '💰',
        '体育': '⚽',
        '娱乐': '🎬',
        '教育': '📚',
        '健康': '🏥',
        '环境': '🌍'
    };
    return iconMap[field] || '📰';
}

// 显示新闻详情
function showNewsDetail(id) {
    const news = currentNews.find(function(item) {
        return item.id === id;
    });
    if (!news) return;
    
    currentViewingNews = news;
    
    // 暂停自动更新
    pauseAutoUpdate();
    
    // 隐藏新闻列表，显示新闻详情
    newsList.style.display = 'none';
    newsDetail.style.display = 'block';
    
    // 构建新闻详情内容
    let contentHtml = '<h1 class="detail-title text-animation">' + news.title + '</h1>';
    contentHtml += '<div class="original-title text-animation">' + news.originalTitle + '</div>';
    contentHtml += '<div class="detail-meta">';
    contentHtml += '<span class="text-animation">' + news.region + '</span>';
    contentHtml += '<span class="text-animation">' + news.field + '</span>';
    contentHtml += '<span class="text-animation">' + news.industry + '</span>';
    contentHtml += '<span class="text-animation">' + news.date + '</span>';
    contentHtml += '<span class="text-animation">' + news.source + '</span>';
    contentHtml += '</div>';
    contentHtml += '<div class="detail-body">';
    
    // 添加新闻图片
    if (news.image) {
        contentHtml += '<img src="' + news.image + '" alt="新闻图片" class="news-image text-animation">';
    }
    
    // 添加新闻内容
    const paragraphs = news.content.split('\n\n');
    for (let i = 0; i < paragraphs.length; i++) {
        contentHtml += '<p class="text-animation">' + paragraphs[i] + '</p>';
    }
    
    // 添加新闻图表
    if (news.chart) {
        contentHtml += '<img src="' + news.chart + '" alt="新闻图表" class="news-chart text-animation">';
    }
    
    // 添加原链接
    contentHtml += '<div class="news-original-url text-animation">';
    contentHtml += '原文链接：<a href="' + news.originalUrl + '" target="_blank" rel="noopener noreferrer">' + news.originalUrl + '</a>';
    contentHtml += '</div>';
    
    // 添加查看原文按钮
    contentHtml += '<button class="view-original-btn text-animation" onclick="openOriginalModal()">查看原文</button>';
    contentHtml += '</div>';
    
    // 渲染新闻详情
    detailContent.innerHTML = contentHtml;
    
    // 渲染关联新闻
    renderRelatedNews();
    
    // 添加文字动画
    setTimeout(animateText, 100);
}

// 渲染关联新闻
function renderRelatedNews() {
    // 筛选关联新闻（相同领域或行业，排除当前新闻）
    const relatedNews = currentNews.filter(function(news) {
        return news.id !== currentViewingNews.id && 
               (news.field === currentViewingNews.field || news.industry === currentViewingNews.industry);
    }).slice(0, 5);
    
    let relatedHtml = '';
    for (let i = 0; i < relatedNews.length; i++) {
        const news = relatedNews[i];
        relatedHtml += '<li class="text-animation" data-id="' + news.id + '">';
        relatedHtml += '<a href="javascript:void(0)">' + news.title + '</a>';
        relatedHtml += '</li>';
    }
    
    relatedList.innerHTML = relatedHtml;
    
    // 为关联新闻添加点击事件
    const relatedItems = document.querySelectorAll('.related-list li');
    for (let i = 0; i < relatedItems.length; i++) {
        relatedItems[i].addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            showNewsDetail(id);
        });
    }
}

// 返回新闻列表
function goBackToList() {
    // 添加淡出动画
    newsDetail.style.opacity = '0';
    
    setTimeout(function() {
        // 隐藏新闻详情，显示新闻列表
        newsDetail.style.display = 'none';
        newsList.style.display = 'grid';
        newsDetail.style.opacity = '1';
        
        // 恢复自动更新
        autoUpdateEnabled = true;
        
        // 重新添加动画效果
        animateText();
    }, 500);
}

// 打开原文模态框
function openOriginalModal() {
    if (!currentViewingNews) return;
    
    // 设置模态框内容
    let modalHtml = '<h3>' + currentViewingNews.originalTitle + '</h3>';
    const paragraphs = currentViewingNews.originalContent.split('\n\n');
    for (let i = 0; i < paragraphs.length; i++) {
        modalHtml += '<p>' + paragraphs[i] + '</p>';
    }
    
    modalBody.innerHTML = modalHtml;
    
    // 显示模态框和模糊背景
    blurBackground.classList.add('active');
    originalModal.classList.add('active');
}

// 关闭原文模态框
function closeOriginalModal() {
    // 隐藏模态框和模糊背景
    blurBackground.classList.remove('active');
    originalModal.classList.remove('active');
}

// 文字逐字动画
function animateText() {
    const textElements = document.querySelectorAll('.text-animation');
    
    for (let i = 0; i < textElements.length; i++) {
        const element = textElements[i];
        // 重置动画
        element.classList.remove('animate');
        
        // 触发回流
        element.offsetWidth;
        
        // 添加动画类，实现逐字甩尾效果
        setTimeout(function() {
            element.classList.add('animate');
        }, i * 50);
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);
