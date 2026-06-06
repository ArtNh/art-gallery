import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSETS_DIR = path.join(__dirname, '../public/assets');
const OUTPUT_FILE = path.join(__dirname, '../src/data/artworks.js');

const categories = [
  { key: 'all', label: '全部作品' },
  { key: 'space-architecture', label: '空间与建筑表现' },
  { key: 'design-composition', label: '设计基础与构成' },
  { key: 'fine-art-sketch', label: '传统绘画与造型' },
  { key: 'layout-digital', label: '版式与数码艺术' },
  { key: 'high-school', label: '早期与高中作品' }
];

function getFilesRecursively(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      getFilesRecursively(filePath, fileList);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
        fileList.push(filePath);
      }
    }
  });
  return fileList;
}

const allFilePaths = getFilesRecursively(ASSETS_DIR);
const artworks = [];

let idCounter = 1;

allFilePaths.forEach(filePath => {
  const relativePath = path.relative(path.join(__dirname, '../public'), filePath).replace(/\\/g, '/');
  const filename = path.basename(filePath);
  const parentFolder = path.basename(path.dirname(filePath));
  
  // Ignore homepage hero image
  if (filename.includes('homepage_hero')) {
    return;
  }

  let title = path.parse(filename).name;
  let categoryKey = 'other';
  let category = '其他作品';
  let medium = '综合介质';
  let dimensions = 'A4';
  let year = '2024';
  let description = '';

  // Determine category and categoryKey
  if (parentFolder === '建筑速写' || filename === '立体画.jpg') {
    categoryKey = 'space-architecture';
    category = '空间与建筑表现';
  } else if (parentFolder === '平面构成' || parentFolder === '色彩构成' || filename === '图案基础.jpg' || filename === '装饰画.jpg') {
    categoryKey = 'design-composition';
    category = '设计基础与构成';
  } else if (parentFolder === '素描与色彩' || ['oil_painting_landscape.png', 'sketch_charcoal_portrait.png', 'watercolor_botanical.png', 'abstract_acrylic_waves.png'].includes(filename)) {
    categoryKey = 'fine-art-sketch';
    category = '传统绘画与造型';
  } else if (parentFolder === '版式设计' || filename === 'digital_concept_art_city.png') {
    categoryKey = 'layout-digital';
    category = '版式与数码艺术';
  } else if (parentFolder === '高中时期部分作品') {
    categoryKey = 'high-school';
    category = '早期与高中作品';
  } else if (parentFolder === '手绘表现技法') {
    // Determine by file name or group in space-architecture
    categoryKey = 'space-architecture';
    category = '空间与建筑表现';
  }

  // Clean up title and define details
  if (filename.includes('流水别墅')) {
    title = '流水别墅表现 (Fallingwater)';
    medium = '钢笔速写、马克笔上色';
    dimensions = 'A3';
    description = '经典现代主义建筑流水别墅（落水山庄）的手绘透视表现，注重建筑体量在山林与水流环境中的嵌合关系。';
  } else if (filename.startsWith('绘画-乡村场景_')) {
    const num = filename.match(/\d+/)[0];
    title = `乡村景观写生 ${num}`;
    medium = '钢笔淡彩 / 秀丽笔';
    dimensions = 'A4';
    description = '户外写生练习，表现传统村落的肌理、材质质感与乡土空间的宁静氛围。';
  } else if (filename.startsWith('绘画-抽象画_')) {
    const num = filename.match(/\d+/)[0];
    title = `抽象造型练习 ${num}`;
    medium = '纸本针管笔 / 马克笔';
    dimensions = 'A4';
    description = '手绘表现技法训练，通过抽象的点线面排布与肌理重组，探索画面的张力与形式感。';
  } else if (filename.startsWith('绘画-线条艺术_')) {
    const num = filename.match(/\d+/)[0];
    title = `线条构成与空间 ${num}`;
    medium = '黑白线描、绘图笔';
    dimensions = 'A4';
    description = '线条构成基础练习，通过线条的疏密、曲直和交错，勾勒出三维视错觉空间。';
  } else if (filename === '立体画.jpg') {
    title = '立体卡纸雕琢';
    medium = '卡纸切割、多层贴合';
    dimensions = '30 x 30 cm';
    description = '探讨平面纸张向三维空间转化的立体构成作品，利用多层卡纸的阴影关系构建抽象建筑空间。';
  } else if (filename === '图案基础.jpg') {
    title = '几何图案秩序';
    medium = '水粉、卡纸绘';
    dimensions = '30 x 30 cm';
    description = '探讨平面图案的对称、均衡和连续性，使用高精度手绘工艺完成。';
  } else if (filename === '装饰画.jpg') {
    title = '生态幻想·青蛙与留声机';
    medium = '水粉、纸本重彩';
    dimensions = 'A3';
    description = '大二装饰画课程作业，将自然生态元素（青蛙、植物）与复古留声机融合，具有插画色彩张力。';
  } else if (parentFolder === '平面构成') {
    title = `平面构成 - ${title}`;
    medium = '绘图墨水、白卡纸';
    dimensions = '30 x 30 cm';
    description = `平面构成课程作业，围绕“${title.replace('平面构成 - ', '')}”这一视觉主题进行黑白图形的形式美学探索。`;
  } else if (parentFolder === '色彩构成') {
    title = `色彩构成 - ${title}`;
    medium = '水粉颜料、色卡拼贴';
    dimensions = '30 x 30 cm';
    description = `色彩构成课程作业，通过“${title.replace('色彩构成 - ', '')}”的主题练习探讨色彩纯度、明度对比及心理共鸣。`;
  } else if (parentFolder === '版式设计') {
    title = title.replace('_版式', '').replace(/_/g, ' ');
    medium = '数字排版、多媒体拼贴 (Photoshop)';
    dimensions = '1920 x 1080 px';
    description = '版式设计课程作业，实验图像、文字、网格在特定主题下的排版比例与视觉节奏。';
  } else if (filename.startsWith('IMG_2022') || filename.startsWith('IMG_2023')) {
    title = `素描与色彩练习 (${title.substring(0, 12)})`;
    medium = '铅笔/炭笔或水粉';
    dimensions = 'A3';
    description = '本科早期的美术基础写生或色彩练习，重点训练形体比例与色调控制力。';
  } else if (parentFolder === '高中时期部分作品') {
    title = `高中时期造型基础 (${title})`;
    medium = '铅笔素描 / 水粉静物';
    dimensions = 'A3';
    description = '高中美术集训期间的习作，记录了美术入门阶段的基础造型与结构训练。';
  }

  // Set default values if we customized them in initial run
  if (filename === 'oil_painting_landscape.png') {
    title = '暮色山湖 (Misty Lake at Dusk)';
    medium = '布面油画 (Oil on Canvas)';
    dimensions = '60 x 80 cm';
    year = '2023';
    description = '大二时期风景写生作品。捕捉了黄昏时分笼罩在薄雾中的群山与静谧的湖泊。通过冷调的蓝色与灰色，表现山峦的虚实交界与水面的微光倒影。';
  } else if (filename === 'sketch_charcoal_portrait.png') {
    title = '面容 (The Expression of Charcoal)';
    medium = '素描纸、纸笔、炭笔 (Charcoal on Paper)';
    dimensions = 'A3 (29.7 x 42 cm)';
    year = '2022';
    description = '大一造型基础课习作。着重于面部结构的严谨刻画与木炭粗犷肌理的结合。';
  } else if (filename === 'digital_concept_art_city.png') {
    title = '雨夜霓虹 (Neon Rain)';
    medium = '数码插画 (Digital Painting - Photoshop)';
    dimensions = '4000 x 3000 px';
    year = '2025';
    description = '大三视觉传达尝试。概念设计作品，描绘了雨夜中充满未来科幻质感的都市街景。';
  } else if (filename === 'watercolor_botanical.png') {
    title = '草木私语 (Eucalyptus and Wildflowers)';
    medium = '阿诗手工水彩纸、温莎牛顿水彩 (Watercolor on Paper)';
    dimensions = '30 x 40 cm';
    year = '2024';
    description = '大三植物写生。这是一幅追求“留白”美学的植物插画，以低饱和度的灰绿与茶色为主调。';
  } else if (filename === 'architectural_sketch_interior.png') {
    title = '筑影空间 (Constructed Shadows)';
    medium = '绘图纸、针管笔、灰色系马克笔 (Ink and Marker on Paper)';
    dimensions = 'A4 (21 x 29.7 cm)';
    year = '2024';
    description = '环境设计专业课程作业。透视空间表现图，描绘了一个现代极简主义的清水混凝土室内。';
  } else if (filename === 'abstract_acrylic_waves.png') {
    title = '潮汐 (Stormy Tides)';
    medium = '木板丙烯、塑形膏、金属箔 (Acrylic and Mixed Media on Panel)';
    dimensions = '80 x 100 cm';
    year = '2025';
    description = '毕业创作实验性作品。一幅半抽象的丙烯混合介质画，使用塑形膏堆砌出厚重的肌理，以普鲁士蓝和群青为基调。';
  }

  // Try to parse year from path
  const yearMatch = filename.match(/202\d/);
  if (yearMatch) {
    year = yearMatch[0];
  } else if (parentFolder === '高中时期部分作品') {
    year = '2021';
  } else if (filename.startsWith('IMG_2022')) {
    year = '2022';
  } else if (filename.startsWith('IMG_2023')) {
    year = '2023';
  }

  artworks.push({
    id: String(idCounter++),
    title,
    category,
    categoryKey,
    image: `/${relativePath}`,
    year,
    medium,
    dimensions,
    description
  });
});

const personalInfo = {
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

const outputContent = `// This file is auto-generated by scripts/generate-artworks.js
export const categories = ${JSON.stringify(categories, null, 2)};

export const artworks = ${JSON.stringify(artworks, null, 2)};

export const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf-8');
console.log(`Generated ${artworks.length} artworks into ${OUTPUT_FILE}`);
