export const categories = [
  { key: 'all', label: '全部作品' },
  { key: 'oil', label: '油画 / 丙烯' },
  { key: 'sketch', label: '素描 / 速写' },
  { key: 'digital', label: '数码艺术' },
  { key: 'watercolor', label: '水彩' },
  { key: 'architecture', label: '建筑表现' }
];

export const artworks = [
  {
    id: '1',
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
    id: '2',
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
    id: '3',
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
    id: '4',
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
    id: '5',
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
    id: '6',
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

export const personalInfo = {
  name: '崔金林',
  englishName: 'CUI JIN-LIN',
  alias: 'ARTNH',
  title: '空间设计师 / 环境设计探索者',
  university: '陕西理工大学艺术学院',
  major: '环境设计专业',
  bio: '致力于通过光影、材质与空间几何的重构，探索空间与人、自然之间的诗意对话。求学经历中完成了从传统美术造型到数字化空间设计与建筑表现的融合实践。',
  email: 'cui@artnh.cn',
  wechat: 'ArtNh_Cui',
  location: '中国 · 陕西',
  skills: [
    { name: '三维空间建模', details: 'SketchUp / 3ds Max / Rhinoceros', value: '90%' },
    { name: '渲染与光影表现', details: 'V-Ray / Lumion / Corona Renderer', value: '85%' },
    { name: '图像与数码插画', details: 'Photoshop / Procreate', value: '88%' },
    { name: '工程与规范制图', details: 'AutoCAD', value: '80%' }
  ],
  education: [
    {
      year: '2022 - 2026',
      school: '陕西理工大学艺术学院',
      major: '环境设计专业 (学士学位)',
      desc: '主修课程：室内设计、景观设计、手绘空间表现、建筑初步、中外建筑史。在学期间多次获得校级优秀方案设计奖。'
    }
  ],
  exhibitions: [
    {
      year: '2025',
      title: '《潮汐》— 毕业设计作品展',
      desc: '利用丙烯结合塑形膏探索自然流体形态的空间感受，获得毕业创作优秀作品提名。'
    },
    {
      year: '2024',
      title: '《筑影空间》— 环艺空间表现优秀作品联展',
      desc: '设计极简混凝土结构光影方案，以针管笔与马克笔呈现，获得一等奖并留校展出。'
    }
  ]
};
