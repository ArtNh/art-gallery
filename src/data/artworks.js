export const categories = [
  { key: 'all', label: '全部作品' },
  { key: 'layout', label: '版式设计' },
  { key: 'oil', label: '油画 / 丙烯' },
  { key: 'sketch', label: '素描 / 速写' },
  { key: 'digital', label: '数码艺术' },
  { key: 'watercolor', label: '水彩' },
  { key: 'architecture', label: '建筑表现' }
];

// 固定在主页的 6 幅封面画作 (生成占位图)
export const coverArtworks = [
  {
    id: 'cover-1',
    title: '暮色山湖 (Misty Lake at Dusk)',
    category: '油画 / 丙烯',
    categoryKey: 'oil',
    image: '/assets/oil_painting_landscape.png',
    year: '2023',
    medium: '布面油画 (Oil on Canvas)',
    dimensions: '60 x 80 cm',
    description: '大二时期风景写生作品。捕捉了黄昏时分笼罩在薄雾中的群山与静谧的湖泊。通过冷调的蓝色与灰色，表现山峦的虚实交界与水面的微光倒影，营造出静谧、略带忧郁的自然氛围。'
  },
  {
    id: 'cover-2',
    title: '面容 (The Expression of Charcoal)',
    category: '素描 / 速写',
    categoryKey: 'sketch',
    image: '/assets/sketch_charcoal_portrait.png',
    year: '2022',
    medium: '素描纸、纸笔、炭笔 (Charcoal on Paper)',
    dimensions: 'A3 (29.7 x 42 cm)',
    description: '大一造型基础课习作。着重于面部结构的严谨刻画与木炭粗犷肌理的结合。通过强烈的明暗对比和清晰的排线，表现人物神态中的深邃与沉思，力求在传统学术素描中融入现代表现主义的质感。'
  },
  {
    id: 'cover-3',
    title: '雨夜霓虹 (Neon Rain)',
    category: '数码艺术',
    categoryKey: 'digital',
    image: '/assets/digital_concept_art_city.png',
    year: '2025',
    medium: '数码插画 (Digital Painting - Photoshop)',
    dimensions: '4000 x 3000 px',
    description: '大三视觉传达尝试。概念设计作品，描绘了雨夜中充满未来科幻质感的都市街景。霓虹的冷蓝与暖紫在潮湿的路面上反射重叠，雨滴与水雾虚化了远景的轮廓，探讨科技繁荣背后的孤独感。'
  },
  {
    id: 'cover-4',
    title: '草木私语 (Eucalyptus and Wildflowers)',
    category: '水彩',
    categoryKey: 'watercolor',
    image: '/assets/watercolor_botanical.png',
    year: '2024',
    medium: '阿诗手工水彩纸、温莎牛顿水彩 (Watercolor on Paper)',
    dimensions: '30 x 40 cm',
    description: '大三植物写生。这是一幅追求“留白”美学的植物插画，以低饱和度的灰绿与茶色为主调。通过干湿画法的结合，展现尤加利叶与野花的精致细节与自然风干后的枯寂感，追求画面的通透与呼吸感。'
  },
  {
    id: 'cover-5',
    title: '筑影空间 (Constructed Shadows)',
    category: '建筑表现',
    categoryKey: 'architecture',
    image: '/assets/architectural_sketch_interior.png',
    year: '2024',
    medium: '绘图纸、针管笔、灰色系马克笔 (Ink and Marker on Paper)',
    dimensions: 'A4 (21 x 29.7 cm)',
    description: '环境设计专业课程作业。透视空间表现图，描绘了一个现代极简主义的清水混凝土室内。巨大的挑高与落地的玻璃窗引入了倾斜的光束，形成具有几何张力的投影，表达空间与光影的对话关系。'
  },
  {
    id: 'cover-6',
    title: '潮汐 (Stormy Tides)',
    category: '油画 / 丙烯',
    categoryKey: 'oil',
    image: '/assets/abstract_acrylic_waves.png',
    year: '2025',
    medium: '木板丙烯、塑形膏、金属箔 (Acrylic and Mixed Media on Panel)',
    dimensions: '80 x 100 cm',
    description: '毕业创作实验性作品。一幅半抽象的丙烯混合介质画，灵感来自暴风雨中的海浪。使用塑形膏堆砌出厚重的肌理，以普鲁士蓝 and 群青为基调，局部的银箔在不同光线下折射出微光，捕捉力量与流动感的瞬间。'
  }
];

// 展示在“作品画廊”中的实际设计作品 (用户版式设计作品)
export const artworks = [
  {
    id: 'layout-1',
    title: '费加罗夫人 · 拼贴女像',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/费加罗夫人_拼贴女像_版式.jpg',
    year: '2025',
    medium: '报刊剪贴、杂志排版 (Paper Collage & Layout)',
    dimensions: '29.7 x 42 cm',
    description: '使用《Madame Figaro》杂志封面及插图进行的手工作品。将古典感女像与粗犷撕裂的灰黑纸张相结合，辅以精致的无衬线排版，构建具有视觉张力的时尚前卫艺术版式。'
  },
  {
    id: 'layout-2',
    title: '网格拼贴 · 蓝色调图文设计',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/网格拼贴_蓝色调图文设计_版式.jpg',
    year: '2025',
    medium: '数码拼贴、平面排版 (Digital Grid Collage & Layout)',
    dimensions: '29.7 x 42 cm',
    description: '以几何网格为核心的视觉实验。解构古典雕塑、自然肌理与大面积高饱和度冰蓝色块，叠加硬朗的金色“DESIGN”字形，展现数字媒介下的秩序美学与艺术解构。'
  },
  {
    id: 'layout-3',
    title: '路布廷唇膏 · 剪报复古拼贴',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/路布廷唇膏_剪报复古拼贴_版式.jpg',
    year: '2025',
    medium: '经典报纸、艺术字剪贴 (Vintage Newspaper Collage)',
    dimensions: '29.7 x 42 cm',
    description: '时尚商业与波普艺术的交汇。将 Christian Louboutin 经典红金唇膏与复古英文报纸、红心涂鸦和各大品牌名称纸条错落排版，产生极强的拼贴感与现代都市时尚氛围。'
  },
  {
    id: 'layout-4',
    title: '飞盘主题 · 绿色调拼贴',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/飞盘主题_绿色调拼贴_版式.jpg',
    year: '2026',
    medium: '插画设计、多重肌理拼接 (Illustration & Collage)',
    dimensions: '29.7 x 42 cm',
    description: '以“极限飞盘 (Ultimate Frisbee)”为主题的多板块视觉拼贴。上部为漫步原野的静态摄影，左下为绿色手绘运动插画，右侧结合插图与深绿几何山峦，用不同媒介的并置表达活力与自然的平衡。'
  },
  {
    id: 'layout-5',
    title: '秀场模特 · 砖墙外景拼贴',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/秀场模特_砖墙外景拼贴_版式.jpg',
    year: '2025',
    medium: '时尚摄影、纸张拼接 (Fashion Photography Layout)',
    dimensions: '29.7 x 42 cm',
    description: '秀场摄影与日常砖墙背景的对比拼接。左侧平铺三个不同款式的时装模特走秀照，右侧则以大幅红色砖墙为底，烘托出金发模特手持 LV 提包的街头走秀质感，探索高端时尚与粗粝工业风的碰撞。'
  },
  {
    id: 'layout-6',
    title: '迪奥与红粉礼服 · 复古剪报拼贴',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/迪奥与红粉礼服_复古剪报拼贴_版式.jpg',
    year: '2025',
    medium: '报刊剪纸、经典服饰拼贴 (Vintage Dior & Dress Collage)',
    dimensions: '29.7 x 42 cm',
    description: '关于高级定制服饰的致敬之作。顶部为牛皮纸质感的“Original Graphing Collection”标题，上方为克里斯汀·迪奥在花园中的历史黑白照片，下方则为穿着晕染红粉礼服的模特肖像，带出强烈的典雅韵味。'
  },
  {
    id: 'layout-7',
    title: '经典将映 · 艺术舞者与黑白人像拼贴',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/经典将映_艺术舞者与黑白人像拼贴_版式.jpg',
    year: '2026',
    medium: '混合材质拼贴、平面排版 (Mixed Media Layout)',
    dimensions: '29.7 x 42 cm',
    description: '肢体律动与静态肖像的有机融合。上方展示舞者多维度的动态分解渲染图，左下是穿着白衬衫打黑领带的经典黑白人像，右下配以身背电吉他的乐手背景，构建出极具艺术律动感的静态版面。'
  },
  {
    id: 'layout-8',
    title: '费加罗拼贴 · 艺术字与女孩人像',
    category: '版式设计',
    categoryKey: 'layout',
    image: '/assets/费加罗拼贴_艺术字与女孩人像_版式.jpg',
    year: '2026',
    medium: '字母撕纸、纪实摄影 (Typography & Photo Collage)',
    dimensions: '29.7 x 42 cm',
    description: '以“解构文字”为设计核心的视觉艺术。利用倾斜、放射状排开的各种黑白报纸剪字（如“ZENITH”、“RAINBOW”、“FIGARO”）包裹着左边卧姿少女的纪实照片，呈现出一种意识流式的青春情绪表达。'
  }
];
