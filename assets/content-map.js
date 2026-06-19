const contentMap = {
  sections: [
    {
      id: "home",
      title: "首页",
      keywords: ["亚博体育", "体育赛事", "首页推荐"],
      content: "欢迎来到亚博体育，获取最新体育资讯与赛事信息。"
    },
    {
      id: "live",
      title: "直播",
      keywords: ["亚博体育", "直播", "实时比分"],
      content: "观看实时体育直播，掌握第一手比赛动态。"
    },
    {
      id: "results",
      title: "赛果",
      keywords: ["亚博体育", "赛果", "比赛结果"],
      content: "查询历史比赛结果与数据统计。"
    },
    {
      id: "news",
      title: "新闻",
      keywords: ["亚博体育", "新闻", "体育资讯"],
      content: "阅读最新体育新闻与深度报道。"
    }
  ],
  tags: ["亚博体育", "足球", "篮球", "网球", "电竞", "赛事分析"],
  siteUrl: "https://cn-official-yabo.com"
};

function searchContent(query) {
  const lowerQuery = query.toLowerCase();
  const results = [];

  for (const section of contentMap.sections) {
    const matchTitle = section.title.toLowerCase().includes(lowerQuery);
    const matchKeywords = section.keywords.some(keyword =>
      keyword.toLowerCase().includes(lowerQuery)
    );
    const matchContent = section.content.toLowerCase().includes(lowerQuery);

    if (matchTitle || matchKeywords || matchContent) {
      results.push({
        sectionId: section.id,
        title: section.title,
        snippet: section.content.substring(0, 80) + (section.content.length > 80 ? "..." : ""),
        relevance: (matchTitle ? 3 : 0) + (matchKeywords ? 2 : 0) + (matchContent ? 1 : 0)
      });
    }
  }

  results.sort((a, b) => b.relevance - a.relevance);
  return results;
}

function filterByTag(tag) {
  const lowerTag = tag.toLowerCase();
  return contentMap.sections.filter(section =>
    section.keywords.some(keyword => keyword.toLowerCase().includes(lowerTag))
  ).map(section => ({
    sectionId: section.id,
    title: section.title
  }));
}

function getSectionById(id) {
  return contentMap.sections.find(section => section.id === id) || null;
}

function getSiteInfo() {
  return {
    url: contentMap.siteUrl,
    tags: contentMap.tags,
    sectionCount: contentMap.sections.length
  };
}